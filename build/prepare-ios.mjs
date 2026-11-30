import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { loadStudyContent, validateStudyContent } from './validate-content.mjs';
import { selectAppStoreAudio } from './app-store-audio.mjs';
import { excludePublishedLibraryAudio } from './export-course-audio.mjs';

const root = new URL('../', import.meta.url);
const assets = new URL('ios/App/App/StudyAssets/', root);
const audioDir = new URL('audio/', assets);
const args = process.argv.slice(2);
const appStore = args.length === 1 && args[0] === '--app-store';
if (args.length && !appStore) throw new Error('Usage: npm run prepare:ios -- [--app-store]');
const courseAudioCatalogUrl = process.env.ALEF_COURSE_AUDIO_CATALOG_URL?.trim();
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
if (appStore) await selectAppStoreAudio(content, audioSources);
if (courseAudioCatalogUrl) {
  try {
    const response = await fetch(courseAudioCatalogUrl, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const catalog = await response.json();
    const publicContent = appStore ? content : structuredClone(content);
    const publicSources = appStore ? audioSources : new Map(audioSources);
    if (!appStore) await selectAppStoreAudio(publicContent, publicSources);
    await excludePublishedLibraryAudio(content, audioSources, publicContent, publicSources, catalog);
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
await writeFile(new URL('content.json', assets), JSON.stringify({ ...baseContentPayload, courseCatalog,
  ...(courseAudioCatalogUrl ? { courseAudioCatalogUrl } : {}),
}));
const widgetWords = content.words.map(({ id, hebrew, transliteration, meaningZh }) =>
  ({ id, hebrew, transliteration, meaningZh }));
await writeFile(new URL('widget-words.json', assets), JSON.stringify(widgetWords));
console.log(
  `Prepared ${summary.letters} letters, ${summary.words} words, ${summary.phrases} phrases, ` +
    `${summary.readings} readings, ${summary.courses} courses (${summary.courseUnits} units / ${summary.courseLessons} lessons) ` +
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
