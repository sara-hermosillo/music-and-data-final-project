// Music and Data Academy: game logic, sound, Markov models and visualizations
{
const $=s=>document.querySelector(s);
const panel=$('#panel');

/* ================= characters ================= */
const SKIN='#e3c3a3',TAN='#d8a67e',EYE='#2a2a2a';
function person(coat,hair,extraBack,extraFront,smile,skin,eyes){
  const sk=skin||SKIN;
  return `<ellipse cx="100" cy="316" rx="70" ry="5" fill="rgba(0,0,0,.28)"/>${extraBack||''}
  <path d="M36 320 C36 230 52 176 100 176 C148 176 164 230 164 320Z" fill="${coat}"/>
  <rect x="89" y="144" width="22" height="36" rx="9" fill="${sk}"/>
  <circle cx="100" cy="110" r="40" fill="${sk}"/>${hair}
  ${eyes||`<circle cx="86" cy="113" r="3.6" fill="${EYE}"/><circle cx="114" cy="113" r="3.6" fill="${EYE}"/>`}
  <path d="${smile||'M89 129 Q100 137 111 129'}" fill="none" stroke="${EYE}" stroke-width="3" stroke-linecap="round"/>${extraFront||''}`;
}
const curls=(pts,r,c)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const BF='#8a5a35',BY='#f2c230';
function BEAR(extra='',eyes,smile){const F=BF,F2='#6f4527',M='#e6c79f',Y=BY,Y2='#c99a1a',E='#2a2a2a';
  return `<ellipse cx="100" cy="316" rx="70" ry="5" fill="rgba(0,0,0,.28)"/>
  <path d="M36 320 C36 230 52 176 100 176 C148 176 164 230 164 320Z" fill="${Y}"/>
  <path d="M40 296 H160 V320 H40Z" fill="${Y2}"/><path d="M78 178 Q100 196 122 178" fill="none" stroke="${Y2}" stroke-width="10" stroke-linecap="round"/>
  <text x="96" y="262" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="38" fill="#1f3a7a">128</text>
  <rect x="78" y="138" width="44" height="44" rx="14" fill="${F}"/>
  <circle cx="66" cy="78" r="17" fill="${F}"/><circle cx="134" cy="78" r="17" fill="${F}"/><circle cx="66" cy="78" r="8" fill="${F2}"/><circle cx="134" cy="78" r="8" fill="${F2}"/>
  <circle cx="100" cy="110" r="42" fill="${F}"/>
  <ellipse cx="100" cy="128" rx="22" ry="15" fill="${M}"/><ellipse cx="100" cy="119" rx="8" ry="5.5" fill="${E}"/>
  ${eyes||`<circle cx="84" cy="102" r="4" fill="${E}"/><circle cx="116" cy="102" r="4" fill="${E}"/>`}
  <path d="${smile||'M91 131 Q100 139 109 131'}" fill="none" stroke="${E}" stroke-width="3" stroke-linecap="round"/>${extra}`}
const ARM=(c,sk,b)=>b?`<path d="M150 206 Q182 184 186 140" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round"/><circle cx="187" cy="131" r="11" fill="${sk}"/>`
  :`<path d="M150 206 Q178 176 178 130" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round"/><circle cx="178" cy="122" r="11" fill="${sk}"/>`;
const WAVE={guide:[BY,BF],hist:['#8c2f39',SKIN],data:['#3d6cc4',SKIN],gsi:['#e8b730',TAN]};
const CHAR={
  guide:{name:'Guide',c:'var(--guide)',svg:x=>BEAR(x??ARM(BY,BF,0))},
  guideL:{name:'Guide',c:'var(--guide)',svg:()=>BEAR(`<path d="M54 112 C50 46 150 46 146 112" fill="none" stroke="#2a2a2a" stroke-width="7"/><rect x="42" y="96" width="17" height="32" rx="5" fill="#ff5a4e"/><rect x="141" y="96" width="17" height="32" rx="5" fill="#ff5a4e"/>`,
    `<path d="M77 104 Q84 96 91 104" fill="none" stroke="#2a2a2a" stroke-width="3.5" stroke-linecap="round"/><path d="M109 104 Q116 96 123 104" fill="none" stroke="#2a2a2a" stroke-width="3.5" stroke-linecap="round"/>`,'M89 130 Q100 142 111 130')},
  hist:{name:'History professor',c:'var(--hist)',svg:(x='')=>person('#8c2f39',
    `<g stroke="#c9c9c4" stroke-width="1.5">`+curls([[62,108],[64,92],[73,79],[86,71],[100,68],[114,71],[127,79],[136,92],[138,108]],12,'#f3f3f1')+curls([[80,84],[96,81],[112,83],[124,92]],8,'#f8f8f6')+`</g>`,'',
    `<path d="M84 178 L100 216 L116 178Z" fill="#f7f4ee"/><path d="M84 177 L100 216 L91 226 L70 190Z" fill="#6c222b"/><path d="M116 177 L100 216 L109 226 L130 190Z" fill="#6c222b"/>
     <circle cx="100" cy="248" r="3.5" fill="#e6b83a"/><circle cx="100" cy="266" r="3.5" fill="#e6b83a"/><circle cx="61" cy="122" r="3" fill="#e6b83a"/><circle cx="139" cy="122" r="3" fill="#e6b83a"/>
     <g transform="rotate(-12 135 245)"><rect x="104" y="226" width="58" height="40" rx="4" fill="#3b5b92"/><rect x="108" y="230" width="50" height="32" rx="2" fill="none" stroke="#f4f1e8" stroke-width="2"/></g>`+x)},
  data:{name:'Data professor',c:'var(--data)',svg:(x='')=>person('#3d6cc4',
    curls([[62,104],[66,88],[76,76],[90,68],[104,66],[118,70],[130,78],[136,92],[139,106]],13,'#6b4423')+curls([[80,84],[96,80],[112,82],[124,90]],9,'#7d5230'),'',
    `<circle cx="86" cy="113" r="11" fill="none" stroke="#333" stroke-width="2.5"/><circle cx="114" cy="113" r="11" fill="none" stroke="#333" stroke-width="2.5"/><path d="M97 113h6M75 111l-14-3M125 111l14-3" stroke="#333" stroke-width="2.5"/>
     <path d="M80 179 Q100 196 120 179" fill="none" stroke="#2c5199" stroke-width="9" stroke-linecap="round"/>${[60,76,124,140].map(x=>`<path d="M${x} 214 V300" stroke="#3561b4" stroke-width="3"/>`).join('')}
     <rect x="96" y="220" width="70" height="48" rx="6" fill="#20242c"/><rect x="106" y="248" width="9" height="12" fill="#ff5a4e"/><rect x="120" y="238" width="9" height="22" fill="#e6b83a"/><rect x="134" y="230" width="9" height="30" fill="#5fd0a6"/><rect x="148" y="242" width="9" height="18" fill="#7aa7ff"/>`+x)},
  gsi:{name:'GSI',c:'var(--gsi)',svg:(x='')=>person('#e8b730',
    curls([[58,112],[60,94],[68,80],[80,70],[94,64],[108,64],[122,70],[132,80],[140,94],[142,112]],14,'#4e3220')+curls([[76,86],[92,80],[108,80],[124,86]],10,'#5e3d27'),'',
    `<path d="M84 178 L100 210 L116 178Z" fill="#f7f4ee"/><path d="M84 176 L100 210 L90 218 L68 188Z" fill="#c9971c"/><path d="M116 176 L100 210 L110 218 L132 188Z" fill="#c9971c"/>
     <rect x="62" y="226" width="26" height="22" rx="3" fill="none" stroke="#8a6512" stroke-width="2" stroke-dasharray="3 3"/><rect x="112" y="226" width="26" height="22" rx="3" fill="none" stroke="#8a6512" stroke-width="2" stroke-dasharray="3 3"/>
     <circle cx="75" cy="232" r="2.5" fill="#8a6512"/><circle cx="125" cy="232" r="2.5" fill="#8a6512"/><path d="M100 212 V300" stroke="#c9971c" stroke-width="2"/>
     <path d="M100 196 L100 236" stroke="#3c8d3f" stroke-width="3"/><rect x="88" y="234" width="24" height="30" rx="4" fill="#fff"/><rect x="92" y="240" width="16" height="4" fill="#3c8d3f"/>`+x,'',TAN)}
};
const SPR={};
const vecOf=(k,cls)=>`<svg viewBox="0 0 200 320" class="${cls}" role="img" aria-label="${CHAR[k].name}">${CHAR[k].svg()}</svg>`;
const svgOf=(k,cls='')=>SPR[k]?`<img src="${SPR[k]}" class="spr ${cls}" alt="${CHAR[k].name}" width="72" height="115">`:vecOf(k,cls);
function pixelate(k,x,key){return new Promise(res=>{
  const body=CHAR[k].svg(x),svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" width="200" height="320">${body}</svg>`;
  const pal=[...new Set((body.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)||[]).map(h=>h.length===4?'#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h))].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
  const img=new Image();img.onerror=()=>res();
  img.onload=()=>{try{const W=72,H=115,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(img,0,0,W,H);
    const d=g.getImageData(0,0,W,H),a=d.data,on=new Uint8Array(W*H);
    for(let i=0;i<W*H;i++){const o=i*4;if(a[o+3]<120){a[o+3]=0;continue}on[i]=1;a[o+3]=255;let best=0,bd=1e9;
      const sat=Math.max(a[o],a[o+1],a[o+2])-Math.min(a[o],a[o+1],a[o+2]);pal.forEach((q,j)=>{const qs=Math.max(...q)-Math.min(...q),dd=(a[o]-q[0])**2+(a[o+1]-q[1])**2+(a[o+2]-q[2])**2+2*(sat-qs)**2;if(dd<bd){bd=dd;best=j}});[a[o],a[o+1],a[o+2]]=pal[best]}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(on[i])continue;
      if((x>0&&on[i-1])||(x<W-1&&on[i+1])||(y>0&&on[i-W])||(y<H-1&&on[i+W])){const o=i*4;a[o]=21;a[o+1]=18;a[o+2]=28;a[o+3]=255}}
    g.putImageData(d,0,0);SPR[key||k]=c.toDataURL()}catch(e){}res()};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);})}

/* ================= music data ================= */
const SC=[0,2,4,5,7,9,11],NAMES=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const pc=d=>((d%7)+7)%7;
const degMidi=d=>60+12*Math.floor(d/7)+SC[pc(d)];
const nm=m=>NAMES[m%12]+(Math.floor(m/12)-1);
const CH={I:[0,2,4],V:[4,6,1],V7:[4,6,1,3],IV:[3,5,0],ii:[1,3,5]};
const PLAN=[['I','I',-7],['V7','V⁷',-10],['I','I',-7],['V','V',-10],['I','I⁶',-5],['IV','IV',-11],['V','V',-10],['V','V',-10],
['I','I',-7],['V7','V⁷',-10],['I','I',-7],['IV','IV',-11],['ii','ii⁶',-11],['I','I⁶₄',-10],['V7','V⁷',-10],['I','I',-7]];
const PAT=[[[2,0,1],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[2,0,1]],[[1,0,1],[1,1,1],[1,0,1]],[[1,0,1],[1,-1,1],[1,0,1]],
[[2,0,1],[2,-1,1],[1,0,1]],[[0,0,1],[0,1,1],[1,0,1]],[[3,0,1],[2,0,1],[1,0,1]],[[1,0,1],[2,0,1],[3,0,1]],
[[2,0,3]],[[1,0,2],[2,0,1]],[[2,0,.5],[2,1,.5],[2,0,.5],[2,-1,.5],[1,0,1]]];
const tones=c=>{const a=[];for(let d=2;a.length<4;d++)if(CH[c].includes(pc(d)))a.push(d);return a};
function measure(bar,opt){
  if(bar===15)return[{d:7,s:0,l:3}];
  const p=bar===7?PAT[opt%2?9:8]:PAT[opt],t=tones(PLAN[bar][0]);let s=0;
  return p.map(([i,o,l])=>{const n={d:t[i]+o,s,l};s+=l;return n});
}
function accomp(bar){
  const [c,,b]=PLAN[bar],inner=[];for(let d=-4;d<=3&&inner.length<3;d++)if(CH[c].includes(pc(d)))inner.push(d);
  const out=[{d:b,s:0,l:1,v:.17}];for(const s of[1,2])for(const d of inner)out.push({d,s,l:.9,v:.07});return out;
}
const ROWS=[81,79,76,74,72,69,67,64,62,60]; // A5..C4, major pentatonic
const SAMPLE=[[4,0,2],[2,2,2],[1,4,2],[0,6,2],[1,8,4],[2,12,2],[3,14,2],[4,16,4],[3,20,2],[2,22,2],[3,24,2],[4,26,6],[9,0,4],[7,8,4],[5,16,4],[6,24,8]];
const TUNES=[
 {id:'twinkle',name:'Twinkle, Twinkle',sub:'French folk tune, 1700s',s:'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2'},
 {id:'ode',name:'Ode to Joy',sub:'Beethoven, 1824',s:'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2'},
 {id:'jacques',name:'Frère Jacques',sub:'French round, 1700s',s:'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2'},
 {id:'mary',name:'Mary Had a Little Lamb',sub:'American, 1830s',s:'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4'}];
const PITCH={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const parseTune=s=>s.split(' ').map(t=>{const [n,d]=t.split(':');return `${12*(+n.slice(-1)+1)+PITCH[n[0]]}:${d||1}`});
const LYR=["we roll the dice and count the bars tonight","the paper roll remembers every note we played","a little machine is learning how to sing",
"count the notes and watch the numbers climb","the hall is quiet but the music keeps on rolling","every song we make is data in disguise",
"the professors nod along to every bar","we play it back and hear the numbers sing","tonight the music learns to write itself",
"the dice keep rolling and the bars keep turning","we punch the holes and let the piano play","the numbers dance across the screen tonight"];

/* ================= state ================= */
const DEF={i:0,era:null,dice:null,roll:[],fast:false,ai:{train:['twinkle','ode','jacques','mary'],order:2,mel:null,stats:null},
 tempo:{dice:132,roll:120,ai:108},tuning:440,inst:'harpsichord',viz:'histogram',lyrics:null,lines:null};
let st=JSON.parse(JSON.stringify(DEF));
try{const s=JSON.parse(localStorage.getItem('mda-state')||'null');if(s&&typeof s==='object')st=Object.assign(st,s,{i:0})}catch(e){}
const save=()=>{try{localStorage.setItem('mda-state',JSON.stringify(st))}catch(e){}};
let hint=false,processed=false,voice=0;

/* ================= audio ================= */
let ctx=null,master=null,an=null;const live=new Set();let playing=null;
function audio(){
  if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();const comp=ctx.createDynamicsCompressor();
    master=ctx.createGain();master.gain.value=.8;an=ctx.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.6;
    master.connect(comp);comp.connect(an);an.connect(ctx.destination);}
  try{ctx.resume()}catch(e){}
  return ctx;
}
function note(t,m,dur,lvl){
  const f=st.tuning*2**((m-69)/12),g=ctx.createGain(),oscs=[],inst=st.inst;g.connect(master);
  const mk=(type,mult,amp,dest)=>{const o=ctx.createOscillator(),a=ctx.createGain();o.type=type;o.frequency.value=f*mult;a.gain.value=amp;o.connect(a);a.connect(dest);oscs.push(o)};
  let end;
  if(inst==='harpsichord'){
    const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.Q.value=1.5;lp.frequency.setValueAtTime(Math.min(9000,f*9),t);lp.frequency.exponentialRampToValueAtTime(Math.max(400,f*2),t+.5);lp.connect(g);
    mk('sawtooth',1,.5,lp);mk('square',2.004,.12,lp);end=t+Math.max(.45,Math.min(dur+.3,2.2));
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lvl,t+.004);g.gain.exponentialRampToValueAtTime(lvl*.3,t+.2);g.gain.exponentialRampToValueAtTime(.0001,end);
  }else if(inst==='piano'){
    mk('triangle',1,.85,g);mk('sine',2,.22,g);mk('sine',3,.05,g);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lvl*1.4,t+.006);g.gain.setTargetAtTime(lvl*.2,t+.006,.45);g.gain.setTargetAtTime(0,t+dur,.09);end=t+dur+.6;
  }else{
    mk('sine',1,.55,g);mk('sine',2,.3,g);mk('sine',3,.14,g);mk('sine',4,.07,g);const rel=Math.max(t+.03,t+dur-.03);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lvl*.75,t+.025);g.gain.setValueAtTime(lvl*.75,rel);g.gain.linearRampToValueAtTime(0,rel+.06);end=rel+.08;
  }
  for(const o of oscs){o.start(t);o.stop(end);live.add(o);o.onended=()=>live.delete(o)}
}
function play(song,onEnd){
  stop();audio();const bpm=st.tempo[st.era]||120,spb=60/bpm,t0=ctx.currentTime+.12;
  for(const n of song.notes)note(t0+n.b*spb,n.m,n.d*spb,n.v);
  playing={song,t0,spb,end:t0+song.beats*spb,onEnd};return playing;
}
function stop(){for(const o of live){try{o.stop()}catch(e){}}live.clear();const p=playing;playing=null;if(p&&p.onEnd)p.onEnd(true)}
const beatNow=()=>playing?(ctx.currentTime-playing.t0)/playing.spb:0;
function beep(){audio();note(ctx.currentTime+.05,69,1,.25)}

