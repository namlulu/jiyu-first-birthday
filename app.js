{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=window.INVITE, E=C.event, SPOT=[E.place,E.hall].filter(Boolean).join(' ');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HUES=['#cf1f3b','#eab308','#17584a','#ffffff','#3b6fb6','#c7a9dd','#f08fa1'];
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};

/* ── 꽃잎 ── */
const cv=$('#petals'),cx=cv.getContext('2d');let P=[],W=0,H=0,run=false,heroOn=true,opened=false;
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
size();addEventListener('resize',size);
const REDS=['#cf1f3b','#e23a52','#a9152e'];
const petal=(x,y,vx,vy,burst,cols=REDS)=>({x,y,vx,vy,burst,r:7+Math.random()*9,a:Math.random()*6.3,s:(Math.random()-.5)*.08,f:Math.random()*6.3,c:cols[Math.random()*cols.length|0]});
const drift=()=>petal(Math.random()*W,-20,(Math.random()-.5)*.6,.7+Math.random()*.9,false);
const tick=()=>{
  cx.clearRect(0,0,W,H);
  if(heroOn&&opened&&P.length<16&&Math.random()<.05)P.push(drift());
  P=P.filter(p=>p.y<H+30);
  for(const p of P){
    if(p.burst){p.vy+=.22;p.vx*=.985}else p.vx+=Math.sin(p.f+=.02)*.012;
    p.x+=p.vx;p.y+=p.vy;p.a+=p.s;
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.scale(1,.55+.45*Math.sin(p.a*1.7));
    cx.fillStyle=p.c;cx.beginPath();cx.moveTo(0,p.r);cx.bezierCurveTo(-p.r*1.3,p.r*.2,-p.r*.8,-p.r,0,-p.r*.7);cx.bezierCurveTo(p.r*.8,-p.r,p.r*1.3,p.r*.2,0,p.r);cx.fill();cx.restore();
  }
  if(P.length||(heroOn&&opened))requestAnimationFrame(tick);else run=false;
};
const wake=()=>{if(!run&&!calm){run=true;requestAnimationFrame(tick)}};
const burst=(x,y,n=26,cols)=>{if(calm)return;for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.4,v=5+Math.random()*7;P.push(petal(x,y,Math.cos(a)*v,Math.sin(a)*v,true,cols))}wake()};
new IntersectionObserver(e=>{heroOn=e[0].isIntersecting;if(heroOn&&opened)wake()}).observe($('#hero'));

/* ── 색동 커튼 ── */
const cur=$('#curtain');
[...HUES,...HUES.slice(0,2)].forEach((c,i)=>{const s=document.createElement('i');s.style.cssText=`background:${c};transition-delay:${.12+Math.abs(i-4)*.07}s`;cur.append(s)});
cur.append($('#open'));
if(location.hash==='#open'){cur.remove();opened=true;wake()}else{
  document.body.classList.add('shut');history.scrollRestoration='manual';scrollTo(0,0);
  $('#open').onclick=()=>{cur.classList.add('go');document.body.classList.remove('shut');opened=true;setTimeout(()=>{burst(W/2,H*.62,34)},calm?0:650);wake();setTimeout(()=>cur.remove(),1500)};
}

/* ── 음악 ── */
const bgm=$('#bgm'),mb=$('#music');bgm.volume=.6;
mb.onclick=()=>{if(bgm.paused)bgm.play().then(()=>mb.setAttribute('aria-pressed',true)).catch(()=>toast('음악을 틀 수 없어요'));else{bgm.pause();mb.setAttribute('aria-pressed',false)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!bgm.paused){bgm.pause();mb.setAttribute('aria-pressed',false)}});

/* ── 첫 화면 ── */
$('#baby').onclick=e=>{const b=e.currentTarget,r=b.getBoundingClientRect();b.classList.remove('wob');b.offsetWidth;b.classList.add('wob');burst(r.left+r.width*.3,r.top+r.height*.4)};
const [ji,yu]=$$('#hero h1 span');

/* ── 인사말: 스크롤하면 한 단어씩 밝아짐 ── */
$$('#hello .big').forEach(p=>{const t=p.textContent.split(' ');p.textContent='';t.forEach((w,i)=>{const s=document.createElement('span');s.className='w';s.textContent=w;p.append(s,i<t.length-1?' ':'')})});
const words=$$('#hello .w');

