import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {outfit, useOutfit} from './fonts';

export const C = {
  black: '#050914', navy: '#0B162C', blue: '#1A2A60', purple: '#4D2894',
  violet: '#8438D8', ice: '#D6E5FA', lilac: '#A98BFA', teal: '#9BDDE6',
};
export const event = {
  title: 'HARMONIC LAND 11.12',
  slogan: 'One Earth, One Humanity, One Harmony',
  theme: 'Merawat Bumi, Merajut Harmoni',
  venue: 'KEDAI SAWAH 11.12',
  date: '31 DESEMBER 2026',
};

export const durations = {opening: 300, led: 450, countdown: 250, transition: 150, closing: 250};
const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
export const ramp = (f:number, a:number, b:number) => interpolate(f,[a,b],[0,1],clamp);
export const enter = (f:number,a:number,b:number) => interpolate(f,[a,b],[0,1],{
  ...clamp,easing:Easing.out(Easing.cubic),
});
const rand = (i:number) => {
  const n = Math.sin(i * 91.723 + 16.213) * 43758.5453;
  return n - Math.floor(n);
};

export function Stage({children, opacity=1, background=C.navy}:{
  children:ReactNode; opacity?:number; background?:string;
}) {
  const {width} = useVideoConfig();
  useOutfit();
  return <AbsoluteFill style={{background:'#000',overflow:'hidden'}}>
    <AbsoluteFill style={{width:1920,height:960,transform:`scale(${width/1920})`,transformOrigin:'top left',
      overflow:'hidden',background,opacity,fontFamily:outfit,color:C.ice}}>
      {children}
    </AbsoluteFill>
  </AbsoluteFill>;
}

function Art({file, style}: {file:string; style?:CSSProperties}) {
  return <Img src={staticFile(file)} style={{position:'absolute',inset:0,width:1920,height:960,...style}}/>;
}

export function Svg({children}: {children:ReactNode}) {
  return <svg viewBox="0 0 1920 960" width="1920" height="960" style={{position:'absolute',inset:0}} aria-hidden>
    {children}
  </svg>;
}

export function Spark({x,y,r,fill=C.ice}: {x:number;y:number;r:number;fill?:string}) {
  return <path fill={fill} transform={`translate(${x} ${y}) scale(${r})`}
    d="M0-1 .18-.18 1 0 .18.18 0 1-.18.18-1 0-.18-.18Z"/>;
}

export function Corners({accent=C.lilac}: {accent?:string}) {
  return <Svg>
    <path fill="none" stroke={accent} opacity=".54" strokeWidth="2"
      d="M62 140V58h125m1546 0h125v82m0 680v82h-125M187 902H62v-82"/>
    <path fill="none" stroke={C.ice} opacity=".34" strokeWidth="2"
      d="M62 75h48m-48 17h23m1773-17h-48m48 17h-23M62 885h48m1748 0h-48"/>
  </Svg>;
}

export function CenterText({children,y,size,weight=800,progress=1,tracking='-.035em',style}:{
  children:ReactNode;y:number;size:number;weight?:500|800;progress?:number;tracking?:string;style?:CSSProperties;
}) {
  return <div style={{position:'absolute',left:72,right:72,top:y,textAlign:'center',
    fontSize:size,fontWeight:weight,lineHeight:1,letterSpacing:tracking,opacity:progress,
    transform:`translateY(${(1-progress)*26}px)`,whiteSpace:'nowrap',...style}}>{children}</div>;
}

export function Horizon({frame, intensity=1, bright=false}:{frame:number;intensity?:number;bright?:boolean}) {
  return <>
    <Art file="sawah-langit.webp" style={{transform:`translateY(${Math.sin(frame*.014)*4}px) scale(1.015)`}}/>
    <Svg>
      <defs>
        <linearGradient id="stage-rays" x1="0" x2="0" y1="1" y2="0">
          <stop stopColor={C.violet} stopOpacity=".9"/><stop offset="1" stopColor={C.lilac} stopOpacity="0"/>
        </linearGradient>
        <radialGradient id="readable-centre">
          <stop stopColor={C.black} stopOpacity={bright ? '.67' : '.90'}/>
          <stop offset="1" stopColor={C.black} stopOpacity="0"/>
        </radialGradient>
      </defs>
      {[140,398,1510,1790].map((x,i)=><g key={x} transform={`translate(${x} 813) rotate(${(i<2?32:-32)+Math.sin(frame*.027+i)*17})`}
        opacity={intensity*(bright?.56:.32)}>
        <path d="M-29 15-218-1120H218L29 15Z" fill="url(#stage-rays)"/>
        <path d="M0 0-115-1090M0 0 115-1090" stroke={C.lilac} strokeWidth="2" opacity=".66"/>
      </g>)}
      <ellipse cx="960" cy="460" rx="854" ry="440" fill="url(#readable-centre)"/>
      <g opacity={intensity*.76}>
        {[0,1,2].map(i=><path key={i} d={`M-40 ${669+i*22}Q333 ${472+i*14+Math.sin(frame*.028+i)*36} 709 ${620+i*21}T1440 ${588+i*19}T1980 ${480+i*20}`}
          fill="none" stroke={i===1?C.ice:C.lilac} strokeWidth={i===1?2:5} opacity={i===1?.32:.42}/>)}
      </g>
    </Svg>
    <Art file="sawah-pematang.webp" style={{opacity:.70}}/>
    <Art file="padi-depan.webp" style={{opacity:.82,transform:`translateX(${Math.sin(frame*.017)*5}px) scale(1.01)`}}/>
  </>;
}

