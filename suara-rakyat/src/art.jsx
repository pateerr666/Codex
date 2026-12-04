import React from 'react';
import {ink} from './palette';

const seed = (n) => ((Math.sin(n * 193.783 + 1.27) * 74917.21) % 1 + 1) % 1;

const canopies = [
  'M-104 -74 Q-103 -106 -70 -108 Q-70 -137 -33 -133 Q-10 -158 21 -137 Q59 -146 71 -119 Q106 -122 111 -90 Q113 -67 68 -69 L45 -61 L13 -70 L-28 -60 L-48 -69 Q-96 -57 -104 -74Z',
  'M-99 -96 Q-91 -122 -60 -124 Q-37 -150 0 -139 Q32 -154 54 -128 Q87 -133 105 -107 Q116 -85 90 -77 L58 -78 L21 -64 L-19 -74 L-60 -69 Q-103 -69 -99 -96Z',
  'M-113 -102 Q-93 -127 -69 -118 Q-66 -146 -32 -148 Q-5 -148 12 -132 Q45 -148 69 -119 Q100 -126 114 -96 Q98 -74 65 -81 Q34 -63 6 -78 L-20 -69 L-58 -82 Q-96 -76 -113 -102Z',
];

export const Trees = ({variant = 0, fill = ink.blue, detail = ink.ice, edge = false}) => (
  <g>
    {Array.from({length: edge ? 13 : 18}, (_, index) => {
      const n = index + variant * 31;
      const x = edge ? (index < 6 ? index * 58 - 120 : 1345 + (index - 6) * 62) : index * 106 - 98;
      const scale = (edge ? 1.45 : 0.78) + seed(n) * (edge ? 0.85 : 0.64);
      const y = edge ? 810 : 609 + seed(n + 93) * 113;
      return (
        <g key={index} transform={`translate(${x} ${y}) scale(${scale} ${scale * (0.83 + seed(n + 5) * 0.35)})`}>
          <path d="M-20 16 Q-9 -10 -7 -82 L-59 -111 L-53 -117 L-5 -96 L14 -137 L22 -134 L12 -91 L62 -118 L65 -108 L15 -76 Q17 -20 28 15 L51 39 H-55Z" fill={fill}/>
          <path d={canopies[(index + variant) % canopies.length]} fill={fill}/>
          <path d="M-82 -99 Q-55 -118 -20 -108 M-45 -123 Q-20 -138 6 -124 M21 -121 Q48 -135 71 -105 M-69 -83 Q-45 -93 -30 -87 M41 -94 Q57 -105 79 -93 M6 -69 Q2 -20 10 12" fill="none" stroke={detail} opacity={edge ? '.29' : '.19'} strokeWidth="2.1"/>
        </g>
      );
    })}
  </g>
);

export const Fronds = ({x, y, scale = 1, flip = false}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
    {[0, 23, 48, 74, 100].map((angle) => (
      <g key={angle} transform={`rotate(${angle})`}>
        <path d="M0 6 Q16 -75 102 -112 Q105 -56 0 6Z" fill={ink.blue} stroke={ink.navy} strokeWidth="3"/>
        <path d="M0 6 Q43 -63 102 -112 M26 -35 L27 -68 M39 -51 L66 -51 M52 -68 L60 -88 M67 -82 L86 -77" stroke={ink.violet} opacity=".62" fill="none" strokeWidth="2"/>
      </g>
    ))}
  </g>
);

export const Smoke = ({frame, strength = 1, y = 0}) => (
  <g transform={`translate(0 ${y})`} opacity={strength}>
    {[0, 1, 2, 3].map((i) => {
      const shift = Math.sin(frame / (68 + i * 13) + i * 1.6) * (64 + i * 26);
      const rise = Math.cos(frame / 91 + i * 2) * 38;
      return (
        <g key={i} transform={`translate(${shift} ${rise + i * 75})`}>
          <path d="M-300 424 C-95 397 8 404 132 345 S375 289 514 325 S762 367 886 284 S1052 212 1209 243 S1485 306 1800 158 L1840 414 C1600 463 1409 337 1251 354 S1067 440 935 445 S702 380 583 410 S270 506 146 468 S-71 468 -290 491Z" fill={i % 3 === 0 ? ink.violet : ink.purple} opacity={i === 0 ? '.29' : '.55'}/>
          <path d="M-220 428 C-60 413 20 411 132 355 S376 300 510 335 S757 376 886 295 S1051 223 1209 253 S1490 315 1800 168" fill="none" stroke={ink.ice} strokeWidth="2" opacity=".18"/>
        </g>
      );
    })}
  </g>
);

export const Cinders = ({frame, count = 52, opacity = 1}) => (
  <g opacity={opacity}>
    {Array.from({length: count}, (_, i) => {
      const cycle = (frame * (1.1 + seed(i + 54) * 2.7) + seed(i + 32) * 500) % 500;
      const x = seed(i + 66) * 1620 + Math.sin(cycle / 44 + i) * 19;
      const y = 822 - cycle;
      const w = 3 + seed(i + 17) * 8;
      return <path key={i} d={`M${x} ${y} l${w} -${w * 2.7} l${w * 0.68} ${w * 1.6}z`} fill={i % 9 ? ink.violet : ink.ice} opacity={Math.sin(cycle / 500 * Math.PI) * .82}/>;
    })}
  </g>
);