/* ── 달마다 ── */
const M=[
 [3,'2026-03-05','초승달 아래에서 새근새근','#f1e3c6','#a9152e'],
 [4,'2026-04-22','토끼 친구랑 바구니 나들이','#d3ebe3','#cf1f3b'],
 [5,'2026-05-16','리본 머리띠에 레이스 옷까지','#f9d3d8','#cf1f3b'],
 [6,'2026-06-12','이제 고개를 번쩍 들어요','#d9d3ec','#17584a'],
 [7,'2026-07-26','아빠가 읽어 주는 나비 그림책','#c6e0f3','#cf1f3b'],
 [8,'2026-08-15','셋이 찍으면 꼭 한 명은 딴 데 봐요','#fbe08a','#17584a'],
 [9,'2026-09-05','엄마랑 신발 가게 거울 앞에서','#dcdfe4','#cf1f3b'],
 [10,'2026-10-04','아빠가 번쩍, 하늘까지 닿겠어요','#ffd98f','#3b6fb6'],
 [11,'2026-11-21','분홍 운동화 신고 겨울 마중','#d7dbe6','#f08fa1'],
 [12,'2026-12-20','선물 상자 가득 싣고 왔어요','#f6c3c6','#eab308']];
const pics=$('.pics'),mon=$('.mon'),cap=$('.cap'),sec=$('#months'),chips=$('.chips'),pre=$('.pre'),nxt=$('.nxt');
let now=-1,top=1;
const shots=M.map((m,i)=>{const im=new Image();im.loading='lazy';im.decoding='async';im.alt=m[2];im.draggable=false;im.src=`img/month-${String(m[0]).padStart(2,'0')}.webp`;pics.append(im);
  const b=document.createElement('button');b.textContent=`${m[0]}월`;b.onclick=()=>setMonth(i);chips.append(b);return im});
const setMonth=i=>{i=(i+M.length)%M.length;if(i===now)return;const old=now,m=M[i],d=day(m[1]),im=shots[i];now=i;
  im.style.zIndex=++top;im.style.visibility='visible';
  if(old>=0&&!calm)im.animate([{clipPath:i>old?'inset(0 0 0 100% round 26px)':'inset(0 100% 0 0 round 26px)'},{clipPath:'inset(0 0 0 0 round 26px)'}],{duration:420,easing:'cubic-bezier(.3,.7,.2,1)'});
  setTimeout(()=>shots.forEach((x,k)=>{if(k!==now)x.style.visibility='hidden'}),440);
  mon.textContent=`${m[0]}월`;mon.style.setProperty('--c',m[4]);mon.classList.remove('pop');mon.offsetWidth;mon.classList.add('pop');
  $('b',cap).textContent=m[2];$('span',cap).textContent=`${d.getMonth()+1}월 ${d.getDate()}일, 태어난 지 ${Math.round((d-day(C.birth))/864e5)+1}일째`;sec.style.background=m[3];
  [...chips.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  pre.disabled=i===0;nxt.textContent=i===M.length-1?'처음부터':'다음'};
setMonth(0);
pre.onclick=()=>setMonth(now-1);nxt.onclick=()=>setMonth(now+1);
let px=null;pics.addEventListener('pointerdown',e=>{px=e.clientX});pics.addEventListener('pointercancel',()=>px=null);
pics.addEventListener('pointerup',e=>{if(px===null)return;const g=e.clientX-px;px=null;if(g<-40&&now<M.length-1)setMonth(now+1);else if(g>40&&now>0)setMonth(now-1)});

/* ── 스크롤 한곳에서 처리 ── */
let q=false;
const paint=()=>{q=false;const y=scrollY,vh=innerHeight;
  if(y<vh&&!calm){const k=y/vh;ji.style.transform=`translate(${-k*34}%,${k*20}%) rotate(${-k*14}deg)`;yu.style.transform=`translate(${k*34}%,${k*20}%) rotate(${k*14}deg)`;$('#baby').style.transform=`translate(-50%,${k*7}%) scale(${1+k*.13})`}
  const h=$('#hello').getBoundingClientRect();
  if(h.top<vh&&h.bottom>0){const n=Math.max(0,Math.min(1,(vh*.62-h.top)/(h.height*.72)))*words.length;words.forEach((w,i)=>w.classList.toggle('on',i<n))}
  };
const ask=()=>{if(!q){q=true;requestAnimationFrame(paint)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);paint();

/* ── 옷장 ── */
const L=[['hanbok','백일에 입은 분홍 한복','#efc3dc','분홍 한복 치마에 검은 모자를 쓰고 찡긋 웃는 지유'],['bunny','귀가 아주 긴 토끼 모자','#d8cfc6','토끼 인형 사이에서 긴 토끼 귀 모자를 쓴 지유'],['tree','분홍 무늬 옷','#a9c9b4','커다란 크리스마스트리 앞에서 웃는 지유']];
const rail=$('.rail');
L.forEach(l=>{const d=document.createElement('div');d.className='look';d.innerHTML=`<b>${l[1]}</b><div class="arch"><img src="img/closet-${l[0]}.webp" alt="${l[3]}" loading="lazy" draggable="false"></div>`;d.dataset.c=l[2];rail.append(d)});
const dress=()=>{const m=rail.getBoundingClientRect(),c=m.left+m.width/2;let best,bd=1e9;$$('.look').forEach(l=>{const r=l.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-c);if(d<bd){bd=d;best=l}});$$('.look').forEach(l=>l.classList.toggle('on',l===best));$('#closet').style.background=rail.scrollWidth>rail.clientWidth+4?best.dataset.c:L[0][2]};
rail.addEventListener('scroll',()=>requestAnimationFrame(dress),{passive:true});addEventListener('resize',dress);dress();
let dg=null;rail.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&rail.scrollWidth>rail.clientWidth+4){dg={x:e.clientX,s:rail.scrollLeft};rail.style.scrollSnapType='none'}});
addEventListener('pointermove',e=>{if(dg)rail.scrollLeft=dg.s-(e.clientX-dg.x)*1.4});
addEventListener('pointerup',()=>{if(dg){dg=null;const on=$('.look.on');rail.scrollTo({left:on.offsetLeft-rail.offsetLeft-(rail.clientWidth-on.offsetWidth)/2,behavior:'smooth'});setTimeout(()=>rail.style.scrollSnapType='',500)}});

