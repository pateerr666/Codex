import {mkdirSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const clips = [
  {id:'OpeningVisual', name:'01-opening-visual', checks:[110, 240]},
  {id:'SpecialLED', name:'02-special-led-animation', checks:[0, 66, 210, 359, 449]},
  {id:'NewYearCountdown', name:'03-new-year-countdown', checks:[0, 137, 249]},
  {id:'Transition2026To2027', name:'04-transition-2026-to-2027', checks:[0, 58]},
  {id:'ClosingVisual', name:'05-closing-visual', checks:[134, 249]},
  {id:'SafetyEvent', name:'06-safety-event', checks:[60,187,310]},
  {id:'PesanKesan', name:'07-pesan-dan-kesan', checks:[100]},
  {id:'TransitionChalista', name:'08-transisi-chalista-entertaint', checks:[55]},
  {id:'TransitionBFlat', name:'09-transisi-b-flat-acoustic', checks:[55]},
  {id:'TransitionLuzy', name:'10-transisi-luzy-zansibar', checks:[55]},
  {id:'AccentChalista', name:'11-aksen-chalista-entertaint', checks:[21]},
  {id:'AccentBFlat', name:'12-aksen-b-flat-acoustic', checks:[21]},
  {id:'AccentLuzy', name:'13-aksen-luzy-zansibar', checks:[21]},
];

const preview = process.argv.includes('--preview');
const selection = process.argv.includes('--tambahan') ? clips.slice(5) : clips;
const checking = process.argv.includes('--check');
const outDir = resolve(process.env.HARMONIC_OUTPUT || (checking ? 'out/check' : 'out'));
const scale = preview || checking ? .25 : 1;
const browserExecutable = process.env.HARMONIC_CHROMIUM || null;
const scratch = mkdtempSync(join(tmpdir(), 'harmonic-bundle-'));
mkdirSync(outDir, {recursive:true});
let browser;

try {
  const serveUrl = await bundle({entryPoint:resolve('src/index.tsx'),outDir:scratch});
  browser = await openBrowser('chrome', {browserExecutable});
  for (const clip of selection) {
    const composition = await selectComposition({serveUrl,id:clip.id,puppeteerInstance:browser});
    if (checking) {
      for (const frame of clip.checks) {
        await renderStill({composition,serveUrl,puppeteerInstance:browser,frame,scale,
          output:join(outDir,`${clip.name}-${String(frame).padStart(3,'0')}.png`)});
      }
      continue;
    }
    console.log(`Mulai ${clip.name} · ${composition.durationInFrames} frame`);
    let reported = -1;
    await renderMedia({
      composition,serveUrl,puppeteerInstance:browser,scale,codec:'h264',pixelFormat:'yuv420p',
      colorSpace:'bt709',x264Preset:'veryfast',crf:18,jpegQuality:90,muted:true,
      concurrency:2,outputLocation:join(outDir,`${clip.name}${preview?'-preview':''}.mp4`),
      onProgress:({renderedFrames})=>{
        const fraction=Math.floor(renderedFrames*4/composition.durationInFrames);
        if (fraction>reported) {
          reported = fraction;
          console.log(`${clip.name} · ${renderedFrames}/${composition.durationInFrames} frame`);
        }
      },
    });
  }
} finally {
  try {
    await browser?.close({silent:true});
  } finally {
    rmSync(scratch,{recursive:true,force:true});
  }
}
