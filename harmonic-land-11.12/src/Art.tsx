import type {ReactNode} from 'react';
import {color as C, arrive, beat, cue, hit, ramp, rng} from './cues';

export const Canvas = ({children}: {children: ReactNode}) => (
  <svg width="1920" height="960" viewBox="0 0 1920 960"
    style={{position: 'absolute', inset: 0, overflow: 'hidden'}} aria-hidden>
    {children}
  </svg>
);

export function Star({x, y, size, fill = C.ice, angle = 0}: {
  x: number; y: number; size: number; fill?: string; angle?: number;
}) {
  return <path d="M0 -1 .20 -.19 1 0 .20 .19 0 1 -.20 .19 -1 0 -.20 -.19Z"
    transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} fill={fill}/>;
}

export function Rice({frame, dim = 1}: {frame: number; dim?: number}) {
  return <Canvas>
    <defs>
      <pattern id="fieldDots" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.15" fill={C.ice} opacity=".22"/>
      </pattern>
      <linearGradient id="fieldSky" x2="0" y2="1">
        <stop stopColor={C.navy}/><stop offset="1" stopColor={C.blue}/>
      </linearGradient>
    </defs>
    <rect width="1920" height="960" fill="url(#fieldSky)"/>
    <g opacity={dim}>
      <circle cx="1460" cy="365" r="270" fill={C.purple} opacity=".24"/>
      <circle cx="1460" cy="365" r="239" fill="url(#fieldDots)"/>
      <circle cx="1460" cy="365" r="240" fill="none" stroke={C.violet} strokeWidth="2" opacity=".46"/>
      <path d="M0 592 178 504 347 528 504 475 637 530 765 483 904 543 1048 525 1174 574 1380 479 1574 543 1761 477 1920 535V960H0Z" fill={C.purple}/>
      <path d="m0 598 228-40 185 31 104-53 135 65 233-40 170 47 270-10 200-40 234 33 161-37v406H0Z" fill={C.blue}/>
      <path d="M0 639Q345 628 568 660T1040 662Q1480 605 1920 637V960H0Z" fill={C.navy}/>
      {[0,1,2,3,4,5,6,7].map(i => {
        const y = 659 + i * i * 6;
        const drift = Math.sin(frame * 0.012 + i) * (3 + i);
        return <g key={i}>
          <path d={`M-40 ${y + i * 12} Q 370 ${y - 80 - i * 8} 885 ${y + i * 11} T1970 ${y - i * 12}`}
            fill="none" stroke={i % 2 ? C.blue : C.purple} strokeWidth={4 + i * 4}/>
          <path d={`M-40 ${y + i * 12 + drift} Q 370 ${y - 80 - i * 8 + drift} 885 ${y + i * 11 + drift} T1970 ${y - i * 12 + drift}`}
            fill="none" stroke={C.violet} strokeWidth={1.8 + i * .3} opacity={.42 - i * .02}/>
        </g>;
      })}
      <path d="M897 652Q789 704 773 764T484 960h210q186-146 158-183t88-125Z" fill={C.blue}/>
      <path d="M897 652Q789 704 773 764T484 960" fill="none" stroke={C.violet} strokeWidth="5"/>
      {Array.from({length: 28}, (_, i) => {
        const x = i < 14 ? i * 32 - 25 : 1528 + (i - 14) * 32;
        const s = .4 + rng(i + 30) * 1.1;
        return <g key={i} transform={`translate(${x} 978) scale(${s}) rotate(${rng(i + 38) * 38 - 19})`}>
          <path d="M0 0Q-8-108 23-190M0-35Q-23-111-60-127M5-65Q38-127 69-138" stroke={C.purple} strokeWidth="5" fill="none"/>
          <path d="M21-180q-20-7-16-25 14 1 17 19 4-25 18-29 8 16-17 30m-2 13q-23-9-26-23 19-3 26 19 11-18 27-16-1 15-27 20m-7 14q-22-6-25-22 18 1 26 17 11-15 25-12-6 15-26 17"
            fill={C.violet} opacity=".65"/>
        </g>;
      })}
    </g>
  </Canvas>;
}

