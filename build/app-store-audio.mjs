import { readFile, readdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

export async function selectAppStoreAudio(content, audioSources) {
  const credits = await readFile(new URL('public/audio/CREDITS.md', root), 'utf8');
  const documentedRecordings = new Set(Array.from(
    credits.matchAll(/^\| `(he_[a-f0-9]{12}\.mp3)` \|/gm),
    ([, filename]) => `audio/${filename}`,
  ));
  const originals = new URL('app-store-audio/', import.meta.url);
  const originalNames = new Set(await readdir(originals));
  for (const [name, source] of audioSources) {
    if (documentedRecordings.has(name) || await hasDocumentedSynthesis(source)) continue;
    const filename = name.slice('audio/'.length);
    if (originalNames.has(filename)) {
      const original = new URL(filename, originals);
      if (await hasDocumentedSynthesis(original)) {
        audioSources.set(name, original);
        continue;
      }
    }
    audioSources.delete(name);
  }
  content.audio = Object.fromEntries(Object.entries(content.audio).filter(([, name]) => audioSources.has(name)));
  const availableText = new Set(Object.keys(content.audio).map((text) => text.normalize('NFC')));
  for (const reading of content.readings) {
    for (const sentence of reading.sentences) {
      if (sentence.audio && !availableText.has(sentence.hebrew.normalize('NFC'))) delete sentence.audio;
    }
  }
}

async function hasDocumentedSynthesis(source) {
  const file = await readFile(source);
  if (file.subarray(0, 3).toString() !== 'ID3') return false;
  const tagLength = file.subarray(6, 10).reduce((length, byte) => length * 128 + byte, 0);
  const tags = file.subarray(10, 10 + tagLength).toString('utf8');
  return (tags.includes('thewh1teagle (Piper Noa)') && tags.includes('creativecommons.org/licenses/by/4.0/')) ||
    tags.includes('Synthesized by eSpeak NG') || tags.includes('Synthesized with eSpeak NG 1.52');
}
