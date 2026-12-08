import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {AccentLine, C, CenterText, Corners, Halo, Horizon, Particles, Spark, Stage, Svg, enter, event, ramp} from './Visuals';

export const extraFrames = {safety:375, impressions:200, bandTransition:125, bandAccent:75};

const safety = [
  {title:'KENALI JALUR EVAKUASI', body:['Perhatikan rambu jalur keluar','dan arahan panitia.']},
  {title:'JAGA AKSES KELUAR', body:['Biarkan jalur keluar tetap terbuka.','Hindari berhenti di akses tersebut.']},
  {title:'SAAT DARURAT', body:['Tetap tenang dan ikuti','arahan panitia.']},
];

function SafetySymbol({index,frame}: {index:number;frame:number}) {
  const lift=6*Math.sin(frame*.045);
  return <Svg>
    <circle cx="404" cy="480" r="216" fill="#132C43" stroke={C.teal} strokeOpacity=".65" strokeWidth="3"/>
    <circle cx="404" cy="480" r="238" fill="none" stroke={C.teal} strokeOpacity=".49" strokeWidth="3" strokeDasharray="2 13"
      transform={`rotate(${frame*.25} 404 480)`}/>
    <g transform={`translate(404 ${480+lift})`} stroke={C.teal} fill="none" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
      {index===0&&<>
        <path d="M-82 87V-91h132V87M-107 87H83M-46 65v-130l55-12v164l-55-22Z"/>
        <path d="M-24 5h2"/>
      </>}
      {index===1&&<>
        <path d="M-119 83h238M-92 83V-54m184 137V-54M-92-54h28m156 0H64"/>
        <path d="M-34 45V-26h68v71m-68 0H34" strokeDasharray="12 20"/>
        <path d="M-61 83h122"/>
      </>}
      {index===2&&<>
        <circle cy="-9" r="87"/>
        <path d="M0-51v49M0 33h1"/>
      </>}
    </g>
    <Spark x={250} y={282} r={18} fill={C.teal}/>
    <Spark x={561} y={678} r={14} fill={C.ice}/>
  </Svg>;
}

export function SafetyEvent() {
  const f=useCurrentFrame();
  const {fps}=useVideoConfig();
  const interval=5*fps;
  const index=Math.min(safety.length-1,Math.floor(f/interval));
  const local=f%interval;
  const message=safety[index];
  const fade=ramp(f,0,13)*(1-ramp(f,extraFrames.safety-20,extraFrames.safety-1));
  const cue=enter(local,0,12)*(index===safety.length-1 ? 1 : 1-ramp(local,interval-11,interval-1));
  return <Stage opacity={fade} background="#0B192D">
    <Svg>
      <path d="M-30 752Q390 625 819 764T1960 660M-30 791Q390 664 819 803T1960 699"
        fill="none" stroke={C.teal} strokeWidth="2" opacity=".25"/>
      <path d="M782 298v355" stroke={C.teal} strokeWidth="2" opacity=".42"/>
    </Svg>
    <Corners accent={C.teal}/>
    <CenterText y={110} size={68} tracking=".10em" style={{color:C.teal}}>SAFETY EVENT</CenterText>
    <AbsoluteFill style={{opacity:cue}}>
      <SafetySymbol index={index} frame={f}/>
      <div style={{position:'absolute',left:868,right:126,top:355}}>
        <div style={{fontSize:index===0?76:88,fontWeight:800,letterSpacing:'-.045em',lineHeight:.98,color:C.ice}}>
          {message.title}
        </div>
        <div style={{height:3,width:160,background:C.teal,margin:'33px 0 33px'}}/>
        <div style={{fontSize:53,fontWeight:500,lineHeight:1.13}}>{message.body.map(line=><div key={line}>{line}</div>)}</div>
      </div>
    </AbsoluteFill>
    <CenterText y={832} size={36} weight={500} tracking=".15em">{event.title}</CenterText>
  </Stage>;
}

export function PesanKesan() {
  const f=useCurrentFrame();
  return <Stage opacity={ramp(f,0,15)}>
    <Horizon frame={f} intensity={.48}/>
    <Halo frame={f} r={278} y={477} strength={.65}/>
    <Corners/>
    <Svg>
      <Spark x={568} y={303} r={18} fill={C.lilac}/>
      <Spark x={1353} y={670} r={18} fill={C.lilac}/>
    </Svg>
    <CenterText y={252} size={45} weight={500} tracking=".13em" progress={enter(f,11,33)}>{event.title}</CenterText>
    <CenterText y={368} size={175} progress={enter(f,20,50)}>PESAN &amp; KESAN</CenterText>
    <AccentLine y={596} progress={enter(f,42,65)}/>
    <CenterText y={651} size={52} weight={500} progress={enter(f,46,72)}>{event.slogan}</CenterText>
  </Stage>;
}