export function StageLight({frame, strength = 1, rush = false}: {frame: number; strength?: number; rush?: boolean}) {
  const drive = beat(frame);
  return <Canvas>
    <defs>
      <linearGradient id="beam" x1="0" x2="0" y1="1" y2="0">
        <stop stopColor={C.violet} stopOpacity=".74"/>
        <stop offset="1" stopColor={C.violet} stopOpacity="0"/>
      </linearGradient>
      <pattern id="beamHatch" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <path d="M0 0v13" stroke={C.ice} strokeOpacity=".19" strokeWidth="2.2"/>
      </pattern>
    </defs>
    {[0,1,2,3].map(i => {
      const x = [112,425,1495,1808][i];
      const swing = (i < 2 ? 34 : -34) + 17 * Math.sin(frame * (rush ? .052 : .024) + i * .85);
      return <g key={i} transform={`translate(${x} 759) rotate(${swing})`}
        opacity={strength * (.36 + drive * .2)}>
        <path d="M-28 12-227-1200H227L28 12Z" fill="url(#beam)"/>
        <path d="M-28 12-227-1200H227L28 12Z" fill="url(#beamHatch)" opacity=".5"/>
        <path d="M0 0 94-1040M0 0-94-1040" stroke={C.violet} strokeWidth="2" opacity=".85"/>
      </g>;
    })}
    <g opacity={strength}>
      {[112,425,1495,1808].map((x, i) => <Star key={x} x={x} y={758 + i % 2 * 4}
        size={14 + drive * 12} fill={i % 2 ? C.violet : C.ice}/>)}
    </g>
  </Canvas>;
}

const pieces = ['M-16-8 18 0-13 13Z','M-9-14h16v27H-9Z','M-20 8l14-19 12 15 15-12','M0-13 12 0 0 13-12 0Z'];
export function Confetti({frame, energy = 1, burstAt}: {frame: number; energy?: number; burstAt?: number}) {
  const burst = burstAt === undefined ? 0 : arrive(frame, burstAt, burstAt + 22);
  const local = burstAt === undefined ? 0 : Math.max(0, frame - burstAt);
  return <Canvas>
    {Array.from({length: 48}, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const x = 960 + side * (410 + rng(i + 210) * 610) + Math.sin(i + frame * .022) * 50;
      const y = ((rng(i + 45) * 1080 + frame * (1.75 + rng(i + 61) * 2)) % 1080) - 60;
      const scale = (.37 + rng(i + 810) * 1.1) * (.7 + energy * .38);
      const fill = [C.violet, C.ice, C.purple, C.blue][Math.floor(rng(i + 41) * 4)];
      return <path key={i} d={pieces[i % pieces.length]} fill={i % 4 === 2 ? 'none' : fill}
        stroke={i % 4 === 2 ? fill : C.navy} strokeWidth={i % 4 === 2 ? 4 : 2.4}
        opacity={energy * (.32 + rng(i + 12) * .6)}
        transform={`translate(${x} ${y}) rotate(${rng(i + 46) * 360 + frame * (i % 2 ? 1 : -1)}) scale(${scale})`}/>;
    })}
    {burstAt !== undefined && burst > 0 && local < 95 && Array.from({length: 29}, (_, i) => {
      const angle = i * 2.39996;
      const distance = (90 + rng(i + 734) * 1100) * burst + local * 3.8;
      const x = 960 + Math.cos(angle) * distance;
      const y = 505 + Math.sin(angle) * distance * .62;
      return <path key={i} d={pieces[i % pieces.length]} fill={i % 2 ? C.ice : C.violet}
        opacity={1 - ramp(local, 25, 94)} transform={`translate(${x} ${y}) rotate(${i * 55 + local * 3}) scale(2.25)`}/>;
    })}
  </Canvas>;
}

export function MusicWaves({frame, strength = 1, sweep = false}: {frame: number; strength?: number; sweep?: boolean}) {
  const drive = beat(frame);
  return <Canvas>
    {[0,1,2,3,4,5].map(i => {
      const phase = Math.sin(i * .43 + frame * .029) * (60 + drive * 27);
      const y = sweep ? 800 - arrive(frame, cue.lightRelease, cue.lightRelease + 26) * 710 : 624;
      return <path key={i} d={`M-150 ${y + i * 16} Q300 ${y - 360 + phase} 700 ${y - 78} T1450 ${y - 132 + phase} T2070 ${y - 298}`}
        fill="none" stroke={i === 1 ? C.ice : i % 2 ? C.violet : C.purple}
        opacity={strength * (i === 1 ? .5 : .7)} strokeWidth={i % 2 ? 3 : 10 + drive * 9}/>;
    })}
  </Canvas>;
}

const branch = 'M-17 0-14-240-22-335-87-420-69-428-10-366-5-493 12-495 17-365 60-413 81-409 21-330 13-239 24 0Z';
function Tree({x, base, s, fill, n}: {x: number; base: number; s: number; fill: string; n: number}) {
  return <g transform={`translate(${x} ${base}) scale(${s})`} fill={fill}>
    <path d={branch}/>
    {Array.from({length: 8}, (_, i) => {
      const cx = (i - 3.5) * 17 + rng(n + i * 8) * 60 - 30;
      const cy = -460 + Math.abs(i - 4) * 13 - rng(i + n) * 72;
      const rx = 32 + rng(i + n + 634) * 55;
      return <path key={i} transform={`translate(${cx} ${cy}) scale(${rx / 65})`}
        d="M-75 16-82-7-64-26-38-27-31-49 1-57 27-49 38-27 66-31 83-12 76 11 48 24 12 18-18 35-50 28Z"/>;
    })}
  </g>;
}