export function Halo({frame,r=291,y=472,strength=1}:{frame:number;r?:number;y?:number;strength?:number}) {
  return <Svg>
    <g transform={`translate(960 ${y})`} opacity={strength}>
      <circle r={r} fill={C.navy} fillOpacity=".62" stroke={C.violet} strokeWidth="2"/>
      <circle r={r+22} fill="none" stroke={C.lilac} strokeWidth="5" strokeDasharray="63 23 5 23"
        transform={`rotate(${frame*.33})`} opacity=".7"/>
      <circle r={r+42} fill="none" stroke={C.ice} strokeWidth="3" strokeDasharray="1 13"
        transform={`rotate(${-frame*.22})`} opacity=".55"/>
      <path d={`M-${r+90} 0H-${r+42}m${(r+42)*2} 0h48`} stroke={C.lilac} strokeWidth="2"/>
    </g>
  </Svg>;
}

export function Particles({frame,power=1,burst=0}:{frame:number;power?:number;burst?:number}) {
  return <Svg>
    {Array.from({length:35},(_,i)=>{
      const side = i%2===0 ? -1 : 1;
      const x = 960 + side*(396+rand(i+18)*532) + Math.sin(frame*.031+i)*32;
      const y = (rand(i+72)*1030 + frame*(1.1+rand(i+6)*1.4))%1030 - 35;
      const r = 3+rand(i+159)*12;
      return i%4===0
        ? <Spark key={i} x={x} y={y} r={r*1.35} fill={i%3===0?C.ice:C.lilac}/>
        : <rect key={i} x={-r/2} y={-r} width={r} height={r*2} fill={i%3===0?C.ice:C.violet}
            transform={`translate(${x} ${y}) rotate(${frame*1.6+i*63})`} opacity={power*(.36+rand(i+1)*.5)}/>;
    })}
    {burst>0&&burst<1&&Array.from({length:20},(_,i)=>{
      const angle = i*2.399963;
      const distance = 210+burst*(440+rand(i+77)*810);
      return <g key={i} opacity={1-burst} transform={`translate(${960+Math.cos(angle)*distance} ${460+Math.sin(angle)*distance*.65}) rotate(${i*36+burst*85})`}>
        <path d="M-22-13 20 0-13 17Z" fill={i%3===0?C.ice:C.lilac}/>
      </g>;
    })}
  </Svg>;
}

export function AccentLine({y,progress=1}:{y:number;progress?:number}) {
  const w=235*progress;
  return <Svg>
    <path d={`M${960-w} ${y}H${960+w}`} stroke={C.lilac} strokeWidth="3" opacity={progress*.75}/>
    <Spark x={960-w-28} y={y} r={10*progress} fill={C.lilac}/>
    <Spark x={960+w+28} y={y} r={10*progress} fill={C.lilac}/>
  </Svg>;
}

export function OpeningVisual() {
  const f=useCurrentFrame();
  const title=enter(f,18,47);
  return <Stage opacity={ramp(f,0,17)}>
    <Horizon frame={f} intensity={enter(f,3,48)}/>
    <Halo frame={f} y={431} r={286} strength={enter(f,1,61)*.8}/>
    <Particles frame={f} power={.7}/>
    <Corners/>
    <CenterText y={248} size={46} weight={500} tracking=".18em" progress={enter(f,14,45)}>{event.theme.toUpperCase()}</CenterText>
    <CenterText y={357} size={152} progress={title}>{event.title}</CenterText>
    <AccentLine y={545} progress={enter(f,42,72)}/>
    <CenterText y={585} size={61} weight={500} tracking="-.025em" progress={enter(f,56,84)}>{event.slogan}</CenterText>
    <CenterText y={715} size={42} weight={500} tracking=".085em" progress={enter(f,83,109)}>
      {event.date} <span style={{color:C.lilac,margin:'0 18px'}}>•</span> {event.venue}
    </CenterText>
  </Stage>;
}

