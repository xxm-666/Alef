import { readdir, readFile } from 'node:fs/promises';

export const SUPPORTED_CONTENT_LOCALES = ['en'];

const ALLOWED_SECTIONS = new Set([
  'letters',
  'words',
  'wordCategories',
  'wordTopics',
  'phrases',
  'phraseCategories',
  'readings',
  'readingCategories',
  'niqqud',
  'vowels',
  'confusables',
  'minimalPairs',
  'inflections',
  'grammarAffixes',
  'grammarBinyanim',
  'learningPath',
  'displayPresets',
  'courses',
]);

export async function loadLocaleOverlay(rootUrl, locale) {
  const dirUrl = new URL(`src/data/locales/${locale}/`, rootUrl);
  let entries;
  try {
    entries = await readdir(dirUrl, { withFileTypes: true });
  } catch (error) {
    if (error && error.code === 'ENOENT') return null;
    throw error;
  }

  const jsonFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .sort((a, b) => (a === 'overlay.json' ? -1 : b === 'overlay.json' ? 1 : a.localeCompare(b)));

  if (jsonFiles.length === 0) return null;

  const merged = {};
  for (const name of jsonFiles) {
    const raw = await readFile(new URL(name, dirUrl), 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(`Locale overlay file "${locale}/${name}" must be a JSON object.`);
    }
    for (const [section, value] of Object.entries(parsed)) {
      if (section === '$schema' || section === '_meta') continue;
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        merged[section] = { ...(merged[section] || {}), ...value };
      } else {
        merged[section] = value;
      }
    }
  }

  // Optional per-stage course string maps in src/data/locales/<locale>/courses/<stageId>.json
  const coursesSubdir = new URL('courses/', dirUrl);
  try {
    const courseEntries = await readdir(coursesSubdir, { withFileTypes: true });
    const courseFiles = courseEntries
      .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
      .map((entry) => entry.name)
      .sort();
    if (courseFiles.length > 0) {
      merged._courseStrings = {};
      for (const name of courseFiles) {
        const stageId = name.slice(0, -'.json'.length);
        const raw = await readFile(new URL(name, coursesSubdir), 'utf8');
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error(`Course locale file "${locale}/courses/${name}" must be a JSON object.`);
        }
        merged._courseStrings[stageId] = parsed.strings && typeof parsed.strings === 'object' ? parsed.strings : parsed;
      }
    }
  } catch (error) {
    if (!(error && error.code === 'ENOENT')) throw error;
  }

  return merged;
}

function indexIds(items, key = 'id') {
  return new Set((Array.isArray(items) ? items : []).map((item) => item[key]).filter(Boolean));
}

export function validateLocaleOverlay(content, overlay, locale, { requireComplete = false } = {}) {
  const errors = [];
  const stats = {};

  if (requireComplete) {
    for (const requiredSection of ['letters', 'words', 'wordCategories', 'wordTopics', 'phrases', 'phraseCategories', 'readings', 'readingCategories']) {
      if (!overlay[requiredSection] || typeof overlay[requiredSection] !== 'object') {
        errors.push(`[${locale}] Missing required overlay section "${requiredSection}".`);
      }
    }
  }

  for (const section of Object.keys(overlay)) {
    if (section === '$schema' || section === '_meta') continue;
    if (section === '_courseStrings') {
      const validCourseIds = indexIds(content.courses);
      for (const [stageId, strMap] of Object.entries(overlay._courseStrings || {})) {
        if (!validCourseIds.has(stageId)) {
          errors.push(`[${locale}] _courseStrings contains unknown course stage "${stageId}".`);
          continue;
        }
        if (!strMap || typeof strMap !== 'object' || Array.isArray(strMap)) {
          errors.push(`[${locale}] _courseStrings["${stageId}"] must be a key-value map.`);
          continue;
        }
        for (const [k, v] of Object.entries(strMap)) {
          if (typeof v !== 'string' || !v.trim()) {
            errors.push(`[${locale}] _courseStrings["${stageId}"]["${k.slice(0, 40)}"] must be a non-empty string.`);
          }
        }
      }
      continue;
    }
    if (!ALLOWED_SECTIONS.has(section)) {
      errors.push(`[${locale}] Unknown overlay section "${section}".`);
      continue;
    }
    const entries = overlay[section];
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) {
      errors.push(`[${locale}] Section "${section}" must be a key-value map.`);
      continue;
    }

    let validIds;
    if (section === 'wordCategories') validIds = new Set(Object.keys(content.wordCategories || {}));
    else if (section === 'phraseCategories') validIds = new Set(Object.keys(content.phraseCategories || {}));
    else if (section === 'readingCategories') validIds = new Set(Object.keys(content.readingCategories || {}));
    else if (section === 'inflections') validIds = new Set(Object.keys(content.inflections || {}));
    else validIds = indexIds(content[section]);

    const keys = Object.keys(entries);
    for (const id of keys) {
      if (!validIds.has(id)) {
        errors.push(`[${locale}] Section "${section}" contains unknown id "${id}".`);
      }
      const value = entries[id];
      if (section === 'readingCategories') {
        if (typeof value !== 'string' || !value.trim()) {
          errors.push(`[${locale}] readingCategories["${id}"] must be a non-empty string.`);
        }
      } else if (!value || typeof value !== 'object' || Array.isArray(value)) {
        errors.push(`[${locale}] ${section}["${id}"] must be an object.`);
      }
    }

    if (requireComplete && section !== 'inflections') {
      const present = new Set(keys);
      for (const id of validIds) {
        if (!present.has(id)) {
          errors.push(`[${locale}] Section "${section}" is missing translation for id "${id}".`);
        }
      }
    }

    stats[section] = { translated: keys.length, total: validIds.size };
  }

  if (errors.length > 0) {
    throw new Error(`Invalid locale overlay (${locale}):\n- ${errors.join('\n- ')}`);
  }

  return stats;
}