export function Forest({frame}: {frame: number}) {
  return <Canvas>
    <rect width="1920" height="960" fill={C.blue}/>
    <circle cx="1010" cy="400" r="280" fill={C.purple} opacity=".56"/>
    <path d="M0 764 350 635 720 686 971 591 1378 716 1680 588 1920 702V960H0Z" fill={C.purple}/>
    {[C.purple, C.blue, C.navy].map((fill, layer) => <g key={fill}
      transform={`translate(${Math.sin(frame * .02 + layer) * (10 + layer * 5)} 0)`}>
      {Array.from({length: layer === 2 ? 10 : 16}, (_, i) => {
        const x = layer === 2 ? (i < 5 ? -50 + i * 110 : 1530 + (i - 5) * 110) : i * 135 - 48;
        return <Tree key={i} x={x} base={846 + layer * 75} s={.5 + layer * .21 + rng(i * 3 + layer) * .58}
          n={i + layer * 39} fill={fill}/>;
      })}
    </g>)}
    <path d="M0 880Q326 838 626 895T1140 903Q1550 840 1920 866V960H0Z" fill={C.navy}/>
  </Canvas>;
}

const smokeShape = 'M-262 65C-223 43-244 9-198-7S-127 23-88-13-107-66-66-97-7-89 18-117 48-167 95-153 154-111 130-80 90-75 100-50 151-49 178-76 209-91 238-75 258-19 222 6 153 2 158 28 249 22 263 51 207 95 141 80 42 54 13 92-102 111-145 96-223 110-262 65Z';
export function Smoke({frame, foreground = false}: {frame: number; foreground?: boolean}) {
  const t = frame - cue.forest;
  const front = arrive(t, 94, 168);
  return <Canvas>
    <defs>
      <pattern id={foreground ? 'smokeFrontDot' : 'smokeBackDot'} width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="1" fill={C.ice} opacity=".19"/>
      </pattern>
    </defs>
    {Array.from({length: foreground ? 6 : 9}, (_, i) => {
      const x = foreground ? -790 + front * 2320 + i * 283 : 90 + i * 252 + Math.sin(t * .023 + i) * 113;
      const y = foreground ? 544 + Math.sin(i * 1.45) * 140 - front * 110 : 760 - (i % 3) * 120 - t * .65;
      const scale = foreground ? 2.4 + rng(i + 15) * .7 : .85 + rng(i + 221) * 1.1;
      return <g key={i} opacity={foreground ? (.67 + i % 2 * .14) * ramp(t, 91, 109) : .38}
        transform={`translate(${x} ${y}) rotate(${-18 + i * 6}) scale(${scale})`}>
        <path d={smokeShape} fill={i % 3 === 0 ? C.blue : C.purple} stroke={C.violet} strokeWidth={foreground ? 2 : 1}/>
        <path d={smokeShape} fill={`url(#${foreground ? 'smokeFrontDot' : 'smokeBackDot'})`}/>
      </g>;
    })}
    {foreground && Array.from({length: 35}, (_, i) => {
      const x = rng(i + 513) * 1920 + Math.sin(i + t * .06) * 50;
      const y = 900 - ((40 + rng(i + 724) * 540 + t * (1.3 + rng(i + 94))) % 580);
      return <Star key={i} x={x} y={y} size={2.5 + rng(i + 66) * 6} angle={25}
        fill={i % 4 ? C.violet : C.ice}/>;
    })}
  </Canvas>;
}

export function Crowd({frame}: {frame: number}) {
  return <Canvas>
    {[0,1,2].map(row => <g key={row}>
      {Array.from({length: 14}, (_, i) => {
        const x = i * 160 - 60 + row * 52 + rng(i + row * 10) * 40;
        const y = 785 + row * 93 + rng(i + 289) * 45 + Math.sin(i + frame * .055) * (2 + row);
        const s = .76 + row * .19 + rng(i + 67) * .4;
        return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}
          fill={[C.purple,C.blue,C.navy][row]} stroke={row < 2 ? C.violet : C.purple} strokeWidth="3">
          <path d={i % 3 === 0
            ? 'M-99 170-75 95Q-56 71-24 64l4-23q-16-6-18-35-4-55 33-65 43-11 45 39l-3 38q-3 13-17 26l6 22q39 8 53 33l17 71Z'
            : 'M-100 170l19-62Q-68 77-24 66l5-23Q-43 29-40-10q2-47 40-48 37 0 41 46 1 37-22 55l5 23q45 13 57 42l19 62Z'}/>
        </g>;
      })}
    </g>)}
  </Canvas>;
}