const themes = [
  {headline:'SAVE OUR FOREST', lines:['Peduli kebakaran','hutan dan lahan.'], tint:C.lilac, art:'hutan-asap.webp'},
  {headline:'HUMANITY & PEACE', lines:['Kemanusiaan dan','perdamaian di Papua.'], tint:C.ice, art:'salam-tangan.webp'},
  {headline:'RISE AGAIN', lines:['Solidaritas untuk warga','terdampak banjir Aceh.'], tint:C.teal, art:null},
];

function Recovery({frame}:{frame:number}) {
  return <svg width="640" height="640" viewBox="0 0 640 640" style={{position:'absolute',inset:0}} aria-hidden>
    <defs>
      <clipPath id="recovery-crop"><circle cx="320" cy="320" r="284"/></clipPath>
    </defs>
    <circle cx="320" cy="320" r="284" fill={C.blue}/>
    <g clipPath="url(#recovery-crop)">
      <circle cx="320" cy="271" r="112" fill={C.teal}/>
      <circle cx="320" cy="271" r="140" fill="none" stroke={C.teal} strokeWidth="3" strokeDasharray="4 12"/>
      {[0,1,2,3,4,5].map(i=>{
        const y=346+i*42;
        const drift=Math.sin(frame*.026+i*.66)*39;
        return <path key={i} d={`M-20 ${y}Q119 ${y-67+drift} 297 ${y}T660 ${y-6}V640H-20Z`}
          fill={[C.purple,C.blue,C.navy][i%3]} stroke={i%2===0?C.teal:C.violet} strokeWidth="4"/>;
      })}
      <path d="M321 535v-81m-46-15c21-3 39 12 46 37-26-1-41-13-46-37Zm93 0c-21-3-39 12-47 37 26-1 42-13 47-37Z"
        fill={C.teal} stroke={C.teal} strokeWidth="5" strokeLinecap="round"/>
      <Spark x={501} y={178} r={26} fill={C.teal}/>
      <Spark x={155} y={236} r={15} fill={C.ice}/>
    </g>
  </svg>;
}

function IssuePanel({index, opacity, frame}:{index:number;opacity:number;frame:number}) {
  const theme=themes[index];
  return <AbsoluteFill style={{opacity,background:`radial-gradient(ellipse at 28% 56%, ${index===2?'#20355E':'#291C55'}, ${C.navy} 63%)`}}>
    <Svg>
      <path d="M0 770Q418 496 970 703T1960 518M0 800Q418 523 970 731T1960 545"
        fill="none" stroke={theme.tint} strokeWidth="2" opacity=".29"/>
      <circle cx="453" cy="501" r="338" stroke={theme.tint} strokeOpacity=".65" strokeWidth="3" strokeDasharray="2 14" fill="none"/>
      <circle cx="453" cy="501" r="321" stroke={theme.tint} strokeOpacity=".62" strokeWidth="2" fill="none"/>
      <Spark x={169} y={283} r={23} fill={theme.tint}/>
      <Spark x={732} y={704} r={18} fill={theme.tint}/>
      <path d="M890 317v338" stroke={theme.tint} strokeWidth="2" opacity=".50"/>
      <path d="M963 552h174" stroke={theme.tint} strokeWidth="4"/>
    </Svg>
    <div style={{position:'absolute',left:133,top:181,width:640,height:640,borderRadius:'50%',overflow:'hidden',background:C.blue}}>
      {theme.art?<Img src={staticFile(theme.art)} style={{width:'100%',height:'100%',objectFit:'cover',
        transform:`scale(${1.03+Math.sin(frame*.041)*.025}) translateY(${Math.sin(frame*.025)*8}px)`}}/>
        :<Recovery frame={frame}/>}
    </div>
    <div style={{position:'absolute',left:962,right:130,top:361,fontWeight:800,fontSize:88,letterSpacing:'-.052em',
      lineHeight:.97,color:theme.tint}}>{theme.headline}</div>
    <div style={{position:'absolute',left:962,top:592,fontSize:50,fontWeight:500,lineHeight:1.12}}>
      {theme.lines.map(line=><div key={line}>{line}</div>)}
    </div>
  </AbsoluteFill>;
}