function mergeSentence(base, patch) {
  if (!base || !patch || typeof patch !== 'object') return base;
  return { ...base, ...patch };
}

function mergeArrayById(items, patchMap, key = 'id', customMerge = null) {
  if (!Array.isArray(items) || !patchMap) return items;
  return items.map((item) => {
    const patch = patchMap[String(item[key])];
    if (!patch) return item;
    return customMerge ? customMerge(item, patch) : { ...item, ...patch };
  });
}

function mergeCategoryMap(map, patchMap) {
  if (!map || !patchMap) return map;
  const result = { ...map };
  for (const [key, patch] of Object.entries(patchMap)) {
    if (result[key] && patch && typeof patch === 'object') {
      result[key] = { ...result[key], ...patch };
    }
  }
  return result;
}

function mergeStrokeList(baseList, patchLabels) {
  if (!Array.isArray(baseList) || !Array.isArray(patchLabels)) return baseList;
  return baseList.map((stroke, idx) => {
    const patch = patchLabels[idx];
    if (!patch) return stroke;
    if (typeof patch === 'string') return { ...stroke, label: patch };
    return { ...stroke, ...patch };
  });
}

function mergeStrokeGuide(base, patch) {
  if (!base || !patch || typeof patch !== 'object') return base;
  const {
    blockStrokes,
    cursiveStrokes,
    sofitBlockStrokes,
    sofitCursiveStrokes,
    cursiveMarks,
    ...rest
  } = patch;
  return {
    ...base,
    ...rest,
    ...(blockStrokes ? { blockStrokes: mergeStrokeList(base.blockStrokes, blockStrokes) } : {}),
    ...(cursiveStrokes ? { cursiveStrokes: mergeStrokeList(base.cursiveStrokes, cursiveStrokes) } : {}),
    ...(sofitBlockStrokes ? { sofitBlockStrokes: mergeStrokeList(base.sofitBlockStrokes, sofitBlockStrokes) } : {}),
    ...(sofitCursiveStrokes ? { sofitCursiveStrokes: mergeStrokeList(base.sofitCursiveStrokes, sofitCursiveStrokes) } : {}),
    ...(Array.isArray(cursiveMarks) && Array.isArray(base.cursiveMarks)
      ? {
          cursiveMarks: base.cursiveMarks.map((mark, idx) => {
            const mp = cursiveMarks[idx];
            if (!mp) return mark;
            const { stroke, ...mRest } = mp;
            return {
              ...mark,
              ...mRest,
              ...(stroke && mark.stroke ? { stroke: { ...mark.stroke, ...stroke } } : {}),
            };
          }),
        }
      : {}),
  };
}

function mergeInflections(baseMap, patchMap) {
  if (!baseMap || !patchMap) return baseMap;
  const result = { ...baseMap };
  for (const [id, patch] of Object.entries(patchMap)) {
    if (!result[id] || !patch || typeof patch !== 'object') continue;
    const entry = { ...result[id] };
    for (const [formKey, formPatch] of Object.entries(patch)) {
      if (entry[formKey] && typeof entry[formKey] === 'object' && formPatch && typeof formPatch === 'object') {
        entry[formKey] = { ...entry[formKey], ...formPatch };
      } else {
        entry[formKey] = formPatch;
      }
    }
    result[id] = entry;
  }
  return result;
}

const COURSE_PRESERVE_KEYS = new Set([
  'id',
  'code',
  'hebrew',
  'hebrewUnpointed',
  'unpointed',
  'transliteration',
  'ipa',
  'wordId',
  'wordIds',
  'audioKey',
]);

function applyCourseStringMap(node, strMap, keyName = '') {
  if (!strMap) return node;
  if (typeof node === 'string') {
    if (COURSE_PRESERVE_KEYS.has(keyName)) return node;
    return Object.prototype.hasOwnProperty.call(strMap, node) ? strMap[node] : node;
  }
  if (Array.isArray(node)) {
    return node.map((item) => applyCourseStringMap(item, strMap, keyName));
  }
  if (node && typeof node === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = applyCourseStringMap(v, strMap, k);
    }
    return out;
  }
  return node;
}

