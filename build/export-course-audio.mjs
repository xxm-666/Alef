import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { loadStudyContent, validateStudyContent } from './validate-content.mjs';

const root = new URL('../', import.meta.url);
const maxPackBytes = 128 * 1024 * 1024;
const maxManifestBytes = 1024 * 1024;
const keyFor = (text) => text.trim().normalize('NFC');
const sha256 = (data) => createHash('sha256').update(data).digest('hex');

const topicPackCategories = {
  'pack-featured-topics': new Set(['news', 'tech', 'colloquial', 'health', 'business']),
  'pack-core-topics': new Set(['greetings', 'daily', 'verbs', 'adjectives', 'work', 'city',
    'time', 'nature', 'family', 'body', 'biblical']),
};

export function topicWordAudioTexts(words, inflections = {}) {
  return new Map(Object.entries(topicPackCategories).map(([packID, categories]) => [packID,
    wordAudioTexts(words.filter(word => categories.has(word.category)), inflections),
  ]));
}

function wordAudioTexts(words, inflections) {
  return new Set(words.flatMap(({ id, hebrew, sentence }) => [
    hebrew, ...(sentence?.hebrew ? [sentence.hebrew] : []),
    ...Object.values(inflections[id] ?? {}).flatMap(form => form?.hebrew ?? []),
  ]).map(keyFor));
}

export function vocabularyAudioTexts(content) {
  const { words, inflections } = content;
  const packs = topicWordAudioTexts(words, inflections);
  packs.set('pack-top1000', wordAudioTexts(words.filter(word => word.frequencyRank <= 1000), inflections));
  packs.set('pack-top1001-2000', wordAudioTexts(words.filter(word => word.frequencyRank > 1000 && word.frequencyRank <= 2000), inflections));
  packs.set('pack-top2001-plus', wordAudioTexts(words.filter(word => (word.frequencyRank ?? Infinity) > 2000), inflections));
  packs.set('pack-top2000', wordAudioTexts(words.filter(word => word.frequencyRank <= 2000), inflections));
  packs.set('pack-common', wordAudioTexts(words.filter(word => word.frequency === 'common'), inflections));

  const localKeys = introductoryAudioTexts(content);
  const recorded = new Map(Object.entries(content.audio).map(([text, path]) => [keyFor(text), path]));
  const localFiles = new Set([...localKeys].map(key => recorded.get(key)).filter(Boolean));
  for (const keys of packs.values()) {
    for (const key of keys) {
      if (localKeys.has(key) || localFiles.has(recorded.get(key))) keys.delete(key);
    }
  }
  return packs;
}

export function libraryAudioTexts(content) {
  const { phrases, readings } = content;
  const packs = vocabularyAudioTexts(content);
  const localKeys = introductoryAudioTexts(content);
  const recorded = new Map(Object.entries(content.audio).map(([text, path]) => [keyFor(text), path]));
  const localFiles = new Set([...localKeys].map(key => recorded.get(key)).filter(Boolean));
  const filterNonStarter = (items) => new Set(
    items.map(keyFor).filter(key => !localKeys.has(key) && !localFiles.has(recorded.get(key))),
  );
  packs.set('pack-phrases', filterNonStarter(phrases.map(phrase => phrase.hebrew)));
  packs.set('pack-readings', filterNonStarter(readings.flatMap(reading => reading.sentences.map(sentence => sentence.hebrew))));
  return packs;
}

function introductoryAudioTexts(content) {
  const beginnerIDs = new Set(content.learningPath.flatMap(stage => stage.wordIds));
  for (const { firstWordId, secondWordId } of content.minimalPairs) {
    beginnerIDs.add(firstWordId);
    beginnerIDs.add(secondWordId);
  }
  const keys = wordAudioTexts(content.words.filter(word => word.difficulty === 'beginner' || beginnerIDs.has(word.id)),
    content.inflections);
  for (const letter of content.letters ?? []) {
    keys.add(keyFor(letter.nameHebrew));
    for (const example of letter.examples) keys.add(keyFor(example.hebrew));
    if (letter.sofitInfo?.nameHebrew) keys.add(keyFor(letter.sofitInfo.nameHebrew));
    if (letter.sofitInfo?.exampleWord) keys.add(keyFor(letter.sofitInfo.exampleWord.hebrew));
  }
  for (const point of content.niqqud ?? []) {
    keys.add(keyFor(point.nameHebrew));
    keys.add(keyFor(point.sample));
  }
  const beginnerReadings = new Set(content.learningPath.map(stage => stage.readingId));
  for (const reading of content.readings.filter(reading => beginnerReadings.has(reading.id))) {
    for (const sentence of reading.sentences) keys.add(keyFor(sentence.hebrew));
  }
  return keys;
}