// One silhouette and its ink detail share the same group transform.
export function Salute({frame}: {frame: number}) {
  const local = frame - cue.salute;
  const rise = arrive(local, -9, 0);
  const land = hit(local, 0, 5);
  const exit = arrive(frame, cue.lightRelease, cue.lightRelease + 19);
  const hand = 'M-127 358-106 223Q-109 203-138 164-171 117-169 56-171 16-150-18L-132-53-135-222Q-136-252-111-254-85-254-83-224l6 132 6-200Q-70-326-44-325-18-324-18-289l-3 187 11-166q3-31 28-30 27 2 25 33l-4 191q18-14 38 1 18 13 15 45 27 7 33 35l-1 94q-5 43-42 86-18 22-23 65l3 106Z';
  return <Canvas>
    <defs>
      <pattern id="handDots" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.1" fill={C.blue} opacity=".49"/>
      </pattern>
    </defs>
    <g opacity={1 - exit} transform={`translate(968 ${530 + (1 - rise) * 765 - land * 13 - exit * 72}) scale(${.94 + land * .05 + exit * .4})`}>
      <circle cy="-15" r="293" fill={C.purple} stroke={C.violet} strokeWidth="5"/>
      <circle cy="-15" r="274" fill="none" stroke={C.ice} strokeWidth="3" strokeDasharray="3 12" opacity=".65"/>
      <path d={hand} transform="translate(16 13)" fill={C.violet} stroke={C.navy} strokeWidth="24" strokeLinejoin="round"/>
      <path d={hand} fill={C.ice} stroke={C.navy} strokeWidth="17" strokeLinejoin="round"/>
      <path d="M-157 100Q-102 168-67 147q44-23 80-6l70-33q-2 41-32 73-25 31-25 73l2 97h-144l19-137q-16-29-33-51Z"
        fill={C.violet} opacity=".57"/>
      <path d={hand} fill="url(#handDots)" opacity=".48"/>
      <path d="M-81-97l1 93m57-98-5 93m-104-24 8 55m27 145q37-41 88-28m-86-31q34-35 57-28"
        fill="none" stroke={C.blue} strokeWidth="5.5" strokeLinecap="round"/>
      <path d="M41-74q23-11 39 8 13 15 10 35-11 24-31 35L21 22-4-11 31-38Z"
        fill={C.violet} stroke={C.navy} strokeWidth="8" strokeLinejoin="round"/>
      <path d="M-152 15Q-136-12-104 3l46 30 78-17Q46 9 61 25 76 45 52 60L-26 90q-33 13-60-9l-37-27"
        fill={C.ice} stroke={C.navy} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M28 24q-11 9-8 20 4 10 17 15M-113-226l2 28m69-99-1 31m59-9-2 29"
        fill="none" stroke={C.purple} strokeWidth="4.5" strokeLinecap="round"/>
    </g>
  </Canvas>;
}

export function Wipe({frame, at, reverse = false}: {frame: number; at: number; reverse?: boolean}) {
  const local = frame - at;
  if (local < -14 || local > 14) return null;
  const move = ramp(local, -14, 14);
  const x = reverse ? 3000 - move * 6000 : -3000 + move * 6000;
  return <Canvas>
    <g transform={`translate(${x} 0) skewX(-23)`}>
      <path d="M-1040-20H1040V980H-1040Z" fill={C.navy}/>
      <path d="M-1010-20h590v1000h-590ZM450-20h550v1000H450Z" fill={C.purple}/>
      <path d="M-1010-20h92v1000h-92ZM910-20h90v1000h-90Z" fill={C.violet}/>
      <path d="M-880-20h7v1000h-7ZM847-20h7v1000h-7Z" fill={C.ice}/>
    </g>
  </Canvas>;
}

export function ForestSweep({frame}: {frame: number}) {
  const local = frame - cue.forest;
  if (local < -17 || local > 22) return null;
  const coverage = ramp(local, -17, 22);
  return <Canvas>
    <g transform={`translate(${-1770 + coverage * 5010} ${623 - coverage * 390}) rotate(-15)`}>
      <path d="M-1200-230Q-630-20-260-240T1120-360L1320 220Q840 310 620 224T-50 244-1300 430Z"
        fill={C.purple}/>
      <path d="M-1290-64Q-665 168-262-100T1220-221" stroke={C.violet} strokeWidth="18" fill="none"/>
      <path d="M-1290-35Q-665 198-262-63T1220-192" stroke={C.ice} strokeWidth="3" fill="none" opacity=".55"/>
      {Array.from({length: 8}, (_, i) => <path key={i} d={smokeShape}
        transform={`translate(${-930 + i * 270} ${Math.cos(i) * 190 - 125}) scale(2.35)`}
        fill={i % 3 === 0 ? C.blue : C.purple} stroke={C.violet} strokeWidth="1.5"/>)}
    </g>
  </Canvas>;
}