/* ================= songs ================= */
const r6=()=>1+Math.floor(Math.random()*6);
const tot=i=>st.dice[i][0]+st.dice[i][1];
function songDice(){
  const a=[...Array(8).keys()],b=a.map(i=>i+8),order=[...a,...a,...b,...b],notes=[],marks=[];
  order.forEach((bar,k)=>{const base=k*3;marks.push({b:base,bar,total:tot(bar)});
    for(const n of measure(bar,tot(bar)-2))notes.push({b:base+n.s,d:n.l,m:degMidi(n.d),v:.24,mel:1,tag:bar});
    for(const n of accomp(bar))notes.push({b:base+n.s,d:n.l,m:degMidi(n.d),v:n.v});});
  return{notes,beats:order.length*3,marks,kind:'dice'};
}
function rollNotes(){
  const out=[];for(let r=0;r<ROWS.length;r++){let s=0;while(s<32){if(st.roll.includes(r*32+s)){let e=s;while(e+1<32&&st.roll.includes(r*32+e+1))e++;out.push({r,s,len:e-s+1});s=e+1}else s++}}
  return out.sort((x,y)=>x.s-y.s||x.r-y.r);
}
function songRoll(once){
  const sb=st.fast?1/6:.5,rb=32*sb,bpm=st.tempo.roll,reps=once?1:Math.max(2,Math.min(12,Math.round(40*bpm/60/rb))),notes=[];
  const rn=rollNotes();for(let k=0;k<reps;k++)for(const n of rn)notes.push({b:k*rb+n.s*sb,d:Math.max(.12,n.len*sb*.95),m:ROWS[n.r],v:.22,mel:1,tag:n.r});
  return{notes:notes.sort((a,b)=>a.b-b.b),beats:reps*rb,kind:'roll',sb};
}
function songAI(){
  const notes=[];let b=0,prev=null;
  for(const t of st.ai.mel){const [m,d]=t.split(':').map(Number);notes.push({b,d:d*.95,m,v:.24,mel:1,tag:prev===null?null:`${nm(prev)}→${nm(m)}`});prev=m;b+=d}
  const beats=Math.ceil(b/4)*4;for(let x=0;x<beats;x+=4){notes.push({b:x,d:3.8,m:48,v:.08});notes.push({b:x,d:3.8,m:55,v:.06})}
  return{notes:notes.sort((p,q)=>p.b-q.b),beats,kind:'ai'};
}
const buildSong=()=>st.era==='dice'?songDice():st.era==='roll'?songRoll():songAI();

/* ================= markov ================= */
function rollMelody(){const out=[];const rn=rollNotes();const bySt={};for(const n of rn){if(!bySt[n.s]||ROWS[n.r]>ROWS[bySt[n.s].r])bySt[n.s]=n}
  for(const s of Object.keys(bySt).map(Number).sort((a,b)=>a-b)){const n=bySt[s];out.push(`${ROWS[n.r]}:${n.len*.5}`)}return out}
function trainSeqs(){return st.ai.train.map(id=>id==='roll'?rollMelody():parseTune(TUNES.find(t=>t.id===id).s)).filter(s=>s.length>2)}
function markov(){
  const seqs=trainSeqs(),k=st.ai.order,T=new Map();if(!seqs.length)return null;
  for(const s of seqs)for(let i=0;i<s.length;i++)for(let o=0;o<=k&&o<=i;o++){const key=o+'|'+s.slice(i-o,i).join(' ');let m=T.get(key);if(!m){m=new Map();T.set(key,m)}m.set(s[i],(m.get(s[i])||0)+1)}
  const pick=m=>{let n=0;for(const v of m.values())n+=v;let r=Math.random()*n;for(const [t,v] of m){r-=v;if(r<=0)return t}return[...m.keys()].at(-1)};
  const out=[seqs[Math.floor(Math.random()*seqs.length)][0]];let beats=+out[0].split(':')[1];
  while(beats<46&&out.length<160){const tail=out.slice(-6).join(' '),loop=out.length>12&&out.slice(0,-6).join(' ').includes(tail);for(let o=Math.min(loop?1:k,out.length);o>=0;o--){const m=T.get(o+'|'+out.slice(out.length-o).join(' '));if(m){const t=pick(m);out.push(t);beats+=+t.split(':')[1];break}}}
  if(!out.at(-1).startsWith('60:'))out.push('60:2');
  // how much is copied: notes inside runs of 6+ that appear in one training tune
  const cov=new Array(out.length).fill(false);
  for(let i=0;i<out.length;i++){let best=0;for(const s of seqs)for(let j=0;j<s.length;j++){let L=0;while(i+L<out.length&&j+L<s.length&&out[i+L]===s[j+L])L++;if(L>best)best=L}if(best>=6)for(let x=i;x<i+best;x++)cov[x]=true}
  const pairs=seqs.reduce((a,s)=>a+s.length-1,0),noteCount=seqs.reduce((a,s)=>a+s.length,0);
  return{mel:out,stats:{pairs,notes:noteCount,tunes:seqs.length,copied:Math.round(100*cov.filter(Boolean).length/out.length)}};
}
function writeLyrics(){
  const W=new Map();for(const l of LYR){const w=['^',...l.split(' '),'$'];for(let i=0;i<w.length-1;i++){const m=W.get(w[i])||[];m.push(w[i+1]);W.set(w[i],m)}}
  const line=()=>{for(let tries=0;tries<30;tries++){const out=[];let w='^';while(out.length<11){const n=W.get(w);w=n[Math.floor(Math.random()*n.length)];if(w==='$')break;out.push(w)}const s=out.join(' ');if(out.length>=4&&out.length<=10&&!LYR.includes(s))return s}return LYR[Math.floor(Math.random()*LYR.length)]};
  return[line(),line(),line(),line()];
}

