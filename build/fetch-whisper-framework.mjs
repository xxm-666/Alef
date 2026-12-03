import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';

export const WHISPER_XCFRAMEWORK = {
  version: 'b5907',
  url: 'https://github.com/ggml-org/whisper.cpp/releases/download/b5907/whisper-b5907-xcframework.zip',
  sha256: '2482ad38f3c8f25a0521d284c9ad3e5838aaa812f57c936f32624b9b7b1bc36c',
  bytes: 67_242_929,
};

export async function ensureWhisperXCFramework(rootUrl) {
  if (process.platform !== 'darwin' && process.env.ALEF_FETCH_WHISPER !== '1') {
    return false;
  }
  const frameworksDir = fileURLToPath(new URL('ios/App/Frameworks/', rootUrl));
  const frameworkPath = `${frameworksDir}whisper.xcframework`;
  const stampPath = `${frameworksDir}.whisper-version`;
  const expectedStamp = `${WHISPER_XCFRAMEWORK.version}:${WHISPER_XCFRAMEWORK.sha256}`;

  try {
    const existing = (await readFile(stampPath, 'utf8')).trim();
    const info = await stat(`${frameworkPath}/Info.plist`);
    if (existing === expectedStamp && info.isFile()) {
      return true;
    }
  } catch {
    // Not installed yet or outdated.
  }

  await mkdir(frameworksDir, { recursive: true });
  const zipPath = `${frameworksDir}.whisper-${WHISPER_XCFRAMEWORK.version}.zip`;
  const extractDir = `${frameworksDir}.extract-${WHISPER_XCFRAMEWORK.version}`;
  await rm(zipPath, { force: true });
  await rm(extractDir, { recursive: true, force: true });

  try {
    console.log(`Downloading whisper.xcframework (${WHISPER_XCFRAMEWORK.version})...`);
    const response = await fetch(WHISPER_XCFRAMEWORK.url, {
      headers: { 'User-Agent': 'Alef-iOS-Build' },
      signal: AbortSignal.timeout(300_000),
    });
    if (!response.ok || !response.body) {
      throw new Error(`Failed to download whisper.xcframework (HTTP ${response.status})`);
    }
    const hash = createHash('sha256');
    let downloadedBytes = 0;
    const nodeStream = Readable.fromWeb(response.body);
    nodeStream.on('data', (chunk) => {
      downloadedBytes += chunk.length;
      hash.update(chunk);
    });
    await pipeline(nodeStream, createWriteStream(zipPath));
    const digest = hash.digest('hex');
    if (downloadedBytes !== WHISPER_XCFRAMEWORK.bytes || digest !== WHISPER_XCFRAMEWORK.sha256) {
      throw new Error(`whisper.xcframework verification failed: got ${downloadedBytes} bytes / ${digest}`);
    }

    await mkdir(extractDir, { recursive: true });
    if (process.platform === 'darwin') {
      execFileSync('ditto', ['-xk', zipPath, extractDir], { stdio: 'inherit' });
    } else {
      execFileSync('tar', ['-xf', zipPath, '-C', extractDir], { stdio: 'inherit' });
    }
    const extracted = `${extractDir}/build-apple/whisper.xcframework`;
    const info = await stat(`${extracted}/Info.plist`);
    if (!info.isFile()) {
      throw new Error('Extracted whisper.xcframework is missing Info.plist');
    }
    await rm(frameworkPath, { recursive: true, force: true });
    await rename(extracted, frameworkPath);
    await writeFile(stampPath, `${expectedStamp}\n`, 'utf8');
    console.log(`Prepared whisper.xcframework (${WHISPER_XCFRAMEWORK.version}) at ${frameworkPath}`);
    return true;
  } finally {
    await rm(zipPath, { force: true });
    await rm(extractDir, { recursive: true, force: true });
  }
}
