import React from 'react';
import {AbsoluteFill, Composition, Easing, Html5Audio, OffthreadVideo, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cinders, Flames, Fronds, Hand, Smoke, Trees} from './art';
import {FestivalAudience, FestivalStage, festival} from './festival';
import {maps} from './maps';
import {cue, event, ink} from './palette';

const easeOut = Easing.bezier(.13, .78, .24, 1);
const easeBoth = Easing.bezier(.65, 0, .35, 1);
const span = (f, a, b, x = 0, y = 1, easing = easeOut) =>
  interpolate(f, [a, b], [x, y], {easing, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Canvas = ({children}) => (
  <svg width="100%" height="100%" viewBox="0 0 1600 800" style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
    {children}
  </svg>
);

const Label = ({children, x, y, size, tracking = 3, anchor = 'middle', length, outline = 0, fill = ink.ice}) => (
  <text x={x} y={y} fontFamily="Anton, sans-serif" fill={fill} textAnchor={anchor}
    fontSize={size} letterSpacing={tracking} textLength={length} lengthAdjust={length ? 'spacingAndGlyphs' : undefined}
    stroke={outline ? ink.navy : undefined} strokeWidth={outline} paintOrder="stroke fill" strokeLinejoin="round">
    {children}
  </text>
);

const EventTitle = ({finale = false}) => {
  const f = useCurrentFrame();
  const titleFrame = f - (finale ? cue.title - cue.closing : 13);
  const appear = span(titleFrame, 0, 17);
  const rise = span(titleFrame, 0, 22, 44, 0);
  return (
    <g transform={`translate(0 ${rise})`} opacity={appear}>
      <path d="M278 220 H1322 L1450 275 L1419 524 L1318 574 H281 L171 523 L153 277Z"
        fill={festival.panel} stroke={festival.mint} strokeWidth="4" />
      <path d="M266 216 H1316 L1443 270 M273 579 H1323 L1420 530" fill="none" stroke={festival.gold} strokeWidth="9"/>
      <path d="M178 343 L262 389 L180 435Z M1423 343 L1339 389 L1420 435Z" fill={festival.coral}/>
      <path d="M290 478 H1310" fill="none" stroke={festival.coral} strokeWidth="4"/>
      <Label x={800} y={296} size={38} tracking={10} fill={festival.gold}>MALAM TAHUN BARU</Label>
      <Label x={800} y={444} size={145} tracking={2} length={1068} outline={11}>{event.name}</Label>
      <Label x={800} y={538} size={49} tracking={3} length={885}>{event.date} · {event.venue}</Label>
    </g>
  );
};

const PartyScene = ({phase}) => {
  const f = useCurrentFrame();
  const offset = {opening: 0, first: cue.openingEnd, second: cue.partyReturns, closing: cue.closing}[phase];
  const frame = f + offset;
  const countdown = phase === 'closing' && frame < cue.title;
  return (
    <Canvas>
      <FestivalStage frame={frame} midnight={cue.midnight}/>
      <FestivalAudience frame={frame}/>
      {phase === 'opening' && <EventTitle/>}
      {phase === 'first' && <g transform={`translate(0 ${Math.sin(f / 19) * 8})`}>
        <Label x={800} y={348} size={151} tracking={5} length={1000} outline={12}>SATU MALAM</Label>
        <Label x={800} y={485} size={156} tracking={4} length={1118} outline={12} fill={festival.gold}>SATU IRAMA</Label>
      </g>}
      {phase === 'second' && <g transform={`translate(0 ${span(f, 0, 16, 48, 0)})`}>
        <Label x={800} y={346} size={139} length={910} outline={11}>RAYAKAN</Label>
        <Label x={800} y={480} size={147} length={1048} outline={12} fill={festival.mint}>BERSAMA</Label>
      </g>}
      {countdown && <g opacity={span(frame, cue.title - 10, cue.title, 1, 0)}>
        <circle cx="800" cy="386" r="226" fill={festival.panel} stroke={festival.gold} strokeWidth="4"/>
        {Array.from({length: 12}, (_, i) => (
          <path key={i} d="M800 169 V194" transform={`rotate(${i * 30} 800 386)`}
            stroke={i === 0 ? festival.gold : festival.mint} strokeWidth={i % 3 === 0 ? 5 : 2}/>
        ))}
        <Label x={800} y={431} size={137} length={355} fill={frame < cue.midnight ? ink.ice : festival.gold}>
          {frame < cue.midnight ? '23:59' : '00:00'}
        </Label>
      </g>}
      {phase === 'closing' && <EventTitle finale/>}
      <FestivalAudience frame={frame} close/>
    </Canvas>
  );
};

const Terrain = ({frame, density}) => (
  <>
    <rect width="1600" height="800" fill={ink.blue}/>
    <ellipse cx="800" cy="374" rx="445" ry="298" fill={ink.purple} opacity={.56 + density * .27}/>
    <g stroke={ink.violet} opacity=".32" fill="none">
      <ellipse cx="800" cy="374" rx="466" ry="324" strokeWidth="2"/>
      <ellipse cx="800" cy="374" rx="502" ry="349" strokeWidth="3"/>
      <ellipse cx="800" cy="374" rx="555" ry="386" strokeWidth="2"/>
    </g>
    <path d="M0 519 Q175 487 320 453 Q478 368 630 459 Q760 483 901 434 Q1100 365 1240 434 Q1430 499 1600 466 V800 H0Z" fill={ink.purple}/>
    <path d="M0 569 Q190 512 339 543 T610 500 T902 523 T1215 480 T1600 542 V800 H0Z" fill={ink.blue}/>
    <g transform={`translate(${Math.sin(frame / 110) * 17} 0)`}>
      <Trees variant={2} fill={ink.blue} detail={ink.violet}/>
    </g>
    <path d="M0 612 Q215 576 430 648 Q690 695 840 624 Q1070 571 1280 644 Q1410 672 1600 603 V800 H0Z" fill={ink.navy}/>
    <g transform="translate(0 57)"><Trees variant={4} fill={ink.navy} detail={ink.violet}/></g>
    <Smoke frame={frame} strength={density} y={-44}/>
    <Trees edge variant={1} fill={ink.navy} detail={ink.violet}/>
    <path d="M0 744 Q210 678 419 753 Q609 798 815 764 T1215 760 T1600 736 V800 H0Z" fill={ink.navy}/>
    <Fronds x={49} y={802} scale={1.64}/>
    <Fronds x={1551} y={804} scale={1.64} flip/>
    <Fronds x={302} y={836} scale={.92}/>
    <Fronds x={1290} y={847} scale={.93} flip/>
  </>
);

const HiggsfieldSmoke = ({file, durationInFrames}) => {
  const f = useCurrentFrame();
  const alpha = .68 * span(f, 0, 14) * span(f, durationInFrames - 14, durationInFrames - 1, 1, 0);
  return (
    <>
      <svg width="0" height="0" style={{position: 'absolute'}} aria-hidden="true">
        <filter id="higgsfield-smoke-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix"
            values=".109 .370 .037 0 0  .047 .157 .016 0 0  .180 .605 .062 0 0  0 0 0 1 0"/>
        </filter>
      </svg>
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: alpha, pointerEvents: 'none'}}>
        <OffthreadVideo src={staticFile(file)} muted
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'url(#higgsfield-smoke-ink)'}}/>
      </AbsoluteFill>
    </>
  );
};

