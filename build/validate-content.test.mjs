import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import test from 'node:test';
import { selectAppStoreAudio } from './app-store-audio.mjs';
import { extractDailyLetterIds, loadStudyContent, validateStudyContent } from './validate-content.mjs';
import { courseAudioTexts, createAudioPack, excludePublishedLibraryAudio, libraryAudioTexts,
  mergeAudioCatalog, topicWordAudioTexts } from './export-course-audio.mjs';

const rootUrl = new URL('../', import.meta.url);

test('course audio packs preserve exact playback text and deduplicate identical MP3 bytes', async () => {
  const mp3 = await readFile(new URL('public/audio/he_530072a42045.mp3', rootUrl));
  const keys = ['לָצֵאת', 'לצאת'];
  const pack = createAudioPack(new Map(keys.map((key) => [key, mp3])));
  const payloadOffset = 4 + pack.readUInt32BE(0);
  const manifest = JSON.parse(pack.subarray(4, payloadOffset));
  assert.deepEqual(Object.keys(manifest.recordings), keys);
  assert.equal(manifest.files.length, 1);
  assert.equal(manifest.files[0].bytes, mp3.length);
  assert.equal(manifest.recordings[keys[0]], manifest.recordings[keys[1]]);
  assert.deepEqual(pack.subarray(payloadOffset), mp3);
  assert.throws(() => createAudioPack(new Map([[keys[0], Buffer.from('invalid')]])), /Not a readable MP3/);
});

test('course audio collection follows whole-dialogue and independent listening playback', async () => {
  const { courses } = await loadStudyContent(rootUrl);
  const firstUnit = courses.find((course) => course.code === 'B1').units[0];
  const main = firstUnit.lessons[0].dialogue.map((line) => line.hebrew).join(' ').normalize('NFC');
  assert.ok(courseAudioTexts(firstUnit).has(main));
  const advancedUnit = courses.find((course) => course.code === 'C2').units[0];
  const lesson = advancedUnit.lessons[0];
  const keys = courseAudioTexts(advancedUnit);
  assert.ok(keys.has(lesson.listening.paragraphs[0].normalize('NFC')));
  assert.ok(keys.has(lesson.additionalDialogues[0].lines[0].hebrew.normalize('NFC')));
  assert.ok(!keys.has(lesson.dialogue.map((line) => line.hebrew).join(' ').normalize('NFC')));
});

test('topic offline packs include only their vocabulary categories and reuse duplicate playback text', () => {
  const words = [
    { category: 'news', hebrew: 'חֲדָשׁוֹת' },
    { category: 'news', hebrew: 'חֲדָשׁוֹת' },
    { category: 'greetings', hebrew: 'שָׁלוֹם' },
    { category: 'biblical', hebrew: 'בְּרֵאשִׁית' },
    { category: 'other', hebrew: 'לֹא' },
  ];
  const packs = topicWordAudioTexts(words);
  assert.deepEqual([...packs.get('pack-featured-topics')], ['חֲדָשׁוֹת'.normalize('NFC')]);
  assert.deepEqual([...packs.get('pack-core-topics')], ['שָׁלוֹם', 'בְּרֵאשִׁית'].map((text) => text.normalize('NFC')));
});

test('merging topic audio preserves published course links and replaces only updated packs', () => {
  const original = 'https://example.com/courses/';
  const older = 'https://example.com/previous-topics/';
  const next = 'https://example.com/latest-topics/';
  const existing = {
    version: 1,
    baseUrl: original,
    packBaseUrls: { 'pack-core-topics': older, 'pack-featured-topics': older },
    packs: { 'pre-a1-u01': { bytes: 1 }, 'pack-core-topics': { bytes: 2 }, 'pack-featured-topics': { bytes: 3 } },
  };
  const merged = mergeAudioCatalog(existing, { version: 1, baseUrl: next, packs: { 'pack-featured-topics': { bytes: 4 } } });
  assert.deepEqual(merged, {
    version: 1,
    baseUrl: original,
    packBaseUrls: { 'pack-core-topics': older, 'pack-featured-topics': next },
    packs: { ...existing.packs, 'pack-featured-topics': { bytes: 4 } },
  });
});

