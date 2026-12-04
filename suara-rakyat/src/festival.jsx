import React from 'react';
import {Crowd} from './art';
import {ink} from './palette';

export const festival = {
  gold: '#FFD484',
  mint: '#82F1DA',
  coral: '#FF79AA',
  panel: '#17154A',
};

const colors = [festival.gold, festival.mint, festival.coral, ink.ice, ink.violet];
const seed = (n) => (Math.sin(n * 128.127 + 9.3) * 28462.336) % 1 + 1;
const unit = (n) => seed(n) % 1;

const Firework = ({frame, x, y, radius, color}) => {
  if (frame < 0 || frame >= 66) return null;
  const age = frame / 66;
  const spread = 1 - (1 - age) ** 2.6;
  const fade = (1 - age) ** .76;
  return (
    <g transform={`translate(${x} ${y + age * age * 39})`} stroke={color} strokeLinecap="round"
      opacity={Math.min(frame / 4, 1) * fade}>
      {Array.from({length: 20}, (_, i) => {
        const a = i * Math.PI / 10 + (unit(i + 202) - .5) * .14;
        const reach = radius * spread * (.73 + .35 * unit(i + 187));
        const tail = Math.max(reach - (17 + unit(i) * 46) * (1 - age * .56), 8);
        return <line key={i} x1={Math.cos(a) * tail} y1={Math.sin(a) * tail}
          x2={Math.cos(a) * reach} y2={Math.sin(a) * reach} strokeWidth={i % 3 === 0 ? 4.5 : 2.3}/>;
      })}
    </g>
  );
};

const Confetti = ({frame}) => (
  <g>
    {Array.from({length: 104}, (_, i) => {
      const y = (unit(i + 232) * 930 + frame * (1.8 + unit(i + 603) * 3.1)) % 930 - 66;
      const x = unit(i + 111) * 1600 + Math.sin(frame / 14 + i) * 30;
      const tilt = frame * (2 + unit(i + 299) * 5) + i * 42;
      const scale = .57 + unit(i + 768) * .76;
      return <path key={i} d={i % 3 ? 'M-6 -2 L5 -4 L7 3 L-5 5Z' : 'M-2 -9 L4 -5 L2 9 L-4 5Z'}
        transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}
        fill={colors[i % colors.length]} opacity={.43 + unit(i + 10) * .52}/>;
    })}
  </g>
);

export const FestivalStage = ({frame, midnight}) => {
  const cycle = (frame + 30) % 156;
  const sweep = Math.sin(frame / 22) * 130;
  const atMidnight = frame - midnight;
  return (
    <>
      <defs>
        <radialGradient id="fest-light" cx=".5" cy=".48" r=".69">
          <stop offset="0" stopColor={ink.violet}/>
          <stop offset=".49" stopColor={festival.panel}/>
          <stop offset="1" stopColor={ink.navy}/>
        </radialGradient>
      </defs>
      <rect width="1600" height="800" fill="url(#fest-light)"/>
      <path d="M0 0 H1600 V80 H0Z M0 0 H94 V690 H60 L0 570Z M1506 0 H1600 V570 L1540 690 H1506Z" fill={ink.navy}/>
      <path d="M61 61 H1539 M62 63 V600 M1538 63 V600" fill="none" stroke={festival.gold} strokeWidth="3" opacity=".65"/>
      <g opacity=".31">
        <path d={`M168 85 L${495 + sweep} 660 L${790 + sweep} 660Z`} fill={festival.mint}/>
        <path d={`M1432 85 L${815 - sweep} 660 L${1105 - sweep} 660Z`} fill={festival.coral}/>
        <path d={`M410 85 L${sweep - 180} 680 L${137 + sweep} 680Z`} fill={ink.violet}/>
        <path d={`M1190 85 L${1463 - sweep} 680 L${1780 - sweep} 680Z`} fill={festival.gold}/>
      </g>
      {[440, 501, 566, 637].map((r, i) => (
        <ellipse key={r} cx="800" cy="403" rx={r + Math.sin(frame / 14 + i) * 21} ry={r * .56}
          fill="none" stroke={colors[i]} strokeWidth={i % 2 ? 2 : 4} opacity={.19 + i * .035}/>
      ))}
      {Array.from({length: 12}, (_, i) => (
        <g key={i} transform={`translate(${132 + i * 121.5} 76)`}>
          <rect x="-21" width="42" height="14" rx="3" fill={colors[i % colors.length]} opacity=".83"/>
          <path d="M-8 17 H8" stroke={ink.ice} strokeWidth="3" opacity=".6"/>
        </g>
      ))}
      <Firework frame={cycle} x={290} y={210} radius={183} color={festival.gold}/>
      <Firework frame={(cycle + 92) % 156} x={1320} y={202} radius={195} color={festival.mint}/>
      <Firework frame={(cycle + 36) % 156} x={1063} y={140} radius={136} color={festival.coral}/>
      <Firework frame={atMidnight} x={800} y={262} radius={355} color={festival.gold}/>
      <Firework frame={atMidnight - 8} x={362} y={232} radius={220} color={festival.coral}/>
      <Firework frame={atMidnight - 12} x={1243} y={232} radius={224} color={festival.mint}/>
      <Confetti frame={frame}/>
    </>
  );
};

export const FestivalAudience = ({frame, close = false}) => {
  const bounce = Math.sin(frame * .29) * 8;
  const colorsByDepth = close ? festival.coral : festival.mint;
  return (
    <g transform={`translate(0 ${close ? 7 + bounce : -29 - bounce})`}>
      <Crowd entry={1} depth={close ? 1 : 0}/>
      {Array.from({length: close ? 12 : 9}, (_, i) => {
        const x = 62 + i * (close ? 134 : 181) + (unit(i + 22) - .5) * 52;
        const y = 783 - unit(i + 37) * 46;
        const angle = Math.sin(frame / 13 + i * 1.7) * 19 + (i % 2 ? 13 : -18);
        const height = (close ? 1.03 : .84) + unit(i + 25) * .28;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${angle}) scale(${i % 2 ? 1 : -1} ${height})`}>
            <path d="M6 34 Q4 -20 -18 -73 L-43 -134 Q-51 -158 -44 -176 L-43 -192 Q-43 -202 -36 -202 Q-29 -202 -28 -190 L-25 -174 L-13 -191 Q-7 -200 0 -195 Q5 -191 0 -180 L-9 -160 Q1 -156 0 -147 Q-1 -137 -13 -132 L19 -77 Q36 -46 43 28Z"
              fill={ink.navy} stroke={colorsByDepth} strokeWidth="3.2"/>
            <path d="M-20 -128 L11 -70" fill="none" stroke={colorsByDepth} strokeWidth="2" opacity=".54"/>
            {i % 3 === 0 && <path d="M-26 -137 L-8 -145" stroke={festival.gold} strokeWidth="8"/>}
          </g>
        );
      })}
    </g>
  );
};
