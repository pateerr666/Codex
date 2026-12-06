import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {outfit, useOutfit} from './fonts';
import {Canvas, Confetti, Crowd, Forest, ForestSweep, MusicWaves, Rice, Salute, Smoke, StageLight, Star, Wipe} from './Art';
import {arrive, beat, color as C, copy, cue, hit, ramp, rng} from './cues';


function Type({children, y, size, progress = 1, outline = false, punch = 0, fill = C.ice, style}: {
  children: ReactNode; y: number; size: number; progress?: number; outline?: boolean;
  punch?: number; fill?: string; style?: CSSProperties;
}) {
  const transform = `translateY(${(1 - progress) * 95}px) scale(${.83 + .17 * progress + punch * .03})`;
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center',
    lineHeight: .84, whiteSpace: 'nowrap', color: outline ? 'transparent' : fill,
    WebkitTextStroke: outline ? '2px #8438D8' : undefined,
    textShadow: outline ? undefined : '5px 6px 0 #1A2A60, 10px 12px 0 #0B162C',
    fontFamily: outfit, fontWeight: 800, fontSize: size, letterSpacing: '-0.025em',
    opacity: progress, transform, ...style}}>
    {children}
  </div>;
}

const yearLeadStyle: CSSProperties = {
  fontWeight: 500,
  letterSpacing: '.14em',
  paddingLeft: '.14em',
};

function YearLead({y, progress}: {y: number; progress: number}) {
  return <Type y={y} size={79} progress={progress} style={yearLeadStyle}>
    {copy.yearLead}
  </Type>;
}

function Sunburst({frame, strength, center = 480}: {frame: number; strength: number; center?: number}) {
  const radius = 340 + beat(frame) * 11;
  return <Canvas>
    <defs>
      <pattern id="discInk" patternUnits="userSpaceOnUse" width="10" height="10">
        <circle cx="2.5" cy="2.5" r="1.5" fill={C.ice} opacity=".45"/>
      </pattern>
    </defs>
    <g transform={`translate(960 ${center})`} opacity={strength}>
      <circle r={radius} fill={C.navy} stroke={C.violet} strokeWidth="3"/>
      <circle r={radius - 11} fill="url(#discInk)" opacity=".34"/>
      <circle r={radius + 31} fill="none" stroke={C.violet} strokeWidth="8" strokeDasharray="89 23 7 23"
        transform={`rotate(${frame * .18})`} opacity=".7"/>
      <circle r={radius + 68} fill="none" stroke={C.ice} strokeWidth="2" strokeDasharray="2 13"
        transform={`rotate(${-frame * .33})`} opacity=".62"/>
      <path d="M-800 0H800M0-425V425" stroke={C.violet} strokeDasharray="6 14" strokeWidth="2" opacity=".38"/>
      {[0,1,2,3].map(i => {
        const a = .63 + i * Math.PI / 2 + Math.sin(frame * .01) * .12;
        return <Star key={i} x={Math.cos(a) * 465} y={Math.sin(a) * 415}
          size={14 + beat(frame) * 9} fill={i % 2 ? C.ice : C.violet}/>;
      })}
    </g>
  </Canvas>;
}

function LevelMeter({frame, strength}: {frame: number; strength: number}) {
  return <Canvas>
    {[108, 1812].map((x, side) => <g key={x} opacity={strength} transform={`translate(${x} 492)`}>
      {Array.from({length: 13}, (_, i) => {
        const width = 9 + (89 * (.1 + rng(i + 440) * .9)) *
          (.58 + .22 * Math.sin(i + frame * .13) + beat(frame) * .27);
        return <rect key={i} x={side ? -width : 0} y={(i - 6) * 11} width={width} height="4"
          fill={i % 4 === 0 ? C.ice : C.violet}/>;
      })}
      <path d={side ? 'M0-89h-92m92 178h-92' : 'M0-89h92M0 89h92'}
        fill="none" stroke={C.ice} opacity=".4"/>
    </g>)}
  </Canvas>;
}

function FrameLines({emphasis = 1}: {emphasis?: number}) {
  return <Canvas>
    <path d="M59 159V54H192m1536 0h133v105m0 642v105h-133M192 906H59V801"
      stroke={C.violet} strokeWidth="2" fill="none" opacity={emphasis * .82}/>
    <path d="M64 91h41M64 107h25m1767-16h-41m41 16h-25M64 869h41m-41-16h25m1767 16h-41m41-16h-25"
      stroke={C.ice} strokeWidth="2" opacity={emphasis * .57}/>
  </Canvas>;
}

