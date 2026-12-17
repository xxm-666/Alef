import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { loadStudyContent, validateStudyContent } from './validate-content.mjs';
import {
  SUPPORTED_CONTENT_LOCALES,
  applyLocaleOverlay,
  loadLocaleOverlay,
  validateLocaleOverlay,
} from './localize-content.mjs';
import { excludePublishedLibraryAudio } from './export-course-audio.mjs';
import { ensureWhisperXCFramework } from './fetch-whisper-framework.mjs';

const root = new URL('../', import.meta.url);
const assets = new URL('ios/App/App/StudyAssets/', root);
const audioDir = new URL('audio/', assets);
const args = process.argv.slice(2);
const appStore = args.length === 1 && args[0] === '--app-store';
if (args.length && !appStore) throw new Error('Usage: npm run prepare:ios -- [--app-store]');
const defaultCourseAudioCatalogUrl = 'https://raw.githubusercontent.com/xxm-666/Alef/course-audio-catalog/catalog.json';
const courseAudioCatalogUrl = (process.env.ALEF_COURSE_AUDIO_CATALOG_URL ?? defaultCourseAudioCatalogUrl).trim();
if (courseAudioCatalogUrl) {
  const url = new URL(courseAudioCatalogUrl);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || !url.pathname.endsWith('/catalog.json')) {
    throw new Error('ALEF_COURSE_AUDIO_CATALOG_URL must be an HTTPS URL ending in /catalog.json');
  }
}