test('library publishing and bundling keep starter recordings and move verified pack recordings', async () => {
  const audioURL = new URL('public/audio/he_530072a42045.mp3', rootUrl);
  const starter = { id: 'starter', hebrew: 'שָׁלוֹם', difficulty: 'beginner', frequencyRank: 2400 };
  const advanced = { id: 'advanced', hebrew: 'לָצֵאת', difficulty: 'advanced', frequencyRank: 2700 };
  const form = 'יָצָא';
  const content = {
    words: [starter, advanced],
    inflections: { advanced: { kind: 'four-form', past3ms: { hebrew: form } } },
    phrases: [{ hebrew: 'לַיְלָה טוֹב' }],
    readings: [{ id: 'reading', sentences: [{ hebrew: 'בֹּקֶר טוֹב' }] }],
    learningPath: [],
    minimalPairs: [],
    audio: { [starter.hebrew]: 'starter.mp3', [advanced.hebrew]: 'advanced.mp3', [form]: 'form.mp3' },
  };
  const packs = libraryAudioTexts(content);
  assert.deepEqual([...packs.get('pack-phrases')], ['לַיְלָה טוֹב'.normalize('NFC')]);
  assert.deepEqual([...packs.get('pack-readings')], ['בֹּקֶר טוֹב'.normalize('NFC')]);
  assert.equal(packs.has('pack-beginner'), false);
  const sources = new Map(Object.values(content.audio).map(name => [name, audioURL]));
  const mp3 = await readFile(audioURL);
  const pack = createAudioPack(new Map([...packs.get('pack-top2001-plus')].map(key => [key, mp3])));
  const matching = { bytes: pack.length, sha256: createHash('sha256').update(pack).digest('hex'), recordingCount: 3 };
  const catalog = { version: 1, baseUrl: 'https://example.com/packs/',
    packs: { 'pack-top2001-plus': { ...matching, sha256: '0'.repeat(64) } } };
  await excludePublishedLibraryAudio(content, sources, catalog);
  assert.equal(sources.size, 3);
  catalog.packs['pack-top2001-plus'] = matching;
  await excludePublishedLibraryAudio(content, sources, catalog);
  assert.deepEqual([...sources.keys()], ['starter.mp3']);
  assert.deepEqual(content.audio, { [starter.hebrew]: 'starter.mp3' });
});
const baseContent = await loadStudyContent(rootUrl);

function cloneContent() {
  return structuredClone(baseContent);
}

test('iOS source selection retains an offline recording for every vocabulary headword', async () => {
  const content = cloneContent();
  const sources = new Map([...new Set(Object.values(content.audio))]
    .map(name => [name, new URL(`public/${name}`, rootUrl)]));
  await selectAppStoreAudio(content, sources);

  const audio = new Map(Object.entries(content.audio).map(([text, name]) => [text.normalize('NFC'), name]));
  const missing = content.words.filter(word => !audio.has(word.hebrew.normalize('NFC')));
  assert.deepEqual(missing.map(word => word.id), []);

  const wordById = new Map(content.words.map(word => [word.id, word]));
  const nation = wordById.get('am');
  const withSomeone = wordById.get('im');
  assert.equal(nation.hebrewUnpointed, withSomeone.hebrewUnpointed);
  assert.notEqual(audio.get(nation.hebrew.normalize('NFC')), audio.get(withSomeone.hebrew.normalize('NFC')));
});

test('repository study content passes validation and matches DailyLetter.swift', async () => {
  const summary = await validateStudyContent(baseContent, { rootUrl });
  assert.equal(summary.letters, 22);
  assert.ok(summary.words > 1000);
  assert.ok(summary.phrases >= 120);
  assert.ok(baseContent.readings.filter(({ category }) => category === 'modern').length >= 24);
  assert.ok(baseContent.readings.filter(({ category }) => category === 'classic').length >= 14);
  assert.ok(summary.recordings > 0);
});