const ForestScene = ({higgsfieldSmoke}) => {
  const f = useCurrentFrame() + 200;
  const zoom = span(f, 0, 35, 1.66, 1.07) + span(f, 46, 210, 0, .07, Easing.linear);
  const density = span(f, 112, 188, 0, .32) + span(f, 200, 416, 0, .68, easeBoth);
  const ignition = span(f, 211, 334);
  const {fps} = useVideoConfig();
  const smokeFrames = cue.kalimantan - cue.higgsfieldSmoke;
  return (
    <>
      <Canvas>
        <g transform={`translate(800 410) scale(${zoom}) translate(-800 -410)`}>
          <Terrain frame={f} density={density}/>
          <Flames frame={f} opacity={ignition}/>
          <Cinders frame={f} opacity={ignition}/>
        </g>
      </Canvas>
      {higgsfieldSmoke && (
        <Sequence name="Higgsfield • asap" from={cue.higgsfieldSmoke - cue.smoke}
          durationInFrames={smokeFrames} premountFor={fps}>
          <HiggsfieldSmoke file={higgsfieldSmoke} durationInFrames={smokeFrames}/>
        </Sequence>
      )}
      <Canvas>
        <g opacity={span(f, 221, 246) * span(f, 330, 349, 1, 0)}>
          <path d="M523 599 H1077 L1094 646 L1077 693 H523 L506 646Z" fill={ink.navy}/>
          <Label x={800} y={665} size={48} tracking={6}>ASAP MENYESAKKAN NAPAS</Label>
        </g>
      </Canvas>
    </>
  );
};