const bands = [
  {name:'CHALISTA ENTERTAINT', color:'#C1A1FD', kind:'ring'},
  {name:'B-FLAT ACOUSTIC', color:'#9BDDE6', kind:'wave'},
  {name:'LUZY ZANSIBAR', color:'#B0B9FF', kind:'diamond'},
] as const;

function BandMotif({band,frame,burst,weight=1}:{
  band:number;frame:number;burst:number;weight?:number;
}) {
  const info=bands[band];
  const radius=184+burst*580;
  const angle=frame*.61;
  return <Svg>
    <defs>
      <radialGradient id="band-light">
        <stop stopColor={info.color} stopOpacity=".36"/><stop offset="1" stopColor={info.color} stopOpacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="960" cy="480" rx={450+burst*360} ry={325+burst*180} fill="url(#band-light)" opacity={weight*.57}/>
    <g opacity={weight}>
      {info.kind==='ring'&&[0,1,2,3,4].map(i=><ellipse key={i} cx="960" cy="480" rx={radius+i*64} ry={radius*.58+i*29}
        stroke={info.color} strokeWidth={i===1?7:2.5} fill="none" strokeDasharray={i%2?'48 23':'2 12'}
        opacity={.72-i*.104} transform={`rotate(${angle+i*13} 960 480)`}/>)}
      {info.kind==='wave'&&[0,1,2,3,4,5,6,7].map(i=>{
        const y=480+(i-3.5)*(34+burst*39);
        const wave=95+Math.sin(frame*.049+i*.48)*54+burst*90;
        return <path key={i} d={`M-48 ${y}Q289 ${y-wave} 607 ${y}T1297 ${y}T1960 ${y}`}
          stroke={info.color} strokeWidth={i%3===0?7:2.5} fill="none" opacity={i%3===0?.63:.28}/>;
      })}
      {info.kind==='diamond'&&[0,1,2,3].map(i=>{
        const wide=radius*1.22+i*68;
        const tall=radius*.64+i*37;
        return <path key={i} d={`M960 ${480-tall} ${960+wide} 480 960 ${480+tall} ${960-wide} 480Z`}
          stroke={info.color} strokeWidth={i===0?9:3} strokeDasharray={i%2?'80 13':undefined}
          fill="none" opacity={.80-i*.13} transform={`rotate(${Math.sin(angle*.019+i*.42)*17} 960 480)`}/>;
      })}
      <Spark x={260-burst*84} y={323-burst*94} r={20+burst*12} fill={info.color}/>
      <Spark x={1660+burst*84} y={639+burst*94} r={20+burst*12} fill={info.color}/>
    </g>
  </Svg>;
}

export function BandTransition({band=0}:{band?:number}) {
  const frame=useCurrentFrame();
  const info=bands[band];
  const appear=enter(frame,7,27);
  const fade=ramp(frame,0,12)*(1-ramp(frame,108,extraFrames.bandTransition-1));
  return <Stage opacity={fade}>
    <Horizon frame={frame} intensity={.45}/>
    <BandMotif band={band} frame={frame} burst={enter(frame,0,22)*.42} weight={.74}/>
    <div style={{position:'absolute',inset:'278px 0 235px',background:'radial-gradient(ellipse at center, #071023f0 24%, #0B162Cbb 53%, #0B162C00 75%)'}}/>
    <Corners accent={info.color}/>
    <CenterText y={249} size={43} weight={500} tracking=".15em" progress={enter(frame,5,21)}>{event.title}</CenterText>
    <CenterText y={385} size={info.name.length>19?132:154} progress={appear} style={{color:info.color}}>{info.name}</CenterText>
    <AccentLine y={598} progress={enter(frame,17,40)}/>
  </Stage>;
}

export function BandAccent({band=0}:{band?:number}) {
  const frame=useCurrentFrame();
  const info=bands[band];
  const charge=enter(frame,2,26);
  const fade=ramp(frame,0,10)*(1-ramp(frame,48,extraFrames.bandAccent-1));
  return <Stage opacity={fade} background="#090E23">
    <BandMotif band={band} frame={frame*1.6} burst={charge} weight={.95}/>
    <Particles frame={frame} burst={ramp(frame,5,66)} power={.8}/>
    <Corners accent={info.color}/>
  </Stage>;
}