test('comic dialogue and props all have matching bundled audio', async () => {
  const swiftSource = await readFile(new URL('ios/App/App/StudyComicView.swift', rootUrl), 'utf8');
  const literalFields = /partnerReplyHebrew: "([^"]+)"|partner: ScenarioPartnerPrompt\(\s*hebrew: "([^"]+)"|tapAudioHebrew: "([^"]+)"|ScenarioPopupItem\([^\n]*?hebrew: "([^"]+)"/gu;
  const clips = [...swiftSource.matchAll(literalFields)].map((match) => match.slice(1).find(Boolean));
  const audio = new Map(Object.entries(baseContent.audio).map(([key, value]) => [key.normalize('NFC'), value]));
  assert.ok(clips.length > 0);
  for (const text of clips) {
    assert.ok(audio.has(text.normalize('NFC')), `Missing comic audio for "${text}"`);
  }
});

test('explicit vocabulary aliases point to a primary entry with the same pointed form', () => {
  const wordsById = new Map(baseContent.words.map((word) => [word.id, word]));
  const aliases = baseContent.words.filter((word) => word.equivalentTo);
  assert.equal(wordsById.get('lematah')?.equivalentTo, 'lemata');
  assert.ok(wordsById.has('mishtamesh') && wordsById.has('pack_tech_mishtamesh'));
  assert.equal(wordsById.get('pack_tech_mishtamesh')?.equivalentTo, undefined);
  for (const alias of aliases) {
    const primary = wordsById.get(alias.equivalentTo);
    assert.ok(primary, `Missing primary entry for ${alias.id}`);
    assert.equal(primary.equivalentTo, undefined, `Alias chain at ${alias.id}`);
    assert.equal(alias.hebrew.normalize('NFC'), primary.hebrew.normalize('NFC'), alias.id);
  }
});

test('rejects duplicate word IDs', async () => {
  const broken = cloneContent();
  broken.words.push({ ...broken.words[0] });
  await assert.rejects(
    validateStudyContent(broken, { rootUrl }),
    new RegExp(`Duplicate word id: ${broken.words[0].id}`),
  );
});

test('classifies the vocabulary and rejects unrecognized classifications', async () => {
  const shalom = baseContent.words.find(({ id }) => id === 'shalom');
  assert.equal(shalom.frequency, 'common');
  assert.equal(shalom.difficulty, 'beginner');
  const boardingPass = baseContent.words.find(({ id }) => id === 'kartis-aliya-lamatos');
  assert.equal(boardingPass.difficulty, 'advanced');
  assert.equal(new Set(baseContent.words.map(({ frequency }) => frequency)).size, 3);
  assert.equal(new Set(baseContent.words.map(({ difficulty }) => difficulty)).size, 3);

  const broken = cloneContent();
  broken.words[0].difficulty = 'expert';
  await assert.rejects(validateStudyContent(broken, { rootUrl }), /unknown difficulty "expert"/);
});

test('rejects missing audio mapping for a word', async () => {
  const broken = cloneContent();
  broken.words[0] = { ...broken.words[0], hebrew: 'מִלָּה־חֲסֵרָה' };
  await assert.rejects(
    validateStudyContent(broken, { rootUrl }),
    /missing an entry in audioManifest/,
  );
});

test('rejects invalid reading question.correctIndex', async () => {
  const broken = cloneContent();
  broken.readings[0] = {
    ...broken.readings[0],
    question: { ...broken.readings[0].question, correctIndex: 99 },
  };
  await assert.rejects(
    validateStudyContent(broken, { rootUrl }),
    /invalid question\.correctIndex/,
  );
});

test('each reading gloss can be opened with and without niqqud', () => {
  for (const reading of baseContent.readings) {
    for (const field of ['hebrew', 'unpointed']) {
      const visibleDefinitions = new Set();
      for (const sentence of reading.sentences) {
        const tokens = sentence[field].replace(/\p{M}/gu, '').match(/[א-ת]+/gu) ?? [];
        for (const token of tokens) {
          if (reading.glosses[token]) visibleDefinitions.add(reading.glosses[token]);
        }
      }
      assert.deepEqual(visibleDefinitions, new Set(Object.values(reading.glosses)), `${reading.id}: ${field}`);
    }
  }
});

test('unpointed classic readings retain the consonants of the cited text', () => {
  for (const reading of baseContent.readings.filter(({ category }) => category === 'classic')) {
    for (const sentence of reading.sentences) {
      assert.equal(sentence.unpointed, sentence.hebrew.replace(/\p{M}/gu, ''), reading.id);
    }
  }
});

