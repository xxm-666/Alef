import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import test from 'node:test';
import { courseReviewKeys, freeVocabularyIDs, indexCourseReviews } from './course-reviews.mjs';
import { extractDailyLetterIds, loadStudyContent, validateStudyContent } from './validate-content.mjs';
import {
  SUPPORTED_CONTENT_LOCALES,
  applyLocaleOverlay,
  loadLocaleOverlay,
  validateLocaleOverlay,
} from './localize-content.mjs';
import { courseAudioTexts, createAudioPack, excludePublishedLibraryAudio, libraryAudioTexts,
  mergeAudioCatalog, topicWordAudioTexts } from './export-course-audio.mjs';

const rootUrl = new URL('../', import.meta.url);

test('iOS course review prompts cover each active item in both editions and languages', async () => {
  const base = await loadStudyContent(rootUrl);
  const english = applyLocaleOverlay(base, await loadLocaleOverlay(rootUrl, 'en'));
  const free = freeVocabularyIDs(base);
  const freePath = new Set(base.learningPath.flatMap(({ wordIds }) => wordIds));
  assert.deepEqual(free, freeVocabularyIDs(english));
  for (const word of base.words) {
    assert.equal(free.has(word.id), word.difficulty === 'beginner' || freePath.has(word.id));
    if (word.equivalentTo) assert.equal(free.has(word.id), free.has(word.equivalentTo), word.id);
  }
  const reviews = indexCourseReviews(base.courses, free);
  const translated = indexCourseReviews(english.courses, free);
  assert.deepEqual(courseReviewKeys(translated), courseReviewKeys(reviews));
  const expectedKeys = new Set();
  const byLesson = new Map();
  for (const stage of base.courses) {
    for (const unit of stage.units) {
      for (const lesson of unit.lessons) {
        byLesson.set(lesson.id, lesson);
        lesson.activeVocab.forEach((item, index) => {
          assert.equal([item.wordId, item.expressionID, item.practiceOnly].filter(Boolean).length, 1, lesson.id);
          if (item.practiceOnly) {
            assert.ok(['Pre-A1', 'A1'].includes(stage.code));
            assert.match(item.unpointed, /^[א-ת]־?$/u);
          } else if (!free.has(item.wordId)) {
            expectedKeys.add(`${lesson.id}:${index}`);
          }
          if (item.expressionID && !['Pre-A1', 'A1'].includes(stage.code)) {
            assert.equal(item.expressionID, `${lesson.id}|${item.hebrew.trim().normalize('NFC')}`);
          }
        });
      }
    }
  }
  for (const card of [...reviews.courseExpressions, ...reviews.courseWordPrompts]) {
    assert.ok(expectedKeys.delete(`${card.lessonID}:${card.index}`));
    assert.deepEqual(card.item, byLesson.get(card.lessonID).activeVocab[card.index]);
  }
  assert.deepEqual([...expectedKeys], []);
  assert.ok(reviews.courseWordPrompts.some(({ lessonID, item }) => lessonID === 'pre-a1-18' && item.wordId === 'shulchan'));
  const repeated = reviews.courseExpressions.filter(({ item }) => item.unpointed === 'מגירה');
  assert.ok(repeated.length > 1);
  assert.equal(new Set(repeated.map(({ item }) => item.expressionID)).size, 1);
  const conflict = structuredClone(base.courses);
  const lesson = conflict.find(({ code }) => code === 'A1').units.flatMap(({ lessons }) => lessons)
    .find(({ id }) => id === 'a1-22');
  lesson.activeVocab.find((item) => item.unpointed === 'מגירה').meaningZh = 'different sense';
  assert.throws(() => indexCourseReviews(conflict, free), /Conflicting course expression/);
});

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
  const starter = { id: 'starter', hebrew: 'שָׁלוֹם', difficulty: 'beginner', frequencyRank: 2400, sentence: { hebrew: 'שָׁלוֹם לְךָ.' } };
  const advanced = { id: 'advanced', hebrew: 'לָצֵאת', difficulty: 'advanced', frequencyRank: 2700, sentence: { hebrew: 'הוּא רוֹצֶה לָצֵאת.' } };
  const alphabetExample = { id: 'alphabet-example', hebrew: 'אָב', difficulty: 'intermediate', frequencyRank: 2800 };
  const form = 'יָצָא';
  const content = {
    words: [starter, advanced, alphabetExample],
    letters: [{ nameHebrew: 'אָלֶף', examples: [alphabetExample] }],
    inflections: { advanced: { kind: 'four-form', past3ms: { hebrew: form } } },
    phrases: [{ hebrew: 'לַיְלָה טוֹב' }],
    readings: [{ id: 'reading', sentences: [{ hebrew: 'בֹּקֶר טוֹב' }] }],
    learningPath: [],
    minimalPairs: [],
    audio: {
      [starter.hebrew]: 'starter.mp3', [starter.sentence.hebrew]: 'starter-sentence.mp3',
      [alphabetExample.hebrew]: 'alphabet-example.mp3',
      [advanced.hebrew]: 'advanced.mp3', [advanced.sentence.hebrew]: 'advanced-sentence.mp3', [form]: 'form.mp3',
    },
  };
  const packs = libraryAudioTexts(content);
  assert.deepEqual([...packs.get('pack-phrases')], ['לַיְלָה טוֹב'.normalize('NFC')]);
  assert.deepEqual([...packs.get('pack-readings')], ['בֹּקֶר טוֹב'.normalize('NFC')]);
  assert.equal(packs.has('pack-beginner'), false);
  assert.deepEqual(packs.get('pack-top2001-plus'), new Set([advanced.hebrew, advanced.sentence.hebrew, form]
    .map(text => text.normalize('NFC'))));
  const sources = new Map(Object.values(content.audio).map(name => [name, audioURL]));
  const mp3 = await readFile(audioURL);
  const pack = createAudioPack(new Map([...packs.get('pack-top2001-plus')].map(key => [key, mp3])));
  const matching = { bytes: pack.length, sha256: createHash('sha256').update(pack).digest('hex'), recordingCount: 3 };
  const catalog = { version: 1, baseUrl: 'https://example.com/packs/',
    packs: { 'pack-top2001-plus': { ...matching, sha256: '0'.repeat(64) } } };
  assert.deepEqual(await excludePublishedLibraryAudio(content, sources, catalog), {});
  assert.equal(sources.size, 6);
  catalog.packs['pack-top2001-plus'] = matching;
  const name = `${createHash('sha256').update(mp3).digest('hex')}.mp3`;
  const clip = { filename: name, packID: 'pack-top2001-plus' };
  assert.deepEqual(await excludePublishedLibraryAudio(content, sources, catalog), {
    [advanced.hebrew.normalize('NFC')]: clip,
    [advanced.sentence.hebrew.normalize('NFC')]: clip,
    [form.normalize('NFC')]: clip,
  });
  assert.deepEqual([...sources.keys()], ['starter.mp3', 'starter-sentence.mp3', 'alphabet-example.mp3']);
  assert.deepEqual(content.audio, {
    [starter.hebrew]: 'starter.mp3', [starter.sentence.hebrew]: 'starter-sentence.mp3',
    [alphabetExample.hebrew]: 'alphabet-example.mp3',
  });
});
const baseContent = await loadStudyContent(rootUrl);