const Region = ({name, theme}) => {
  const f = useCurrentFrame();
  const path = maps[name];
  const shift = span(f, 0, 15, theme === 1 ? -140 : 140, 0);
  const s = span(f, 0, 11, 1.31, .98) + span(f, 11, 16, 0, .02);
  const list = ['TAJUK TERTUTUP ASAP', 'LAHAN TERBAKAR', 'RUANG HIDUP TERANCAM'];
  return (
    <Canvas>
      <defs><clipPath id="regional-coast"><path d={path}/></clipPath></defs>
      <rect width="1600" height="800" fill={ink.navy}/>
      <path d="M-50 790 L448 0 H560 L62 800Z M1040 800 L1538 0 H1650 L1152 800Z" fill={ink.blue}/>
      <g stroke={ink.purple} fill="none" opacity=".83">
        <ellipse cx="800" cy="331" rx="503" ry="243" strokeWidth="2"/>
        <ellipse cx="800" cy="331" rx="557" ry="270" strokeWidth="5" strokeDasharray="3 15"/>
        <path d="M140 330 H326 M1274 330 H1460 M800 73 V143 M800 519 V592" strokeWidth="2"/>
      </g>
      <Smoke frame={f + theme * 104} strength={.41} y={theme === 1 ? 65 : -5}/>
      <g transform={`translate(${shift} 0) translate(800 330) scale(${s}) translate(-800 -330)`}>
        <path d={path} fill={ink.purple} stroke={ink.violet} strokeWidth="16" transform="translate(10 13)" strokeLinejoin="round"/>
        <path d={path} fill={ink.purple}/>
        <g clipPath="url(#regional-coast)">
          <g transform="translate(0 -149)"><Trees variant={theme + 5} fill={ink.navy} detail={ink.violet}/></g>
          <Smoke frame={f + theme * 82} strength={theme === 1 ? .6 : 1} y={theme === 2 ? -148 : -65}/>
          {theme === 1 && <g transform="translate(0 -251)"><Flames frame={f}/><Cinders frame={f}/></g>}
        </g>
        <path d={path} fill="none" stroke={ink.ice} opacity=".91" strokeWidth="3.5" strokeLinejoin="round"/>
      </g>
      <g transform={`translate(0 ${span(f, 2, 14, 150, 0)})`} opacity={span(f, 2, 10)}>
        <rect x="380" y="574" width="840" height="130" fill={ink.navy}/>
        <Label x={800} y={652} size={87} tracking={5} outline={8}>{name.toUpperCase()}</Label>
        <Label x={800} y={699} size={31} tracking={5}>{list[theme]}</Label>
      </g>
    </Canvas>
  );
};

const MessageScene = () => {
  const f = useCurrentFrame();
  const appear = span(f, 0, 14);
  return (
    <Canvas>
      <rect width="1600" height="800" fill={festival.panel}/>
      <Smoke frame={f + cue.message} strength={.55} y={70}/>
      <path d="M128 123 H1472 M128 677 H1472" stroke={festival.gold} strokeWidth="3" fill="none"/>
      <g opacity={appear} transform={`translate(0 ${span(f, 0, 16, 25, 0)})`}>
        <path d="M191 163 H1409 L1462 221 V609 L1409 647 H191 L138 609 V221Z" fill={ink.navy}/>
        <path d="M197 553 H1403" stroke={festival.mint} strokeWidth="3" opacity=".62"/>
        <Label x={800} y={231} size={48} tracking={11} fill={festival.gold}>KARHUTLA</Label>
        <Label x={800} y={359} size={105} tracking={3} length={1124}>“LET THE MUSIC BURN,</Label>
        <Label x={800} y={490} size={124} tracking={3} length={1018} fill={festival.gold}>NOT THE FOREST.”</Label>
        <Label x={800} y={591} size={34} tracking={1.35}>Kita boleh merayakan pergantian tahun,</Label>
        <Label x={800} y={628} size={34} tracking={1.35}>tetapi jangan melupakan bumi yang kita tinggali.</Label>
      </g>
    </Canvas>
  );
};

const HandScene = () => {
  const f = useCurrentFrame() + cue.handStart;
  const lift = span(f, cue.handStart, cue.handFull - 3, 730, 150, Easing.bezier(.44, .02, .69, .56))
    + span(f, cue.handFull - 3, cue.handFull, 0, -150, Easing.bezier(.2, .28, .72, .87));
  const post = f - cue.handFull;
  return (
    <Canvas>
      <FestivalStage frame={f} midnight={cue.midnight}/>
      <FestivalAudience frame={f}/>
      <ellipse cx="800" cy="379" rx="319" ry="296" fill={festival.panel} opacity=".92"/>
      <ellipse cx="800" cy="379" rx="323" ry="300" fill="none" stroke={festival.gold} strokeWidth="5"/>
      <g stroke={festival.mint} strokeWidth="5" fill="none" opacity={post >= 0 ? span(post, 0, 21, 1, .36) : 0}>
        <path d="M582 220 L525 170 M565 295 L473 273 M568 379 L506 390 M1018 217 L1074 164 M1038 296 L1128 262 M1036 373 L1104 384"/>
      </g>
      <g transform={`translate(482 ${59 + lift}) scale(1.15)`}><Hand/></g>
    </Canvas>
  );
};