test('labels the classic reading recordings by their actual playback style', async () => {
  const genesis = baseContent.readings.find(({ id }) => id === 'genesis');
  const psalm = baseContent.readings.find(({ id }) => id === 'psalm-23');
  assert.deepEqual(genesis.sentences.map(({ audio }) => audio.style), ['modernSynthesis', 'scriptureReading']);
  assert.deepEqual(psalm.sentences.map(({ audio }) => audio.style), ['traditionalChant', 'traditionalChant']);
  assert.ok(psalm.sentences.every(({ audio }) => audio.performer === 'Rabbi Dan Be’eri'));

  const broken = cloneContent();
  delete broken.readings.find(({ id }) => id === 'psalm-23').sentences[0].audio;
  await assert.rejects(validateStudyContent(broken, { rootUrl }), /"psalm-23" sentence #1 is missing a valid audio style/);
});

test('rejects orphan inflection key', async () => {
  const broken = cloneContent();
  broken.inflections['nonexistent-word-id'] = { ...Object.values(broken.inflections)[0] };
  await assert.rejects(
    validateStudyContent(broken, { rootUrl }),
    /Inflection entry "nonexistent-word-id" does not reference a known word id/,
  );
});

test('rejects mismatch with DailyLetter.swift alphabet IDs', async () => {
  const tempDir = await mkdtemp(join(tmpdir(), 'alef-daily-test-'));
  try {
    const fakeSwift = join(tempDir, 'DailyLetter.swift');
    await writeFile(
      fakeSwift,
      'struct DailyLetter {\n  static let alphabet: [DailyLetter] = [\n    .init(id: "wrong", glyph: "א", name: "Alef")\n  ]\n}\n',
      'utf8',
    );
    assert.deepEqual(extractDailyLetterIds('static let alphabet: [DailyLetter] = [.init(id: "alef", glyph: "א", name: "Alef")]'), ['alef']);
    await assert.rejects(
      validateStudyContent(baseContent, { rootUrl, dailyLetterSwiftPath: pathToFileURL(fakeSwift) }),
      /DailyLetter\.swift alphabet IDs/,
    );
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});

test('rejects minimal pair with identical word IDs or identical IPA', async () => {
  const sameId = cloneContent();
  sameId.minimalPairs[0] = { ...sameId.minimalPairs[0], secondWordId: sameId.minimalPairs[0].firstWordId };
  await assert.rejects(
    validateStudyContent(sameId, { rootUrl }),
    /uses identical wordId/,
  );

  const sameIpa = cloneContent();
  sameIpa.words = sameIpa.words.map((word) =>
    word.id === sameIpa.minimalPairs[0].secondWordId
      ? { ...word, ipa: sameIpa.words.find((w) => w.id === sameIpa.minimalPairs[0].firstWordId).ipa }
      : word,
  );
  await assert.rejects(
    validateStudyContent(sameIpa, { rootUrl }),
    /shares identical IPA/,
  );
});

test('rejects learning path missing a letter or referencing unknown word', async () => {
  const missingLetter = cloneContent();
  missingLetter.learningPath[0] = { ...missingLetter.learningPath[0], letterIds: [] };
  await assert.rejects(
    validateStudyContent(missingLetter, { rootUrl }),
    /does not cover all 22 letters/,
  );

  const badWord = cloneContent();
  badWord.learningPath[0] = { ...badWord.learningPath[0], wordIds: ['missing-word-id'] };
  await assert.rejects(
    validateStudyContent(badWord, { rootUrl }),
    /references unknown wordId "missing-word-id"/,
  );
});

test('Pre-A1, A1, and A2 courses contain complete units, lessons, capstone materials, and reject invalid structure', async () => {
  const preA1 = baseContent.courses.find(({ id }) => id === 'course_pre_a1');
  const a1 = baseContent.courses.find(({ id }) => id === 'course_a1');
  const a2 = baseContent.courses.find(({ id }) => id === 'course_a2');
  assert.ok(preA1 && a1 && a2, 'Missing Pre-A1 / A1 / A2 courses');
  assert.equal(preA1.units.length, 8);
  assert.equal(preA1.units.flatMap(({ lessons }) => lessons).length, 24);
  assert.equal(a1.units.length, 12);
  assert.equal(a1.units.flatMap(({ lessons }) => lessons).length, 49);
  assert.equal(a2.units.length, 12);
  const a2Lessons = a2.units.flatMap(({ lessons }) => lessons);
  assert.equal(a2Lessons.length, 48);
  assert.ok(a2.units.every((u) => u.materialA && u.materialB), 'Every A2 unit should have dual materials');
  assert.ok(a2Lessons.every((l) => l.variantDialogue?.length >= 2), 'Every A2 lesson should have variantDialogue');
  assert.equal(preA1.surprises.length, 3);
  assert.equal(preA1.capstoneCards.length, 2);

  const duplicateLesson = cloneContent();
  duplicateLesson.courses[0].units[0].lessons.push({ ...duplicateLesson.courses[0].units[0].lessons[0] });
  await assert.rejects(
    validateStudyContent(duplicateLesson, { rootUrl }),
    /Duplicate course lesson id/,
  );

  const badChallenge = cloneContent();
  badChallenge.courses[0].units[0].lessons[0].challengeOptions = badChallenge.courses[0].units[0].lessons[0].challengeOptions.map(
    (opt) => ({ ...opt, isCorrect: false }),
  );
  await assert.rejects(
    validateStudyContent(badChallenge, { rootUrl }),
    /must have exactly 1 correct challenge option/,
  );
});

test('B1 through C2 use the shared course structure and include stage-specific practice', async () => {
  assert.deepEqual(baseContent.courses.map(stage => stage.code), ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  const expected = [
    ['B1', 10, 40, 3],
    ['B2', 10, 40, 5],
    ['C1', 9, 36, 5],
    ['C2', 9, 36, 5],
  ];
  for (const [code, unitCount, lessonCount, sceneCount] of expected) {
    const stage = baseContent.courses.find(course => course.code === code);
    const lessons = stage.units.flatMap(unit => unit.lessons);
    assert.equal(stage.units.length, unitCount);
    assert.equal(lessons.length, lessonCount);
    assert.ok(stage.capstonePractice.some(card => /复测|换题/.test(card.title) && card.concealed));
    assert.ok(stage.units.every(unit => unit.lessons.length === 4));

    for (const [index, lesson] of lessons.entries()) {
      assert.equal(lesson.id, `${code.toLowerCase()}-${String(index + 1).padStart(2, '0')}`);
      const { dialogue, variantDialogue, thirdDialogue, additionalDialogues = [], dialoguePractice } = lesson;
      assert.ok([dialogue, variantDialogue, thirdDialogue].every(lines => lines?.length >= 2), lesson.id);
      assert.equal(additionalDialogues.length, sceneCount - 3, lesson.id);
      assert.equal(dialoguePractice.length, sceneCount, lesson.id);
      assert.equal(lesson.challengeOptions.length, 3, lesson.id);
      assert.equal(lesson.challengeOptions.find(option => option.isCorrect).hebrew, lesson.activeVocab[0].hebrew);
      if (code === 'B1') {
        assert.ok(lesson.closedBookDrill && dialoguePractice[2].cue.afterLineCount === 1, lesson.id);
      } else if (code === 'B2') {
        assert.ok(dialoguePractice.every(practice => practice.cue.afterLineCount > 0), lesson.id);
        assert.ok(lesson.practiceCards.some(card => card.concealed), lesson.id);
      } else if (code === 'C1') {
        assert.ok(dialoguePractice[4].cards.some(card => card.title === '质询人私卡' && card.concealed), lesson.id);
      } else {
        assert.ok(dialoguePractice.every(practice =>
          practice.cue.afterLineCount === 0 && practice.cards.some(card => card.concealed)
        ), lesson.id);
        assert.equal(lesson.listening.paragraphs.length, 1, lesson.id);
      }
    }
  }

  const c1 = baseContent.courses.find(stage => stage.code === 'C1');
  assert.equal(c1.units[0].lessons[0].listening.paragraphs.length, 3);
  const c2 = baseContent.courses.find(stage => stage.code === 'C2');
  assert.deepEqual(c2.units[0].lessons[0].listening.paragraphs, ['הקדמתם.']);
  const broken = cloneContent();
  broken.courses[6].units[0].lessons[0].dialoguePractice[0].cue.afterLineCount = 999;
  await assert.rejects(validateStudyContent(broken, { rootUrl }), /invalid speaking cue/);
});
