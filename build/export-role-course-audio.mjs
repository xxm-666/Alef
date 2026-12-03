import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { courseAudioTexts, createAudioPack, excludePublishedLibraryAudio, mergeAudioCatalog } from './export-course-audio.mjs';
import { loadStudyContent, validateStudyContent } from './validate-content.mjs';

const { values } = parseArgs({ options: {
  source: { type: 'string' }, catalog: { type: 'string' }, output: { type: 'string' }, 'base-url': { type: 'string' },
  'previous-packs': { type: 'string' },
} });
const { source, catalog, output, 'base-url': baseUrl, 'previous-packs': previousPacks } = values;
if (!source || !catalog || !output || !baseUrl) {
  throw new Error('Usage: export-role-course-audio.mjs --source DIR --catalog PREVIOUS_JSON [--previous-packs DIR] --output DIR --base-url HTTPS_URL');
}

const root = new URL('../', import.meta.url);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const textKey = text => text.trim().normalize('NFC');
const readJSON = async file => JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
const fields = new Map([
  ['单元核心词', 'coreWords'], ['材料甲', 'materialA'], ['材料乙', 'materialB'],
  ['主动词汇', 'activeVocab'], ['理解词汇', 'receptiveVocab'],
  ['复现词汇', 'recycledVocab'], ['主对话', 'dialogue'], ['变式对话', 'variantDialogue'],
  ['第三段对话', 'thirdDialogue'], ['追加场次', 'additionalDialogue'],
  ['挑战选项', 'challengeOptions'], ['独立听力', 'listening'], ['整段示范', 'demonstration'],
]);
const singletonFields = new Set(['materialA', 'materialB', 'demonstration']);
const dialogueScenes = new Map([['dialogue', 1], ['variantDialogue', 2], ['thirdDialogue', 3]]);

const { level, items, locations, model } = await readJSON(join(source, 'audio-manifest.json'));
const approved = await readJSON(join(source, 'audio-map-已通过.json'));
assert.deepEqual(approved, await readJSON(join(source, 'audio-map.json')));
assert.deepEqual(Object.keys(approved).sort(), Object.keys(items).sort());
assert.deepEqual((await readdir(join(source, 'audio'))).sort(), Object.values(approved).map(path => path.slice(6)).sort());

const supplied = new Map();
for (const [id, item] of Object.entries(items)) {
  assert.equal(item.status, '通过', id);
  assert.equal(item.file, approved[id], id);
  assert.match(item.file, /^audio\/he_[a-f0-9]{12}\.mp3$/);
  const data = await readFile(join(source, item.file));
  assert.equal(sha256(data), item.sha256, id);
  supplied.set(id, data);
}

const content = await loadStudyContent(root);
await validateStudyContent(content, { rootUrl: root });
const stage = content.courses.find(course => course.code === level);
assert(stage, `Unknown course stage ${level}`);
const previous = await readJSON(catalog);
const vocabularySources = new Map(Object.entries(content.audio).map(([text, name]) => [textKey(text), new URL(`public/${name}`, root)]));
const bundledSources = new Map(Object.values(content.audio).map(name => [name, new URL(`public/${name}`, root)]));
const library = await excludePublishedLibraryAudio(content, bundledSources, previous);
const bundled = new Set(Object.keys(content.audio).map(textKey));
const current = { version: 1, baseUrl, packs: {} };
const used = new Set();
const summaries = [];
assert(locations.every(location => stage.units.some(unit => unit.id === location['单元 ID'])));
await mkdir(join(output, 'packs'), { recursive: true });

async function previousRecordings(unitID) {
  const offer = previous.packs[unitID];
  if (!offer) return new Map();
  assert(previousPacks, `Missing --previous-packs for existing unit ${unitID}`);
  const path = join(previousPacks, `${unitID}-${offer.sha256}.alefaudio`);
  const pack = await readFile(path);
  assert.equal(pack.length, offer.bytes, path);
  assert.equal(sha256(pack), offer.sha256, path);
  let offset = 4 + pack.readUInt32BE(0);
  const manifest = JSON.parse(pack.subarray(4, offset));
  const files = new Map();
  for (const { name, bytes } of manifest.files) {
    files.set(name, pack.subarray(offset, offset + bytes));
    offset += bytes;
  }
  assert.equal(offset, pack.length, path);
  return new Map(Object.entries(manifest.recordings).map(([key, name]) => [key, files.get(name)]));
}