const Wipe = ({at, radius = 14, reverse = false}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at - radius, at, at + radius], [-900, 1450, 3975], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(.48, .02, .52, .98)});
  if (f < at - radius || f > at + radius) return null;
  return (
    <Canvas>
      <g transform={reverse ? 'translate(1600 0) scale(-1 1)' : undefined}>
        <g transform={`translate(${p} 0)`}>
          <path d="M-2200 0 H720 C656 181 497 189 589 286 C683 385 573 453 463 539 C349 626 413 746 242 800 H-2530 C-2361 746 -2495 645 -2305 529 C-2182 454 -2219 360 -2311 293 C-2460 186 -2294 137 -2200 0Z" fill={ink.purple}/>
          <path d="M-2170 0 H648 C561 162 400 207 499 302 C574 374 491 435 369 526 C252 613 303 752 139 800 H-2410 C-2231 730 -2357 646 -2168 517 C-2062 445 -2146 352 -2221 286 C-2338 183 -2264 105 -2170 0Z" fill={ink.navy}/>
          <path d="M702 0 C630 181 478 187 571 286 C658 375 550 452 444 536 C333 626 390 738 219 800" stroke={ink.violet} strokeWidth="9" fill="none"/>
        </g>
      </g>
    </Canvas>
  );
};

const edgeGain = (frame, end) => Math.min(
  span(frame, 0, cue.fadeInEnd, 0, 1, Easing.linear),
  span(frame, cue.fadeOutStart, end, 1, 0, Easing.linear),
);

const DontDeadFace = ({higgsfieldSmoke}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: ink.navy}}>
      <style>{`@font-face{font-family:Anton;src:url('${staticFile('fonts/Anton-Regular.ttf')}') format('truetype');font-display:block;}`}</style>
      <Sequence name="Pembuka malam tahun baru" durationInFrames={cue.openingEnd} premountFor={fps}><PartyScene phase="opening"/></Sequence>
      <Sequence name="Pesta dan musik" from={cue.openingEnd} durationInFrames={cue.smoke - cue.openingEnd} premountFor={fps}><PartyScene phase="first"/></Sequence>
      <Sequence name="Asap dan bara" from={cue.smoke} durationInFrames={cue.kalimantan - cue.smoke} premountFor={fps}><ForestScene higgsfieldSmoke={higgsfieldSmoke}/></Sequence>
      <Sequence name="Kalimantan" from={cue.kalimantan} durationInFrames={cue.sumatera - cue.kalimantan} premountFor={fps}><Region theme={0} name="Kalimantan"/></Sequence>
      <Sequence name="Sumatera" from={cue.sumatera} durationInFrames={cue.papua - cue.sumatera} premountFor={fps}><Region theme={1} name="Sumatera"/></Sequence>
      <Sequence name="Papua" from={cue.papua} durationInFrames={cue.message - cue.papua} premountFor={fps}><Region theme={2} name="Papua"/></Sequence>
      <Sequence name="Tagline dan pesan utama" from={cue.message} durationInFrames={cue.partyReturns - cue.message} premountFor={fps}><MessageScene/></Sequence>
      <Sequence name="Kembali ke pesta" from={cue.partyReturns} durationInFrames={cue.handStart - cue.partyReturns} premountFor={fps}><PartyScene phase="second"/></Sequence>
      <Sequence name="Salam tiga jari" from={cue.handStart} durationInFrames={cue.closing - cue.handStart} premountFor={fps}><HandScene/></Sequence>
      <Sequence name="Tengah malam dan penutup" from={cue.closing} durationInFrames={durationInFrames - cue.closing} premountFor={fps}><PartyScene phase="closing"/></Sequence>
      <Wipe at={cue.smoke} radius={12}/>
      <Wipe at={cue.kalimantan} radius={12} reverse/>
      <Wipe at={cue.partyReturns} radius={12} reverse/>
      <Wipe at={cue.handStart} radius={8}/>
      <AbsoluteFill style={{backgroundImage: `url(${staticFile('ink-grain.png')})`, backgroundSize: '384px 384px', opacity: .64, pointerEvents: 'none'}}/>
      <AbsoluteFill style={{backgroundColor: '#000000', opacity: 1 - edgeGain(frame, durationInFrames - 1), pointerEvents: 'none'}}/>
      <Html5Audio src={staticFile('feast.mp3')} trimBefore={cue.sourceStart} trimAfter={cue.sourceStart + durationInFrames}
        volume={(f) => edgeGain(f, durationInFrames - 1)}/>
    </AbsoluteFill>
  );
};

const Root = () => <Composition id="DontDeadFace" component={DontDeadFace} width={3840} height={1920} fps={25} durationInFrames={1500} defaultProps={{higgsfieldSmoke: ''}}/>;
registerRoot(Root);
