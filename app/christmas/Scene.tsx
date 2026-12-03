"use client";
import { useId } from "react";
import type { CSSProperties } from "react";
import { resolveColors, resolveTheme, type Settings } from "./settings";
import { seeded } from "./Tree";
import { css } from "./styles";

const rnd=seeded(142);
const stars=Array.from({length:110},()=>({x:rnd()*1440,y:30+rnd()*480,r:.45+rnd()*1.25,o:.24+rnd()*.65}));
const trees=Array.from({length:74},(_,i)=>({x:i*20-20+rnd()*28,y:710+rnd()*42,h:55+rnd()*106,w:.32+rnd()*.16}));
const snow=Array.from({length:80},(_,i)=>({x:rnd()*100,y:rnd()*100,size:1.5+rnd()*4,delay:-rnd()*27,duration:11+rnd()*18,drift:-30+rnd()*100,i}));
function Fir({x,y,h,w,color}:{x:number;y:number;h:number;w:number;color:string}){
 return <g transform={`translate(${x} ${y})`} fill={color}><path d={`M0 ${-h} L${h*w*.30} ${-h*.63} L${h*w*.17} ${-h*.65} L${h*w*.65} ${-h*.35} L${h*w*.39} ${-h*.39} L${h*w} 0 Q0 ${-h*.09} ${-h*w} 0 L${-h*w*.39} ${-h*.39} L${-h*w*.65} ${-h*.35} L${-h*w*.17} ${-h*.65} L${-h*w*.30} ${-h*.63}Z`}/><rect x={-h*.025} y="-8" width={h*.05} height={h*.14}/></g>;
}
function Cottage({x,y,scale=1,wall='#5c5558',roof='#303b46',light,flip=false}:{x:number;y:number;scale?:number;wall?:string;roof?:string;light:string;flip?:boolean}){
 return <g transform={`translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})`}>
  <ellipse cx="48" cy="10" rx="82" ry="11" fill="#142c37" opacity=".4"/>
  <path d="M0 -64 L52 -110 L111 -65 V7 H0Z" fill={wall}/><path d="M111 -65 l36 20 v41 l-36 11Z" fill="#37434b"/><path d="M-9 -62 L50 -119 L120 -61 L111 -54 L50 -105 L-2 -52Z" fill={roof}/><path d="M50 -119 L87 -126 L155 -69 L120 -61Z" fill="#c6d9dd"/><path d="M-11 -66 L50 -124 L123 -65 L116 -58 L50 -112 L-4 -57Z" fill="#e0eaeb"/><path d="M94 -117 v-32 h13 v41" fill="#6e5655"/><path d="M91 -149 h19 v6 H91Z" fill="#c9dadc"/>
  <rect x="40" y="-33" width="23" height="40" rx="2" fill="#303136"/><rect x="15" y="-50" width="21" height="25" rx="1" fill="#382c2a"/><rect x="77" y="-50" width="21" height="25" rx="1" fill="#382c2a"/>
  {[25,87].map(cx=><g key={cx}><circle cx={cx} cy="-38" r="35" fill={light} opacity=".6"/><rect x={cx-8} y="-47" width="16" height="19" fill="#ffd28a"/><path d={`M${cx} -47v19 M${cx-8} -37h16`} stroke="#785b40" strokeWidth="1.5"/><path d={`M${cx-13} -24h26`} stroke="#d2dfe2" strokeWidth="3"/></g>)}
  <circle cx="51" cy="-80" r="21" fill={light}/><circle cx="51" cy="-80" r="8" fill="#ffd28a" stroke="#72573e" strokeWidth="2"/><path d="M43 -80h16 M51 -88v16" stroke="#72573e"/><path d="M-3 7Q18 1 35 7 T70 7 T112 7" stroke="#dce8e9" strokeWidth="5" fill="none"/>
 </g>;
}
export default function Scene({s}:{s:Settings}){
 const uid=useId().replace(/[^\w-]/g,'');const id=(x:string)=>uid+'-'+x;const url=(x:string)=>`url(#${id(x)})`;const colors=resolveColors(s);const theme=resolveTheme(s);
 return <div className={css.scenery} aria-hidden="true" style={{filter:`brightness(${s.brightness/100})`,background:`linear-gradient(${theme.angle}deg,${theme.c1},${theme.c2})`}}>
  <svg className={css.landscape} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
   <defs>
    <radialGradient id={id('moonhalo')}><stop stopColor="#e1edda" stopOpacity=".28"/><stop offset=".35" stopColor="#d8e9df" stopOpacity=".13"/><stop offset="1" stopColor="#c8e5e5" stopOpacity="0"/></radialGradient>
    <radialGradient id={id('moon')} cx="35%" cy="25%"><stop stopColor="#fffae5"/><stop offset="1" stopColor="#c0d6cb"/></radialGradient>
    <linearGradient id={id('mountain')} x2="0" y2="1"><stop stopColor="#47636a"/><stop offset="1" stopColor="#1c3a43"/></linearGradient>
    <linearGradient id={id('hill')} x2="0" y2="1"><stop stopColor="#b4ced0"/><stop offset=".65" stopColor="#72949c"/><stop offset="1" stopColor="#466873"/></linearGradient>
    <linearGradient id={id('front')} x2="0" y2="1"><stop stopColor="#dce6e3"/><stop offset=".35" stopColor="#adc4c6"/><stop offset="1" stopColor="#6d929b"/></linearGradient>
    <radialGradient id={id('window')}><stop stopColor="#ffca79" stopOpacity=".65"/><stop offset="1" stopColor="#ffb960" stopOpacity="0"/></radialGradient>
    <radialGradient id={id('treeglow')}><stop stopColor="#ffe0a0" stopOpacity=".37"/><stop offset=".45" stopColor="#dfb16d" stopOpacity=".13"/><stop offset="1" stopColor="#ecc078" stopOpacity="0"/></radialGradient>
    <linearGradient id={id('fog')} x2="0" y2="1"><stop stopColor="#b6c6ca" stopOpacity="0"/><stop offset=".5" stopColor="#aac8c9" stopOpacity=".13"/><stop offset="1" stopColor="#c2d5d8" stopOpacity="0"/></linearGradient>
   </defs>
   {s.stars&&<g>{stars.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fff3d6" opacity={p.o}/>)}<circle cx="1145" cy="175" r="180" fill={url('moonhalo')}/><circle cx="1145" cy="175" r="43" fill={url('moon')}/><path d="M1118 157q18-15 29-4t18 5q-13 3-19 13t-28-14M1154 194q12-10 23-6q-9 16-23 6" fill="#90aba6" opacity=".15"/></g>}
   <path d="M0 538 163 388 240 440 390 302 520 437 665 340 760 433 920 313 1090 480 1265 350 1440 505 V740 H0Z" fill={url('mountain')} opacity=".55"/>
   <path d="M310 387 390 302 454 369 412 347 399 360 382 336 360 367Z M848 384 920 313 995 388 943 365 919 346 904 369 887 357Z M1205 407 1265 350 1320 411 1271 384 1252 394Z" fill="#aac0c3" opacity=".35"/>
   <path d="M0 605 Q150 500 330 591 T610 571 T920 583 T1180 543 T1440 598 V800 H0Z" fill="#203b44" opacity=".85"/>
   <g opacity=".65">{trees.map((t,i)=><Fir key={i} {...t} color={i%3===0?'#244c50':'#183d43'}/>)}</g>
   <rect y="570" width="1440" height="230" fill={url('fog')}/>
   {s.ground&&<path d="M0 726 Q200 680 410 729 T800 724 T1150 710 T1440 729 V900 H0Z" fill={url('hill')}/>}
   {s.village&&<g opacity=".91">
    <Cottage x={90} y={746} scale={.63} wall="#665b60" light={url('window')}/><Cottage x={205} y={734} scale={.48} wall="#62696b" light={url('window')}/>
    <Cottage x={318} y={764} scale={.8} wall="#775e5b" light={url('window')}/><Cottage x={473} y={745} scale={.42} light={url('window')}/>
    <Cottage x={1220} y={753} scale={.69} light={url('window')}/><Cottage x={1412} y={775} scale={.92} wall="#755e60" flip light={url('window')}/>
    {[40,182,292,455,565,1190,1340,1430].map((x,i)=><Fir key={x} x={x} y={778+i%3*6} h={92+i%3*17} w={.29} color="#23494b"/>)}
   </g>}
   {s.ground&&<><path d="M0 794 Q170 760 350 805 T720 808 Q960 778 1160 805 T1440 790 V900 H0Z" fill={url('front')}/><path d="M0 849 Q230 806 460 856 T960 839 T1440 845" fill="none" stroke="#e1edeb" opacity=".42" strokeWidth="3"/><ellipse cx="1000" cy="824" rx="370" ry="88" fill={url('treeglow')} opacity={s.lightsOn ? .9 : .1}/></>}
  </svg>
  <div className={css.vignette}/>
  {s.canopy&&<div className={css.canopy}><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M-30 2 Q180 106 360 8 T720 12 T1080 9 T1470 5" fill="none" stroke="#142d29" strokeWidth="3"/>{Array.from({length:55},(_,i)=>{const x=i*27-8, u=(x%360+360)%360/360, y=7+Math.sin(u*Math.PI)*44, c=colors[i%colors.length];return <g key={i} transform={`translate(${x} ${y})`}><path d="M0 -3v8" stroke="#2f3e33" strokeWidth="3"/><rect x="-2.5" y="3" width="5" height="4" rx="1" fill="#59624a"/><ellipse className={s.lightsOn&&s.motion?css.twinkle:undefined} style={{animationDelay:`-${i*.18}s`}} cy="11" rx="3.5" ry="6" fill={s.lightsOn?c:'#576259'} stroke={s.lightsOn?'#fff1ca':'none'} strokeWidth=".5"/><ellipse cy="11" rx="9" ry="12" fill={c} opacity={s.lightsOn?s.glow/440:0}/></g>})}</svg></div>}
  <div className={css.snow}>{snow.slice(0,s.snow).map(f=><i key={f.i} style={{'--x':`${f.x}%`,'--y':`${f.y}%`,'--size':`${f.size}px`,'--delay':`${f.delay}s`,'--duration':`${f.duration/s.snowSpeed}s`,'--drift':`${f.drift}px`} as CSSProperties}/>)}</div>
 </div>;
}