async function bundledRequiredAudioTexts(content, rootUrl = root) {
  const keys = introductoryAudioTexts(content);
  for (const letter of content.letters ?? []) {
    if (letter.begadkefat) {
      for (const variant of [letter.begadkefat.withDagesh, letter.begadkefat.withoutDagesh]) {
        const glyph = letter.begadkefat.modernPreserved ? variant.glyph : letter.begadkefat.withoutDagesh.glyph;
        const medial = glyph.split(' / ')[0];
        keys.add(keyFor(`${medial}\u05B5`));
      }
    }
  }
  for (const consonant of content.consonants ?? []) {
    for (const vowel of content.vowels ?? []) {
      keys.add(keyFor(`${consonant.glyph}${vowel.mark ?? ''}${vowel.suffix ?? ''}`));
    }
  }
  for (const affix of content.grammarAffixes ?? []) {
    for (const example of affix.examples ?? []) {
      if (example?.hebrew) keys.add(keyFor(example.hebrew));
    }
  }
  for (const ruleExample of ['רוּחַ', 'אָח', 'סְלִיחָה', 'מְדַבֵּר', 'שָׁלוֹם']) {
    keys.add(keyFor(ruleExample));
  }
  try {
    const [comicSrc, rainySrc] = await Promise.all([
      readFile(new URL('ios/App/App/StudyComicView.swift', rootUrl), 'utf8'),
      readFile(new URL('ios/App/App/StudyRainyTransferView.swift', rootUrl), 'utf8'),
    ]);
    const literalFields = /partnerReplyHebrew: "([^"]+)"|partner: ScenarioPartnerPrompt\(\s*hebrew: "([^"]+)"|tapAudioHebrew: "([^"]+)"|ScenarioPopupItem\([^\n]*?hebrew: "([^"]+)"/gu;
    for (const match of comicSrc.matchAll(literalFields)) {
      const text = match.slice(1).find(Boolean);
      if (text) keys.add(keyFor(text));
    }
    const phraseById = new Map((content.phrases ?? []).map(p => [p.id, p.hebrew]));
    for (const src of [comicSrc, rainySrc]) {
      for (const [, id] of src.matchAll(/"(p-[a-z0-9-]+)"/g)) {
        const hebrew = phraseById.get(id);
        if (hebrew) keys.add(keyFor(hebrew));
      }
    }
  } catch {
    // Allow isolated unit tests without Swift source files.
  }
  return keys;
}

async function loadPackRecordings(keys, paths, loaded) {
  const recordings = new Map();
  for (const key of keys) {
    const path = paths.get(key);
    if (!path) continue;
    const id = String(path);
    if (!loaded.has(id)) loaded.set(id, await readFile(path));
    recordings.set(key, loaded.get(id));
  }
  return recordings;
}

export async function excludePublishedLibraryAudio(content, sources, catalog) {
  if (catalog?.version !== 1 || !catalog.packs) return {};
  httpsDirectory(catalog.baseUrl);
  if (catalog.packBaseUrls) {
    for (const url of Object.values(catalog.packBaseUrls)) httpsDirectory(url);
  }
  const entries = Object.entries(content.audio);
  const paths = new Map(entries.map(([text, name]) => [keyFor(text), sources.get(name)]));
  const loaded = new Map();
  const available = new Map();
  const packBytes = new Map();
  const keep = await bundledRequiredAudioTexts(content);
  for (const [id, keys] of libraryAudioTexts(content)) {
    const offer = catalog.packs[id];
    if (offer) {
      const recordings = await loadPackRecordings(keys, paths, loaded);
      if (recordings.size === offer.recordingCount && recordings.size > 0) {
        const data = createAudioPack(recordings);
        if (data.length === offer.bytes && sha256(data) === offer.sha256) {
          packBytes.set(id, offer.bytes);
          for (const [key, recording] of recordings) {
            const previous = available.get(key);
            if (!previous || offer.bytes < packBytes.get(previous.packID)) {
              available.set(key, { filename: `${sha256(recording)}.mp3`, packID: id });
            }
          }
          continue;
        }
      }
    }
    for (const key of keys) keep.add(key);
  }

  const bundledFiles = new Set(entries.filter(([text, name]) => {
    const key = keyFor(text);
    return keep.has(key) || !available.has(key) || String(sources.get(name)) !== String(paths.get(key));
  }).map(([, name]) => name));
  for (const name of sources.keys()) {
    if (!bundledFiles.has(name)) sources.delete(name);
  }
  content.audio = Object.fromEntries(entries.filter(([, name]) => bundledFiles.has(name)));
  return Object.fromEntries(entries
    .filter(([, name]) => !bundledFiles.has(name))
    .map(([text]) => [keyFor(text), available.get(keyFor(text))]));
}