/* ================= drawing helpers ================= */
const PIPS={1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[3,1],[1,3],[3,3]],5:[[1,1],[3,1],[2,2],[1,3],[3,3]],6:[[1,1],[3,1],[1,2],[3,2],[1,3],[3,3]]};
function staff(notes,last){
  const W=150,y=d=>58-(d-2)*4,x=s=>20+s*(W-40)/3;let g='';
  for(let i=0;i<5;i++)g+=`<line x1="0" x2="${W}" y1="${26+i*8}" y2="${26+i*8}" stroke="currentColor" stroke-width=".8" opacity=".5"/>`;
  for(const n of notes){const X=x(n.s),Y=y(n.d),open=n.l>=2,up=n.d<6,sx=up?X+4.6:X-4.6,ey=up?Y-26:Y+26;
    g+=`<ellipse cx="${X}" cy="${Y}" rx="5" ry="3.6" transform="rotate(-20 ${X} ${Y})" fill="${open?'none':'currentColor'}" stroke="currentColor" stroke-width="${open?1.6:0}"/><line x1="${sx}" x2="${sx}" y1="${Y}" y2="${ey}" stroke="currentColor" stroke-width="1.1"/>`;
    if(n.l===.5)g+=`<path d="M${sx},${ey} q7,${up?6:-6} 6,${up?14:-14}" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
    if(n.l===3)g+=`<circle cx="${X+9}" cy="${n.d%2===0?Y-4:Y}" r="1.6" fill="currentColor"/>`;}
  g+=last?`<line x1="${W-7}" x2="${W-7}" y1="26" y2="58" stroke="currentColor"/><rect x="${W-4}" y="26" width="4" height="32" fill="currentColor"/>`:`<line x1="${W-.6}" x2="${W-.6}" y1="26" y2="58" stroke="currentColor" stroke-width="1.2"/>`;
  return `<svg viewBox="0 0 150 82" aria-hidden="true">${g}</svg>`;
}
function melSVG(mel,W){
  if(!mel)return'';W=Math.max(280,W||640);const ns=[];let b=0;for(const t of mel){const [m,d]=t.split(':').map(Number);ns.push({m,b,d});b+=d}
  const lo=Math.min(...ns.map(n=>n.m)),hi=Math.max(...ns.map(n=>n.m)),rows=hi-lo+1,H=200,L=50,R=12,T=10,B=42,PW=W-L-R,PH=H-T-B,rh=PH/rows,X=v=>L+v/b*PW;
  let o='';for(let m=lo;m<=hi;m++)if(SC.includes(m%12)&&(rows<=14||[0,4,7].includes(m%12)))o+=`<line x1="${L}" x2="${L+PW}" y1="${T+(hi-m+.5)*rh}" y2="${T+(hi-m+.5)*rh}" stroke="#e6e7eb"/><text x="${L-6}" y="${T+(hi-m+.5)*rh+3.5}" text-anchor="end" font-size="10.5" fill="#5b6070">${nm(m)}</text>`;
  for(let x=0;x<=b;x+=4)o+=`<line x1="${X(x)}" x2="${X(x)}" y1="${T+PH}" y2="${T+PH+5}" stroke="#8a8f9c"/><text x="${X(x)}" y="${T+PH+17}" text-anchor="middle" font-size="10.5" fill="#5b6070">${x}</text>`;
  o+=ns.map(n=>`<rect x="${X(n.b)+1}" y="${T+(hi-n.m)*rh+1}" width="${Math.max(3,X(n.d)-L-2)}" height="${Math.max(2,rh-2)}" fill="#ff5a4e"/>`).join('');
  o+=`<path d="M${L} ${T}V${T+PH}H${L+PW}" fill="none" stroke="#8a8f9c" stroke-width="1.5"/><text x="${L+PW/2}" y="${H-6}" text-anchor="middle" font-size="12" font-weight="700" fill="#3a3f4b">Time (beats)</text><text transform="translate(13 ${T+PH/2}) rotate(-90)" text-anchor="middle" font-size="12" font-weight="700" fill="#3a3f4b">Pitch (note name)</text>`;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your generated melody: pitch against time in beats">${o}</svg>`;
}
const ICON={
 dice:`<svg viewBox="0 0 160 70"><g transform="rotate(-10 50 35)"><rect x="24" y="10" width="50" height="50" rx="10" fill="#fbf8ef" stroke="#8a8578" stroke-width="2"/>${PIPS[5].map(([x,y])=>`<circle cx="${24+x*12.5}" cy="${10+y*12.5}" r="4.5" fill="#1c1f26"/>`).join('')}</g><g transform="rotate(12 112 35)"><rect x="86" y="10" width="50" height="50" rx="10" fill="#fbf8ef" stroke="#8a8578" stroke-width="2"/>${PIPS[2].map(([x,y])=>`<circle cx="${86+x*12.5}" cy="${10+y*12.5}" r="4.5" fill="#1c1f26"/>`).join('')}</g></svg>`,
 roll:`<svg viewBox="0 0 160 70"><rect x="6" y="8" width="148" height="54" rx="6" fill="#efe6d2" stroke="#c9b994"/>${[[20,16,18],[44,26,10],[60,36,26],[92,16,8],[104,46,20],[128,26,14],[30,46,12],[76,26,10]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="6" rx="2" fill="#2a2420"/>`).join('')}</svg>`,
 ai:`<svg viewBox="0 0 160 70">${[[30,20],[30,50],[80,12],[80,35],[80,58],[130,25],[130,48]].map(([x,y],i,a)=>'').join('')}<g stroke="#b7bcc8" stroke-width="1.5">${[[30,20],[30,50]].flatMap(([x,y])=>[[80,12],[80,35],[80,58]].map(([u,v])=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}"/>`)).join('')}${[[80,12],[80,35],[80,58]].flatMap(([x,y])=>[[130,25],[130,48]].map(([u,v])=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}"/>`)).join('')}</g>${[[30,20],[30,50],[80,12],[80,35],[80,58],[130,25],[130,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#2f62c9"/>`).join('')}</svg>`,
 histogram:`<svg viewBox="0 0 160 70">${[18,30,44,58,40,26,14].map((h,i)=>`<rect x="${14+i*20}" y="${64-h}" width="14" height="${h}" rx="2" fill="#ff5a4e"/>`).join('')}</svg>`,
 waveform:`<svg viewBox="0 0 160 70"><path d="${Array.from({length:81},(_,i)=>`${i?'L':'M'}${i*2} ${35+Math.sin(i*.55)*Math.sin(i*.07)*26}`).join('')}" fill="none" stroke="#2f62c9" stroke-width="2.5"/></svg>`,
 spectrogram:`<svg viewBox="0 0 160 70">${Array.from({length:20},(_,i)=>[10,22,34,46,58].map((y,j)=>`<rect x="${i*8}" y="${y-6}" width="8" height="12" fill="#3c8d3f" opacity="${((i*7+j*13)%10)/12+.1}"/>`).join('')).join('')}</svg>`
};

/* ================= scenes ================= */
const ERA_NAME={dice:'Musical dice game',roll:'Player piano',ai:'AI song'};
const flow=()=>['welcome','instructions','first','era','activity','data',...(st.era==='ai'?['lyrics']:[]),'process','final','thanks'];
const S={};
S.welcome={bg:'building',cast:['guide'],who:'guide',line:()=>'WELCOME!! You made it to the Music and Data Academy. Today you\'re going to write your very first song.',
 panel:()=>`<h2>Make a song the way machines have for 300 years</h2><p class="lead">Pick a century, use its music machine, and watch your song turn into data. It takes about five minutes. Turn your sound on, then press Next.</p>`};
S.instructions={bg:'building',cast:['guide'],who:'guide',line:()=>'This is the final project for Music 128. Press Next to keep going and Back to change an answer. I\'ll remember everything you pick.',
 panel:()=>`<h2>How to play</h2><ol class="steps"><li><b>Pick a century</b> and make music with that century's machine.</li><li><b>Set the numbers</b>: tempo, tuning, instrument, and how you want to watch your song being made.</li><li><b>Watch your song as data</b> while it plays for the first time.</li><li><b>Listen back</b> and hear what the professors think.</li></ol><p class="tip">Click the dialogue box to skip the typing. Arrow keys work too.</p>`};
S.first={bg:'building',cast:['guide'],who:'guide',line:()=>'LET\'S WRITE YOUR FIRST SONG! Come inside and meet the people who\'ll help you.',
 panel:()=>`<h2>Your helpers</h2><div class="cast-cards">${[['hist','Introduces each century and its machine'],['data','Tempo, tuning and the data view'],['gsi','Hints, lyrics and honest feedback'],['guide','Shows you around']].map(([k,r])=>`<div class="mini" data-k="${k}" tabindex="0">${svgOf(k)}<div><b>${CHAR[k].name}</b><span>${r}</span></div></div>`).join('')}</div><p class="tip">Hover over a helper to say hi.</p>`,
 bind:()=>panel.querySelectorAll('.mini[data-k]').forEach(m=>{const k=m.dataset.k,img=m.querySelector('img');if(!img||!SPR[k+'W1'])return;let t=null,f=0;
  const on=()=>{if(t)return;img.src=SPR[k+'W1'];if(matchMedia('(prefers-reduced-motion: reduce)').matches){t=1;return}t=setInterval(()=>{f^=1;img.src=SPR[k+(f?'W2':'W1')]},260)};
  const off=()=>{if(t&&t!==1)clearInterval(t);t=null;f=0;img.src=SPR[k]};
  m.addEventListener('pointerenter',on);m.addEventListener('pointerleave',off);m.addEventListener('focus',on);m.addEventListener('blur',off)})};
S.era={bg:'hall',cast:['hist'],who:'hist',line:()=>'Choose a time period. Every century built a different machine for making music, and each one gives you a different job.',
 panel:()=>`<h2>Choose a time period</h2><p class="lead">You can come back and try another one at the end.</p><div class="cards" role="radiogroup" aria-label="Time period">${[
  ['dice','18th century','Musical dice game','Roll dice to pick bars from a composer\'s table. Chance does the composing.'],
  ['roll','20th century','Player piano','Punch holes in a paper roll. You write the data; the piano performs it.'],
  ['ai','21st century','AI song','Train a small model on melodies. The machine learns, then writes.']].map(([k,c,t,d])=>`<button class="card${st.era===k?' sel':''}" role="radio" aria-checked="${st.era===k}" data-era="${k}">${ICON[k]}<span class="k">${c}</span><b>${t}</b><span>${d}</span></button>`).join('')}</div>`,
 bind:()=>panel.querySelectorAll('[data-era]').forEach(b=>b.onclick=()=>{st.era=b.dataset.era;save();renderPanel();nav()}),
 ok:()=>!!st.era};
