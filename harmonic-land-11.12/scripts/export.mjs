import {execFileSync} from 'node:child_process';
import {mkdtempSync, mkdirSync, renameSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const mode = process.argv[2];
if (mode !== 'master' && mode !== 'preview') {
  throw new Error('Pilih master atau preview.');
}

const cwd = fileURLToPath(new URL('../', import.meta.url));
const outDir = join(cwd, 'out');
const cli = join(cwd, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
mkdirSync(outDir, {recursive: true});
const scratch = mkdtempSync(join(outDir, '.render-'));
const rendered = join(scratch, 'remotion.mp4');
const exact = join(scratch, 'exact.mp4');

try {
  execFileSync('ffmpeg', ['-version'], {stdio: 'ignore'});
  execFileSync(process.execPath, [
    cli, 'render', 'src/index.tsx', 'HarmonicLand1112', rendered,
    '--codec=h264', '--audio-codec=aac', '--audio-bitrate=256k', '--pixel-format=yuv420p',
    '--crf=18', '--x264-preset=veryfast', '--jpeg-quality=94', '--color-space=bt709',
    ...(mode === 'preview' ? ['--scale=0.25'] : []),
  ], {cwd, stdio: 'inherit'});

  // Adjust the final AAC packet's container duration without re-encoding.
  execFileSync('ffmpeg', [
    '-v', 'error', '-nostdin', '-i', rendered, '-map', '0:v:0', '-map', '0:a:0',
    '-c', 'copy', '-bsf:a', 'setts=duration=min(DURATION\\,round(60/TB)-PTS)',
    '-movflags', '+faststart', exact,
  ], {stdio: 'inherit'});
  renameSync(exact, join(outDir, `HARMONIC-LAND-11.12-${mode}.mp4`));
} finally {
  rmSync(scratch, {recursive: true, force: true});
}
