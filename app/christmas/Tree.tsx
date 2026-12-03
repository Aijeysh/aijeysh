"use client";
import { useId, useMemo } from "react";
import { shade, type Settings } from "./settings";
import { css } from "./styles";

export function seeded(seed: number) {
  return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
}
const CX=250, TOP=78, BASE=545;
function star(cx:number,cy:number,r:number) { return Array.from({length:10},(_,i)=> {const a=i*Math.PI/5-Math.PI/2, d=i%2?r*.43:r;return `${cx+Math.cos(a)*d},${cy+Math.sin(a)*d}`}).join(' '); }
function geometry(s:Pick<Settings,"treeStyle"|"tiers"|"lightCount"|"ornaments">) {
 const rnd=seeded(2842), width=(t:number)=> (s.treeStyle==='spruce'?174:s.treeStyle==='bubble'?197:210)*Math.pow(t,s.treeStyle==='cone'?1.03:s.treeStyle==='spruce'?1.25:.87);
 const branches:{d:string; tone:number; w:number; snow:boolean}[]=[];
 const needles:{d:string;tone:number;w:number}[]=[];
 const outline:string[]=[];
 // Overlapping boughs with a hand-drawn silhouette, not flat triangles.
 const rows=34, tierCount=s.tiers;
 for(let i=rows;i>=1;i--){
   const t=i/rows, y=TOP+(BASE-TOP)*t, tier=(t*tierCount)%1;
   const edge=width(t)*(s.treeStyle==='cone'?1: .80+.20*Math.pow(tier,.7));
   const count=5+Math.floor(t*13);
   for(let j=0;j<count;j++){
     const u=(j/(count-1))*2-1, x=CX+u*edge*(.9+rnd()*.13), yy=y-15+rnd()*19+Math.abs(u)*11;
     const sx=CX+u*edge*.36, sy=y-27-rnd()*12;
     const tipX=x+u*(3+rnd()*9), tipY=yy+3+rnd()*9;
     const d=`M${sx.toFixed(1)} ${sy.toFixed(1)} Q${(sx+(tipX-sx)*.6).toFixed(1)} ${(sy+(tipY-sy)*.1).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q${(tipX-u*19).toFixed(1)} ${(tipY-6).toFixed(1)} ${(sx+u*7).toFixed(1)} ${(sy+20).toFixed(1)} Z`;
     branches.push({d,tone:-.43+rnd()*.54+(1-t)*.08,w:1+rnd(),snow:rnd()<.12});
     // Needles are clustered in short curved strokes across each branch.
     for(let k=0;k<7;k++){
       const f=.21+rnd()*.79, ax=sx+(tipX-sx)*f, ay=sy+(tipY-sy)*f*.84;
       const sign=rnd()>.5?1:-1, nx=ax+(u*.55+sign*.62)*(7+rnd()*12), ny=ay+(rnd()>.28?1:-1)*(4+rnd()*9);
       needles.push({d:`M${ax.toFixed(1)} ${ay.toFixed(1)} L${nx.toFixed(1)} ${ny.toFixed(1)}`,tone:-.36+rnd()*.53,w:.65+rnd()*.9});
     }
   }
 }
 for(let i=0;i<=60;i++){const t=i/60, tier=(t*tierCount)%1;outline.push(`${CX-width(t)*(.82+.18*tier)} ${TOP+(BASE-TOP)*t}`);}
 for(let i=60;i>=0;i--){const t=i/60,tier=(t*tierCount)%1;outline.push(`${CX+width(t)*(.82+.18*tier)} ${TOP+(BASE-TOP)*t}`);}
 const needleGroups = new Map<string,{d:string;tone:number;w:number}>();
 for (const n of needles) { const tone=Math.round(n.tone*16)/16, w=Math.round(n.w*2)/2, key=`${tone}:${w}`;const old=needleGroups.get(key);if(old)old.d+=` ${n.d}`;else needleGroups.set(key,{d:n.d,tone,w}); }
 const lights:{x:number;y:number;i:number}[]=[], ribbons:string[]=[];
 const loops=7;
 for(let row=0;row<loops;row++){
   const t=.17+row*.112, half=width(t)*.85, y=TOP+(BASE-TOP)*t;
   const curve=(u:number)=>y+Math.sin(Math.PI*u)*(.18*half+8)+(u-.5)*22;
   const points=Array.from({length:25},(_,i)=>{const u=i/24;return `${CX-half+u*half*2} ${curve(u)}`});
   ribbons.push('M'+points.join(' L'));
   const n=Math.max(3,Math.round(s.lightCount*(.48+t*.85)));
   for(let j=0;j<n;j++){const u=(j+.3)/(n-.4);lights.push({x:CX-half+u*half*2,y:curve(u)+3,i:lights.length});}
 }
 const balls=Array.from({length:s.ornaments},(_,i)=>{const t=.22+(i+.4)/Math.max(s.ornaments,1)*.71;const side=i%2?1:-1;return {x:CX+side*width(t)*(.18+rnd()*.58), y:TOP+(BASE-TOP)*t+8+rnd()*13,r:7+rnd()*5.5,i};});
 return {outline:'M'+outline.join(' L')+' Z',branches,needles:[...needleGroups.values()],lights,ribbons,balls};
}
const giftColors=['#a8343c','#d8a45e','#2c7767','#993c52','#bb7041','#477e86'];
export default function Tree({s,colors,onOrnament,onTopper,onGift}:{s:Settings;colors:string[];onOrnament:(i:number)=>void;onTopper:()=>void;onGift:(i:number)=>void}){
 const uid=useId().replace(/[^\w-]/g,''); const id=(x:string)=>`${uid}-${x}`;const url=(x:string)=>`url(#${id(x)})`;
 const {treeStyle,tiers,lightCount,ornaments}=s;
 const g=useMemo(()=>geometry({treeStyle,tiers,lightCount,ornaments}),[treeStyle,tiers,lightCount,ornaments]);
 const key=(e:React.KeyboardEvent,fn:()=>void)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};
 const positions=[{x:82,y:562,w:84,h:65},{x:331,y:565,w:87,h:64},{x:159,y:588,w:69,h:53},{x:278,y:596,w:74,h:45},{x:40,y:600,w:57,h:43},{x:388,y:609,w:64,h:37}];
 return <svg className={css.tree} viewBox="0 0 500 660" aria-label="Decorated Christmas tree and presents" role="group">
  <defs>
   <linearGradient id={id('pine')} x1="0" y1="0" x2="1" y2=".7"><stop stopColor={shade(s.treeColor,-.45)}/><stop offset=".55" stopColor={s.treeColor}/><stop offset="1" stopColor={shade(s.treeColor,-.6)}/></linearGradient>
   <linearGradient id={id('gold')} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#fff5cb"/><stop offset=".35" stopColor="#ffdf8a"/><stop offset=".72" stopColor="#d38d35"/><stop offset="1" stopColor="#fff2b0"/></linearGradient>
   <radialGradient id={id('starGlow')}><stop stopColor="#ffda81" stopOpacity=".65"/><stop offset=".35" stopColor="#ffd17d" stopOpacity=".2"/><stop offset="1" stopColor="#ffd17d" stopOpacity="0"/></radialGradient>
   <radialGradient id={id('shadow')}><stop stopColor="#06151e" stopOpacity=".85"/><stop offset="1" stopColor="#06151e" stopOpacity="0"/></radialGradient>
   {colors.map((c,i)=><radialGradient key={i} id={id('light'+i)}><stop stopColor={c} stopOpacity=".75"/><stop offset=".3" stopColor={c} stopOpacity=".32"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient>)}
   {['#a92b3e','#d7a34e','#eee0bb','#be4e49','#b7833d'].map((c,i)=><radialGradient key={i} id={id('ball'+i)} cx="30%" cy="24%" r="75%"><stop stopColor={shade(c,.8)}/><stop offset=".25" stopColor={c}/><stop offset="1" stopColor={shade(c,-.65)}/></radialGradient>)}
  </defs>
  <ellipse cx="250" cy="615" rx="236" ry="43" fill={url('shadow')}/>
  <g transform={`translate(250 586) scale(${s.treeScale/100}) translate(-250 -586)`}>
   <ellipse cx="250" cy="583" rx="81" ry="15" fill="#7f3138" opacity=".8"/><rect x="238" y="500" width="24" height="86" rx="6" fill="#684737"/>
   <path d={g.outline} fill={url('pine')}/>
   {g.branches.map((b,i)=><path key={i} d={b.d} fill={shade(s.treeColor,b.tone)} stroke={shade(s.treeColor,b.tone-.10)} strokeWidth={b.w} strokeLinejoin="round"/>)}
   {g.needles.map((n,i)=><path key={i} d={n.d} fill="none" stroke={shade(s.treeColor,n.tone)} strokeWidth={n.w} strokeLinecap="round" opacity=".85"/>)}
   {s.frosted&&g.branches.filter(b=>b.snow).map((b,i)=><path key={i} d={b.d} fill="#d0e2d9" opacity=".12"/>)}
   {s.garland&&g.ribbons.map((r,i)=><g key={i}><path d={r} fill="none" stroke="#432d1c" strokeWidth="6" opacity=".35"/><path d={r} stroke={url('gold')} fill="none" strokeWidth="2.7" strokeLinecap="round" strokeDasharray="1 5"/></g>)}
   {g.lights.map(l=>{const i=l.i%colors.length, c=colors[i];return <g key={l.i} className={s.lightsOn&&s.motion?css[s.lightMode]:undefined} style={{animationDelay:`-${(l.i*.17)%3}s`,animationDuration:`${(2.8+(l.i%4)*.55)/s.speed}s`}}>
    {s.lightsOn&&s.glow>0&&<circle cx={l.x} cy={l.y} r={s.lightSize*(2+s.glow/18)} fill={url('light'+i)} opacity={s.glow/100}/>}
    <circle cx={l.x} cy={l.y} r={s.lightSize*.69} fill={s.lightsOn?c:'#42564c'}/>{s.lightsOn&&<circle cx={l.x-.6} cy={l.y-.8} r={s.lightSize*.3} fill="#fff8df"/>}
   </g>})}
   {g.balls.map(b=><g key={b.i} className={css.ornament} role="button" tabIndex={0} aria-label={`Touch ornament ${b.i+1}`} onClick={()=>onOrnament(b.i)} onKeyDown={e=>key(e,()=>onOrnament(b.i))}><path d={`M${b.x} ${b.y-b.r-7}v7`} stroke="#f0d58d" strokeWidth="1.5"/><rect x={b.x-3} y={b.y-b.r-2} width="6" height="4" rx="1" fill="#e1bc71"/><circle cx={b.x} cy={b.y} r={b.r} fill={url('ball'+b.i%5)} stroke="#f9e0a1" strokeOpacity=".3"/><ellipse cx={b.x-b.r*.3} cy={b.y-b.r*.36} rx={b.r*.22} ry={b.r*.12} transform={`rotate(-30 ${b.x} ${b.y})`} fill="#fff" opacity=".65"/><circle cx={b.x} cy={b.y} r={Math.max(15,b.r)} fill="transparent"/></g>)}
   {s.topper!=='none'&&<g role="button" tabIndex={0} aria-label="Make a Christmas wish" className={css.topper} onClick={onTopper} onKeyDown={e=>key(e,onTopper)}><circle cx="250" cy="64" r="75" fill={url('starGlow')}/>{s.topper==='star'?<><polygon points={star(250,64,33)} fill={url('gold')} stroke="#ffefb6" strokeWidth="1.4"/>{[0,1,2,3,4].map(i=>{const a=i*2*Math.PI/5-Math.PI/2;return <path key={i} d={`M250 64 L${250+Math.cos(a)*33} ${64+Math.sin(a)*33}`} stroke="#fff8d9" strokeWidth="1" opacity=".7"/>})}</>:<text x="250" y="78" textAnchor="middle" fontSize="46" fill="#ffe0a1">{s.topper==='heart'?'♥':'❄'}</text>}<circle cx="250" cy="64" r="35" fill="transparent"/></g>}
  </g>
  {positions.slice(0,s.gifts).map((p,i)=>{const c=giftColors[i],opened=s.openedGifts.includes(i);return <g key={i} role="button" tabIndex={0} aria-label={`${opened?'Reopen':'Open'} present ${i+1}`} onClick={()=>onGift(i)} onKeyDown={e=>key(e,()=>onGift(i))} className={css.present} transform={`translate(${p.x} ${p.y})`}>
   <path d={`M0 0 L${p.w} 0 l9 -9 h${-p.w}Z`} fill={shade(c,.2)}/><path d={`M${p.w} 0 l9 -9 v${p.h} l-9 9Z`} fill={shade(c,-.3)}/><rect width={p.w} height={p.h} rx="2" fill={c}/><path d={`M${p.w*.43} 0 h${p.w*.14} v${p.h} h${-p.w*.14}Z`} fill={url('gold')}/><rect y={p.h*.34} width={p.w} height="8" fill={url('gold')}/>
   <g transform={opened?'translate(-3 -10) rotate(-12)':''}><rect x="-3" y="-3" width={p.w+6} height="12" rx="2" fill={shade(c,.13)}/><path d={`M${p.w*.5} -2 C${p.w*.13} -4 ${p.w*.13} -28 ${p.w*.5} -6 C${p.w*.85} -28 ${p.w*.85} -4 ${p.w*.5} -2Z`} fill="none" stroke={url('gold')} strokeWidth="4"/><circle cx={p.w*.5} cy="-4" r="4" fill="#ffe0a0"/></g>
   {opened&&<text x={p.w/2} y="-16" fontSize="21" textAnchor="middle">✦</text>}
  </g>})}
 </svg>;
}