for (const unit of stage.units) {
  const base = courseAudioTexts(unit);
  const direct = new Map();
  const scoped = new Map();
  const unitLocations = locations.filter(location => location['单元 ID'] === unit.id);
  assert(unitLocations.length, `No recordings for ${unit.id}`);
  for (const location of unitLocations) {
    const id = location['编号'];
    const item = items[id];
    const field = fields.get(location['使用位置']);
    const lessonID = location['课次 ID'];
    const lesson = unit.lessons.find(candidate => candidate.id === lessonID);
    const owner = lessonID ? lesson : unit;
    const order = singletonFields.has(field) ? 1 : location['序号'];
    const isAdditionalDialogue = field === 'additionalDialogue';
    const additionalIndex = isAdditionalDialogue ? location['场次'] - 4 : -1;
    const line = isAdditionalDialogue
      ? lesson?.additionalDialogues?.[additionalIndex]?.lines?.[order - 1]
      : singletonFields.has(field) ? owner?.[field] : owner?.[field]?.[order - 1];
    const expected = field === 'demonstration'
      ? lesson?.dialogue.map(line => line.hebrew).join(' ')
      : field === 'listening'
        ? lesson?.listening?.paragraphs?.[order - 1]
        : line?.hebrew;
    assert(expected && field && item, `Unknown playback location ${id} (${location['使用位置']})`);
    const text = textKey(expected);
    assert(base.has(text), id);
    assert.equal(text, textKey(location['希伯来语原文']), id);
    assert.equal(text, textKey(item.text), id);
    assert.equal(location.file, item.file, id);
    if (dialogueScenes.has(field) || isAdditionalDialogue) {
      const scene = isAdditionalDialogue ? location['场次'] : dialogueScenes.get(field);
      assert.equal(line.speaker, location['角色或选项'], id);
      assert.equal(item.role, line.speaker, id);
      assert.equal(item.lessonId, lessonID, id);
      assert.equal(item.scene, scene, id);
      assert.equal(item.line, order, id);
    }
    // Match CourseRecordingField.key in StudyCourseView.swift.
    const scopeField = isAdditionalDialogue ? `additionalDialogue${additionalIndex + 1}` : field;
    const scope = `course|${owner.id}|${scopeField}|${order}|${text}`;
    assert(!scoped.has(scope), scope);
    const bytes = supplied.get(id);
    scoped.set(scope, bytes);
    if (!direct.has(text)) direct.set(text, bytes);
    used.add(id);
  }

  const recordings = new Map();
  const prior = await previousRecordings(unit.id);
  let reused = 0;
  let reusedLibrary = 0;
  let bundledFallbacks = 0;
  for (const text of base) {
    if (direct.has(text)) {
      recordings.set(text, direct.get(text));
    } else if (prior.has(text)) {
      recordings.set(text, prior.get(text));
      reused += 1;
    } else if (library[text]) {
      const data = await readFile(vocabularySources.get(text));
      assert.equal(`${sha256(data)}.mp3`, library[text].filename, text);
      recordings.set(text, data);
      reusedLibrary += 1;
    } else {
      assert(bundled.has(text), `Missing existing fallback in ${unit.id}: ${text}`);
      bundledFallbacks += 1;
    }
  }
  for (const [key, data] of scoped) recordings.set(key, data);
  const data = createAudioPack(recordings);
  const offer = { sha256: sha256(data), bytes: data.length, recordingCount: recordings.size };
  const name = `${unit.id}-${offer.sha256}.alefaudio`;
  await writeFile(join(output, 'packs', name), data);
  current.packs[unit.id] = offer;
  const index = JSON.parse(data.subarray(4, 4 + data.readUInt32BE(0))).recordings;
  for (const [key, recording] of recordings) assert.equal(index[key], `${sha256(recording)}.mp3`);
  summaries.push({ unitID: unit.id, scoped: scoped.size, reused, reusedLibrary, bundledFallbacks, ...offer });
}
assert.equal(used.size, supplied.size, 'Every reviewed recording must be included');
assert.equal(summaries.reduce((sum, item) => sum + item.scoped, 0), locations.length);

const voices = [...new Set(Object.values(items).map(item => item.voiceName).filter(Boolean))];
const credits = [
  `# Alef ${level} 角色录音`, '',
  `已校对的角色录音使用 Fish Audio（${model}），音色包括 ${voices.join('、')}。`,
];
if (summaries.some(item => item.reusedLibrary > 0)) {
  credits.push('', '部分词汇复用 Alef 已公开发布的词包录音，来源见[音频署名](https://github.com/xxm-666/Alef/blob/ios-native-v4.0/public/audio/CREDITS.md)。');
}
if (summaries.some(item => item.reused > 0)) {
  assert(previousPacks, 'Missing --previous-packs for reused recordings');
  credits.push('', '沿用旧包的录音及其署名见下方原发布记录。', '',
    (await readFile(join(previousPacks, '..', 'CREDITS.md'), 'utf8')).trim());
}
await writeFile(join(output, 'CREDITS.md'), [...credits, ''].join('\n'));
await writeFile(join(output, 'catalog.json'), JSON.stringify(mergeAudioCatalog(previous, current), null, 2) + '\n');
console.log(JSON.stringify({ level, approvedMP3s: used.size, locations: locations.length,
  lessons: stage.units.reduce((count, unit) => count + unit.lessons.length, 0), packs: summaries,
}, null, 2));