function cloneContent() {
  return structuredClone(baseContent);
}

test('the shared iOS audio library contains human recordings and verified Fish Audio clips', async () => {
  const allowedFishModels = new Set(['fish-audio/drama-3', 'fish-audio/s3-pro']);
  const [credits, fish] = await Promise.all([
    readFile(new URL('public/audio/CREDITS.md', rootUrl), 'utf8'),
    readFile(new URL('public/audio/FISH-AUDIO.csv', rootUrl), 'utf8'),
  ]);
  const human = new Set([...credits.matchAll(/^\| `(he_[a-f0-9]{12}\.mp3)` \|/gm)].map(([, name]) => name));
  const verifiedFish = new Map(fish.trim().split(/\r?\n/).slice(1).map((line) => line.split(','))
    .filter(([, model]) => allowedFishModels.has(model)).map(([name, , digest]) => [name, digest]));
  const audio = new Map(Object.entries(baseContent.audio).map(([text, name]) => [text.normalize('NFC'), name]));
  const missing = baseContent.words.filter(word => !audio.has(word.hebrew.normalize('NFC')));
  assert.deepEqual(missing.map(word => word.id), []);
  for (const file of new Set(audio.values())) {
    const name = file.slice('audio/'.length);
    if (human.has(name)) continue;
    const digest = verifiedFish.get(name);
    assert.ok(digest, `Missing verified Fish Audio or human recording provenance for "${file}"`);
    const bytes = await readFile(new URL(`public/${file}`, rootUrl));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, file);
  }

  const wordById = new Map(baseContent.words.map(word => [word.id, word]));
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

test('comic dialogue, props, and scenario phrases remain bundled even when all library packs are published', async () => {
  const [comicSource, rainySource] = await Promise.all([
    readFile(new URL('ios/App/App/StudyComicView.swift', rootUrl), 'utf8'),
    readFile(new URL('ios/App/App/StudyRainyTransferView.swift', rootUrl), 'utf8'),
  ]);
  const literalFields = /partnerReplyHebrew: "([^"]+)"|partner: ScenarioPartnerPrompt\(\s*hebrew: "([^"]+)"|tapAudioHebrew: "([^"]+)"|ScenarioPopupItem\([^\n]*?hebrew: "([^"]+)"/gu;
  const clips = [...comicSource.matchAll(literalFields)].map((match) => match.slice(1).find(Boolean));
  const phraseById = new Map(baseContent.phrases.map((phrase) => [phrase.id, phrase.hebrew]));
  for (const src of [comicSource, rainySource]) {
    for (const [, id] of src.matchAll(/"(p-[a-z0-9-]+)"/g)) {
      const hebrew = phraseById.get(id);
      if (hebrew) clips.push(hebrew);
    }
  }
  assert.ok(clips.length >= 40);

  const simulated = cloneContent();
  const sources = new Map(
    Array.from(new Set(Object.values(simulated.audio)), (name) => [name, new URL(`public/${name}`, rootUrl)]),
  );
  const pathsByKey = new Map(
    Object.entries(simulated.audio).map(([key, name]) => [key.trim().normalize('NFC'), sources.get(name)]),
  );
  const fullCatalog = { version: 1, baseUrl: 'https://example.com/packs/', packs: {} };
  for (const [id, keys] of libraryAudioTexts(simulated)) {
    const recs = new Map();
    for (const key of keys) {
      const path = pathsByKey.get(key);
      if (path) recs.set(key, await readFile(path));
    }
    if (recs.size > 0) {
      const pack = createAudioPack(recs);
      fullCatalog.packs[id] = {
        bytes: pack.length,
        sha256: createHash('sha256').update(pack).digest('hex'),
        recordingCount: recs.size,
      };
    }
  }
  await excludePublishedLibraryAudio(simulated, sources, fullCatalog);
  const bundledAfter = new Map(Object.entries(simulated.audio).map(([key, value]) => [key.normalize('NFC'), value]));
  for (const text of clips) {
    assert.ok(bundledAfter.has(text.normalize('NFC')), `Scenario audio stripped from bundle for "${text}"`);
  }
});

test('explicit vocabulary aliases point to a primary entry with the same pointed form', () => {
  const wordsById = new Map(baseContent.words.map((word) => [word.id, word]));
  const aliases = baseContent.words.filter((word) => word.equivalentTo);
  assert.equal(wordsById.get('lematah')?.equivalentTo, 'lemata');
  assert.equal(wordsById.get('pack_news_ezrach')?.equivalentTo, 'ezrach');
  assert.equal(wordsById.get('pack_biz_kabala')?.equivalentTo, 'kabalah');
  assert.equal(wordsById.get('pack_biz_sherut')?.equivalentTo, 'sherut');
  assert.equal(wordsById.get('pack_health_takin')?.equivalentTo, 'takin');
  assert.equal(wordsById.get('pack_tech_maarechet')?.equivalentTo, 'maarekhet');
  assert.equal(wordsById.get('kol')?.hebrew, 'קוֹל');
  assert.equal(wordsById.get('kol-all')?.hebrew, 'כָּל');
  assert.ok(wordsById.has('mishtamesh') && wordsById.has('pack_tech_mishtamesh'));
  assert.equal(wordsById.get('pack_tech_mishtamesh')?.equivalentTo, undefined);
  for (const alias of aliases) {
    const primary = wordsById.get(alias.equivalentTo);
    assert.ok(primary, `Missing primary entry for ${alias.id}`);
    assert.equal(primary.equivalentTo, undefined, `Alias chain at ${alias.id}`);
    assert.equal(alias.hebrew.normalize('NFC'), primary.hebrew.normalize('NFC'), alias.id);
  }
});

test('reviewed vocabulary has one study topic and resolves retired duplicate IDs', () => {
  const words = new Map(baseContent.words.map((word) => [word.id, word]));
  assert.equal(baseContent.wordTopics.length, 28);
  assert.deepEqual(new Set(baseContent.words.map(({ topic }) => topic)), new Set(baseContent.wordTopics.map(({ id }) => id)));
  for (const [oldID, id] of Object.entries({ pack_coll_yofi: 'yofi', pack_tech_sisma: 'sismah' })) {
    assert.ok(!words.has(oldID));
    assert.equal(baseContent.retiredWordIds[oldID], id);
    assert.ok(words.has(id));
  }
  for (const [id, topic] of Object.entries({
    beemet: 'reasoning', betach: 'conversation', beetzem: 'reasoning', lamrot: 'reasoning',
    mamash: 'reasoning', stam: 'conversation', neshima: 'body', shenah: 'body',
    lachatz: 'feelings', mishpat: 'learning', hodaah: 'language', kadur: 'culture',
    chevrah: 'work', 'orech-din': 'society', magniv: 'conversation', madhim: 'description',
    metoraf: 'description', kotel: 'home', 'lachats-dam': 'health',
  })) {
    assert.equal(words.get(id)?.topic, `topic_${topic}`);
  }
  assert.equal(words.get('pack_health_lachatz')?.meaningZh, words.get('lachatz')?.meaningZh);
  assert.equal(words.get('pack_health_lachatz')?.equivalentTo, 'lachatz');
  assert.equal(words.get('lachats-dam')?.meaningZh, '血压');
  assert.equal(words.get('sismah')?.hebrew, 'סִסְמָה');
  assert.equal(words.get('kotel')?.meaningZh, '墙、墙壁');
  assert.equal(words.get('pack_tech_anan')?.meaningZh, '计算云、云端');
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

test('locale overlays validate against base content IDs, merge cleanly, and reject unknown keys', async () => {
  const baseContent = await loadStudyContent(rootUrl);
  for (const locale of SUPPORTED_CONTENT_LOCALES) {
    const overlay = await loadLocaleOverlay(rootUrl, locale);
    assert.ok(overlay, `Expected overlay.json for locale "${locale}"`);
    const stats = validateLocaleOverlay(baseContent, overlay, locale, { requireComplete: true });
    assert.ok(stats.wordCategories.translated > 0);
    const merged = applyLocaleOverlay(baseContent, overlay);
    assert.equal(merged.words.length, baseContent.words.length);
    assert.equal(merged.letters.length, baseContent.letters.length);
    const shalom = merged.words.find((w) => w.id === 'shalom');
    assert.equal(shalom.meaningZh, 'Peace · Hello · Goodbye');
    assert.equal(merged.wordCategories.greetings.label, 'Greetings & Politeness');
    // Base content remains unmutated
    assert.notEqual(baseContent.wordCategories.greetings.label, 'Greetings & Politeness');
    // Zero untranslated CJK across the entire localized content and all 7 CEFR courses
    const hasCjk = (s) => typeof s === 'string' && /[\u4e00-\u9fff]/.test(s);
    const countCjk = (node) => {
      if (typeof node === 'string') return hasCjk(node) ? 1 : 0;
      if (Array.isArray(node)) return node.reduce((a, b) => a + countCjk(b), 0);
      if (node && typeof node === 'object') return Object.values(node).reduce((a, b) => a + countCjk(b), 0);
      return 0;
    };
    if (locale === 'en') {
      assert.equal(countCjk(merged), 0, 'Expected zero untranslated CJK strings in localized English content and courses');
    }
  }

  assert.throws(
    () => validateLocaleOverlay(baseContent, { words: { nonexistent_word_id: { meaningZh: 'Oops' } } }, 'en'),
    /unknown id "nonexistent_word_id"/,
  );
  assert.throws(
    () => validateLocaleOverlay(baseContent, { bogusSection: {} }, 'en'),
    /Unknown overlay section "bogusSection"/,
  );
});

test('every dictionary verb defines a canonical Hebrew root', () => {
  const rootPattern = /^[א-ת][\u05C1\u05C2]?(?:-[א-ת][\u05C1\u05C2]?){1,4}(?:\s*\/\s*[א-ת][\u05C1\u05C2]?(?:-[א-ת][\u05C1\u05C2]?){1,4})*$/u;
  const verbs = baseContent.words.filter((word) => (word.partOfSpeech || '').includes('动词'));
  assert.ok(verbs.length >= 250);
  const missing = verbs.filter((word) => !word.root);
  assert.deepEqual(missing.map((word) => word.id), []);
  for (const verb of verbs) {
    assert.match(verb.root, rootPattern, `Invalid root "${verb.root}" on verb "${verb.id}"`);
  }
});

test('iOS Swift UI Chinese literals and studyL10n keys have English translations in Localizable.xcstrings', async () => {
  const xcstrings = JSON.parse(await readFile(new URL('ios/App/App/Localizable.xcstrings', rootUrl), 'utf8')).strings ?? {};
  const missingEnglish = Object.entries(xcstrings)
    .filter(([key, entry]) => /[\u4e00-\u9fff]/.test(key) && !entry?.localizations?.en?.stringUnit?.value?.trim())
    .map(([key]) => key);
  assert.deepEqual(missingEnglish, []);

  const swiftDir = new URL('ios/App/App/', rootUrl);
  const swiftFiles = (await readdir(swiftDir)).filter((name) => name.endsWith('.swift')).sort();
  assert.ok(swiftFiles.length > 0);

  const missingKeys = [];
  for (const file of swiftFiles) {
    const source = await readFile(new URL(file, swiftDir), 'utf8');
    for (const match of source.matchAll(/studyL10n\(\s*"([^"\\]*[\u4e00-\u9fff][^"\\]*)"/g)) {
      if (!Object.prototype.hasOwnProperty.call(xcstrings, match[1])) {
        missingKeys.push(`${file}: studyL10n("${match[1]}")`);
      }
    }
    for (const match of source.matchAll(/\b(?:Text|Label|Button|StudySectionTitle)\(\s*"([^"\\]*[\u4e00-\u9fff][^"\\]*)"/g)) {
      if (match[1].includes('\\(')) continue;
      if (!Object.prototype.hasOwnProperty.call(xcstrings, match[1])) {
        missingKeys.push(`${file}: UI("${match[1]}")`);
      }
    }
  }
  assert.deepEqual(missingKeys, []);
});