const HINT={dice:'Hint: 7 comes up most because six dice pairs make it (1+6, 2+5, 3+4 and back). Only one pair makes a 2 or a 12, so those measures are rare.',
 roll:'Hint: the rows use a pentatonic scale, so any holes you punch sound good together. Flip on Nancarrow mode to hear your roll faster than any human could play it.',
 ai:'Hint: order is how many notes the model remembers. Order 1 wanders around; order 4 starts copying the tunes it learned from. Try both and compare.'};
S.activity={bg:'hall',cast:()=>hint?['gsi']:[st.era==='ai'?'data':'hist'],who:()=>hint?'gsi':st.era==='ai'?'data':'hist',
 line:()=>hint?HINT[st.era]:{dice:'In the 1700s, parlour games let anyone "compose" with two dice. Roll for all 16 bars, or click a bar to roll it again.',
  roll:'Around 1900, families played music from rolls of punched paper. Click or drag on the roll to punch holes. Each row is a pitch, and time runs left to right.',
  ai:'Today\'s AI models learn from data. Ours is a Markov chain: it counts which note follows which, then writes by rolling weighted dice. Choose what it learns from and how much it remembers.'}[st.era],
 panel:()=>({dice:pDice,roll:pRoll,ai:pAI})[st.era](),
 bind:()=>{({dice:bDice,roll:bRoll,ai:bAI})[st.era]();const h=$('#hint');if(h)h.onclick=()=>{hint=!hint;stage();h.textContent=hint?'Back to the professor':'Ask the GSI for a hint'}},
 ok:()=>st.era==='dice'?!!st.dice:st.era==='roll'?st.roll.length>=6:!!st.ai.mel};
const hintBtn=()=>`<button class="btn sm hintbtn" id="hint">${hint?'Back to the professor':'Ask the GSI for a hint'}</button>`;
const playBtn=(id='prev',label='▶ Play preview')=>`<button class="btn sm" id="${id}">${label}</button>`;

function pDice(){
  const bar=i=>{if(!st.dice)return`<div class="bar" aria-hidden="true"><span class="bh"><span>Bar ${i+1}</span><span class="rn">${PLAN[i][1]}</span></span><span class="empty">?</span><span class="rl">not rolled</span></div>`;
    const [a,b]=st.dice[i];return`<button class="bar" data-bar="${i}" aria-label="Bar ${i+1}, rolled ${a+b}, click to roll again"><span class="bh"><span>Bar ${i+1}</span><span class="rn">${PLAN[i][1]}</span></span>${staff(measure(i,a+b-2),i===15)}<span class="rl">${a} + ${b} = <b>${a+b}</b></span></button>`};
  return`<div class="row" style="justify-content:space-between"><h2 style="margin:0">Roll your minuet</h2><div class="row"><button class="btn sm go" id="rollall">🎲 Roll all 16 bars</button>${playBtn()}${hintBtn()}</div></div>
  <div class="strain">First half: bars 1–8, ending on the dominant (V)</div><div class="score">${[...Array(8).keys()].map(bar).join('')}</div>
  <div class="strain">Second half: bars 9–16, ending back home on the tonic (I)</div><div class="score">${[...Array(8).keys()].map(i=>bar(i+8)).join('')}</div>
  <p class="tip">Each bar has 11 possible measures, one for each dice total from 2 to 12. All 11 fit that bar's chord, so any roll sounds right.</p>`;
}
function bDice(){
  $('#rollall').onclick=()=>{stop();st.dice=Array.from({length:16},()=>[r6(),r6()]);save();renderPanel();nav()};
  panel.querySelectorAll('[data-bar]').forEach(b=>b.onclick=()=>{const i=+b.dataset.bar;st.dice[i]=[r6(),r6()];save();renderPanel();panel.querySelector(`[data-bar="${i}"]`)?.focus()});
  previewBind(()=>st.dice?songDice():null);
}
function pRoll(){
  let g='<div class="lab hd">Pitch</div>';for(let s=0;s<32;s++)g+=`<div class="hd">${s%4===0?s+1:''}</div>`;for(let r=0;r<ROWS.length;r++){g+=`<div class="lab">${nm(ROWS[r])}</div>`;for(let s=0;s<32;s++)g+=`<button class="cell${s%4===0?' beat':''}${st.roll.includes(r*32+s)?' on':''}" data-c="${r*32+s}" aria-label="${nm(ROWS[r])} step ${s+1}" aria-pressed="${st.roll.includes(r*32+s)}"></button>`}
  return`<div class="row" style="justify-content:space-between"><h2 style="margin:0">Punch your piano roll</h2><div class="row">${playBtn()}${hintBtn()}</div></div>
  <div class="holecount" aria-live="polite">Holes punched: <b id="holes" class="u">${st.roll.length}</b><span class="hn" id="holesNote">${holesNote()}</span></div><div class="rollwrap"><div class="roll" id="roll">${g}</div></div><div class="axcap">Time (step number, each step is half a beat) →</div>
  <div class="row" style="margin-top:12px"><button class="btn sm" id="sample">Load a sample roll</button><button class="btn sm" id="rand">Punch at random</button><button class="btn sm soft" id="clear">Clear</button>
  <label class="switch" style="margin-left:auto"><input type="checkbox" id="fast"${st.fast?' checked':''}> Nancarrow mode (3× speed)</label></div>
  <p class="tip">Holes next to each other in a row join into one longer note, just like a real roll.</p>`;
}
function holesNote(){const n=st.roll.length;return n<6?`Punch at least ${6-n} more to continue`:''}
function bRoll(){
  const roll=$('#roll');let painting=null;
  const set=(c,on)=>{const k=+c.dataset.c,has=st.roll.includes(k);if(on&&!has)st.roll.push(k);if(!on&&has)st.roll=st.roll.filter(x=>x!==k);c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)};
  roll.addEventListener('pointerdown',e=>{const c=e.target.closest('.cell');if(!c)return;e.preventDefault();painting=!c.classList.contains('on');set(c,painting);
    if(!playing){audio();note(ctx.currentTime+.02,ROWS[Math.floor(+c.dataset.c/32)],.25,.2)}});
  roll.addEventListener('pointerover',e=>{if(painting===null)return;const c=e.target.closest('.cell');if(c)set(c,painting)});
  const end=()=>{if(painting!==null){painting=null;save();tipRefresh()}};window.addEventListener('pointerup',end,{once:false});
  roll.addEventListener('keydown',e=>{const c=e.target.closest('.cell');if(c&&(e.key===' '||e.key==='Enter')){e.preventDefault();set(c,!c.classList.contains('on'));save();tipRefresh()}});
  $('#sample').onclick=()=>{st.roll=[];for(const [r,s,l] of SAMPLE)for(let x=0;x<l;x++)st.roll.push(r*32+s+x);save();renderPanel();nav()};
  $('#rand').onclick=()=>{st.roll=[];for(let s=0;s<32;s+=2)if(Math.random()<.8){const r=Math.floor(Math.random()*5);const l=Math.random()<.3?2:1;for(let x=0;x<l*2&&s+x<32;x++)st.roll.push(r*32+s+x)}for(let s=0;s<32;s+=8){const r=5+Math.floor(Math.random()*5);for(let x=0;x<4;x++)st.roll.push(r*32+s+x)}save();renderPanel();nav()};
  $('#clear').onclick=()=>{stop();st.roll=[];save();renderPanel();nav()};
  $('#fast').onchange=e=>{st.fast=e.target.checked;save()};
  previewBind(()=>st.roll.length?songRoll(true):null,()=>{const p=playing;if(!p||p.song.kind!=='roll')return;const step=Math.floor(beatNow()/p.song.sb);
    roll.querySelectorAll('.ph').forEach(c=>c.classList.remove('ph'));if(step>=0&&step<32)for(let r=0;r<ROWS.length;r++)roll.querySelector(`[data-c="${r*32+step}"]`)?.classList.add('ph')},()=>roll.querySelectorAll('.ph').forEach(c=>c.classList.remove('ph')));
  function tipRefresh(){const h=$('#holes'),n=$('#holesNote');if(h)h.textContent=st.roll.length;if(n)n.textContent=holesNote();nav()}
}
function pAI(){
  const rm=rollMelody().length>2,s=st.ai.stats;
  return`<div class="row" style="justify-content:space-between"><h2 style="margin:0">Train your model</h2><div class="row">${hintBtn()}</div></div>
  <h3>1. What should it learn from?</h3><div class="tunes">${TUNES.map(t=>`<label class="tune"><input type="checkbox" data-t="${t.id}"${st.ai.train.includes(t.id)?' checked':''}><span><b>${t.name}</b><small>${parseTune(t.s).length} notes</small></span></label>`).join('')}
  <label class="tune${rm?'':' off'}"><input type="checkbox" data-t="roll"${st.ai.train.includes('roll')&&rm?' checked':''}${rm?'':' disabled'}><span><b>My piano roll</b><small>${rm?'The roll you punched':'Punch a roll in the 20th century first'}</small></span></label></div>
  <label class="fld" for="ord">2. How many notes does it remember? <span class="v">order ${st.ai.order}</span></label><input type="range" id="ord" min="1" max="4" step="1" value="${st.ai.order}">
  <div class="row" style="margin-top:12px"><button class="btn go" id="gen"${st.ai.train.length?'':' disabled'}>${st.ai.mel?'Train again and write a new melody':'Train and write a melody'}</button>${st.ai.mel?playBtn():''}</div>
  ${st.ai.mel?`<div class="melfig" id="melfig"></div><div class="stats"><div class="stat"><b>${s.notes}</b><span>notes studied from ${s.tunes} tune${s.tunes>1?'s':''}</span><p class="sx">Every note in the tunes you checked, added up. Each note is a pitch plus a length, like "G, half note."</p></div><div class="stat"><b>${s.pairs}</b><span>note-to-note transitions counted</span><p class="sx">Each pair of neighbouring notes inside a tune counts once, so it's the number of notes minus one for each tune.</p></div><div class="stat"><b>${st.ai.mel.length}</b><span>notes in your new melody</span><p class="sx">The model keeps adding notes until the melody is about 46 beats long, then ends on C. That's why this changes every time.</p></div><div class="stat"><b>${s.copied}%</b><span>copied straight from a training tune</span><p class="sx">The share of your notes that sit inside a run of 6 or more notes appearing in the same order, with the same lengths, in one training tune.</p></div></div>`
   :`<p class="tip">${st.ai.train.length?'Ready when you are.':'Pick at least one tune to learn from.'}</p>`}`;
}
function bAI(){
  panel.querySelectorAll('[data-t]').forEach(c=>c.onchange=()=>{const id=c.dataset.t;st.ai.train=c.checked?[...st.ai.train,id]:st.ai.train.filter(x=>x!==id);st.ai.mel=null;save();stop();renderPanel();nav()});
  $('#ord').oninput=e=>{e.target.previousElementSibling.querySelector('.v').textContent='order '+e.target.value};$('#ord').onchange=e=>{st.ai.order=+e.target.value;st.ai.mel=null;save();stop();renderPanel();nav();$('#ord').focus()};
  $('#gen').onclick=()=>{const r=markov();if(!r)return;st.ai.mel=r.mel;st.ai.stats=r.stats;save();renderPanel();nav();const p=$('#prev');if(p)p.click()};
  previewBind(()=>st.ai.mel?songAI():null);
  const mf=$('#melfig');if(mf){const draw=()=>{mf.innerHTML=melSVG(st.ai.mel,mf.clientWidth)};draw();new ResizeObserver(draw).observe(mf)}
}
let frameHook=null;
function previewBind(make,onFrame,onStop){
  const b=$('#prev');if(!b)return;
  const reset=()=>{b.textContent='▶ Play preview';panel.querySelectorAll('.bar.play').forEach(e=>e.classList.remove('play'));if(onStop)onStop()};
  b.onclick=()=>{if(playing){stop();return}const s=make();if(!s)return;play(s,reset);b.textContent='■ Stop';
    frameHook=()=>{if(onFrame)onFrame();if(s.kind==='dice'){const k=Math.floor(beatNow()/3),m=s.marks[k];panel.querySelectorAll('.bar.play').forEach(e=>e.classList.remove('play'));if(m)panel.querySelector(`[data-bar="${m.bar}"]`)?.classList.add('play')}}};
}
S.data={bg:'hall',cast:['data'],who:'data',line:()=>'Now for the numbers. Set the tempo and the tuning, pick an instrument, then choose how you want to watch your song being made.',
 panel:()=>`<h2>Tune the machine</h2><div class="two"><div>
  <label class="fld" for="tempo">Tempo <span class="v">${st.tempo[st.era]} BPM</span></label><input type="range" id="tempo" min="60" max="180" value="${st.tempo[st.era]}">
  <label class="fld" for="inst">Instrument</label><select id="inst">${[['harpsichord','Harpsichord'],['piano','Fortepiano'],['organ','Chamber organ']].map(([v,t])=>`<option value="${v}"${st.inst===v?' selected':''}>${t}</option>`).join('')}</select>
  </div><div><label class="fld">Tuning: the frequency of the note A</label><div class="seg" role="radiogroup" aria-label="Tuning">${[415,430,440].map(f=>[f,f===440?'The reference: MIDI note 69':`${Math.round(1200*Math.log2(f/440))} cents from A440`]).map(([f,d])=>`<button role="radio" aria-checked="${st.tuning===f}" class="${st.tuning===f?'sel':''}" data-f="${f}"><b>${f} Hz</b><span>${d}</span></button>`).join('')}</div>
  <div class="row" style="margin-top:8px"><button class="btn sm" id="beep">♪ Hear A at ${st.tuning} Hz</button></div></div></div>
  <h3>How do you want to watch your song being made?</h3><div class="cards" role="radiogroup" aria-label="Visualization">${[['histogram','Histogram','Counts: how often each value shows up in your song.'],['waveform','Waveform','Air pressure over time, the way a microphone hears it.'],['spectrogram','Spectrogram','Which frequencies sound at each moment, brighter when louder.']].map(([k,t,d])=>`<button class="card${st.viz===k?' sel':''}" role="radio" aria-checked="${st.viz===k}" data-v="${k}">${ICON[k]}<b>${t}</b><span>${d}</span></button>`).join('')}</div>`,
 bind:()=>{
  $('#tempo').oninput=e=>{st.tempo[st.era]=+e.target.value;e.target.previousElementSibling.querySelector('.v').textContent=st.tempo[st.era]+' BPM';save()};
  $('#inst').onchange=e=>{st.inst=e.target.value;save();beep()};
  panel.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{st.tuning=+b.dataset.f;save();renderPanel();beep()});
  $('#beep').onclick=beep;
  panel.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{st.viz=b.dataset.v;save();renderPanel()});
 }};