function httpsDirectory(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('Audio pack directories must use HTTPS without credentials, a query, or a fragment');
  }
  return url.href;
}

export function mergeAudioCatalog(previous, next) {
  if (previous.version !== 1 || next.version !== 1 || !previous.baseUrl || !next.baseUrl) {
    throw new Error('Merging audio catalogs requires version 1 and explicit base URLs for both');
  }
  const baseUrl = httpsDirectory(previous.baseUrl);
  const newBase = httpsDirectory(next.baseUrl);
  const packs = { ...previous.packs, ...next.packs };
  const overrides = {};
  for (const id of Object.keys(packs)) {
    const current = previous.packs[id];
    const updated = next.packs[id];
    const unchanged = current?.sha256 && updated?.sha256 === current.sha256 &&
      current.bytes === updated.bytes && current.recordingCount === updated.recordingCount;
    const base = updated && !unchanged ? newBase : httpsDirectory(previous.packBaseUrls?.[id] ?? baseUrl);
    if (base !== baseUrl) overrides[id] = base;
  }
  return { version: 1, baseUrl, ...(Object.keys(overrides).length ? { packBaseUrls: overrides } : {}), packs };
}

export function courseAudioTexts(unit) {
  const texts = new Set();
  const addItems = (items = []) => { for (const item of items) texts.add(keyFor(item.hebrew)); };
  addItems(unit.coreWords);
  if (unit.materialA) texts.add(keyFor(unit.materialA.hebrew));
  if (unit.materialB) texts.add(keyFor(unit.materialB.hebrew));
  for (const lesson of unit.lessons) {
    addItems(lesson.activeVocab);
    addItems(lesson.receptiveVocab);
    addItems(lesson.recycledVocab);
    addItems(lesson.dialogue);
    addItems(lesson.variantDialogue);
    addItems(lesson.thirdDialogue);
    for (const dialogue of lesson.additionalDialogues ?? []) addItems(dialogue.lines);
    addItems(lesson.challengeOptions);
    if (lesson.listening) {
      for (const paragraph of lesson.listening.paragraphs) texts.add(keyFor(paragraph));
    } else {
      texts.add(keyFor(lesson.dialogue.map((line) => line.hebrew).join(' ')));
    }
  }
  texts.delete('');
  return texts;
}

function isMP3(data) {
  let offset = 0;
  if (data.length >= 10 && data.subarray(0, 3).toString() === 'ID3') {
    offset = 10 + data.subarray(6, 10).reduce((size, byte) => size * 128 + (byte & 127), 0);
    if (data[5] & 0x10) offset += 10;
  }
  for (let i = offset; i < Math.min(offset + 8192, data.length - 3); i++) {
    if (data[i] === 255 && (data[i + 1] & 0xe0) === 0xe0 && (data[i + 1] & 0x06) === 0x02 &&
        (data[i + 2] & 0xf0) !== 0xf0 && (data[i + 2] & 0x0c) !== 0x0c) return true;
  }
  return false;
}

// Four-byte big-endian manifest size, UTF-8 JSON, then the original MP3 bytes in manifest order.
export function createAudioPack(recordings) {
  const files = new Map();
  const lookup = new Map();
  for (const [text, data] of recordings) {
    if (!isMP3(data)) throw new Error(`Not a readable MP3: ${text}`);
    const name = `${sha256(data)}.mp3`;
    files.set(name, data);
    lookup.set(text, name);
  }
  const manifest = Buffer.from(JSON.stringify({
    files: Array.from(files, ([name, data]) => ({ name, bytes: data.length })),
    recordings: Object.fromEntries(lookup),
  }));
  const size = 4 + manifest.length + Array.from(files.values()).reduce((total, data) => total + data.length, 0);
  if (manifest.length > maxManifestBytes || size > maxPackBytes) throw new Error('Course audio pack exceeds the supported unit size');
  const prefix = Buffer.alloc(4);
  prefix.writeUInt32BE(manifest.length);
  return Buffer.concat([prefix, manifest, ...files.values()], size);
}