export function applyLocaleOverlay(content, overlay) {
  if (!overlay) return content;

  const localized = {
    ...content,
    letters: mergeArrayById(content.letters, overlay.letters, 'id', (letter, patch) => {
      const { begadkefat, sofitInfo, examples, strokeGuide, ...rest } = patch;
      return {
        ...letter,
        ...rest,
        ...(begadkefat && letter.begadkefat
          ? {
              begadkefat: {
                ...letter.begadkefat,
                ...begadkefat,
                ...(begadkefat.withDagesh && letter.begadkefat.withDagesh
                  ? { withDagesh: { ...letter.begadkefat.withDagesh, ...begadkefat.withDagesh } }
                  : {}),
                ...(begadkefat.withoutDagesh && letter.begadkefat.withoutDagesh
                  ? { withoutDagesh: { ...letter.begadkefat.withoutDagesh, ...begadkefat.withoutDagesh } }
                  : {}),
              },
            }
          : {}),
        ...(sofitInfo && letter.sofitInfo
          ? {
              sofitInfo: {
                ...letter.sofitInfo,
                ...sofitInfo,
                ...(sofitInfo.exampleWord && letter.sofitInfo.exampleWord
                  ? { exampleWord: { ...letter.sofitInfo.exampleWord, ...sofitInfo.exampleWord } }
                  : {}),
              },
            }
          : {}),
        ...(strokeGuide && letter.strokeGuide
          ? { strokeGuide: mergeStrokeGuide(letter.strokeGuide, strokeGuide) }
          : {}),
        ...(Array.isArray(examples) && Array.isArray(letter.examples)
          ? {
              examples: letter.examples.map((ex, idx) => (examples[idx] ? { ...ex, ...examples[idx] } : ex)),
            }
          : {}),
      };
    }),
    words: mergeArrayById(content.words, overlay.words, 'id', (word, patch) => {
      const { sentence, ...rest } = patch;
      return {
        ...word,
        ...rest,
        ...(sentence && word.sentence ? { sentence: mergeSentence(word.sentence, sentence) } : {}),
      };
    }),
    wordCategories: mergeCategoryMap(content.wordCategories, overlay.wordCategories),
    wordTopics: mergeArrayById(content.wordTopics, overlay.wordTopics),
    phrases: mergeArrayById(content.phrases, overlay.phrases),
    phraseCategories: mergeCategoryMap(content.phraseCategories, overlay.phraseCategories),
    readings: mergeArrayById(content.readings, overlay.readings, 'id', (reading, patch) => {
      const { sentences, question, glosses, ...rest } = patch;
      return {
        ...reading,
        ...rest,
        ...(Array.isArray(sentences)
          ? {
              sentences: reading.sentences.map((s, idx) =>
                sentences[idx] ? { ...s, ...sentences[idx] } : s,
              ),
            }
          : {}),
        ...(glosses && reading.glosses ? { glosses: { ...reading.glosses, ...glosses } } : {}),
        ...(question && reading.question ? { question: { ...reading.question, ...question } } : {}),
      };
    }),
    readingCategories: overlay.readingCategories
      ? { ...content.readingCategories, ...overlay.readingCategories }
      : content.readingCategories,
    niqqud: mergeArrayById(content.niqqud, overlay.niqqud),
    vowels: mergeArrayById(content.vowels, overlay.vowels),
    confusables: mergeArrayById(content.confusables, overlay.confusables),
    minimalPairs: mergeArrayById(content.minimalPairs, overlay.minimalPairs),
    inflections: mergeInflections(content.inflections, overlay.inflections),
    grammarAffixes: mergeArrayById(content.grammarAffixes, overlay.grammarAffixes, 'id', (affix, patch) => {
      const { examples, ...rest } = patch;
      return {
        ...affix,
        ...rest,
        ...(Array.isArray(examples) && Array.isArray(affix.examples)
          ? {
              examples: affix.examples.map((ex, idx) => (examples[idx] ? { ...ex, ...examples[idx] } : ex)),
            }
          : {}),
      };
    }),
    grammarBinyanim: mergeArrayById(content.grammarBinyanim, overlay.grammarBinyanim),
    learningPath: mergeArrayById(content.learningPath, overlay.learningPath, 'id'),
    displayPresets: mergeArrayById(content.displayPresets, overlay.displayPresets),
    courses: mergeArrayById(content.courses, overlay.courses, 'id', (stage, patch) => {
      const mergedStage = { ...stage, ...patch };
      const strMap = overlay._courseStrings?.[stage.id];
      return strMap ? applyCourseStringMap(mergedStage, strMap) : mergedStage;
    }),
  };

  if (overlay._courseStrings && (!overlay.courses || Object.keys(overlay.courses).length === 0)) {
    localized.courses = (localized.courses || []).map((stage) => {
      const strMap = overlay._courseStrings?.[stage.id];
      return strMap ? applyCourseStringMap(stage, strMap) : stage;
    });
  }

  return localized;
}