/* ── 돌잡이 ── */
const T=[
 ['돈','평생 넉넉한 큰 부자','<g transform="rotate(-9 30 26)"><rect x="5" y="13" width="46" height="25" rx="3" fill="#17584a"/><rect x="8" y="9" width="46" height="25" rx="3" fill="#6fb58a"/><rect x="11.500" y="12.500" width="39" height="18" rx="2" fill="none" stroke="#e4f3e8" stroke-width="1.800"/><circle cx="31" cy="21.500" r="6.500" fill="#e4f3e8"/></g><circle cx="40" cy="43" r="13" fill="#eab308"/><circle cx="40" cy="43" r="9.500" fill="none" stroke="#a87600" stroke-width="1.800"/><path d="m34.500 39 2.700 8.500L40 40l2.800 7.500 2.700-8.500M33.500 42.500h13" fill="none" stroke="#7a5500" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
 ['실타래','오래오래 건강하게!','<ellipse cx="30" cy="31" rx="24" ry="15" fill="#f4e6cf"/><path d="M12 22c8 6 8 14 2 20M21 18c7 8 7 18 1 27M31 16c6 9 6 21 0 30M41 18c5 8 5 18 0 26" fill="none" stroke="#d9b98a" stroke-width="2.500"/><rect x="25" y="14" width="10" height="34" rx="4" fill="#cf1f3b"/>'],
 ['판사봉','바르고 공정한 판사','<g transform="rotate(-38 30 26)"><rect x="17" y="12" width="26" height="18" rx="3" fill="#8a4b2a"/><rect x="13" y="10" width="7" height="22" rx="3" fill="#6d381d"/><rect x="40" y="10" width="7" height="22" rx="3" fill="#6d381d"/><rect x="27" y="30" width="6" height="27" rx="3" fill="#b06a3f"/></g><rect x="6" y="49" width="26" height="7" rx="3" fill="#6d381d"/>'],
 ['청진기','사람을 살피는 따뜻한 의사','<path d="M14 8v14a12 12 0 0 0 24 0V8M26 34v6a10 10 0 0 0 20 0v-5" fill="none" stroke="#3b6fb6" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="29" r="8" fill="#8b97a8"/><circle cx="46" cy="29" r="4" fill="#dfe5ec"/>'],
 ['마이크','무대를 사로잡는 스타','<g transform="rotate(35 30 30)"><path d="M24 27h12l-3 29h-6z" fill="#231815"/><circle cx="30" cy="16" r="12" fill="#9aa3ad"/><path d="M20 11h20M18.500 17h23M26 5v22M34 5v22" stroke="#c9d0d7" stroke-width="1.800"/><rect x="21" y="25" width="18" height="6" rx="3" fill="#eab308"/></g>'],
 ['축구공','운동장을 누비는 국가대표','<circle cx="30" cy="30" r="24" fill="#fff" stroke="#231815" stroke-width="2.500"/><path d="m30 20 9 7-3.500 10.500h-11L21 27z" fill="#231815"/><path d="M30 20V7M39 27l12-4M35.500 37.500 43 48M24.500 37.500 17 48M21 27 9 23" stroke="#231815" stroke-width="2.500"/>'],
 ['붓','글과 그림에 밝은 사람','<g transform="rotate(38 30 30)"><rect x="26.500" y="0" width="7" height="34" rx="3" fill="#b06a3f"/><rect x="25" y="31" width="10" height="7" fill="#eab308"/><path d="M24 38h12c2 8-3 13-6 21-3-8-8-13-6-21z" fill="#231815"/></g>'],
 ['노트북','세상을 바꾸는 개발자','<rect x="10" y="10" width="40" height="29" rx="4" fill="#231815"/><rect x="13.500" y="13.500" width="33" height="22" rx="1.500" fill="#9cc3ee"/><path d="m24 19.500-5.500 5 5.500 5M36 19.500l5.500 5-5.500 5M32 18l-4 13" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 42h52l-3 6.500a3 3 0 0 1-2.700 1.500H9.700A3 3 0 0 1 7 48.500z" fill="#8b97a8"/><rect x="24" y="42" width="12" height="3" rx="1.500" fill="#5f6b7a"/>'],
 ['쌀','먹을 복이 넘치는 사람','<path d="M11 31C13 17 21 9 30 9s17 8 19 22z" fill="#fff" stroke="#d8cbb5" stroke-width="2"/><path d="m21 22 2.500-3M29 16l3-1.500M37 21l2 3M27 25l3 1.500M18 28l2-1M41 28l-1.500-2" stroke="#cdbb9b" stroke-width="2.600" stroke-linecap="round"/><path d="M6 30h48c0 12-7 19-15 21H21C13 49 6 42 6 30z" fill="#3b6fb6"/><path d="M8 36c14 4 30 4 44 0" fill="none" stroke="#fff" stroke-width="2.500"/><rect x="21" y="50" width="18" height="5" rx="2" fill="#2c5690"/>']];
const box=$('.items'),fate=$('#fate'),kid=$('.kid');
const tell=(i,save)=>{const[t,m]=T[i];$$('button',box).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  const last=t.charCodeAt(t.length-1)-0xAC00,ro=last>=0&&last%28&&last%28!==8?'을':last%28===8?'을':'를';
  fate.innerHTML=`<b>${m}</b><p>${t}${ro} 골라 주셨네요. 진짜 결과는 돌잔치에서 확인하세요.</p>`;
  if(save)try{localStorage.setItem('jiyu-pick-name',t)}catch{}};
T.forEach(([t,,svg],i)=>{const b=document.createElement('button');b.setAttribute('aria-pressed',false);b.innerHTML=`<svg viewBox="0 0 60 60" aria-hidden="true">${svg}</svg>${t}`;
  b.onclick=()=>{const a=$('svg',b).getBoundingClientRect(),k=kid.getBoundingClientRect(),f=$('svg',b).cloneNode(true);
    const tx=k.left+k.width*.5-a.left-a.width/2,ty=k.top+k.height*.42-a.top-a.height/2;
    const land=()=>{f.remove();kid.classList.remove('hop');kid.offsetWidth;kid.classList.add('hop');const r=kid.getBoundingClientRect();if(r.bottom>0)burst(r.left+r.width/2,r.top+r.height*.4,24,['#ffd84a','#f08fa1','#fff','#c7a9dd']);tell(i,true);if(fate.getBoundingClientRect().bottom>innerHeight)setTimeout(()=>fate.scrollIntoView({block:'end',behavior:calm?'auto':'smooth'}),500)};
    if(calm)return land();
    f.classList.add('fly');f.style.cssText=`left:${a.left}px;top:${a.top}px;margin:0`;document.body.append(f);
    f.animate([{transform:'none'},{transform:`translate(${tx*.5}px,${ty*.5-90}px) rotate(200deg) scale(1.5)`,offset:.5},{transform:`translate(${tx}px,${ty}px) rotate(360deg) scale(.7)`}],{duration:750,easing:'ease-in-out'}).onfinish=land};
  box.append(b)});
try{const s=T.findIndex(x=>x[0]===localStorage.getItem('jiyu-pick-name'));if(s>=0)tell(s)}catch{}

/* ── 가족 ── */
$('.names').textContent=`아빠 ${C.dad}, 엄마 ${C.mom}, 딸 ${C.baby}`;

/* ── 사진첩 ── */
const G=[['01','꽃병 옆에 한복을 입고 앉은 지유',1],['18','두 손을 올리고 잠든 신생아 지유'],['02','아랫니를 보이며 활짝 웃는 지유'],['20','바구니에 엎드린 지유와 토끼 인형'],['07','포토부스에서 찍은 세 식구'],['22','빨간 모자를 쓰고 두 손을 든 지유'],
 ['03','스튜디오에서 웃는 엄마 아빠와 지유'],['21','수족관 앞에서 아빠에게 안긴 지유',2],['19','토끼 모자를 쓰고 잠든 신생아 지유'],['04','한쪽 눈을 찡긋하며 웃는 지유'],['12','백일상 앞의 세 식구'],['23','분홍 목도리를 두르고 웃는 지유'],
 ['06','눈이 사라지게 웃는 지유',1],['14','엄마 품에 안긴 지유'],['16','고궁에서 아빠에게 안긴 지유'],['08','엄마와 지유 옆으로 얼굴을 내민 아빠'],['10','하얀 보닛을 쓴 지유와 엄마'],['24','줄무늬 고깔모자를 쓴 지유'],
 ['13','빨간 모자에 체크 원피스를 입은 지유',2],['09','곰돌이 모자를 쓰고 잠든 신생아 지유'],['11','챙 넓은 모자를 쓴 지유와 엄마'],['15','지유를 안은 아빠와 기댄 엄마'],['05','초록 저고리 한복을 입은 지유',3]];
const dl=$('dialog'),di=$('dialog img');let gi=0;
const show=i=>{gi=(i+G.length)%G.length;di.src=`img/album-${G[gi][0]}.webp`;di.alt=G[gi][1]};
G.forEach((g,i)=>{const b=document.createElement('button');b.className=['','big','big r','wide'][g[2]||0];b.innerHTML=`<img src="img/album-${g[0]}.webp" loading="lazy" alt="${g[1]}">`;b.onclick=()=>{show(i);dl.showModal()};$('.grid').append(b)});
$('#x').onclick=()=>dl.close();$('#pv').onclick=()=>show(gi-1);$('#nx').onclick=()=>show(gi+1);
dl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(gi-1);if(e.key==='ArrowRight')show(gi+1)});
let sx=null;di.addEventListener('pointerdown',e=>sx=e.clientX);di.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>45)show(gi+(e.clientX<sx?1:-1));sx=null});di.addEventListener('pointercancel',()=>sx=null);