export function SpecialLed() {
  const f=useCurrentFrame();
  const block=durations.led/3;
  const index=Math.floor(f/block);
  const blend=enter(f%block,block-23,block-1);
  const motionFrame=f===durations.led-1?0:f;
  return <Stage>
    <IssuePanel index={index} opacity={1} frame={motionFrame}/>
    {blend>0&&<IssuePanel index={(index+1)%3} opacity={blend} frame={motionFrame}/>}
    <CenterText y={92} size={42} weight={500} tracking=".17em">{event.title}</CenterText>
    <Corners/>
  </Stage>;
}

export function Countdown() {
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  const n=10-Math.floor(f/fps);
  const phase=(f%fps)/fps;
  const perimeter=2*Math.PI*306;
  const digit=(1-phase)**3;
  return <Stage>
    <Horizon frame={f} intensity={.51}/>
    <Corners/>
    <Svg>
      <circle cx="960" cy="479" r="306" fill={C.black} fillOpacity=".79" stroke={C.purple} strokeWidth="8"/>
      <circle cx="960" cy="479" r="306" fill="none" stroke={C.lilac} strokeWidth="8" strokeLinecap="round"
        strokeDasharray={`${perimeter*(1-phase)} ${perimeter}`} transform="rotate(-90 960 479)"/>
      <circle cx="960" cy="479" r="331" stroke={C.ice} strokeOpacity=".46" strokeWidth="3" strokeDasharray="2 12" fill="none"/>
      {Array.from({length:10},(_,i)=><rect key={i} x={642+i*65} y="839" width="49" height="7" rx="3.5"
        fill={i<n?C.lilac:C.purple}/>)}
      <Spark x={547} y={479} r={24} fill={C.lilac}/>
      <Spark x={1373} y={479} r={24} fill={C.lilac}/>
    </Svg>
    <CenterText y={84} size={57} weight={500} tracking=".15em">MENUJU 2027</CenterText>
    <CenterText y={261} size={385} tracking=".02em"
      style={{paddingLeft:".02em",transform:`scale(${1+.035*digit})`,fontVariantNumeric:'tabular-nums'}}>
      {String(n).padStart(2,'0')}
    </CenterText>
  </Stage>;
}

export function YearTransition() {
  const f=useCurrentFrame();
  const reveal=enter(f,0,24);
  const expand=enter(f,1,32);
  const greeting=enter(f,25,49);
  return <Stage>
    <Horizon frame={f} intensity={.5+.66*expand} bright/>
    <Halo frame={f} y={476} r={293} strength={.68+expand*.31}/>
    <Particles frame={f} burst={ramp(f,0,75)}/>
    <Svg>
      <ellipse cx="960" cy="480" rx={270+expand*940} ry={185+expand*490} fill="none"
        stroke={C.lilac} strokeWidth="10" opacity={(1-expand)*.83}/>
      <Spark x={242} y={348} r={25+expand*15} fill={C.ice}/>
      <Spark x={1670} y={656} r={32} fill={C.lilac}/>
    </Svg>
    <Corners/>
    <CenterText y={142} size={59} weight={500} tracking=".18em" progress={greeting}>SELAMAT TAHUN BARU</CenterText>
    <CenterText y={272} size={553} style={{color:C.ice,
      clipPath:`inset(0 ${(1-reveal)*100}% 0 0)`,transform:`scale(${.93+reveal*.07})`}}>2027</CenterText>
    <CenterText y={272} size={553} style={{color:C.ice,
      clipPath:`inset(0 0 0 ${reveal*100}%)`,transform:`translateX(${reveal*34}px)`}}>2026</CenterText>
    <AccentLine y={836} progress={greeting}/>
  </Stage>;
}

export function ClosingVisual() {
  const f=useCurrentFrame();
  const fade=ramp(f,0,17)*(1-ramp(f,214,durations.closing-1));
  return <Stage opacity={fade}>
    <Horizon frame={f} intensity={.43}/>
    <Halo frame={f} r={287} y={471} strength={.61}/>
    <Particles frame={f} power={.37}/>
    <Corners/>
    <CenterText y={224} size={52} weight={500} tracking=".19em" progress={enter(f,4,33)}>TERIMA KASIH</CenterText>
    <CenterText y={337} size={150} progress={enter(f,14,46)}>{event.title}</CenterText>
    <AccentLine y={526} progress={enter(f,34,63)}/>
    <CenterText y={578} size={59} weight={500} progress={enter(f,39,67)}>{event.slogan}</CenterText>
    <CenterText y={700} size={47} weight={500} tracking=".13em" progress={enter(f,50,76)}>SELAMAT TAHUN BARU 2027</CenterText>
  </Stage>;
}