S.lyrics={bg:'hall',cast:['gsi'],who:'gsi',line:()=>'Want lyrics? I trained a tiny word model on lines I wrote. It picks each next word from the words that followed it before.',
 panel:()=>`<h2>Add lyrics?</h2><div class="row"><button class="btn${st.lyrics===true?' go':''}" id="yes">Yes, write lyrics</button><button class="btn${st.lyrics===false?' go':''}" id="no">No thanks</button></div>
 ${st.lyrics?`<div class="lyrics">${st.lines.map(l=>`<div>${l}</div>`).join('')}</div><button class="btn sm" id="again">Write new lines</button><p class="tip">These lines are new combinations: the model never repeats one of its training lines word for word. They'll appear on screen while your song plays.</p>`:''}`,
 bind:()=>{$('#yes').onclick=()=>{st.lyrics=true;if(!st.lines)st.lines=writeLyrics();save();renderPanel();nav()};$('#no').onclick=()=>{st.lyrics=false;save();renderPanel();nav()};
  const a=$('#again');if(a)a.onclick=()=>{st.lines=writeLyrics();save();renderPanel()}},
 ok:()=>st.lyrics!==null};
const VIZLINE={histogram:'This is your song as counts. Watch which values pile up as it plays.',waveform:'This is what a microphone records: one number for every instant of sound.',spectrogram:'Time runs left to right, pitch goes up, and brightness is loudness. This is how listening machines see music.'};
S.process={bg:'hall',dim:1,cast:['data'],who:'data',line:()=>VIZLINE[st.viz],
 panel:()=>`<div class="row" style="justify-content:space-between"><h2 style="margin:0">Making your song: ${st.viz}</h2><div class="row"><button class="btn sm" id="again">↻ Watch again</button><button class="btn sm soft" id="skip">Skip</button></div></div>
 <div class="fig" style="margin-top:12px"><canvas id="cv" role="img" aria-label="${st.viz} of your song, with labelled axes"></canvas></div><div class="prog"><i id="pg"></i></div><div class="lyric" id="ly"></div>`,
 bind:()=>{startProcess();$('#again').onclick=startProcess;$('#skip').onclick=()=>{stop();processed=true;nav();$('#next').focus()}},
 ok:()=>processed};
S.final={bg:'hall',trio:1,cast:['hist','data','gsi'],who:()=>['hist','data','gsi'][voice],line:()=>comments()[voice],
 panel:()=>{const s=buildSong(),secs=Math.round(s.beats*60/st.tempo[st.era]);return`<div class="final"><div class="phono" id="phono">${PHONO}</div><div>
  <h2>Your song is ready</h2><dl class="facts"><dt>Century</dt><dd class="u">${{dice:'18th century, musical dice game',roll:'20th century, player piano',ai:'21st century, AI song'}[st.era]}</dd><dt>Tempo</dt><dd class="u">${st.tempo[st.era]} BPM</dd><dt>Tuning</dt><dd class="u">A = ${st.tuning} Hz</dd><dt>Instrument</dt><dd class="u">${{harpsichord:'Harpsichord',piano:'Fortepiano',organ:'Chamber organ'}[st.inst]}</dd><dt>Length</dt><dd class="u">${secs} seconds</dd></dl>
  <div class="lyric" id="ly" style="text-align:left"></div>
  <div class="row"><button class="btn go" id="playsong">▶ Play my song</button><button class="btn" id="another">Try another century</button><button class="btn soft" id="restart">Start over</button></div>
  <div class="voices" aria-label="Whose comment to show">${['hist','data','gsi'].map((k,i)=>`<button class="btn sm${voice===i?' sel':''}" style="--c:${CHAR[k].c}" data-voice="${i}">${CHAR[k].name}</button>`).join('')}</div></div></div>`},
 bind:()=>{
  const b=$('#playsong'),ph=$('#phono');
  b.onclick=()=>{if(playing){stop();return}const s=buildSong();play(s,()=>{b.textContent='▶ Play my song';ph.classList.remove('spin');$('#ly').textContent=''});b.textContent='■ Stop';ph.classList.add('spin');frameHook=()=>lyricAt(s)};
  $('#another').onclick=()=>{stop();go(flow().indexOf('era'))};
  $('#restart').onclick=()=>{stop();st=JSON.parse(JSON.stringify(DEF));save();go(0)};
  panel.querySelectorAll('[data-voice]').forEach(x=>x.onclick=()=>{voice=+x.dataset.voice;stage();panel.querySelectorAll('[data-voice]').forEach(y=>y.classList.toggle('sel',y===x))});
 }};
S.thanks={bg:'building',cast:['guideL'],who:'guide',line:()=>'Thank you so much for playing! I\'m going to keep listening to your song out here for a while. Come back and try another century anytime.',
 panel:()=>`<h2>Thanks for playing!</h2><p class="lead">Your ${{dice:'18th-century dice minuet',roll:'20th-century piano roll',ai:'21st-century AI song'}[st.era]} is playing softly in the background. Music and Data Academy was made as a final project for Music 128.</p>
  <div class="row"><button class="btn go" id="another">Try another century</button><button class="btn" id="hush">Stop the music</button><button class="btn soft" id="restart">Start over</button></div>`,
 bind:()=>{confetti();notes();const loop=()=>{if(flow()[st.i]!=='thanks')return;play(buildSong(),stopped=>{if(!stopped)loop()});if(master)master.gain.setValueAtTime(.28,ctx.currentTime)};loop();
  $('#hush').onclick=()=>{const b=$('#hush');if(playing){stop();b.textContent='Play it again';$('#fx').querySelectorAll('.nt').forEach(n=>n.remove())}else{loop();notes();b.textContent='Stop the music'}};
  $('#another').onclick=()=>{stop();go(flow().indexOf('era'))};$('#restart').onclick=()=>{stop();st=JSON.parse(JSON.stringify(DEF));save();go(0)}}};
function confetti(){const fx=$('#fx');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cols=['#ff5a4e','#e8b730','#14998a','#2f62c9','#3c8d3f','#ffffff','#a23b47'];
  for(let i=0;i<110;i++){const c=document.createElement('i');c.className='cf';c.style.left=Math.random()*100+'%';c.style.background=cols[i%cols.length];
    c.style.animationDuration=(2.2+Math.random()*1.8)+'s';c.style.animationDelay=(Math.random()*.7)+'s';c.style.setProperty('--r',(Math.random()*720-360)+'deg');c.style.setProperty('--dx',(Math.random()*80-40)+'px');
    if(i%3===0){c.style.width='6px';c.style.height='12px'}fx.appendChild(c)}
  setTimeout(()=>fx.querySelectorAll('.cf').forEach(c=>c.remove()),5000)}
function notes(){const fx=$('#fx');const g=['♪','♫','♩','♬'];for(let i=0;i<8;i++){const n=document.createElement('span');n.className='nt';n.textContent=g[i%4];
  n.style.left=(25+Math.random()*12)+'%';n.style.bottom=(38+Math.random()*28)+'%';n.style.animationDelay=(i*.55)+'s';n.style.setProperty('--dx',(40+Math.random()*90)+'px');fx.appendChild(n)}}
const PHONO=`<svg viewBox="0 0 300 300" role="img" aria-label="A record player"><rect x="10" y="40" width="280" height="250" rx="18" fill="#7a4a2c"/><rect x="22" y="52" width="256" height="226" rx="12" fill="#8d5836"/>
<g class="disc"><circle cx="150" cy="150" r="104" fill="#16171b"/>${[92,80,68,56].map(r=>`<circle cx="150" cy="150" r="${r}" fill="none" stroke="#2b2d33" stroke-width="2"/>`).join('')}<circle cx="150" cy="150" r="34" fill="#ff5a4e"/><path d="M132 140 h36" stroke="#fff" stroke-width="3"/><path d="M138 156 h24" stroke="#fff" stroke-width="3"/><circle cx="150" cy="150" r="4" fill="#16171b"/></g>
<circle cx="262" cy="72" r="14" fill="#c9c9c9"/><path d="M262 72 L240 200 L214 214" fill="none" stroke="#d9d9d9" stroke-width="7" stroke-linecap="round"/><rect x="200" y="206" width="22" height="14" rx="3" fill="#bfbfbf" transform="rotate(-25 211 213)"/></svg>`;

