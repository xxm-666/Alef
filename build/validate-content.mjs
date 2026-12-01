import { access, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const AUDIO_FILE_PATTERN = /^audio\/he_[a-f0-9]{12}\.mp3$/;
const CLASSIC_AUDIO_STYLES = new Set(['modernSynthesis', 'scriptureReading', 'traditionalChant']);

export async function loadStudyContent(rootUrl = new URL('../', import.meta.url)) {
  const { outputFiles: [bundle] } = await build({
    stdin: {
      resolveDir: fileURLToPath(rootUrl),
      contents: `
        export { HEBREW_LETTERS as letters, NIQQUD_ITEMS as niqqud, CONFUSABLE_GROUPS as confusables } from './src/data/hebrewLetters';
        export { HEBREW_WORDS as words, WORD_CATEGORY_META as wordCategories } from './src/data/hebrewWords';
        export { RETIRED_WORD_IDS as retiredWordIds } from './src/data/hebrewWords';
        export { WORD_TOPICS as wordTopics } from './src/data/words/topics';
        export { HEBREW_PHRASES as phrases, PHRASE_SCENARIO_META as phraseCategories } from './src/data/hebrewPhrases';
        export { HEBREW_READINGS as readings, READING_CATEGORIES as readingCategories } from './src/data/hebrewReadings';
        export { WORD_INFLECTIONS as inflections } from './src/data/wordInflections';
        export { CONSONANT_OPTIONS as consonants, VOWEL_PATTERNS as vowels } from './src/data/syllables';
        export { DEFAULT_DISPLAY_CONFIG as defaultDisplay, DISPLAY_PRESETS as displayPresets } from './src/data/letterDisplay';
        export { AUDIO_FILE_MAP as audio } from './src/data/audioManifest';
        export { GRAMMAR_AFFIXES as grammarAffixes, GRAMMAR_BINYANIM as grammarBinyanim } from './src/data/hebrewGrammar';
        export { MINIMAL_PAIRS as minimalPairs } from './src/data/minimalPairs';
        export { LEARNING_PATH as learningPath } from './src/data/learningPath';
        export { HEBREW_COURSES as courses } from './src/data/hebrewCourses';
      `,
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
  });

  const moduleNs = await import(`data:text/javascript;base64,${Buffer.from(bundle.contents).toString('base64')}`);
  return { ...moduleNs };
}

export function extractDailyLetterIds(swiftSource) {
  const blockMatch = swiftSource.match(/static\s+let\s+alphabet\s*:\s*\[DailyLetter\]\s*=\s*\[([\s\S]*?)\]/);
  if (!blockMatch) {
    throw new Error('DailyLetter.swift is missing `static let alphabet: [DailyLetter]`');
  }
  return Array.from(blockMatch[1].matchAll(/\.init\(\s*id:\s*"([^"]+)"/g), (match) => match[1]);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

async function ensureNonEmptyFile(fileUrl, label, errors) {
  try {
    await access(fileUrl);
    const info = await stat(fileUrl);
    if (!info.isFile() || info.size <= 0) {
      errors.push(`${label} is empty or not a regular file`);
    }
  } catch {
    errors.push(`${label} is missing`);
  }
}

export async function validateStudyContent(
  content,
  { rootUrl = new URL('../', import.meta.url), dailyLetterSwiftPath } = {},
) {
  const errors = [];
  const letters = Array.isArray(content?.letters) ? content.letters : [];
  const words = Array.isArray(content?.words) ? content.words : [];
  const phrases = Array.isArray(content?.phrases) ? content.phrases : [];
  const readings = Array.isArray(content?.readings) ? content.readings : [];
  const wordCategories = content?.wordCategories ?? {};
  const wordTopics = new Set((content?.wordTopics ?? []).map(({ id }) => id));
  const phraseCategories = content?.phraseCategories ?? {};
  const readingCategories = content?.readingCategories ?? {};
  const inflections = content?.inflections ?? {};
  const audioMap = content?.audio ?? {};
  const grammarAffixes = Array.isArray(content?.grammarAffixes) ? content.grammarAffixes : [];
  const grammarBinyanim = Array.isArray(content?.grammarBinyanim) ? content.grammarBinyanim : [];
  const minimalPairs = Array.isArray(content?.minimalPairs) ? content.minimalPairs : [];
  const learningPath = Array.isArray(content?.learningPath) ? content.learningPath : [];
  const courses = Array.isArray(content?.courses) ? content.courses : [];

  // Build NFC-normalized lookup of audio recordings
  const audioNfc = new Set();
  const uniqueRecordings = new Set();
  for (const [key, value] of Object.entries(audioMap)) {
    audioNfc.add(key.normalize('NFC'));
    if (typeof value !== 'string' || !AUDIO_FILE_PATTERN.test(value)) {
      errors.push(`Invalid audio path for "${key}": ${String(value)}`);
    } else {
      uniqueRecordings.add(value);
    }
  }

  // Validate letters
  if (letters.length !== 22) {
    errors.push(`Expected 22 Hebrew letters, found ${letters.length}`);
  }
  const letterIds = new Set();
  const validConfusableIds = new Set();
  for (const letter of letters) {
    if (!isNonEmptyString(letter?.id)) {
      errors.push('Encountered a letter with an empty id');
      continue;
    }
    if (letterIds.has(letter.id)) {
      errors.push(`Duplicate letter id: ${letter.id}`);
    }
    letterIds.add(letter.id);
    validConfusableIds.add(letter.id);
    if (letter.sofit) {
      validConfusableIds.add(`${letter.id}_sofit`);
    }
    if (letter.sofit && !letter.sofitInfo) {
      errors.push(`Letter "${letter.id}" defines sofit "${letter.sofit}" without sofitInfo`);
    }
    if (letter.begadkefat && (!letter.begadkefat.withDagesh || !letter.begadkefat.withoutDagesh)) {
      errors.push(`Letter "${letter.id}" has incomplete begadkefat variants`);
    }
  }
  for (const letter of letters) {
    for (const refId of letter?.confusableWith ?? []) {
      if (!validConfusableIds.has(refId)) {
        errors.push(`Letter "${letter.id}" references unknown confusableWith id "${refId}"`);
      }
    }
  }

  // Validate DailyLetter.swift synchronization
  const dailyPath = dailyLetterSwiftPath ?? new URL('ios/App/Shared/DailyLetter.swift', rootUrl);
  try {
    const swiftSource = await readFile(dailyPath, 'utf8');
    const widgetIds = extractDailyLetterIds(swiftSource);
    const contentIds = letters.map((l) => l.id);
    if (widgetIds.length !== contentIds.length || widgetIds.some((id, idx) => id !== contentIds[idx])) {
      errors.push(
        `DailyLetter.swift alphabet IDs (${widgetIds.join(', ')}) do not match content.letters (${contentIds.join(', ')})`,
      );
    }
  } catch (err) {
    errors.push(`Failed to validate DailyLetter.swift: ${err.message}`);
  }

  // Validate words
  if (words.length === 0) {
    errors.push('Expected at least 1 word in content.words');
  }
  const wordIds = new Set();
  const wordById = new Map();
  for (const word of words) {
    if (!isNonEmptyString(word?.id)) {
      errors.push('Encountered a word with an empty id');
      continue;
    }
    if (wordIds.has(word.id)) {
      errors.push(`Duplicate word id: ${word.id}`);
    }
    wordIds.add(word.id);
    wordById.set(word.id, word);

    for (const field of ['hebrew', 'hebrewUnpointed', 'transliteration', 'meaningZh']) {
      if (!isNonEmptyString(word[field])) {
        errors.push(`Word "${word.id}" is missing required field "${field}"`);
      }
    }
    if (!Object.prototype.hasOwnProperty.call(wordCategories, word.category)) {
      errors.push(`Word "${word.id}" has unknown category "${word.category}"`);
    }
    if (!wordTopics.has(word.topic)) {
      errors.push(`Word "${word.id}" has unknown topic "${word.topic}"`);
    }
    if (!['common', 'regular', 'extended'].includes(word.frequency)) {
      errors.push(`Word "${word.id}" has unknown frequency "${word.frequency}"`);
    }
    if (!['beginner', 'intermediate', 'advanced'].includes(word.difficulty)) {
      errors.push(`Word "${word.id}" has unknown difficulty "${word.difficulty}"`);
    }
    if (isNonEmptyString(word.hebrew) && !audioNfc.has(word.hebrew.normalize('NFC'))) {
      errors.push(`Word "${word.id}" (${word.hebrew}) is missing an entry in audioManifest`);
    }
  }
  for (const [oldID, currentID] of Object.entries(content?.retiredWordIds ?? {})) {
    if (wordIds.has(oldID) || !wordIds.has(currentID)) {
      errors.push(`Invalid retired word ID mapping: "${oldID}" to "${currentID}"`);
    }
  }

  // Validate phrases
  if (phrases.length === 0) {
    errors.push('Expected at least 1 phrase in content.phrases');
  }
  const phraseIds = new Set();
  for (const phrase of phrases) {
    if (!isNonEmptyString(phrase?.id)) {
      errors.push('Encountered a phrase with an empty id');
      continue;
    }
    if (phraseIds.has(phrase.id)) {
      errors.push(`Duplicate phrase id: ${phrase.id}`);
    }
    phraseIds.add(phrase.id);
    for (const field of ['hebrewUnpointed', 'transliteration', 'meaningZh']) {
      if (!isNonEmptyString(phrase[field])) errors.push(`Phrase "${phrase.id}" is missing ${field}`);
    }
    if (!Object.prototype.hasOwnProperty.call(phraseCategories, phrase.scenario)) {
      errors.push(`Phrase "${phrase.id}" has unknown scenario "${phrase.scenario}"`);
    }
    if (!isNonEmptyString(phrase.hebrew) || !audioNfc.has(phrase.hebrew.normalize('NFC'))) {
      errors.push(`Phrase "${phrase.id}" (${phrase.hebrew}) is missing an entry in audioManifest`);
    }
  }

  // Validate readings
  if (readings.length === 0) {
    errors.push('Expected at least 1 reading in content.readings');
  }
  const readingIds = new Set();
  let totalSentences = 0;
  for (const reading of readings) {
    if (!isNonEmptyString(reading?.id)) {
      errors.push('Encountered a reading with an empty id');
      continue;
    }
    if (readingIds.has(reading.id)) {
      errors.push(`Duplicate reading id: ${reading.id}`);
    }
    readingIds.add(reading.id);
    if (!Object.prototype.hasOwnProperty.call(readingCategories, reading.category)) {
      errors.push(`Reading "${reading.id}" has unknown category "${reading.category}"`);
    }
    const sentences = Array.isArray(reading.sentences) ? reading.sentences : [];
    if (sentences.length < 1) {
      errors.push(`Reading "${reading.id}" has no sentences`);
    }
    for (const [idx, sentence] of sentences.entries()) {
      totalSentences += 1;
      for (const field of ['unpointed', 'transliteration', 'chinese']) {
        if (!isNonEmptyString(sentence?.[field])) {
          errors.push(`Reading "${reading.id}" sentence #${idx + 1} is missing ${field}`);
        }
      }
      if (!isNonEmptyString(sentence?.hebrew) || !audioNfc.has(sentence.hebrew.normalize('NFC'))) {
        errors.push(`Reading "${reading.id}" sentence #${idx + 1} is missing an entry in audioManifest`);
      }
      if (reading.category === 'classic' && !CLASSIC_AUDIO_STYLES.has(sentence?.audio?.style)) {
        errors.push(`Reading "${reading.id}" sentence #${idx + 1} is missing a valid audio style`);
      }
    }
    const q = reading.question;
    const choicesLen = Array.isArray(q?.choices) ? q.choices.length : 0;
    if (!isNonEmptyString(q?.prompt) || choicesLen !== 3 || !q.choices.every(isNonEmptyString)
        || new Set(q.choices.map((choice) => choice.trim())).size !== 3) {
      errors.push(`Reading "${reading.id}" requires a prompt and three distinct nonempty choices`);
    }
    if (!q || !Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= choicesLen) {
      errors.push(`Reading "${reading.id}" has invalid question.correctIndex (${q?.correctIndex}) for ${choicesLen} choices`);
    }
  }

  // Validate inflections
  for (const wordId of Object.keys(inflections)) {
    if (!wordIds.has(wordId)) {
      errors.push(`Inflection entry "${wordId}" does not reference a known word id`);
    }
  }

  // Validate grammar affixes & binyanim
  if (grammarAffixes.length === 0) {
    errors.push('Expected at least 1 grammar affix item');
  }
  const affixIds = new Set();
  for (const affix of grammarAffixes) {
    if (!isNonEmptyString(affix?.id)) {
      errors.push('Encountered a grammar affix with an empty id');
      continue;
    }
    if (affixIds.has(affix.id)) {
      errors.push(`Duplicate grammar affix id: ${affix.id}`);
    }
    affixIds.add(affix.id);
    for (const example of affix.examples ?? []) {
      if (example.wordId && !wordIds.has(example.wordId)) {
        errors.push(`Grammar affix "${affix.id}" references unknown wordId "${example.wordId}"`);
      }
    }
  }

  if (grammarBinyanim.length === 0) {
    errors.push('Expected at least 1 grammar binyan item');
  }
  const binyanIds = new Set();
  for (const binyan of grammarBinyanim) {
    if (!isNonEmptyString(binyan?.id)) {
      errors.push('Encountered a grammar binyan with an empty id');
      continue;
    }
    if (binyanIds.has(binyan.id)) {
      errors.push(`Duplicate grammar binyan id: ${binyan.id}`);
    }
    binyanIds.add(binyan.id);
    for (const wordId of binyan.exampleWordIds ?? []) {
      if (!wordIds.has(wordId)) {
        errors.push(`Grammar binyan "${binyan.id}" references unknown wordId "${wordId}"`);
      }
    }
  }

  // Validate minimal pairs
  if (minimalPairs.length === 0) {
    errors.push('Expected at least 1 minimal pair item');
  }
  const minimalPairIds = new Set();
  for (const pair of minimalPairs) {
    if (!isNonEmptyString(pair?.id)) {
      errors.push('Encountered a minimal pair with an empty id');
      continue;
    }
    if (minimalPairIds.has(pair.id)) {
      errors.push(`Duplicate minimal pair id: ${pair.id}`);
    }
    minimalPairIds.add(pair.id);
    if (pair.firstWordId === pair.secondWordId) {
      errors.push(`Minimal pair "${pair.id}" uses identical wordId "${pair.firstWordId}"`);
    }
    const w1 = wordById.get(pair.firstWordId);
    const w2 = wordById.get(pair.secondWordId);
    if (!w1) errors.push(`Minimal pair "${pair.id}" references unknown firstWordId "${pair.firstWordId}"`);
    if (!w2) errors.push(`Minimal pair "${pair.id}" references unknown secondWordId "${pair.secondWordId}"`);
    if (w1 && w2) {
      if (w1.ipa === w2.ipa) {
        errors.push(`Minimal pair "${pair.id}" (${w1.id} / ${w2.id}) shares identical IPA "${w1.ipa}"`);
      }
      if (!audioNfc.has(w1.hebrew.normalize('NFC'))) {
        errors.push(`Minimal pair "${pair.id}" firstWord "${w1.id}" is missing audio`);
      }
      if (!audioNfc.has(w2.hebrew.normalize('NFC'))) {
        errors.push(`Minimal pair "${pair.id}" secondWord "${w2.id}" is missing audio`);
      }
    }
  }

  // Validate learning path
  if (learningPath.length === 0) {
    errors.push('Expected at least 1 learning path stage');
  }
  const pathIds = new Set();
  const coveredLetters = new Set();
  let lastStageNumber = 0;
  for (const stage of learningPath) {
    if (!isNonEmptyString(stage?.id)) {
      errors.push('Encountered a learning path stage with an empty id');
      continue;
    }
    if (pathIds.has(stage.id)) {
      errors.push(`Duplicate learning path stage id: ${stage.id}`);
    }
    pathIds.add(stage.id);
    if (!Number.isInteger(stage.stage) || stage.stage <= lastStageNumber) {
      errors.push(`Learning path stage "${stage.id}" has non-increasing stage number ${stage.stage}`);
    }
    lastStageNumber = stage.stage;
    for (const lid of stage.letterIds ?? []) {
      if (!letterIds.has(lid)) {
        errors.push(`Learning path stage "${stage.id}" references unknown letterId "${lid}"`);
      }
      coveredLetters.add(lid);
    }
    for (const wid of stage.wordIds ?? []) {
      if (!wordIds.has(wid)) {
        errors.push(`Learning path stage "${stage.id}" references unknown wordId "${wid}"`);
      }
    }
    if (stage.readingId && !readingIds.has(stage.readingId)) {
      errors.push(`Learning path stage "${stage.id}" references unknown readingId "${stage.readingId}"`);
    }
  }
  if (coveredLetters.size !== letterIds.size) {
    const missingLetters = [...letterIds].filter((id) => !coveredLetters.has(id));
    errors.push(`Learning path does not cover all 22 letters (missing: ${missingLetters.join(', ')})`);
  }

  // Validate CEFR courses
  if (courses.length === 0) {
    errors.push('Expected at least 1 course stage in content.courses');
  }
  const courseIds = new Set();
  const unitIds = new Set();
  const lessonIds = new Set();
  const advancedSceneCounts = new Map([['B1', 3], ['B2', 5], ['C1', 5], ['C2', 5]]);
  const niqqud = /[\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7]/;
  function checkCourseCards(cards, owner) {
    for (const card of cards) {
      if (!isNonEmptyString(card?.title) || !isNonEmptyString(card?.text)) {
        errors.push(`${owner} has an incomplete practice card`);
      }
    }
  }

  function checkDialogue(lines, label) {
    if (lines.length < 2) errors.push(`${label} must have at least 2 dialogue lines`);
    if (!lines.some(line => line?.isLearner === true)) {
      errors.push(`${label} must have at least 1 learner dialogue line`);
    }
    for (const [index, line] of lines.entries()) {
      if (!['speaker', 'hebrew', 'unpointed', 'meaningZh'].every(field => isNonEmptyString(line?.[field]))) {
        errors.push(`${label} line #${index + 1} is incomplete`);
      }
      if (niqqud.test(line?.unpointed ?? '')) {
        errors.push(`${label} line #${index + 1} unpointed still has niqqud`);
      }
    }
  }

  let totalCourseUnits = 0;
  let totalCourseLessons = 0;
  for (const course of courses) {
    if (!isNonEmptyString(course?.id)) {
      errors.push('Encountered a course with an empty id');
      continue;
    }
    if (courseIds.has(course.id)) {
      errors.push(`Duplicate course id: ${course.id}`);
    }
    courseIds.add(course.id);
    for (const field of ['code', 'title', 'shortTitle', 'subtitle', 'entryRequirement', 'exitTask', 'literacyNote']) {
      if (!isNonEmptyString(course[field])) {
        errors.push(`Course "${course.id}" is missing required field "${field}"`);
      }
    }
    const units = Array.isArray(course.units) ? course.units : [];
    if (units.length === 0) {
      errors.push(`Course "${course.id}" has no units`);
    }
    const sceneCount = advancedSceneCounts.get(course.code);
    if (sceneCount) {
      if (!course.capstonePractice?.length) errors.push(`Course "${course.id}" has no capstone practice`);
      checkCourseCards(course.capstonePractice ?? [], `Course "${course.id}" capstone`);
    }
    let lastUnitNum = 0;
    let lastLessonNum = 0;
    for (const unit of units) {
      totalCourseUnits += 1;
      if (!isNonEmptyString(unit?.id)) {
        errors.push(`Course "${course.id}" contains a unit with an empty id`);
        continue;
      }
      if (unitIds.has(unit.id)) {
        errors.push(`Duplicate course unit id: ${unit.id}`);
      }
      unitIds.add(unit.id);
      if (!Number.isInteger(unit.number) || unit.number <= lastUnitNum) {
        errors.push(`Course unit "${unit.id}" has non-increasing unit number ${unit.number}`);
      }
      lastUnitNum = unit.number;
      for (const field of ['title', 'summary', 'unitTask']) {
        if (!isNonEmptyString(unit[field])) {
          errors.push(`Course unit "${unit.id}" is missing required field "${field}"`);
        }
      }
      if (sceneCount && [unit.materialA, unit.materialB].some(material =>
        !isNonEmptyString(material?.hebrew) || !isNonEmptyString(material?.unpointed)
      )) {
        errors.push(`Course unit "${unit.id}" must have both reading materials`);
      }
      for (const item of unit.coreWords ?? []) {
        if (item.wordId && !wordIds.has(item.wordId)) {
          errors.push(`Course unit "${unit.id}" coreWord references unknown wordId "${item.wordId}"`);
        }
        if (/[\u0591-\u05BD\u05BF\u05C1-\u05C7]/.test(item.unpointed ?? '')) {
          errors.push(`Course unit "${unit.id}" coreWord "${item.hebrew}" still has niqqud in unpointed "${item.unpointed}"`);
        }
        if (/[\u0590-\u05FF]/.test(item.transliteration ?? '')) {
          errors.push(`Course unit "${unit.id}" coreWord "${item.hebrew}" has Hebrew text inside transliteration "${item.transliteration}"`);
        }
        if ((course.id === 'course_pre_a1' || course.id === 'course_a1' || course.id === 'course_a2') && !isNonEmptyString(item.transliteration)) {
          errors.push(`Course unit "${unit.id}" coreWord "${item.hebrew}" is missing Latin transliteration`);
        }
      }
      const lessons = Array.isArray(unit.lessons) ? unit.lessons : [];
      if (lessons.length === 0) {
        errors.push(`Course unit "${unit.id}" has no lessons`);
      }
      for (const lesson of lessons) {
        totalCourseLessons += 1;
        if (!isNonEmptyString(lesson?.id)) {
          errors.push(`Course unit "${unit.id}" contains a lesson with an empty id`);
          continue;
        }
        if (lessonIds.has(lesson.id)) {
          errors.push(`Duplicate course lesson id: ${lesson.id}`);
        }
        lessonIds.add(lesson.id);
        if (!Number.isInteger(lesson.number) || lesson.number <= lastLessonNum) {
          errors.push(`Course lesson "${lesson.id}" has non-increasing lesson number ${lesson.number}`);
        }
        lastLessonNum = lesson.number;
        for (const field of ['title', 'tag', 'scenario', 'speakingFocus', 'listenQuestion', 'grammarNote', 'challengePrompt', 'transferTask', 'transferReference']) {
          if (!isNonEmptyString(lesson[field])) {
            errors.push(`Course lesson "${lesson.id}" is missing required field "${field}"`);
          }
        }
        for (const listName of ['activeVocab', 'receptiveVocab', 'recycledVocab']) {
          for (const item of lesson[listName] ?? []) {
            if (!isNonEmptyString(item?.hebrew) || !isNonEmptyString(item?.unpointed) || !isNonEmptyString(item?.meaningZh)) {
              errors.push(`Course lesson "${lesson.id}" ${listName} has incomplete item`);
            }
            if ((course.id === 'course_pre_a1' || course.id === 'course_a1' || course.id === 'course_a2') && !isNonEmptyString(item?.transliteration)) {
              errors.push(`Course lesson "${lesson.id}" ${listName} item "${item?.hebrew}" is missing Latin transliteration`);
            }
            if (item.wordId && !wordIds.has(item.wordId)) {
              errors.push(`Course lesson "${lesson.id}" ${listName} references unknown wordId "${item.wordId}"`);
            }
          }
        }
        const lessonLabel = `Course lesson "${lesson.id}"`;
        const dialogues = [{ label: `${lessonLabel} dialogue`, lines: lesson.dialogue ?? [] }];
        for (const key of ['variantDialogue', 'thirdDialogue']) {
          const lines = lesson[key];
          if (!Array.isArray(lines) || lines.length === 0) continue;
          if (!isNonEmptyString(lesson[`${key}Title`])) {
            errors.push(`${lessonLabel} has ${key} without ${key}Title`);
          }
          dialogues.push({ label: `${lessonLabel} ${key}`, lines });
        }
        for (const [index, dialogue] of (lesson.additionalDialogues ?? []).entries()) {
          const label = `${lessonLabel} additional dialogue #${index + 1}`;
          if (!isNonEmptyString(dialogue?.title)) errors.push(`${label} is missing a title`);
          dialogues.push({ label, lines: dialogue?.lines ?? [] });
        }
        for (const { label, lines } of dialogues) {
          checkDialogue(lines, label);
        }
        if (sceneCount && (dialogues.length !== sceneCount || !isNonEmptyString(lesson.dialogueTitle))) {
          errors.push(`${lessonLabel} must have ${sceneCount} titled dialogues`);
        }
        const practices = lesson.dialoguePractice;
        if ((sceneCount || practices) && practices?.length !== dialogues.length) {
          errors.push(`${lessonLabel} must have one practice entry per dialogue`);
        }
        for (const [index, practice] of (practices ?? []).entries()) {
          const dialogue = dialogues[index];
          if (!dialogue) break;
          checkCourseCards(practice?.cards ?? [], dialogue.label);
          if (practice?.cue) {
            const { afterLineCount, prompt } = practice.cue;
            if (!isNonEmptyString(prompt) || !Number.isInteger(afterLineCount) ||
                afterLineCount < 0 || afterLineCount >= dialogue.lines.length) {
              errors.push(`${dialogue.label} has an invalid speaking cue`);
            }
          }
        }
        const listening = lesson.listening;
        if ((course.code === 'C2' || listening) &&
            (!isNonEmptyString(listening?.title) || !listening?.paragraphs?.length ||
            listening.paragraphs.some(paragraph => !/\p{Script=Hebrew}/u.test(paragraph)))) {
          errors.push(`${lessonLabel} has an invalid listening passage`);
        }
        checkCourseCards(lesson.practiceCards ?? [], lessonLabel);
        const options = Array.isArray(lesson.challengeOptions) ? lesson.challengeOptions : [];
        if (options.length < 2) {
          errors.push(`Course lesson "${lesson.id}" must have at least 2 challenge options`);
        }
        const correctCount = options.filter((opt) => opt?.isCorrect === true).length;
        if (correctCount !== 1) {
          errors.push(`Course lesson "${lesson.id}" must have exactly 1 correct challenge option (found ${correctCount})`);
        }
      }
    }
  }

  // Validate referenced recording files and static assets on disk
  await Promise.all([
    ...[...uniqueRecordings].map((relPath) =>
      ensureNonEmptyFile(new URL(`public/${relPath}`, rootUrl), `Recording public/${relPath}`, errors),
    ),
    ensureNonEmptyFile(new URL('public/audio/CREDITS.md', rootUrl), 'public/audio/CREDITS.md', errors),
    ensureNonEmptyFile(new URL('build/fonts/GveretLevin-Regular.ttf', rootUrl), 'build/fonts/GveretLevin-Regular.ttf', errors),
    ensureNonEmptyFile(new URL('build/fonts/GveretLevin-OFL.txt', rootUrl), 'build/fonts/GveretLevin-OFL.txt', errors),
  ]);

  if (errors.length > 0) {
    throw new Error(`Study content validation failed (${errors.length} issue(s)):\n- ${errors.join('\n- ')}`);
  }

  return {
    letters: letters.length,
    words: words.length,
    phrases: phrases.length,
    readings: readings.length,
    sentences: totalSentences,
    recordings: uniqueRecordings.size,
    courses: courses.length,
    courseUnits: totalCourseUnits,
    courseLessons: totalCourseLessons,
  };
}
