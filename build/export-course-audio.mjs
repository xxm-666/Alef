import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { selectAppStoreAudio } from './app-store-audio.mjs';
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

export function topicWordAudioTexts(words) {
  return new Map(Object.entries(topicPackCategories).map(([packID, categories]) => [packID,
    new Set(words.filter((word) => categories.has(word.category)).map((word) => keyFor(word.hebrew))),
  ]));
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
    const base = Object.hasOwn(next.packs, id) ? newBase : httpsDirectory(previous.packBaseUrls?.[id] ?? baseUrl);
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
    'merge-catalog': { type: 'string' },
  } });
  const baseUrl = values['base-url'] ? httpsDirectory(values['base-url']) : null;
  const content = await loadStudyContent(root);
  await validateStudyContent(content, { rootUrl: root });
  const units = values['word-packs'] ? topicWordAudioTexts(content.words)
    : new Map(content.courses.flatMap((course) => course.units.map((unit) => [unit.id, courseAudioTexts(unit)])));
  const playbackKeys = new Set([...units.values()].flatMap((keys) => [...keys]));
  const paths = new Map();
  if (values.recordings) {
    const supplied = JSON.parse(await readFile(values.recordings, 'utf8'));
    if (!supplied || typeof supplied !== 'object' || Array.isArray(supplied)) throw new Error('Recording manifest must be an object mapping Hebrew text to MP3 paths');
    for (const [text, path] of Object.entries(supplied)) {
      const key = keyFor(text);
      if (!playbackKeys.has(key)) throw new Error(`Text is not a playback key in the selected packs: ${text}`);
      if (paths.has(key) || typeof path !== 'string' || !path.toLowerCase().endsWith('.mp3')) throw new Error(`Invalid or repeated MP3 entry: ${text}`);
      paths.set(key, resolve(dirname(values.recordings), path));
    }
  } else {
    const sources = new Map([...new Set(Object.values(content.audio))].map((name) => [name, new URL(`public/${name}`, root)]));
    await selectAppStoreAudio(content, sources);
    for (const [text, name] of Object.entries(content.audio)) paths.set(keyFor(text), sources.get(name));
  }

  const output = resolve(values.output);
  const folder = join(output, 'packs');
  await mkdir(folder, { recursive: true });
  const packs = {};
  const loaded = new Map();
  for (const [unit, keys] of units) {
    if (!/^[a-z0-9-]{1,64}$/.test(unit)) throw new Error(`Invalid course unit ID: ${unit}`);
    const recordings = new Map();
    for (const key of keys) {
      const path = paths.get(key);
      if (!path) continue;
      const id = String(path);
      if (!loaded.has(id)) loaded.set(id, await readFile(path));
      recordings.set(key, loaded.get(id));
    }
    if (recordings.size === 0) continue;
    const data = createAudioPack(recordings);
    const hash = sha256(data);
    await writeFile(join(folder, `${unit}-${hash}.alefaudio`), data);
    packs[unit] = { bytes: data.length, sha256: hash, recordingCount: recordings.size };
  }
  if (Object.keys(packs).length === 0) throw new Error('No matching recordings to publish');
  const credits = values.recordings ? resolve(dirname(values.recordings), 'CREDITS.md') : new URL('public/audio/CREDITS.md', root);
  await copyFile(credits, join(output, 'CREDITS.md')).catch((error) => {
    if (!(values.recordings && error.code === 'ENOENT')) throw error;
  });
  const next = { version: 1, ...(baseUrl ? { baseUrl } : {}), packs };
  const catalog = values['merge-catalog']
    ? mergeAudioCatalog(JSON.parse(await readFile(values['merge-catalog'], 'utf8')), next)
    : next;
  await writeFile(join(output, 'catalog.json.tmp'), JSON.stringify(catalog, null, 2) + '\n');
  await rename(join(output, 'catalog.json.tmp'), join(output, 'catalog.json'));
  console.log(`Exported ${Object.keys(packs).length} audio packs with ${Object.values(packs).reduce((n, pack) => n + pack.recordingCount, 0)} playable entries to ${output}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