/* ================= guide explanations (content from the Music 128 slides) ================= */
const INST={harpsichord:'harpsichord',piano:'fortepiano',organ:'chamber organ'};
const EXPLAIN={
 era:()=>[{dice:{title:'The musical dice game',line:'Great pick! You\'re about to play an 18th-century algorithm: chance, a table, and a composer who did the hard work in advance.',
   pts:[{k:'When and where',b:['Austria and Germany, roughly 1750 to 1800','The best-known game is the one attributed to Mozart, published in 1793'],r:'Sept 3 slides: “Data before data,” “Musical Dice Game”'},
        {k:'Important figures',b:['1650: Athanasius Kircher’s arca musarithmica, a cabinet of numbered slats that let people write four-part music without training','The Mozart game is catalogued as K. Anh. C 30.01, but scholars doubt he wrote it: his name may have been used just to sell copies'],r:'9/24 slides, slide 2 · Zbikowski reading, p. 141'},
        {k:'Popularity',b:['In the late 1700s these games were everywhere in Europe','They promised that anyone, with no musical knowledge at all, could compose minuets, marches and waltzes by rolling dice or spinning a top','Players took turns rolling for each bar, or each wrote a waltz and compared'],r:'Zbikowski reading, pp. 140–142'},
        {k:'The math',b:['Two dice give 11 possible totals (2 to 12), so each bar has 11 possible measures','Your total picks a number from the number table; the notation table holds the music for that number']}]},
  roll:{title:'The player piano',line:'From the 1890s to the late 1920s, the player piano brought famous performances into people\'s living rooms.',
   pts:[{k:'When and where',b:['Part of a longer story of music boxes and player pianos in Europe and North America, 1800–1930','Player pianos peaked from the 1890s to the late 1920s'],r:'Sept 3 slides: “Data before data,” “3. Inscription”'},
        {k:'Important figures and works',b:['1877: Alexander Graham Bell’s ear phonoautograph','1878: Thomas Edison’s talking machine','1928: an “audiographic” roll of Saint-Saëns’ Danse macabre, a roll as multimedia'],r:'Sept 3 slides: “3. Inscription,” “piano rolls as multimedia”'},
        {k:'Popularity',b:['Middle-class families owned player pianos that played themselves from punched paper rolls','At first, rolls were as popular as phonograph records: better sound, affordable price'],r:'Sept 3 slides: “3. Inscription: The Player Piano”'},
        {k:'How it works',b:['In roll factories, star performers played “marking pianos” that turned their playing into marks on paper','The marks were punched as holes that store pitch and rhythm'],r:'Sept 3 slides: “3. Inscription: The Player Piano”'}]},
  ai:{title:'The AI song',line:'Composing machines went from rules, to chance, to learning. Your model sits right where learning begins.',
   pts:[{k:'The first computer score',b:['1957: the Illiac Suite by Lejaren Hiller and Leonard Isaacson at the University of Illinois','Generally considered the first score composed by an electronic computer: a string quartet, made on the ILLIAC I'],r:'9/24 slides, slide 16'},
        {k:'The first trained model',b:['Also 1957: Brooks et al. counted which note follows which in hymn tunes','That counted table is the ancestor of every trained music model'],r:'9/24 slides, slide 33'},
        {k:'Today',b:['Jukebox, MusicLM and MusicGen led the way','The commercial systems of 2023–24 combine a codec, a large sequence model, text prompts and sometimes a diffusion finish'],r:'10/15 slides, slide 37'},
        {k:'Why memory matters',b:['Pure chance is boring: if every note is a surprise, none is','Real music has memory: what just happened changes what comes next'],r:'9/24 slides, slide 31'}]}}[st.era]],
 activity:()=>{
  if(st.era==='dice'){const n7=st.dice.filter(r=>r[0]+r[1]===7).length;
   return[{title:'Why every roll works',line:'Your 16 rolls picked 16 measures, and they all fit together. That isn\'t luck.',
    pts:[{k:'Chance did little',b:['Zbikowski argues chance played little part in why these games sound good','Every version of a measure had to fit every version of the next, so the composer could only vary so much'],r:'Sept 3 slides, quoting Zbikowski pp. 142, 145'},
         {k:'Where the intelligence sits',b:['Dice are a “stupid proposer”: they just throw out options','The composer’s table is the “strict judge,” and where a system sits on that line shapes how it sounds'],r:'9/24 slides, slide 14'},
         {k:'The math of your rolls',b:[`You rolled ⟦${n7} seven${n7===1?'':'s'}⟧`,'⟦6 of the 36⟧ ways two dice can land add up to ⟦7⟧, so it is the most common total','⟦2⟧ and ⟦12⟧ have only ⟦one way⟧ each, so those measures are rare']},
         {k:'Think about it',b:['Could a game like this ever produce a bad piece? How?'],r:'Sept 3 slides: “4. Algorithms”'}]}]}
  if(st.era==='roll'){const bpm=st.tempo.roll,ms=Math.round(60000/bpm/2),out=[{title:'Your roll is data',line:`You punched ⟦${st.roll.length} holes⟧. A 1920s roll factory would have made them from a star performer playing a marking piano.`,
    pts:[{k:'The big idea',b:['Recording music always means converting it into another form: often, but not always, digits','A punched roll is one of the simplest versions'],r:'Sept 3 slides: “3. Inscription: The Player Piano”'},
         {k:'At home',b:['Listeners joined in by pumping the pedals to power the piano','The pedals also controlled volume and accents'],r:'Sept 3 slides: “3. Inscription: The Player Piano”'},
         {k:'The math',b:['Your roll is 32 steps long',`At ⟦${bpm} BPM⟧ each step is half a beat: ⟦${ms} milliseconds⟧`,'Holes side by side in one row join into a single longer note']}]}];
   if(st.fast)out.push({title:'Nancarrow mode',line:'Player pianos lived on long after the 1920s.',
    pts:[{k:'Important figure and work',b:['Piano rolls never became completely obsolete','Conlon Nancarrow wrote for player piano, including Study 21 (1961)'],r:'Sept 3 slides'},
         {k:'The math',b:[`At ⟦3×⟧ speed, each step lasts ⟦${Math.round(ms/3)} milliseconds⟧ instead of ⟦${ms}⟧`]}]});
   return out}
  const s2=st.ai.stats,k=st.ai.order,names=st.ai.train.map(id=>id==='roll'?'your piano roll':TUNES.find(t=>t.id===id).name),fj=st.ai.train.includes('jacques');
  return[{title:'What your model learned from',line:`Your model learned from ⟦${names.join(', ')}⟧. Whatever you train it on, it picks up those habits.`,
    pts:[{k:'Data shapes the model',b:['Transition tables can come from music theory or from counting real music','Train on the Beatles and you get the Beatles: accurate, but tied to one band’s habits'],r:'10/7 slides, slide 26'},
         fj?{k:'Frère Jacques, by hand',b:['The class built this exact model from Frère Jacques','Walking it with a die gives the same material but not the tune; it wanders between the two halves'],r:'9/24 slides, slide 34'}
           :{k:'Analysis and synthesis',b:['Counting a style is analysis','Walking the counted table backwards is synthesis: a machine for making more of that style'],r:'9/24 slides, slide 35'},
         {k:'The math',b:[`Your model counted ⟦${s2.pairs}⟧ note-to-note transitions`,`It studied ⟦${s2.notes} notes⟧ in total`]}]},
   {title:`Order ${k}`,line:`You set ⟦order ${k}⟧: the model looks back ⟦${k} note${k>1?'s':''}⟧ before it picks the next one.`,
    pts:[{k:'The order problem, 1957',b:['Low order: locally plausible but aimless wandering','High order: each context has been seen only once, so the model just quotes','People noticed this as early as 1957'],r:'9/24 slides, slide 36'},
         {k:'What transformers fixed',b:['A transformer looks at the whole history and learns which earlier notes matter (“attention”)','Music Transformer was the first to return convincingly to its own earlier material over a minute-long span'],r:'10/15 slides, slides 32–33'},
         {k:'Your result',b:[`⟦${s2.copied}%⟧ of your melody is copied from a training tune in runs of 6 or more notes`]}]}]},
 data:()=>{const bpm=st.tempo[st.era],bps=(bpm/60).toFixed(2).replace(/\.?0+$/,''),f=st.tuning,pm=69+12*Math.log2(f/440),cents=Math.round(1200*Math.log2(f/440));
  return[{title:`Tempo: ${bpm} BPM`,line:`⟦${bpm}⟧ beats per minute means ⟦${bps}⟧ beats every second.`,
    pts:[{k:'Important figures',b:['Lerdahl & Jackendoff (1983): the beat is not one pulse but a hierarchy of eighths, quarters and bars'],r:'10/7 slides, slide 29'},
         {k:'Why tempo is slippery',b:['Is a song 70 or 140 BPM? Both can be right: listeners tap at different levels','Most people settle on about two taps per second'],r:'10/7 slides, slide 30'},
         {k:'The math',b:[`⟦${bpm}⟧ ÷ 60 = ⟦${bps}⟧ beats per second`,`Two taps per second is 120 BPM, ${Math.abs(bpm-120)<=15?'right where your tempo is':bpm>120?'so many listeners would tap every other beat of yours':'so some listeners would tap twice per beat of yours'}`]}]},
   {title:`Tuning: A = ${f} Hz`,line:f===440?'You kept A at ⟦440 Hz⟧, the reference pitch.':`You tuned A to ⟦${f} Hz⟧, so every note in your song shifts by the same amount.`,
    pts:[{k:'History',b:['Pythagoras (570–495 BC) built the monochord, one plucked string, to show the math between tones','Halve the string: an octave. Divide it at 2/3: a perfect fifth'],r:'Sept 3 slides: “Pythagoras”'},
         {k:'The reference',b:['Today an octave is a ratio of 2, split into 12 equal steps','The reference is A4 = 440 Hz; a piano runs from 27.5 Hz to 4,186 Hz'],r:'10/7 slides, slide 13 · 9/22 slides, slide 6'},
         {k:'The math, for your A',b:[`MIDI note number <code>p = 69 + 12 × log₂(f ÷ 440)</code>`,`Your A: p = ⟦${pm.toFixed(2)}⟧${f===440?', exactly the reference':`, ⟦${Math.abs(cents)} cents flat⟧ (100 cents = 1 semitone)`}`,'For comparison, an orchestra at A = 442 is 69.08: 8 cents sharp'],r:'10/7 slides, slide 13'}]},
   {title:`Instrument: ${INST[st.inst]}`,line:`You picked the ⟦${INST[st.inst]}⟧. What makes it sound different from the others? Its harmonics.`,
    pts:[{k:'History',b:['Pythagoras’ string ratios also live inside a single sound, as faint overtones','Those harmonics are why a clarinet sounds different from a violin or a bell'],r:'Sept 3 slides'},
         {k:'Important research',b:['Grey (1977): listeners agree on a shared “timbre space” whose axes are roughly brightness and attack','Pianos are struck and decay; organs hold and sustain'],r:'9/22 slides, slide 9'},
         {k:'Pitch vs. timbre',b:['Pitch comes from where the harmonics are','Timbre comes from how much energy each one has'],r:'10/7 slides, slide 11'},
         {k:'In this game',b:{organ:['Adds four pure tones at 1×, 2×, 3× and 4× the note’s frequency, and holds them','That is what a pipe organ does “in wood and air”'],harpsichord:['Starts from a bright, buzzy wave full of harmonics','Fades quickly, like a plucked string'],piano:['Uses a soft wave with only a few weak harmonics','Decays slowly, like a struck string']}[st.inst],r:st.inst==='organ'?'9/1 slides, slide 13':''}]},
   {histogram:{title:'Visualization: histogram',line:'A histogram turns your song into counts.',
     pts:[{k:'History',b:['Brooks et al. (1957) counted notes in hymn tunes, the first trained music model'],r:'9/24 slides, slide 33'},
          {k:'Counting is analysis',b:['Counting turns a body of music into a table of numbers','Run backwards, the same table can make new music'],r:'9/24 slides, slide 35'},
          {k:'Important figures',b:['Krumhansl & Schmuckler’s key profiles: add up all the notes in a piece into 12 numbers, then match them to a key'],r:'10/7 slides, slide 34'},
          {k:'What you’ll see',b:[{dice:'How often each dice total comes up as your minuet plays',roll:'How many notes your roll plays on each pitch',ai:'Which note-to-note moves your model makes most often'}[st.era]]}]},
    waveform:{title:'Visualization: waveform',line:'A waveform plots the sound’s samples themselves: amplitude versus time.',
     pts:[{k:'Important figures',b:['The sampling theorem has four names, Shannon, Nyquist, Whittaker and Kotelnikov, for one idea: sample at least twice per cycle and you lose nothing'],r:'9/22 slides, slide 22'},
          {k:'The math',b:['CD audio measures the air pressure 44,100 times a second','Each measurement is rounded to one of 65,536 steps (16 bits)'],r:'9/22 slides, slides 20 and 28'},
          {k:'The trade-off',b:['You can read when sounds happen and roughly how loud','Pitch, timbre and instrument are in there but unreadable'],r:'9/22 slides, slide 29'}]},
    spectrogram:{title:'Visualization: spectrogram',line:'A spectrogram shows the spectrum changing over time.',
     pts:[{k:'How it’s made',b:['Cut the sound into short overlapping slices','Find the spectrum of each slice and stand them side by side'],r:'9/22 slides, slide 33'},
          {k:'Important figures',b:['Gabor (1946): you can’t have perfect timing and perfect pitch at once, a mathematical limit','Brown (1991): the constant-Q transform lays out rows by octave, like musical intervals'],r:'9/22 slides, slides 37–38'},
          {k:'Famous use',b:['Shazam (Wang, 2003) identifies songs using only the strongest peaks in a spectrogram'],r:'10/7 slides, slide 38'},
          {k:'Our axis',b:['Our pitch axis is logarithmic, so every octave gets the same height: the musical way to draw frequency'],r:'10/7 slides, slide 12'}]}}[st.viz]]},
 lyrics:()=>[st.lyrics?{title:'Lyrics from a language model',line:'Lyrics are the easy part for a language model, because words come ready-made.',
    pts:[{k:'How it works',b:['A language model just predicts the next symbol from a fixed list','Words fit that perfectly: each word is one choice among tens of thousands'],r:'10/15 slides, slide 34'},
         {k:'Notes or words',b:['The same machinery works on notes or words; it never cared what its alphabet was'],r:'9/24 slides, slide 43'},
         {k:'Your lyrics',b:['The GSI’s word model is a Markov chain, like your melody model','It picks each next word from the words that followed it in its training lines']}]}
   :{title:'Instrumental',line:'Instrumental it is! Fun fact: music models have a harder job than lyric models.',
    pts:[{k:'Why sound is harder',b:['A second of audio is about 44,000 numbers with no fixed list to choose from','So sound has to be given a vocabulary first'],r:'10/15 slides, slide 34'},
         {k:'Important works',b:['Neural codecs like SoundStream and EnCodec shrink audio into a few thousand symbols','Language-model machinery can then generate music the way it generates words'],r:'10/15 slides, slide 36'}]}]
};
let ex=null;
const exCards=()=>{const f=EXPLAIN[flow()[st.i]];return f?f():[]};
function showExplain(){
  stop();const cs=exCards(),c=cs[ex];stage({cast:['guide'],who:'guide',line:c.line});
  panel.innerHTML=mark(`<span class="exk">The Guide explains${cs.length>1?` · ${ex+1} of ${cs.length}`:''}</span><h2>${c.title}</h2><div class="pts">${c.pts.map(p=>`<div class="pt"><b>${p.k}</b><ul>${p.b.map(x=>`<li>${x}</li>`).join('')}</ul>${p.r?`<p class="ref">${p.r}</p>`:''}</div>`).join('')}</div><p class="src">Sources are the Music 128 slides and readings. Points without a source are the Guide's math for your choices. Blue marks numbers and choices that came from you.</p>`);fixNums(panel);
  nav();
}
function comments(){
  const s=buildSong(),bpm=st.tempo[st.era],secs=Math.round(s.beats*60/bpm);let h,d,g;
  if(st.era==='dice'){const n7=st.dice.filter(r=>r[0]+r[1]===7).length,ext=st.dice.filter(r=>[2,12].includes(r[0]+r[1])).length;
    h=n7?`You rolled ⟦${n7} seven${n7>1?'s':''}⟧ out of ⟦16⟧. Seven is the most likely total: ⟦6 of the 36⟧ ways two dice can land.`:`⟦Not a single 7⟧ in ⟦16⟧ rolls! That only happens about 5% of the time, so this minuet is a rare one.`;
    d=`This table can make about 760 trillion different minuets. At ⟦${bpm} BPM⟧, with every half repeated, yours lasts ⟦${secs} seconds⟧.`;
    g=ext?`You rolled ⟦${ext===1?'a 2 or a 12':ext+' of the rarest totals (2 or 12)'}⟧, the least likely measures in the whole table. Those bars are my favourite part.`:`Bar 8 lands on the dominant and bar 16 comes home to the tonic, so it really sounds finished. Nice work.`;}
  else if(st.era==='roll'){const rows=new Set(st.roll.map(c=>Math.floor(c/32))).size;
    h=`You punched ⟦${st.roll.length} holes⟧ across ⟦${rows} pitches⟧. In the 1920s, a factory would have punched those from a star pianist's playing on a marking piano.`;
    d=st.fast?`In Nancarrow mode, each step of your roll lasts ⟦${Math.round(60000/bpm/6)} milliseconds⟧. No human hand plays that fast, but a roll doesn't care.`:`Your roll repeats to fill ⟦${secs} seconds⟧ at ⟦${bpm} BPM⟧. Each hole is just data: a pitch, a start and a length.`;
    g=st.fast?`That sounded like a piano falling down the stairs, in the best way.`:`Pentatonic rows mean no wrong notes. Try Nancarrow mode next time!`;}
  else{const s2=st.ai.stats,k=st.ai.order;
    h=`Your model studied ⟦${s2.notes} notes⟧ from ⟦${s2.tunes} tune${s2.tunes>1?'s':''}⟧. The dice game needed a composer's table; your machine needed data.`;
    d=`At ⟦order ${k}⟧, ⟦${s2.copied}%⟧ of your melody was copied straight from a training tune. ${k>=3?'That\'s the catch with high-order models: they start quoting.':'Low-order models invent more, but they also wander.'}`;
    g=st.lyrics&&st.lines?`"${st.lines[0]}"? I'm putting that on a T-shirt.`:`Honestly? I'd put that on a study playlist.`;}
  return[h,d,g];
}
function lyricAt(s){const ly=$('#ly');if(!ly)return;if(st.era!=='ai'||!st.lyrics||!st.lines){ly.textContent='';return}const i=Math.min(3,Math.floor(beatNow()/(s.beats/4)));ly.textContent=i>=0?'♪ '+st.lines[i]:''}