async function main() {
  const { values } = parseArgs({ options: {
    output: { type: 'string', default: 'release/course-audio' },
    recordings: { type: 'string' },
    'base-url': { type: 'string' },
    'word-packs': { type: 'boolean' },
    'vocabulary-packs': { type: 'boolean' },
    'library-packs': { type: 'boolean' },
    'merge-catalog': { type: 'string' },
  } });
  const baseUrl = values['base-url'] ? httpsDirectory(values['base-url']) : null;
  const content = await loadStudyContent(root);
  await validateStudyContent(content, { rootUrl: root });
  if ([values['word-packs'], values['vocabulary-packs'], values['library-packs']].filter(Boolean).length > 1) {
    throw new Error('Choose one audio pack scope');
  }
  let units;
  if (values['library-packs']) units = libraryAudioTexts(content);
  else if (values['vocabulary-packs']) units = vocabularyAudioTexts(content);
  else if (values['word-packs']) {
    const vocabulary = vocabularyAudioTexts(content);
    units = new Map(Object.keys(topicPackCategories).map(id => [id, vocabulary.get(id)]));
  }
  else units = new Map(content.courses.flatMap(course => course.units.map(unit => [unit.id, courseAudioTexts(unit)])));
  const playbackKeys = new Set([...units.values()].flatMap((keys) => [...keys]));
  const paths = new Map();
  if (!values.recordings || values['library-packs']) {
    for (const [text, name] of Object.entries(content.audio)) paths.set(keyFor(text), new URL(`public/${name}`, root));
  }
  if (values.recordings) {
    const supplied = JSON.parse(await readFile(values.recordings, 'utf8'));
    if (!supplied || typeof supplied !== 'object' || Array.isArray(supplied)) throw new Error('Recording manifest must be an object mapping Hebrew text to MP3 paths');
    const seen = new Set();
    for (const [text, path] of Object.entries(supplied)) {
      const key = keyFor(text);
      if (!playbackKeys.has(key)) throw new Error(`Text is not a playback key in the selected packs: ${text}`);
      if (seen.has(key) || typeof path !== 'string' || !path.toLowerCase().endsWith('.mp3')) throw new Error(`Invalid or repeated MP3 entry: ${text}`);
      seen.add(key);
      paths.set(key, resolve(dirname(values.recordings), path));
    }
  }

  const output = resolve(values.output);
  const folder = join(output, 'packs');
  await mkdir(folder, { recursive: true });
  const packs = {};
  const loaded = new Map();
  for (const [unit, keys] of units) {
    if (!/^[a-z0-9-]{1,64}$/.test(unit)) throw new Error(`Invalid course unit ID: ${unit}`);
    const recordings = await loadPackRecordings(keys, paths, loaded);
    if (recordings.size === 0) continue;
    const data = createAudioPack(recordings);
    const hash = sha256(data);
    await writeFile(join(folder, `${unit}-${hash}.alefaudio`), data);
    packs[unit] = { bytes: data.length, sha256: hash, recordingCount: recordings.size };
  }
  if (Object.keys(packs).length === 0) throw new Error('No matching recordings to publish');
  const bundledCredits = new URL('public/audio/CREDITS.md', root);
  if (values.recordings && values['library-packs']) {
    const credits = [await readFile(bundledCredits, 'utf8'),
      await readFile(resolve(dirname(values.recordings), 'CREDITS.md'), 'utf8')];
    await writeFile(join(output, 'CREDITS.md'), credits.join('\n\n'));
  } else {
    const credits = values.recordings ? resolve(dirname(values.recordings), 'CREDITS.md') : bundledCredits;
    await copyFile(credits, join(output, 'CREDITS.md')).catch((error) => {
      if (!(values.recordings && error.code === 'ENOENT')) throw error;
    });
  }
  const next = { version: 1, ...(baseUrl ? { baseUrl } : {}), packs };
  const catalog = values['merge-catalog']
    ? mergeAudioCatalog(JSON.parse(await readFile(values['merge-catalog'], 'utf8')), next)
    : next;
  await writeFile(join(output, 'catalog.json.tmp'), JSON.stringify(catalog, null, 2) + '\n');
  await rename(join(output, 'catalog.json.tmp'), join(output, 'catalog.json'));
  console.log(`Exported ${Object.keys(packs).length} audio packs with ${Object.values(packs).reduce((n, pack) => n + pack.recordingCount, 0)} playable entries to ${output}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
