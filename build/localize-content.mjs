import { readFile } from 'node:fs/promises';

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
  'grammarAffixes',
  'grammarBinyanim',
  'learningPath',
  'displayPresets',
  'courses',
]);

export async function loadLocaleOverlay(rootUrl, locale) {
  const overlayUrl = new URL(`src/data/locales/${locale}/overlay.json`, rootUrl);
  try {
    const raw = await readFile(overlayUrl, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(`Locale overlay for "${locale}" must be a JSON object.`);
    }
    return parsed;
  } catch (error) {
    if (error && error.code === 'ENOENT') return null;
    throw error;
  }
}

function indexIds(items, key = 'id') {
  return new Set((Array.isArray(items) ? items : []).map((item) => item[key]).filter(Boolean));
}

export function validateLocaleOverlay(content, overlay, locale) {
  const errors = [];
  const stats = {};

  for (const section of Object.keys(overlay)) {
    if (section === '$schema' || section === '_meta') continue;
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
    else if (section === 'learningPath') validIds = new Set((content.learningPath || []).map((s) => String(s.stage)));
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

export function applyLocaleOverlay(content, overlay) {
  if (!overlay) return content;

  const localized = {
    ...content,
    letters: mergeArrayById(content.letters, overlay.letters),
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
      const { sentences, question, ...rest } = patch;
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
        ...(question && reading.question ? { question: { ...reading.question, ...question } } : {}),
      };
    }),
    readingCategories: overlay.readingCategories
      ? { ...content.readingCategories, ...overlay.readingCategories }
      : content.readingCategories,
    niqqud: mergeArrayById(content.niqqud, overlay.niqqud),
    grammarAffixes: mergeArrayById(content.grammarAffixes, overlay.grammarAffixes),
    grammarBinyanim: mergeArrayById(content.grammarBinyanim, overlay.grammarBinyanim),
    learningPath: mergeArrayById(content.learningPath, overlay.learningPath, 'stage'),
    displayPresets: mergeArrayById(content.displayPresets, overlay.displayPresets),
    courses: mergeArrayById(content.courses, overlay.courses),
  };

  return localized;
}