function Opening({frame}: {frame: number}) {
  const intro = ramp(frame, cue.openingBeat, cue.openingBeat + 35);
  const year = arrive(frame, cue.openingYear, cue.openingYear + 16);
  const title = arrive(frame, cue.eventTitle, cue.eventTitle + 17);
  const anticipation = ramp(frame, cue.forest - 30, cue.forest);
  return <>
    <Rice frame={frame}/>
    <StageLight frame={frame} strength={intro * .86}/>
    <Sunburst frame={frame} strength={intro * .68}/>
    <MusicWaves frame={frame} strength={intro * (.45 + anticipation * .5)}/>
    <Confetti frame={frame} energy={intro * .8} burstAt={cue.openingYear}/>
    <LevelMeter frame={frame} strength={intro}/>
    <FrameLines/>
    <Type y={347 - year * 116} size={153 - year * 52} progress={title}
      punch={hit(frame, cue.eventTitle)}>{copy.event}</Type>
    <YearLead y={355} progress={year}/>
    <Type y={414} size={465} progress={year} punch={hit(frame, cue.openingYear)}>{copy.year}</Type>
    <div style={{position:'absolute', top: 818, left: 0, right:0, margin:'auto', height: 3, width: 188 * year,
      background: C.violet}}/>
  </>;
}

function ForestInterlude({frame}: {frame: number}) {
  const local = frame - cue.forest;
  return <>
    <Forest frame={frame}/>
    <Smoke frame={frame}/>
    <FrameLines emphasis={.54}/>
    <MusicWaves frame={frame} strength={(1 - ramp(local, 2, 37)) * .73}/>
    <Type y={355} size={222} progress={arrive(local, 12, 31)}
      style={{opacity: arrive(local, 12, 31) * (1 - ramp(local, 112, 164))}}>
      {copy.forest}
    </Type>
    <Smoke frame={frame} foreground/>
  </>;
}

function Solidarity({frame}: {frame: number}) {
  const local = frame - cue.people;
  const handComing = arrive(frame, cue.salute - 18, cue.salute - 6);
  const light = arrive(frame, cue.salute - 8, cue.salute + 8);
  return <>
    <Rice frame={frame} dim={.52}/>
    <StageLight frame={frame} strength={.22 + light * .48}/>
    <Sunburst frame={frame} strength={.24 + light * .36} center={510}/>
    <Crowd frame={frame}/>
    <FrameLines emphasis={.75}/>
    <Type y={332 - handComing * 179} size={191 - handComing * 82}
      progress={arrive(local, 12, 27)}
      style={{opacity: arrive(local, 12, 27) * (1 - ramp(frame, cue.salute - 3, cue.salute + 10))}}>
      {copy.people}
    </Type>
  </>;
}

function LightRelease({frame}: {frame: number}) {
  const local = frame - cue.lightRelease;
  const op = 1 - ramp(local, 17, 37);
  return <>
    <Canvas>
      {[0,1,2,3].map(i => <ellipse key={i} cx="960" cy="505"
        rx={56 + arrive(local, i * 3, 34 + i * 3) * 1100}
        ry={35 + arrive(local, i * 3, 34 + i * 3) * 586}
        stroke={i === 1 ? C.ice : C.violet} fill="none" strokeWidth={27 - i * 5}
        opacity={op * (.8 - i * .15) * ramp(local, i * 3, i * 3 + 4)}/>)}
    </Canvas>
    <MusicWaves frame={frame} sweep strength={op}/>
  </>;
}

function Peak({frame}: {frame: number}) {
  const pop = arrive(frame, cue.peakYear, cue.peakYear + 13);
  const accents = Math.max(hit(frame, 830, 8), hit(frame, 910, 8), hit(frame, 986, 8), hit(frame, 1060, 8));
  return <>
    <Rice frame={frame} dim={.83}/>
    <Sunburst frame={frame} strength={.88} center={470}/>
    <StageLight frame={frame} strength={1.25} rush/>
    <MusicWaves frame={frame} strength={.75}/>
    <Confetti frame={frame} energy={1.23} burstAt={cue.lightRelease}/>
    <FrameLines/>
    <LevelMeter frame={frame} strength={1}/>
    <YearLead y={133} progress={pop}/>
    <Type y={225} size={658} progress={pop * .8} punch={accents} outline
      style={{transform:`translate(22px,-14px) scale(${1 + accents * .027})`}}>{copy.year}</Type>
    <Type y={245} size={645} progress={pop} punch={accents}>{copy.year}</Type>
    <Canvas>
      <Star x={190} y={282} size={35 + beat(frame) * 14} fill={C.ice}/>
      <Star x={1730} y={675} size={29 + beat(frame) * 11} fill={C.ice}/>
      <path d="M711 856h498" stroke={C.violet} strokeWidth="5"/>
    </Canvas>
  </>;
}