export const Flames = ({frame, opacity = 1}) => (
  <g opacity={opacity}>
    {Array.from({length: 23}, (_, i) => {
      const x = (i / 22) * 1600;
      const h = 36 + seed(i + 45) * 138;
      const lick = Math.sin(frame / 10 + i * 3.4);
      const l = 20 + seed(i + 60) * 42;
      return (
        <g key={i} transform={`translate(${x} 807) scale(1 ${.7 + .15 * lick})`}>
          <path d={`M-${l} 0 L${-l * .55} -${h * .74} L-5 -${h * .48} L${lick * 28 + 13} -${h} L${l * .73} -${h * .4} L${l} 0Z`} fill={i % 4 ? ink.purple : ink.violet}/>
          <path d={`M-${l * .48} 4 L${5 + lick * 6} -${h * .58} L${l * .67} 4Z`} fill={ink.violet} opacity=".78"/>
        </g>
      );
    })}
  </g>
);

const personPaths = [
  'M-94 118 Q-87 40 -55 20 L-29 6 L-28 -14 Q-49 -33 -43 -76 Q-38 -112 0 -114 Q41 -115 46 -77 L47 -57 L60 -40 L48 -33 Q47 -13 29 -6 L29 9 Q69 27 82 53 L96 118Z',
  'M-96 118 Q-89 49 -69 28 Q-49 12 -33 5 L-34 -17 Q-57 -26 -58 -57 Q-58 -105 -20 -114 Q13 -131 49 -101 Q62 -80 53 -42 L60 -26 L49 -25 L47 -5 L29 3 L31 13 Q62 20 82 45 L99 118Z',
  'M-99 118 Q-92 50 -65 26 L-32 9 L-32 -3 Q-67 3 -63 -46 Q-64 -111 -21 -119 Q23 -137 54 -94 Q69 -71 59 -26 Q56 -2 34 3 L34 10 Q71 22 86 49 L101 118Z',
  'M-101 118 Q-92 54 -66 36 L-38 24 Q-57 12 -62 -16 L-66 -48 Q-63 -110 -22 -119 Q20 -133 48 -98 Q59 -83 60 -50 L70 -31 L59 -26 L53 -8 L40 -2 L41 17 Q72 20 97 55 L106 118Z',
];

export const Crowd = ({entry, depth = 0}) => (
  <g>
    {Array.from({length: depth ? 10 : 14}, (_, i) => {
      const count = depth ? 10 : 14;
      const half = i < count / 2 ? -1 : 1;
      const x = i * (1690 / (count - 1)) - 45 + half * (1 - entry) * 290;
      const y = (depth ? 752 : 601) + seed(i + 99 + depth * 41) * (depth ? 40 : 105);
      const s = (depth ? 1.16 : .74) + seed(i + depth * 17) * .48;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${half * s} ${s})`}>
          <path d={personPaths[(i + depth) % 4]} fill={depth ? ink.navy : ink.blue} stroke={depth ? ink.purple : ink.violet} strokeWidth={depth ? 3 : 2}/>
          <path d="M-52 37 Q-61 65 -64 99 M27 20 L46 36 M15 -64 L32 -66" fill="none" stroke={depth ? ink.purple : ink.violet} opacity=".56" strokeWidth="2.2"/>
          {i % 4 === 2 && <path d="M-48 -52 Q-14 -44 47 -53 L49 -29 Q14 -4 -41 -27Z" fill={ink.purple} stroke={ink.violet} strokeWidth="3"/>}
        </g>
      );
    })}
  </g>
);

export const Hand = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M215 614 L215 527 C212 496 199 482 178 452 C157 421 151 390 151 359 L145 296 L130 137 Q126 119 131 101 Q135 83 153 83 Q172 83 178 106 L206 274 Q207 280 215 279 L219 70 Q220 37 245 37 Q270 37 272 68 L278 272 Q279 278 286 277 L305 107 Q308 78 330 80 Q354 81 352 109 L342 294 C353 276 373 277 388 287 C406 299 419 324 419 355 L411 411 C409 446 388 477 367 500 L360 614Z" fill={ink.violet} stroke={ink.ice} strokeWidth="8"/>
    <path d="M346 294 Q357 286 368 292 Q392 306 394 335 Q395 358 384 371 Q373 386 350 369 L331 352 Q315 335 321 318 Q324 304 342 305 L367 320" fill={ink.purple} stroke={ink.navy} strokeWidth="6"/>
    <path d="M173 373 Q164 352 177 338 Q190 323 209 330 Q252 350 293 343 L350 326 Q373 318 382 331 Q394 350 375 366 Q355 382 327 390 L283 405 Q235 419 208 444 Q181 428 173 373Z" fill={ink.violet} stroke={ink.navy} strokeWidth="6.5"/>
    <path d="M214 612 L215 528 Q213 500 192 471 Q227 489 264 478 Q280 467 284 429 Q334 420 370 393 Q388 379 405 376 L410 413 Q405 451 367 500 L360 614Z" fill={ink.purple} opacity=".72"/>
    <path d="M218 279 L229 307 M286 277 L277 308 M341 294 L316 317 M189 377 Q226 348 256 369 M279 405 Q280 445 251 461 M317 428 Q335 415 354 409 M224 532 L224 585 M348 501 Q343 545 343 579" fill="none" stroke={ink.navy} strokeWidth="4.5" opacity=".92"/>
    <path d="M140 113 Q139 92 152 93 Q162 92 166 112 L174 151 M231 80 Q231 51 244 50 Q257 49 260 77 L261 110 M316 123 Q317 93 329 92 Q341 91 340 114 L337 143 M222 333 Q261 351 293 344 L347 330 M163 270 L172 319 M228 503 Q238 522 237 556" fill="none" stroke={ink.ice} strokeWidth="3" opacity=".84"/>
    <path d="M215 570 Q276 587 363 553 L365 618 H211Z" fill={ink.navy}/>
    <path d="M216 570 Q277 584 363 553 M218 589 Q283 602 362 573" fill="none" stroke={ink.ice} strokeWidth="4"/>
  </g>
);
