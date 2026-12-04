import React from 'react';
import {AbsoluteFill, Composition, Easing, Html5Audio, OffthreadVideo, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cinders, Crowd, Flames, Fronds, Hand, Smoke, Trees} from './art';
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

const Label = ({children, x, y, size, tracking = 3, anchor = 'middle', length, outline = 0}) => (
  <text x={x} y={y} fontFamily="Anton, sans-serif" fill={ink.ice} textAnchor={anchor}
    fontSize={size} letterSpacing={tracking} textLength={length} lengthAdjust={length ? 'spacingAndGlyphs' : undefined}
    stroke={outline ? ink.navy : undefined} strokeWidth={outline} paintOrder="stroke fill" strokeLinejoin="round">
    {children}
  </text>
);

const EventOpening = () => {
  const f = useCurrentFrame();
  const appear = span(f, 13, 40);
  const leave = span(f, 145, 178, 0, 1, easeBoth);
  const clockAngle = span(f, 13, 145, -22, 0, Easing.linear);
  return (
    <Canvas>
      <g opacity={appear * (1 - leave)} transform={`translate(0 ${span(f, 13, 40, 42, 0) - leave * 38})`}>
        <g transform="translate(800 383)" fill="none">
          <circle r="285" stroke={ink.violet} strokeWidth="3" opacity=".8"/>
          <circle r="264" stroke={ink.purple} strokeWidth="11"/>
          {Array.from({length: 12}, (_, hour) => (
            <path key={hour} d="M0 -273 V-252" transform={`rotate(${hour * 30})`}
              stroke={ink.ice} strokeWidth={hour % 3 === 0 ? 6 : 3} opacity={hour === 0 ? .94 : .48}/>
          ))}
          <path d="M0 0 V-214" transform={`rotate(${clockAngle})`} stroke={ink.ice} strokeWidth="4" opacity=".85"/>
        </g>
        <path d="M285 234 H1315 L1373 283 V499 L1315 552 H285 L227 499 V283Z" fill={ink.navy}/>
        <path d="M285 234 H1315 M285 552 H1315" stroke={ink.violet} strokeWidth="4"/>
        <Label x={800} y={296} size={36} tracking={9}>MALAM TAHUN BARU</Label>
        <Label x={800} y={431} size={142} tracking={3} length={1050} outline={9}>{event.name}</Label>
        <path d="M344 456 H1256" stroke={ink.violet} strokeWidth="5"/>
        <Label x={800} y={515} size={45} tracking={2} length={883}>{event.date} · {event.venue}</Label>
      </g>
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

const ForestScene = ({burning = false, higgsfieldSmoke = ''}) => {
  const f = useCurrentFrame() + (burning ? cue.smoke : 0);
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
        {f < 38 && [0, 1, 2].map((i) => (
          <ellipse key={i} cx="800" cy="398" rx={(180 + i * 35) * span(f, 0, 38, 1.45, 6.5)} ry={(119 + i * 28) * span(f, 0, 38, 1.45, 6.5)}
            fill="none" stroke={i === 1 ? ink.violet : ink.navy} strokeWidth={i === 1 ? 16 : 34} opacity={span(f, 14, 38, 1, 0)}/>
        ))}
      </Canvas>
      {burning && higgsfieldSmoke && (
        <Sequence name="Higgsfield • asap" from={cue.higgsfieldSmoke - cue.smoke}
          durationInFrames={smokeFrames} premountFor={fps}>
          <HiggsfieldSmoke file={higgsfieldSmoke} durationInFrames={smokeFrames}/>
        </Sequence>
      )}
      <Canvas>
        {burning && <g opacity={span(f, 277, 304) * span(f, 413, 440, 1, 0)}>
          <path d="M523 599 H1077 L1094 646 L1077 693 H523 L506 646Z" fill={ink.navy}/>
          <Label x={800} y={665} size={48} tracking={6}>ASAP MENYESAKKAN NAPAS</Label>
        </g>}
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

const RegionsTogether = () => {
  const f = useCurrentFrame();
  return (
    <Canvas>
      <rect width="1600" height="800" fill={ink.blue}/>
      <Smoke frame={f + 670} strength={.85}/>
      {Object.entries(maps).map(([name, path], i) => (
        <g key={name} transform={`translate(${-451 + i * 451} ${span(f, 0, 9, 21 * (i - 1), 0)})`}>
          <path d={path} transform="translate(400 170) scale(.5)" fill={ink.purple} stroke={ink.ice} strokeWidth="7"/>
          <Label x={800} y={543} size={62} tracking={4} outline={10}>{name.toUpperCase()}</Label>
        </g>
      ))}
    </Canvas>
  );
};

const Waves = ({f, cy, alpha = 1}) => (
  <g fill="none" opacity={alpha}>
    {[0, 1, 2, 3, 4].map((i) => {
      const phase = ((f + i * 31) % 155) / 155;
      return (
        <ellipse key={i} cx="800" cy={cy} rx={100 + phase * 1130} ry={45 + phase * 530} stroke={i % 2 ? ink.violet : ink.purple}
          strokeWidth={3 + (1 - phase) * 11} opacity={Math.sin(phase * Math.PI) * .8}/>
      );
    })}
  </g>
);

const CrowdScene = () => {
  const f = useCurrentFrame();
  const abs = f + cue.crowd;
  const entry = span(f, 0, 46, 0, 1, easeOut);
  const word = abs >= cue.rakyat ? 'RAKYAT' : 'SUARA';
  const k = abs - (abs >= cue.rakyat ? cue.rakyat : cue.suara);
  const sx = span(k, 0, 8, 1.28, .94) + span(k, 8, 15, 0, .06);
  return (
    <Canvas>
      <rect width="1600" height="800" fill={ink.blue}/>
      <path d="M800 446 L78 0 H325Z M800 446 L461 0 H609Z M800 446 L756 0 H880Z M800 446 L1019 0 H1193Z M800 446 L1341 0 H1600Z" fill={ink.purple} opacity=".64"/>
      <Waves f={f} cy={454}/>
      <Smoke frame={abs} strength={.49} y={-125}/>
      <Crowd entry={entry}/>
      {k >= 0 && <g transform={`translate(${span(k, 0, 12, word === 'SUARA' ? -65 : 65, 0) + 800} ${span(k, 0, 12, 377, 359)}) scale(${sx})`}>
        <path d="M-465 54 L427 54 L475 98 H-414Z" fill={ink.violet}/>
        <Label x={0} y={55} size={240} tracking={3} length={word === 'SUARA' ? 710 : 880} outline={15}>{word}</Label>
      </g>}
      <Crowd entry={entry} depth={1}/>
      <Cinders frame={abs} count={30} opacity={.48}/>
    </Canvas>
  );
};

const HandScene = () => {
  const f = useCurrentFrame() + cue.handStart;
  const lift = span(f, cue.handStart, cue.handFull - 3, 730, 150, Easing.bezier(.44, .02, .69, .56))
    + span(f, cue.handFull - 3, cue.handFull, 0, -150, Easing.bezier(.2, .28, .72, .87));
  const closing = span(f, cue.closing, cue.closing + 25, 0, 1, easeBoth);
  const post = f - cue.handFull;
  const titleFrame = f - cue.title;
  const titleMove = span(titleFrame, 0, 8, 1.065, .987) + span(titleFrame, 8, 14, 0, .013);
  return (
    <Canvas>
      <defs>
        <clipPath id="lockup"><path d="M684 153 H1466 V695 H684Z"/></clipPath>
        <pattern id="halftone" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.1" fill={ink.navy}/>
          <circle cx="10" cy="10" r="2.1" fill={ink.navy}/>
        </pattern>
      </defs>
      <rect width="1600" height="800" fill={ink.navy}/>
      <path d="M0 740 L510 0 H1060 L577 800 H0Z" fill={ink.blue}/>
      <g transform={`translate(${-closing * 344} 0)`}>
        <ellipse cx="800" cy="408" rx="314" ry="295" fill={ink.purple}/>
        <ellipse cx="800" cy="408" rx="314" ry="295" fill="url(#halftone)" opacity=".58"/>
        <ellipse cx="800" cy="408" rx="336" ry="315" fill="none" stroke={ink.violet} strokeWidth="3"/>
        <ellipse cx="800" cy="408" rx="356" ry="333" fill="none" stroke={ink.violet} strokeWidth="3" strokeDasharray="2 12"/>
        <Waves f={Math.max(0, post)} cy={410} alpha={span(post, 0, 18, .38, 1) * (1 - closing * .64)}/>
        <g stroke={ink.ice} strokeWidth="5" fill="none" opacity={post >= 0 ? span(post, 0, 15, 1, .36) : 0}>
          <path d="M582 220 L525 170 M565 295 L473 273 M568 379 L506 390 M1018 217 L1074 164 M1038 296 L1128 262 M1036 373 L1104 384"/>
        </g>
      </g>
      <Smoke frame={f} strength={.68} y={114}/>
      <Cinders frame={f} count={38} opacity={.64 - closing * .26}/>
      <g transform={`translate(${482 - closing * 337} ${59 + lift}) scale(1.15)`}>
        <Hand/>
      </g>
      {titleFrame >= 0 && <g clipPath="url(#lockup)">
        <path d="M697 158 H1466 V690 H697Z" fill={ink.navy} opacity={span(titleFrame, 0, 9, 0, .94)}/>
        <g transform={`translate(${716 + span(titleFrame, 0, 12, 380, 0)} 0) scale(${titleMove} 1)`}>
          <Label x={0} y={212} size={33} tracking={8} anchor="start">MALAM TAHUN BARU</Label>
          <Label x={0} y={357} size={166} tracking={2} anchor="start" length={539} outline={9}>{event.firstLine}</Label>
          <Label x={0} y={508} size={164} tracking={2} anchor="start" length={725} outline={9}>{event.secondLine}</Label>
          <path d="M0 529 H727 L706 541 H0Z" fill={ink.violet}/>
          <Label x={0} y={594} size={56} tracking={2} anchor="start" length={714}>{event.date} · {event.venue}</Label>
          <Label x={0} y={654} size={38} tracking={4} anchor="start" length={681}>SUARA RAKYAT · HENTIKAN KARHUTLA</Label>
        </g>
      </g>}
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
      <Sequence name="Hutan" durationInFrames={cue.smoke} premountFor={fps}><ForestScene/></Sequence>
      <Sequence name="Identitas acara" durationInFrames={180} premountFor={fps}><EventOpening/></Sequence>
      <Sequence name="Asap dan bara" from={cue.smoke} durationInFrames={cue.kalimantan - cue.smoke} premountFor={fps}><ForestScene burning higgsfieldSmoke={higgsfieldSmoke}/></Sequence>
      <Sequence name="Kalimantan" from={cue.kalimantan} durationInFrames={cue.sumatera - cue.kalimantan} premountFor={fps}><Region theme={0} name="Kalimantan"/></Sequence>
      <Sequence name="Sumatera" from={cue.sumatera} durationInFrames={cue.papua - cue.sumatera} premountFor={fps}><Region theme={1} name="Sumatera"/></Sequence>
      <Sequence name="Papua" from={cue.papua} durationInFrames={cue.regions - cue.papua} premountFor={fps}><Region theme={2} name="Papua"/></Sequence>
      <Sequence name="Tiga wilayah" from={cue.regions} durationInFrames={cue.crowd - cue.regions} premountFor={fps}><RegionsTogether/></Sequence>
      <Sequence name="Warga bersuara" from={cue.crowd} durationInFrames={cue.handStart - cue.crowd} premountFor={fps}><CrowdScene/></Sequence>
      <Sequence name="Salam tiga jari dan judul" from={cue.handStart} durationInFrames={durationInFrames - cue.handStart} premountFor={fps}><HandScene/></Sequence>
      <Wipe at={cue.kalimantan} radius={15}/>
      <Wipe at={cue.sumatera} radius={10} reverse/>
      <Wipe at={cue.papua} radius={10}/>
      <Wipe at={cue.crowd} radius={12} reverse/>
      <Wipe at={cue.handStart} radius={10}/>
      <AbsoluteFill style={{backgroundImage: `url(${staticFile('ink-grain.png')})`, backgroundSize: '384px 384px', opacity: .64, pointerEvents: 'none'}}/>
      <AbsoluteFill style={{backgroundColor: '#000000', opacity: 1 - edgeGain(frame, durationInFrames - 1), pointerEvents: 'none'}}/>
      <Html5Audio src={staticFile('feast.mp3')} trimBefore={cue.sourceStart} trimAfter={cue.sourceStart + durationInFrames}
        volume={(f) => edgeGain(f, durationInFrames - 1)}/>
    </AbsoluteFill>
  );
};

const Root = () => <Composition id="DontDeadFace" component={DontDeadFace} width={3840} height={1920} fps={25} durationInFrames={1500} defaultProps={{higgsfieldSmoke: ''}}/>;
registerRoot(Root);