/* ── 날짜 ── */
const WD='일월화수목금토',S=$('#when'),fixed=!!E.date;
const bd=day(C.firstBirthday),ev=fixed?day(E.date):null;
if(ev&&E.time){const[h,m]=E.time.split(':').map(Number);ev.setHours(h,m)}
const goal=ev||bd,kd=d=>`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${WD[d.getDay()]}요일`;
const kt=d=>`${d.getHours()===12?'낮':d.getHours()<12?'오전':'오후'} ${d.getHours()%12||12}시${d.getMinutes()?` ${d.getMinutes()}분`:''}`;
$('h2',S).textContent=fixed?`${goal.getMonth()+1}월 ${goal.getDate()}일 ${WD[goal.getDay()]}요일${E.time?` ${kt(goal)}`:''}`:'날짜와 장소는 곧 알려 드릴게요';
const info=$('.info',S);info.style.whiteSpace='pre-line';info.textContent=fixed?[SPOT,E.address,E.note].filter(Boolean).join('\n'):`지유의 첫 생일은 ${kd(bd)}이에요.`;
if(fixed){$('#hero .at').textContent=`${kd(goal)}${E.time?` ${kt(goal)}`:''}\n${SPOT}`;$('#bye h2').textContent=`${goal.getMonth()+1}월 ${goal.getDate()}일, 지유랑 만나요`}
/* ── 참석 확인 (구글 시트) ── */
if(C.rsvp&&C.rsvp.url){
  const R=$('#rsvp'),form=$('form',R),done=$('.done',R),nm=$('#rn'),err=$('.err',R),go=$('.go',R),nums=$('.nums',R),picks=$$('.pick button',R);R.hidden=false;
  let a={come:null,adults:1,kids:0},saved=null;
  try{saved=JSON.parse(localStorage.getItem('jiyu-rsvp'))}catch{}
  const keep=o=>{try{localStorage.setItem('jiyu-rsvp',JSON.stringify(o))}catch{}};
  const id=saved&&saved.id||[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const sync=()=>{picks.forEach(b=>b.setAttribute('aria-pressed',a.come!==null&&a.come===(b.dataset.v==='1')));nums.hidden=a.come!==true;
    $$('div',nums).forEach(d=>{const k=d.dataset.k,lo=k==='adults'?1:0;$('output',d).textContent=a[k];const[m,p]=$$('button',d);m.disabled=a[k]<=lo;p.disabled=a[k]>=10})};
  [['adults','어른'],['kids','아이']].forEach(([k,t])=>{const d=document.createElement('div');d.dataset.k=k;d.innerHTML=`<span>${t}</span><button type="button" aria-label="${t} 줄이기">−</button><output aria-live="polite" aria-label="${t} 인원"></output><button type="button" aria-label="${t} 늘리기">+</button>`;
    const[m,p]=$$('button',d);m.onclick=()=>{a[k]--;sync()};p.onclick=()=>{a[k]++;sync()};nums.append(d)});
  picks.forEach(b=>b.onclick=()=>{a.come=b.dataset.v==='1';err.textContent='';sync()});
  const closed=C.rsvp.until&&Date.now()>=+day(C.rsvp.until)+864e5;
  const thank=o=>{form.hidden=true;done.hidden=false;$('b',done).textContent=o.come?'기다리고 있을게요!':'마음만 감사히 받을게요';
    $('p',done).textContent=o.come?`${o.name} 님, 어른 ${o.adults}명${o.kids?`, 아이 ${o.kids}명`:''}으로 알고 있을게요.`:`${o.name} 님, 알려 주셔서 고맙습니다.`;$('.btn',done).hidden=!!closed};
  if(saved&&saved.name){a={come:saved.come,adults:saved.adults||1,kids:saved.kids||0};nm.value=saved.name;thank(saved)}
  else if(closed){form.hidden=true;done.hidden=false;$('b',done).textContent='참석 확인을 마감했어요';$('p',done).textContent='오시려면 엄마 아빠에게 직접 연락해 주세요.';$('.btn',done).hidden=true}
  sync();
  $('.btn',done).onclick=()=>{done.hidden=true;form.hidden=false};
  if(!form.hidden){const w=new IntersectionObserver(e=>{if(e[0].isIntersecting){w.disconnect();fetch(C.rsvp.url).catch(()=>{})}},{rootMargin:'600px'});w.observe(R)} // 첫 전송이 느리지 않게 미리 깨움
  form.onsubmit=async e=>{e.preventDefault();if(go.disabled)return;
    const name=nm.value.replace(/\s+/g,' ').trim();
    if(!name){err.textContent='이름을 적어 주세요.';nm.focus();return}
    if(a.come===null){err.textContent='참석 여부를 골라 주세요.';return}
    const o={id,name,come:a.come,adults:a.come?a.adults:0,kids:a.come?a.kids:0};
    err.textContent='';go.disabled=true;go.textContent='보내는 중이에요, 잠시만요';
    const stop=new AbortController(),tm=setTimeout(()=>stop.abort(),40000);
    try{const r=await fetch(C.rsvp.url,{method:'POST',body:JSON.stringify({...o,site:form.elements.site.value}),signal:stop.signal});const j=await r.json();if(!j.ok)throw 0;
      keep(o);thank(o);done.focus({preventScroll:true});if(o.come){const q=done.getBoundingClientRect();burst(q.left+q.width/2,q.top+20,30,['#cf1f3b','#ffd84a','#fff','#f08fa1'])}
    }catch{keep({id});err.textContent='보내지 못했어요. 잠시 뒤에 다시 눌러 주세요.'}
    finally{clearTimeout(tm);go.disabled=false;go.textContent='보내기'}};
}
const cnt=$('.count',S),beat=()=>{let s=Math.max(0,Math.floor((goal-Date.now())/1000));const v=[[s/86400|0,'일'],[(s%86400)/3600|0,'시간'],[(s%3600)/60|0,'분'],[s%60,'초']];
  if(!cnt.children.length)cnt.innerHTML=v.map(x=>`<div><b></b>${x[1]}</div>`).join('');$$('b',cnt).forEach((b,i)=>b.textContent=i?String(v[i][0]).padStart(2,'0'):v[i][0]);
  $('.cn',S).textContent=s?`${fixed?'지유의 돌잔치':'지유의 첫 생일'}까지 남은 시간`:'지유야, 첫 생일 축하해!'};beat();setInterval(beat,1000);
{const y=goal.getFullYear(),m=goal.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();let h=[...WD].map((w,i)=>`<span class="${i?'':'s'}">${w}</span>`).join('')+'<span></span>'.repeat(f);
 const same=d=>d&&d.getFullYear()===y&&d.getMonth()===m;
 for(let i=1;i<=n;i++){const c=ev&&same(ev)&&ev.getDate()===i?'d':same(bd)&&bd.getDate()===i?(ev?'e':'d'):(f+i-1)%7&&!(E.holidays||[]).some(x=>{const o=day(x);return same(o)&&o.getDate()===i})?'':'s';h+=`<span class="${c}">${i}</span>`}
 $('.cal',S).innerHTML=`<h3>${y}년 ${m+1}월</h3><div>${h}</div><p>${ev?(same(bd)&&bd.getDate()!==ev.getDate()?`빨강은 돌잔치, 노랑은 지유 생일(${bd.getDate()}일)`:'돌잔치 날'):`${bd.getDate()}일이 지유 생일이에요`}</p>`}
if(fixed){const A=$('.acts',S),add=(t,fn)=>{const b=document.createElement(typeof fn==='string'?'a':'button');b.className='btn';b.textContent=t;if(typeof fn==='string'){b.href=fn;b.target='_blank';b.rel='noopener'}else b.onclick=fn;A.append(b)};
 const a=encodeURIComponent(E.place||E.address);
 if(a){const m=$('.map',S);m.hidden=false;m.innerHTML=`<iframe title="${E.place} 지도" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${a}&hl=ko&z=16&output=embed"></iframe><button aria-label="지도 움직이기"><span>눌러서 지도 움직이기</span></button>`;$('button',m).onclick=e=>e.currentTarget.remove()}
 if(a){add('카카오맵',`https://map.kakao.com/link/search/${a}`);add('네이버 지도',`https://map.naver.com/p/search/${a}`);if(E.address)add('주소 복사',()=>navigator.clipboard.writeText(E.address).then(()=>toast('주소를 복사했어요'),()=>toast('복사하지 못했어요')))}
 add('달력에 넣기',()=>{const p=n=>String(n).padStart(2,'0'),u=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),ld=d=>`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`,esc=s=>s.replace(/[\\;,]/g,'\\$&');
  const e2=E.time?new Date(+goal+E.hours*36e5):new Date(goal.getFullYear(),goal.getMonth(),goal.getDate()+1);
  const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//jiyu//first birthday//KO','BEGIN:VEVENT','UID:jiyu-first-birthday',`DTSTAMP:${u(new Date())}`,E.time?`DTSTART:${u(goal)}`:`DTSTART;VALUE=DATE:${ld(goal)}`,E.time?`DTEND:${u(e2)}`:`DTEND;VALUE=DATE:${ld(e2)}`,'SUMMARY:지유 돌잔치',`LOCATION:${esc([SPOT,E.address].filter(Boolean).join(', '))}`,`URL:${location.href.split('#')[0]}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));l.download='jiyu-first-birthday.ics';l.click()})}
}