/* ================= process visualizations ================= */
let proc=null;
function startProcess(){
  processed=false;nav();const s=buildSong();const counts=new Map();
  if(st.era==='dice')for(let t=2;t<=12;t++)counts.set(String(t),0);
  if(st.era==='roll')for(const m of[...ROWS].reverse())counts.set(nm(m),0);
  proc={s,counts,ptr:0,mark:0,secs:s.beats*60/st.tempo[st.era],lastX:null};
  const cv=$('#cv');const g=cv.getContext('2d');proc.g=g;proc.cv=cv;fitCanvas();g.fillStyle='#11131a';g.fillRect(0,0,cv.width,cv.height);
  if(st.viz==='spectrogram')specAxes();
  play(s,stopped=>{if(!stopped){processed=true;nav()}});
  frameHook=drawProcess;
}
function fitCanvas(){const cv=proc&&proc.cv;if(!cv)return;const r=cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!==Math.round(r.width*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);if(st.viz==='spectrogram'){proc.g.fillStyle='#11131a';proc.g.fillRect(0,0,cv.width,cv.height);proc.lastX=null;specAxes()}}}
function geo(){const {cv}=proc,W=cv.width,H=cv.height,dpr=W/Math.max(1,cv.getBoundingClientRect().width),L=62*dpr,R=16*dpr,T=32*dpr,B=50*dpr;return{W,H,dpr,L,R,T,B,PW:W-L-R,PH:H-T-B}}
function axisFrame(G,title,xt,yt){
  const g=proc.g,{W,H,dpr,L,T,PW,PH}=G;g.fillStyle='#11131a';g.fillRect(0,0,W,T);g.fillRect(0,0,L,H);g.fillRect(0,T+PH,W,H-T-PH);g.fillRect(L+PW,0,W-L-PW,H);
  g.strokeStyle='#6b7080';g.lineWidth=1.5*dpr;g.beginPath();g.moveTo(L,T);g.lineTo(L,T+PH);g.lineTo(L+PW,T+PH);g.stroke();
  g.font=`600 ${12.5*dpr}px Nunito, sans-serif`;g.fillStyle='#e6e8ee';g.textAlign='left';g.textBaseline='alphabetic';g.fillText(title,L,20*dpr);
  g.fillStyle='#c9ccd6';g.textAlign='center';g.fillText(xt,L+PW/2,H-9*dpr);
  g.save();g.translate(15*dpr,T+PH/2);g.rotate(-Math.PI/2);g.fillText(yt,0,0);g.restore();
}
function yTick(G,y,label){const g=proc.g,{dpr,L,PW}=G;g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1;g.beginPath();g.moveTo(L,y);g.lineTo(L+PW,y);g.stroke();
  g.strokeStyle='#6b7080';g.beginPath();g.moveTo(L-5*dpr,y);g.lineTo(L,y);g.stroke();g.fillStyle='#aeb2bd';g.font=`${11*dpr}px Nunito, sans-serif`;g.textAlign='right';g.textBaseline='middle';g.fillText(label,L-8*dpr,y);g.textBaseline='alphabetic'}
function xTick(G,x,label){const g=proc.g,{dpr,T,PH}=G;g.strokeStyle='#6b7080';g.lineWidth=1;g.beginPath();g.moveTo(x,T+PH);g.lineTo(x,T+PH+5*dpr);g.stroke();g.fillStyle='#aeb2bd';g.font=`${11*dpr}px Nunito, sans-serif`;g.textAlign='center';g.fillText(label,x,T+PH+18*dpr)}
const SLO=Math.log(60),SHI=Math.log(5000);
function specAxes(){const G=geo(),{L,T,PW,PH}=G;axisFrame(G,'Spectrogram of your whole song','Time (seconds)','Frequency (Hz)');
  for(const f of[100,250,500,1000,2000,4000])yTick(G,T+(SHI-Math.log(f))/(SHI-SLO)*PH,f>=1000?f/1000+'k':String(f));
  const secs=proc.secs,step=secs>60?10:secs>25?5:2;for(let t=0;t<=secs+.01;t+=step)xTick(G,L+t/secs*PW,String(t));}