function Tagline({frame}: {frame: number}) {
  return <>
    <Rice frame={frame} dim={.39}/>
    <StageLight frame={frame} strength={.83}/>
    <Sunburst frame={frame} strength={.58}/>
    <MusicWaves frame={frame} strength={.29}/>
    <Confetti frame={frame} energy={.63}/>
    <FrameLines/>
    <Type y={292} size={154} progress={arrive(frame, cue.tagline, cue.tagline + 13)}
      style={{letterSpacing:'-0.01em'}}>{copy.taglineFirst}</Type>
    <Type y={469} size={174} progress={arrive(frame, cue.taglineSecond, cue.taglineSecond + 14)}
      style={{letterSpacing:'-0.01em'}}>{copy.taglineSecond}</Type>
    <Canvas><path d="M744 697h432" stroke={C.violet} strokeWidth="5"
      opacity={arrive(frame, cue.taglineSecond, cue.taglineSecond + 15)}/></Canvas>
  </>;
}

function Identity({frame}: {frame: number}) {
  const set = arrive(frame, cue.identity, cue.identityLocked);
  const lower = arrive(frame, cue.identity + 10, cue.identityLocked);
  return <>
    <Rice frame={frame} dim={.56}/>
    <StageLight frame={frame} strength={.57}/>
    <Sunburst frame={frame} strength={.29}/>
    <Confetti frame={frame} energy={.50}/>
    <FrameLines/>
    <Type y={194} size={126} progress={set}>
      <span style={{fontSize: 76, fontWeight: 500, letterSpacing: '.10em', marginRight: 26}}>{copy.yearLead}</span>
      {' '}{copy.year}
    </Type>
    <Type y={355} size={155} progress={set}>{copy.event}</Type>
    <Canvas>
      <path d="M698 556h524" stroke={C.violet} strokeWidth="5" opacity={lower}/>
      <Star x={661} y={556} size={12 * lower} fill={C.ice}/>
      <Star x={1259} y={556} size={12 * lower} fill={C.ice}/>
    </Canvas>
    <Type y={611} size={67} progress={lower} style={{fontWeight:500, letterSpacing:'.065em'}}>
      {copy.date}
    </Type>
    <Type y={713} size={56} progress={lower} style={{fontWeight:500, letterSpacing:'.065em'}}>
      {copy.venue}
    </Type>
  </>;
}

export function Bumper() {
  useOutfit();
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const fadeOut = 1 - ramp(frame, cue.fadeOut, cue.lastFrame);
  const visualFade = ramp(frame, 0, cue.fadeInVisual) * fadeOut;
  const scale = width / 1920;
  return <AbsoluteFill style={{backgroundColor:'#000', overflow:'hidden'}}>
    <Audio src={staticFile('bgm.mp3')} trimBefore={cue.audioStart} volume={f =>
      .87 * ramp(f, 0, cue.fadeInAudio) * (1 - ramp(f, cue.fadeOut, cue.lastFrame))}/>
    <AbsoluteFill style={{width: 1920, height: 960, transform: `scale(${scale})`,
      transformOrigin: 'top left', opacity: visualFade}}>
      <Sequence name="Sawah malam · Pembuka" from={0} durationInFrames={cue.forest} premountFor={fps}>
        <Opening frame={frame}/>
      </Sequence>
      <Sequence name="Karhutla · Hutan dan asap" from={cue.forest}
        durationInFrames={cue.people-cue.forest} premountFor={fps}>
        <ForestInterlude frame={frame}/>
      </Sequence>
      <Sequence name="Suara rakyat · Kerumunan" from={cue.people}
        durationInFrames={cue.lightRelease-cue.people} premountFor={fps}>
        <Solidarity frame={frame}/>
      </Sequence>
      <Sequence name="Euforia 2027" from={cue.lightRelease}
        durationInFrames={cue.tagline-cue.lightRelease} premountFor={fps}>
        <Peak frame={frame}/>
      </Sequence>
      <Sequence name="Salam tiga jari · Satu layer" from={cue.salute-9}
        durationInFrames={cue.lightRelease+19-(cue.salute-9)} premountFor={fps}>
        <Salute frame={frame}/>
      </Sequence>
      <Sequence name="Gelombang menjadi konfeti" from={cue.lightRelease}
        durationInFrames={38} premountFor={fps}>
        <LightRelease frame={frame}/>
      </Sequence>
      <Sequence name="Tagline" from={cue.tagline} durationInFrames={cue.identity-cue.tagline} premountFor={fps}>
        <Tagline frame={frame}/>
      </Sequence>
      <Sequence name="Identitas acara" from={cue.identity} durationInFrames={cue.lastFrame+1-cue.identity} premountFor={fps}>
        <Identity frame={frame}/>
      </Sequence>
      <ForestSweep frame={frame}/>
      <Wipe frame={frame} at={cue.people} reverse/>
      <Wipe frame={frame} at={cue.tagline}/>
      <Wipe frame={frame} at={cue.identity} reverse/>
      <AbsoluteFill style={{backgroundImage:`url(${staticFile('ink.png')})`, opacity: .37, pointerEvents:'none'}}/>
    </AbsoluteFill>
  </AbsoluteFill>;
}
