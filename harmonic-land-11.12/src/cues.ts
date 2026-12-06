import {Easing, interpolate} from 'remotion';

export const color = {
  navy: '#0B162C', blue: '#1A2A60', purple: '#4D2894',
  violet: '#8438D8', ice: '#D6E5FA',
};
export const copy = {
  event: 'HARMONIC LAND 11.12',
  yearLead: 'MENUJU',
  year: '2027',
  forest: 'KARHUTLA',
  people: 'SUARA RAKYAT',
  taglineFirst: 'LET THE MUSIC BURN,',
  taglineSecond: 'NOT THE FOREST.',
  date: '31 DESEMBER 2026',
  venue: 'KEDAI SAWAH SEBELAS 12',
};

// Frames use a zero-based timeline. The source trim is also in 25 fps frames.
export const cue = {
  audioStart: 1086,
  openingBeat: 33,
  eventTitle: 108,
  openingYear: 183,
  forest: 376,
  people: 553,
  salute: 719,
  lightRelease: 778,
  peakYear: 805,
  tagline: 1126,
  taglineSecond: 1147,
  identity: 1303,
  identityLocked: 1335,
  fadeInVisual: 30,
  fadeInAudio: 20,
  fadeOut: 1460,
  lastFrame: 1499,
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
export const arrive = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
export const hit = (f: number, t: number, decay = 9) =>
  f < t ? 0 : Math.exp(-(f - t) / decay);

export const accents = [33,49,65,97,108,119,151,172,183,205,221,237,269,307,334,354,365,
  376,392,408,424,440,451,462,482,500,514,537,548,553,580,606,623,633,650,666,677,687,
  698,708,719,735,751,767,778,794,800,805,816,829,843,858,868,880,894,910,927,942,
  959,969,986,1000,1014,1026,1046,1060,1077,1094,1115,1126,1147,1169,1185,1202,1228,
  1255,1271,1287,1298,1303,1313,1319,1335,1340,1351,1364,1381,1408,1430,1448,1463];
export const beat = (f: number) => {
  const recent = accents.findLast((accent) => accent <= f);
  return recent === undefined ? 0 : hit(f, recent, 5);
};

export const rng = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};