function drawProcess(){
  if(!proc||!document.body.contains(proc.cv))return;const {g,s}=proc,G=geo(),{W,H,dpr,L,T,PW,PH}=G,now=beatNow();
  const pg=$('#pg');if(pg)pg.style.width=Math.min(100,100*now/s.beats)+'%';lyricAt(s);
  if(st.era==='dice'){while(proc.mark<s.marks.length&&s.marks[proc.mark].b<=now){const t=String(s.marks[proc.mark].total);counts(t);proc.mark++}}
  else{const mel=s.notes;while(proc.ptr<mel.length&&mel[proc.ptr].b<=now){const n=mel[proc.ptr];if(n.mel){if(st.era==='roll')counts(nm(n.m));else if(n.tag)counts(n.tag)}proc.ptr++}}
  function counts(k){proc.counts.set(k,(proc.counts.get(k)||0)+1)}
  if(st.viz==='histogram'){
    g.fillStyle='#11131a';g.fillRect(0,0,W,H);
    let ents=[...proc.counts.entries()];if(st.era==='ai')ents=ents.sort((a,b)=>b[1]-a[1]).slice(0,10);
    const mx=Math.max(4,...ents.map(e=>e[1])),step=mx<=5?1:mx<=12?2:mx<=30?5:10,top=Math.ceil(mx/step)*step,n=Math.max(1,ents.length),bw=PW/n;
    axisFrame(G,st.era==='dice'?'Dice totals rolled so far':st.era==='roll'?'Notes played per pitch so far':'Most common note-to-note moves so far',
      st.era==='dice'?'Dice total':st.era==='roll'?'Pitch (note name)':'Note-to-note move (from → to)','Count');
    for(let t=0;t<=top;t+=step)yTick(G,T+PH-t/top*PH,String(t));
    ents.forEach(([k,v],i)=>{const h=PH*v/top,x=L+i*bw;g.fillStyle='#ff5a4e';g.fillRect(x+bw*.18,T+PH-h,bw*.64,h);
      g.fillStyle='#aeb2bd';g.font=`${(n>8?10:11)*dpr}px Nunito, sans-serif`;g.textAlign='center';g.fillText(k,x+bw/2,T+PH+18*dpr);
      if(v){g.fillStyle='#fff';g.fillText(v,x+bw/2,T+PH-h-6*dpr)}});
  }else if(st.viz==='waveform'){
    const buf=new Float32Array(an.fftSize);an.getFloatTimeDomainData(buf);const winMs=an.fftSize/ctx.sampleRate*1000;
    let pk=0;for(const v of buf)pk=Math.max(pk,Math.abs(v));const SCL=[.02,.05,.1,.2,.5,1];proc.amp=Math.max(proc.amp||.02,SCL.find(v=>v>=pk*1.1)||1);const A=proc.amp;
    if(proc.lastA!==A){g.fillStyle='#11131a';g.fillRect(L,T,PW,PH);proc.lastA=A}
    g.fillStyle='rgba(17,19,26,.35)';g.fillRect(L,T,PW,PH);
    g.save();g.beginPath();g.rect(L,T,PW,PH);g.clip();g.strokeStyle='#7aa7ff';g.lineWidth=2*dpr;g.beginPath();
    for(let i=0;i<buf.length;i++){const x=L+i/buf.length*PW,y=T+PH/2-Math.max(-A,Math.min(A,buf[i]))/A*PH/2;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore();
    axisFrame(G,`Waveform: the last ${Math.round(winMs)} milliseconds of sound`,'Time (milliseconds)','Amplitude (air pressure)');
    for(const a of[-1,-.5,0,.5,1])yTick(G,T+PH/2-a*PH/2,String(+(a*A).toFixed(3)));
    for(let t=0;t<=winMs;t+=10)xTick(G,L+t/winMs*PW,String(t));
  }else{
    const fb=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(fb);const sr=ctx.sampleRate;
    const el=Math.max(0,ctx.currentTime-playing.t0),x=Math.round(L+Math.min(1,el/proc.secs)*PW);if(proc.lastX===null)proc.lastX=L;
    if(x>proc.lastX){for(let y=0;y<PH;y++){const f=Math.exp(SHI-(y/PH)*(SHI-SLO)),bin=Math.min(fb.length-1,Math.round(f/(sr/2)*fb.length)),v=fb[bin]/255;
      g.fillStyle=`rgb(${Math.round(30+225*v**1.5)},${Math.round(20+200*v)},${Math.round(60+120*(1-v)*v*2)})`;g.fillRect(proc.lastX,T+y,x-proc.lastX,1)}proc.lastX=x}
  }
}
window.addEventListener('resize',()=>{if(proc)fitCanvas()});


/* ================= shell ================= */
let typer=null,full='',segs=[];
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const numify=h=>h.replace(/(^|[^\w#&;-])(\d+(?:[.,:]\d+)*)/g,'$1<span class="n">$2</span>');
const mark=h=>h.replace(/⟦([\s\S]*?)⟧/g,'<span class="u">$1</span>');
function parseLine(t){const out=[];let u=false;for(const part of t.split(/(⟦|⟧)/)){if(part==='⟦'){u=true;continue}if(part==='⟧'){u=false;continue}for(const ch of part)out.push([ch,u])}return out}
function lineHTML(n){let h='',run='',ru=null;const flush=()=>{if(!run)return;const x=numify(esc(run));h+=ru?`<span class="u">${x}</span>`:x;run=''};
  for(const [ch,u] of segs.slice(0,n)){if(u!==ru){flush();ru=u}run+=ch}flush();return h}
const PXSEL='.panel h2,.panel h3,.btn,.seg button b,.card b,.mini b,.pt b,.tune b,.lyric,.lyrics,.exk,.step,.who,.logo,.vtog,.marquee';
function fixNums(root){root.querySelectorAll(PXSEL).forEach(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
  for(const t of ns){if(!/\d/.test(t.nodeValue)||t.parentElement.closest('.n,svg'))continue;const sp=document.createElement('span');sp.innerHTML=numify(esc(t.nodeValue));t.replaceWith(...sp.childNodes)}})}
const VOICE={guide:520,hist:340,data:250,gsi:640};
function blip(f){if(!ctx||ctx.state!=='running'||st.voices===false)return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
  o.type='square';o.frequency.value=f*(1+(Math.random()-.5)*.14);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.05);
  o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.06)}
function vtog(){const b=$('#vtog');b.textContent='Voices: '+(st.voices===false?'off':'on');b.setAttribute('aria-pressed',st.voices!==false)}
$('#vtog').onclick=()=>{st.voices=st.voices===false;save();vtog();audio()};vtog();
function stage(ov){
  const sc=S[flow()[st.i]],stg=$('#stage'),cast=ov?ov.cast:typeof sc.cast==='function'?sc.cast():sc.cast,who=ov?ov.who:typeof sc.who==='function'?sc.who():sc.who;
  stg.style.backgroundImage=`url(assets/${sc.bg}.jpg)`;stg.classList.toggle('dim',!!sc.dim);stg.classList.toggle('trio',!!sc.trio);$('#view').classList.toggle('trio',!!sc.trio);
  $('#marquee').hidden=flow()[st.i]!=='welcome';if(!ov)$('#fx').innerHTML='';
  const trio=!!(sc.trio&&!ov);stg.classList.toggle('trio',trio);$('#view').classList.toggle('trio',trio);
  $('#cast').innerHTML=cast.map(k=>svgOf(k,trio&&k!==who?'quiet':'')).join('');
  const w=$('#who');w.textContent=CHAR[who].name;fixNums(document);w.style.setProperty('--c',CHAR[who].c);
  full=ov?ov.line:sc.line();segs=parseLine(full);const plain=segs.map(x=>x[0]).join('');clearInterval(typer);const p=$('#line');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){p.innerHTML=lineHTML(segs.length);$('#more').textContent='▼';return}
  let i=0,tk=0;const vf=VOICE[who]||440;p.textContent='';$('#more').textContent='';typer=setInterval(()=>{i+=2;p.innerHTML=lineHTML(i);if(tk++%3===0&&/[A-Za-z0-9]/.test(plain.slice(i-2,i)))blip(vf);if(i>=segs.length){clearInterval(typer);p.innerHTML=lineHTML(segs.length);$('#more').textContent='▼'}},18);
}
function finishType(){clearInterval(typer);$('#line').innerHTML=lineHTML(segs.length);$('#more').textContent='▼'}
$('#dlg').addEventListener('click',finishType);$('#dlg').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();finishType()}});
function renderPanel(){const sc=S[flow()[st.i]];frameHook=null;panel.innerHTML=mark(sc.panel());if(sc.bind)sc.bind();fixNums(panel)}
function nav(){
  const f=flow(),sc=S[f[st.i]],ok=sc.ok?sc.ok():true;
  $('#back').disabled=st.i===0&&ex===null;const n=$('#next');n.hidden=st.i===f.length-1;n.disabled=ex===null&&!ok;n.textContent=ex===null?(f[st.i]==='final'?'Done ✓':'Next →'):ex<exCards().length-1?'Next explanation →':'Got it →';
  $('#step').textContent=`Step ${st.i+1} of ${f.length}`;
  setTimeout(()=>fixNums(document.querySelector('.nav').parentElement),0);$('#dots').innerHTML=f.map((_,i)=>`<i class="${i===st.i?'on':i<st.i?'done':''}"></i>`).join('');
}
function go(i){
  stop();if(master)master.gain.setValueAtTime(.8,ctx.currentTime);proc=null;hint=false;ex=null;if(i!==flow().indexOf('final'))voice=0;
  st.i=Math.max(0,Math.min(flow().length-1,i));save();stage();renderPanel();nav();
  if(st.i>0)audio();window.scrollTo({top:0,behavior:'smooth'});
}
$('#next').onclick=()=>{const sc=S[flow()[st.i]];
  if(ex===null){if(sc.ok&&!sc.ok())return;if(exCards().length){ex=0;showExplain();window.scrollTo({top:0,behavior:'smooth'});return}go(st.i+1);return}
  ex++;if(ex>=exCards().length){go(st.i+1)}else{showExplain();window.scrollTo({top:0,behavior:'smooth'})}};
$('#back').onclick=()=>{if(ex===null){go(st.i-1);return}if(ex>0){ex--;showExplain();return}ex=null;stage();renderPanel();nav()};
document.addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea,.cell,.roll'))return;if(e.key==='ArrowRight'&&!$('#next').disabled&&!$('#next').hidden)$('#next').click();if(e.key==='ArrowLeft'&&!$('#back').disabled)$('#back').click()});
(function loop(){if(playing){if(frameHook)frameHook();if(ctx.currentTime>playing.end+.6){const p=playing;playing=null;live.clear();if(p.onEnd)p.onEnd(false)}}requestAnimationFrame(loop)})();
Promise.all([...Object.keys(CHAR).map(k=>pixelate(k)),...Object.entries(WAVE).flatMap(([k,[c,sk]])=>[pixelate(k,ARM(c,sk,0),k+'W1'),pixelate(k,ARM(c,sk,1),k+'W2')])]).then(()=>go(0));
}