const content = await loadStudyContent(root);
const summary = await validateStudyContent(content, { rootUrl: root });
const audioSources = new Map(
  Array.from(new Set(Object.values(content.audio)), (name) => [name, new URL(`public/${name}`, root)]),
);
let downloadedLibraryAudio = {};
if (courseAudioCatalogUrl) {
  try {
    const response = await fetch(courseAudioCatalogUrl, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const catalog = await response.json();
    downloadedLibraryAudio = await excludePublishedLibraryAudio(content, audioSources, catalog);
  } catch (error) {
    console.warn(`Keeping bundled recordings because the audio catalog could not be verified: ${error.message}`);
  }
}
const expectedMp3Names = new Set(Array.from(audioSources.keys(), (name) => name.slice('audio/'.length)));

await mkdir(audioDir, { recursive: true });
const existingAudioEntries = await readdir(audioDir, { withFileTypes: true });
await Promise.all(
  existingAudioEntries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.mp3') && !expectedMp3Names.has(entry.name))
    .map((entry) => rm(new URL(entry.name, audioDir))),
);

await Promise.all(Array.from(audioSources, ([name, source]) => copyFile(source, new URL(name, assets))));
await copyFile(new URL('public/audio/CREDITS.md', root), new URL('audio/CREDITS.md', assets));
await copyFile(new URL('public/privacy.txt', root), new URL('privacy.txt', assets));
await copyFile(new URL('build/fonts/GveretLevin-Regular.ttf', root), new URL('GveretLevin-Regular.ttf', assets));
await copyFile(new URL('build/fonts/GveretLevin-OFL.txt', root), new URL('GveretLevin-OFL.txt', assets));
await Promise.all([
  ['correct', 0.22, 523.25, 783.99, 0.12, 0.08, false],
  ['wrong', 0.2, 240, 175, 0.18, 0.07, true],
  ['flip', 0.08, 420, 420, 0.08, 0.03, false],
].map(([name, duration, start, end, sweep, volume, triangle]) =>
  writeFile(new URL(`audio/${name}.wav`, assets), feedbackWave(duration, start, end, sweep, volume, triangle))));
const coursesDir = new URL('courses/', assets);
await mkdir(coursesDir, { recursive: true });
const courses = Array.isArray(content.courses) ? content.courses : [];
// Keep review prompts available without decoding full course stages on the home screen.
function indexExpressions(stages) {
  const expressions = [];
  const ids = new Set();
  for (const stage of stages) {
    if (!['A2', 'B1', 'B2', 'C1', 'C2'].includes(stage.code)) continue;
    for (const unit of stage.units) {
      for (const lesson of unit.lessons) {
        lesson.activeVocab.forEach((item, index) => {
          if (item.wordId) return;
          // Independent of the UI language and of later reordering within a lesson.
          item.expressionID = `${lesson.id}|${item.hebrew.trim().normalize('NFC')}`;
          if (ids.has(item.expressionID)) throw new Error(`Duplicate course expression: ${item.expressionID}`);
          ids.add(item.expressionID);
          expressions.push({ lessonID: lesson.id, lessonTitle: lesson.title, stageCode: stage.code, index, item });
        });
      }
    }
  }
  return expressions;
}
const courseExpressions = indexExpressions(courses);
const expressionIDs = new Set(courseExpressions.map(({ item }) => item.expressionID));
const expectedCourseFiles = new Set(courses.map((stage) => `${stage.id}.json`));
const existingCourseEntries = await readdir(coursesDir, { withFileTypes: true });
await Promise.all(
  existingCourseEntries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json') && !expectedCourseFiles.has(entry.name))
    .map((entry) => rm(new URL(entry.name, coursesDir))),
);
await Promise.all(
  courses.map((stage) => writeFile(new URL(`${stage.id}.json`, coursesDir), JSON.stringify(stage))),
);
const courseCatalog = courses.map((stage) => {
  const allLessons = stage.units.flatMap((u) => u.lessons);
  return {
    id: stage.id,
    code: stage.code,
    title: stage.title,
    shortTitle: stage.shortTitle,
    subtitle: stage.subtitle,
    unitCount: stage.units.length,
    lessonCount: allLessons.length,
    lessonIds: allLessons.map((l) => l.id),
  };
});
const { courses: _splitCourses, ...baseContentPayload } = content;
const sharedMeta = {
  downloadedLibraryAudio,
  ...(courseAudioCatalogUrl ? { courseAudioCatalogUrl } : {}),
};
await writeFile(new URL('content.json', assets), JSON.stringify({ ...baseContentPayload, courseCatalog, courseExpressions, ...sharedMeta }));

const preparedLocales = [];
let englishMeaningById = new Map();
for (const locale of SUPPORTED_CONTENT_LOCALES) {
  const overlay = await loadLocaleOverlay(root, locale);
  if (!overlay) continue;
  validateLocaleOverlay(content, overlay, locale, { requireComplete: true });
  const localized = applyLocaleOverlay(content, overlay);
  if (locale === 'en' && Array.isArray(localized.words)) {
    englishMeaningById = new Map(localized.words.map((w) => [w.id, w.meaningZh]));
  }
  const localizedCourses = Array.isArray(localized.courses) ? localized.courses : [];
  const localizedExpressions = indexExpressions(localizedCourses);
  if (localizedExpressions.length !== expressionIDs.size ||
      localizedExpressions.some(({ item }) => !expressionIDs.has(item.expressionID))) {
    throw new Error(`Course expression IDs differ for locale ${locale}`);
  }
  if (localizedCourses.length > 0) {
    const localizedCoursesDir = new URL(`courses.${locale}/`, assets);
    await mkdir(localizedCoursesDir, { recursive: true });
    await Promise.all(
      localizedCourses.map((stage) => writeFile(new URL(`${stage.id}.json`, localizedCoursesDir), JSON.stringify(stage))),
    );
  }
  const localizedCatalog = localizedCourses.map((stage) => {
    const allLessons = stage.units.flatMap((u) => u.lessons);
    return {
      id: stage.id,
      code: stage.code,
      title: stage.title,
      shortTitle: stage.shortTitle,
      subtitle: stage.subtitle,
      unitCount: stage.units.length,
      lessonCount: allLessons.length,
      lessonIds: allLessons.map((l) => l.id),
    };
  });
  const { courses: _localizedSplitCourses, ...localizedPayload } = localized;
  await writeFile(
    new URL(`content.${locale}.json`, assets),
    JSON.stringify({ ...localizedPayload, courseCatalog: localizedCatalog, courseExpressions: localizedExpressions, ...sharedMeta }),
  );
  preparedLocales.push(locale);
}
const widgetWords = content.words.map(({ id, hebrew, transliteration, meaningZh }) => {
  const meaningEn = englishMeaningById.get(id);
  return meaningEn && meaningEn !== meaningZh
    ? { id, hebrew, transliteration, meaningZh, meaningEn }
    : { id, hebrew, transliteration, meaningZh };
});
await writeFile(new URL('widget-words.json', assets), JSON.stringify(widgetWords));
await ensureWhisperXCFramework(root);
console.log(
  `Prepared ${summary.letters} letters, ${summary.words} words, ${summary.phrases} phrases, ` +
    `${summary.readings} readings, ${summary.courses} courses (${summary.courseUnits} units / ${summary.courseLessons} lessons)` +
    `${preparedLocales.length ? `, locales [${preparedLocales.join(', ')}]` : ''} ` +
    `and ${audioSources.size} recordings for iOS (${appStore ? 'App Store' : 'sideload'}).`,
);

function feedbackWave(duration, startFrequency, endFrequency, sweep, volume, triangle) {
  const sampleRate = 24_000;
  const frames = Math.round(duration * sampleRate);
  const wave = Buffer.alloc(44 + frames * 2);
  wave.write('RIFF', 0);
  wave.writeUInt32LE(wave.length - 8, 4);
  wave.write('WAVEfmt ', 8);
  wave.writeUInt32LE(16, 16);
  wave.writeUInt16LE(1, 20);
  wave.writeUInt16LE(1, 22);
  wave.writeUInt32LE(sampleRate, 24);
  wave.writeUInt32LE(sampleRate * 2, 28);
  wave.writeUInt16LE(2, 32);
  wave.writeUInt16LE(16, 34);
  wave.write('data', 36);
  wave.writeUInt32LE(frames * 2, 40);

  let phase = 0;
  for (let index = 0; index < frames; index += 1) {
    const time = index / sampleRate;
    const frequency = startFrequency * (endFrequency / startFrequency) ** Math.min(1, time / sweep);
    phase += 2 * Math.PI * frequency / sampleRate;
    const sine = Math.sin(phase);
    const sample = triangle ? Math.asin(sine) * 2 / Math.PI : sine;
    const envelope = volume * (0.001 / volume) ** (time / duration) * Math.min(1, time / 0.004);
    wave.writeInt16LE(Math.round(sample * envelope * 32_767), 44 + index * 2);
  }
  return wave;
}
