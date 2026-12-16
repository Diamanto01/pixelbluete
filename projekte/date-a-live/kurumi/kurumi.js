// Kurumi Tokisaki – Zafkiel-Uhr, zwölf Kugeln mit Effekten, Schatten, Galerie
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https:\/\//.test(u||'')?u:'';
const B=window.DAL_BILDER||{wiki:{},commons:{}};
const WIKI=(B.wiki.kurumi||[]).map(b=>({...b,src:'wiki'}));
const COS=(B.commons.kurumi||[]).map(b=>({...b,src:'commons'}));
const portrait=WIKI[0]||COS[0];
const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
const html=document.documentElement;
const ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];

const KUGELN=[
  {n:'Aleph',he:'א',jp:'一の弾',kann:'Beschleunigt die Zeit des Ziels. Kurumi selbst wird damit rasend schnell.',fx:'Die ganze Seite läuft im Zeitraffer.'},
  {n:'Bet',he:'ב',jp:'二の弾',kann:'Verlangsamt die Zeit des Ziels.',fx:'Zeitlupe für alles.'},
  {n:'Gimel',he:'ג',jp:'三の弾',kann:'Lässt die Zeit des Ziels vorauslaufen: Es altert, rostet, zerfällt.',fx:'Die Seite vergilbt wie ein altes Foto.'},
  {n:'Dalet',he:'ד',jp:'四の弾',kann:'Dreht die Zeit eines Ziels zurück, zum Beispiel um Wunden zu heilen.',fx:'Die Uhr läuft rückwärts.'},
  {n:'He',he:'ה',jp:'五の弾',kann:'Gibt Kurumi einen kurzen Blick in die Zukunft.',fx:'Ein Bild aus der Zukunft blitzt auf.'},
  {n:'Vav',he:'ו',jp:'六の弾',kann:'Schickt das Bewusstsein des Ziels zurück in sein früheres Ich, höchstens ein paar Tage weit.',fx:'Du springst dorthin, wo du vor ein paar Sekunden warst.'},
  {n:'Zayin',he:'ז',jp:'七の弾',kann:'Friert die Zeit des Ziels ein.',fx:'Zeitstopp: Alles bleibt stehen.'},
  {n:'Het',he:'ח',jp:'八の弾',kann:'Erschafft Klone aus Kurumis eigener Vergangenheit.',fx:'Kurumis Klone tauchen auf.'},
  {n:'Tet',he:'ט',jp:'九の弾',kann:'Teilt Kurumis Sinne mit jemandem auf einer anderen Zeitachse.',fx:'Du siehst doppelt.'},
  {n:'Yud',he:'י',jp:'十の弾',kann:'Zeigt die Vergangenheit von allem, was die Kugel trifft.',fx:'Eine Erinnerung taucht auf.'},
  {n:'Yud Aleph',he:'יא',jp:'十一の弾',kann:'Schickt das Ziel in die Zukunft.',fx:'Sprung ans Ende der Seite.'},
  {n:'Yud Bet',he:'יב',jp:'十二の弾',kann:'Schickt das Ziel in die Vergangenheit. Für Kurumis großes Ziel ist das die wichtigste Kugel.',fx:'Sprung zurück an den Anfang.'}
];
const ERINNERUNGEN=[
  'Kurumi war einmal ein ganz normales Mädchen mit einem starken Sinn für Gerechtigkeit.',
  'Ihre Klone sind Abbilder aus ihrer eigenen Vergangenheit. Wenn einer stirbt, gibt es noch viele andere.',
  'Mana Takamiya hat Kurumi schon oft „getötet“. Getroffen hat sie dabei immer nur Klone.',
  'Ihr Lachen „Kihihihi“ ist ihr Markenzeichen.',
  'Zafkiel braucht Zeit als Munition. Deshalb ist ihr Schatten so hungrig.',
  'Am ersten Schultag stellt sie sich der ganzen Klasse mit dem Satz vor, sie sei ein Geist.'
];

/* ---------- Ton ---------- */
let ac=null,tonAn=false;
const tonBtn=$('#ton');
tonBtn.addEventListener('click',()=>{
  tonAn=!tonAn;tonBtn.setAttribute('aria-pressed',String(tonAn));tonBtn.textContent=tonAn?'Ton an':'Ton aus';
  if(tonAn&&!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){tonAn=false}}
  if(ac&&ac.state==='suspended')ac.resume();
});
function klick(f=1800,d=.03,v=.15){
  if(!tonAn||!ac)return;
  const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;
  g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);
  o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d);
}
function schuss(){
  if(!tonAn||!ac)return;
  const n=ac.sampleRate*.25,buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3;
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=buf;f.type='lowpass';f.frequency.value=1400;g.gain.value=.5;
  s.connect(f).connect(g).connect(ac.destination);s.start();klick(90,.25,.4);
}

/* ---------- Zafkiel-Uhr ---------- */
const R=248;
$('#uhr').innerHTML=`<svg viewBox="-300 -300 600 600" role="group" aria-label="Zafkiel – klick auf eine Ziffer, um die Kugel abzufeuern">
  <defs><clipPath id="kp"><circle r="206"/></clipPath>
    <radialGradient id="kv"><stop offset=".55" stop-color="#0c0608" stop-opacity="0"/><stop offset="1" stop-color="#0c0608" stop-opacity=".85"/></radialGradient></defs>
  <circle r="292" fill="none" stroke="#d8b46a" stroke-width="2" opacity=".5"/>
  <circle r="280" fill="#12060a" stroke="#d8b46a" stroke-width="8"/>
  ${portrait?`<image href="${esc(safe(portrait.t))}" x="-206" y="-206" width="412" height="412" preserveAspectRatio="xMidYMin slice" clip-path="url(#kp)" opacity=".8"/>`:''}
  <circle r="206" fill="url(#kv)"/>
  <circle r="208" fill="none" stroke="#d8b46a" stroke-width="3"/>
  <g fill="#d8b46a">${Array.from({length:60},(_,i)=>`<rect x="-1.5" y="-${i%5?222:226}" width="3" height="${i%5?8:14}" transform="rotate(${i*6})"/>`).join('')}</g>
  ${KUGELN.map((k,i)=>{const a=(i+1)*Math.PI/6,x=Math.sin(a)*R,y=-Math.cos(a)*R;return `<g class="zf" tabindex="0" role="button" data-k="${i}" aria-label="Kugel ${i+1}: ${k.n} abfeuern"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="27"/><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" style="font-size:${ROM[i].length>3?18:ROM[i].length>2?21:25}px">${ROM[i]}</text></g>`}).join('')}
  <g id="zH"><path d="M-7 18L0-120L7 18Z" fill="#d8b46a"/></g>
  <g id="zM"><path d="M-5 22L0-180L5 22Z" fill="#f6ece6"/></g>
  <g id="zS"><line y1="30" y2="-196" stroke="#d4142f" stroke-width="3"/><circle cy="-150" r="7" fill="#d4142f"/></g>
  <circle r="12" fill="#d8b46a"/><circle r="5" fill="#d4142f"/>
</svg><span class="tip" id="tip" hidden></span>`;
const uhrEl=$('#uhr'),tip=$('#tip');
uhrEl.addEventListener('click',e=>{const z=e.target.closest('.zf');if(z)feuer(+z.dataset.k)});
uhrEl.addEventListener('keydown',e=>{const z=e.target.closest('.zf');if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();feuer(+z.dataset.k)}});
function zeigeTip(e){const z=e.target.closest('.zf');if(!z){tip.hidden=true;return}const k=KUGELN[+z.dataset.k];tip.textContent=`${ROM[+z.dataset.k]} · ${k.n}: ${k.fx}`;tip.hidden=false;klick(2400,.02,.05)}
uhrEl.addEventListener('pointerover',zeigeTip);uhrEl.addEventListener('focusin',zeigeTip);
uhrEl.addEventListener('pointerleave',()=>tip.hidden=true);uhrEl.addEventListener('focusout',()=>tip.hidden=true);

/* ---------- Kugel-Karten ---------- */
$('#kugelListe').innerHTML=KUGELN.map((k,i)=>`<div class="kg"><span class="num">${ROM[i]}</span><h3>${k.n} <small lang="ja">${k.jp}</small></h3><p>${k.kann}</p><button type="button" data-k="${i}">Abfeuern: ${k.fx}</button></div>`).join('');
$('#kugelListe').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)feuer(+b.dataset.k)});

/* ---------- Zeit und Effekte ---------- */
let tempo=1,versatz=0,effektBis=0,timer=[];
const banner=$('#banner'),fx=$('#fx'),blitz=$('#blitz');
let verlauf=[];setInterval(()=>{verlauf.push(scrollY);if(verlauf.length>40)verlauf.shift()},500);
function aufraeumen(){
  timer.forEach(clearTimeout);timer=[];
  html.classList.remove('zayin','bet','gimel','tet');
  fx.innerHTML='';tempo=1;
  document.querySelectorAll('.erinnerung').forEach(x=>x.remove());
}
const spaeter=(f,ms)=>timer.push(setTimeout(f,ms));
function zeigeBanner(i){
  $('#bannerJp').textContent=KUGELN[i].jp;$('#bannerName').textContent=`${KUGELN[i].n} · ${KUGELN[i].fx}`;
  banner.classList.add('on');spaeter(()=>banner.classList.remove('on'),1600);
}
function blitzen(){blitz.classList.add('on');requestAnimationFrame(()=>requestAnimationFrame(()=>blitz.classList.remove('on')))}
function rollen(y){scrollTo({top:y,behavior:ruhig?'auto':'smooth'})}
function feuer(i){
  aufraeumen();schuss();zeigeBanner(i);
  const k=KUGELN[i].n;
  if(k==='Aleph'){tempo=14;spaeter(()=>tempo=1,3500)}
  else if(k==='Bet'){tempo=.15;html.classList.add('bet');spaeter(()=>{tempo=1;html.classList.remove('bet')},4000)}
  else if(k==='Gimel'){tempo=40;html.classList.add('gimel');spaeter(()=>{tempo=1;html.classList.remove('gimel')},3500)}
  else if(k==='Dalet'){tempo=-30;spaeter(()=>tempo=1,2500)}
  else if(k==='He'){
    const alle=[...WIKI,...COS],b=alle[Math.floor(Math.random()*alle.length)];
    if(b){const im=document.createElement('img');im.className='zukunft';im.alt='';im.src=safe(b.t);fx.append(im);
      im.onload=()=>im.classList.add('on');spaeter(()=>im.classList.remove('on'),2200);spaeter(()=>im.remove(),2800)}
  }
  else if(k==='Vav'){blitzen();const y=verlauf.length>16?verlauf[verlauf.length-16]:verlauf[0]||0;spaeter(()=>scrollTo({top:y}),120)}
  else if(k==='Zayin'){tempo=0;html.classList.add('zayin');spaeter(()=>{tempo=1;html.classList.remove('zayin');blitzen()},5000)}
  else if(k==='Het'){klone()}
  else if(k==='Tet'){html.classList.add('tet');spaeter(()=>html.classList.remove('tet'),3200)}
  else if(k==='Yud'){
    const d=document.createElement('div');d.className='erinnerung';d.setAttribute('role','status');
    d.innerHTML=`<b>Yud · ein Blick in die Vergangenheit</b>${esc(ERINNERUNGEN[Math.floor(Math.random()*ERINNERUNGEN.length)])}`;
    document.body.append(d);spaeter(()=>d.remove(),6500);
  }
  else if(k==='Yud Aleph'){tempo=20;rollen(document.documentElement.scrollHeight);spaeter(()=>tempo=1,1800)}
  else if(k==='Yud Bet'){tempo=-40;blitzen();rollen(0);spaeter(()=>tempo=1,1800)}
}
function klone(){
  const src=portrait?safe(portrait.t):'';
  const n=innerWidth<600?4:7;
  for(let i=0;i<n;i++){
    const im=document.createElement('img');im.className='klon';im.alt='';im.src=src;
    const w=Math.min(innerWidth*.28,240);
    im.style.cssText=`left:${Math.random()*(innerWidth-w)}px;top:${Math.random()*(innerHeight-w*1.3)}px;width:${w}px;height:${w*1.3}px;object-fit:cover;object-position:50% 0;border:2px solid #d4142f;transform:scale(.6) rotate(${Math.random()*16-8}deg)`;
    fx.append(im);
    spaeter(()=>{im.classList.add('on');if(!ruhig)im.style.transform=`scale(1) rotate(${Math.random()*16-8}deg)`},80+i*140);
    spaeter(()=>im.classList.remove('on'),2600+i*140);
  }
  for(let i=0;i<5;i++){
    const t=document.createElement('span');t.className='kihi';t.textContent=['Kihihihi','Ara ara','Kihihi'][i%3];
    t.style.cssText=`left:${10+Math.random()*70}vw;top:${20+Math.random()*55}vh;opacity:0`;
    fx.append(t);
    spaeter(()=>{t.style.opacity='1';if(!ruhig)t.style.transform='translateY(-60px)'},200+i*250);
    spaeter(()=>t.style.opacity='0',1600+i*250);
  }
  spaeter(()=>{fx.innerHTML=''},4200);
}

/* ---------- Animation: Uhr, Blüten, Auge ---------- */
const zH=$('#zH'),zM=$('#zM'),zS=$('#zS');
let letzte=performance.now(),letzteSek=-1;
function stelleUhr(){
  const d=new Date(Date.now()+versatz),ms=d.getMilliseconds(),s=d.getSeconds()+(tempo===1?0:ms/1000),m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;
  zH.setAttribute('transform',`rotate(${h*30})`);zM.setAttribute('transform',`rotate(${m*6})`);zS.setAttribute('transform',`rotate(${s*6})`);
  if(d.getSeconds()!==letzteSek){letzteSek=d.getSeconds();if(tempo===1)klick(1800,.015,.04)}
}
const hero=$('.khero'),cv=$('#blueten'),ctx=cv.getContext('2d');
let W=0,H=0,teile=[];
function neu(){
  const dpr=Math.min(devicePixelRatio||1,2);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  teile=Array.from({length:Math.round(Math.min(60,W*H/22000))},(_,i)=>({x:Math.random()*W,y:Math.random()*H,v:.3+Math.random()*.7,r:Math.random()*6,dr:(Math.random()-.5)*.03,s:6+Math.random()*8,z:i%4===0?ROM[i%12]:null}));
  if(ruhig)zeichne(0);
}
function zeichne(dt){
  ctx.clearRect(0,0,W,H);
  for(const p of teile){
    p.y+=(p.z?-.35:.6)*p.v*dt*tempo/16;p.x+=Math.sin(p.y/60)*.3*Math.sign(tempo||1);p.r+=p.dr*dt*tempo/16;
    if(p.y>H+20)p.y=-20;if(p.y<-30)p.y=H+20;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);
    if(p.z){ctx.fillStyle='rgba(216,180,106,.35)';ctx.font=`700 ${p.s*2.4}px Cinzel, serif`;ctx.fillText(p.z,0,0)}
    else{ctx.fillStyle='rgba(212,20,47,.75)';ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.55,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,120,140,.35)';ctx.beginPath();ctx.ellipse(-p.s*.25,-p.s*.12,p.s*.45,p.s*.2,0,0,7);ctx.fill()}
    ctx.restore();
  }
}
const auge=$('#auge');let ax=-99,ay=-99;
if(!ruhig&&matchMedia('(pointer:fine)').matches){
  addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;ax=e.clientX;ay=e.clientY;auge.classList.add('on')},{passive:true});
  document.addEventListener('pointerleave',()=>auge.classList.remove('on'));
}
function schleife(t){
  const dt=Math.min(64,t-letzte);letzte=t;
  if(tempo!==1)versatz+=dt*(tempo-1);else versatz*=.9;
  if(Math.abs(versatz)<50&&tempo===1)versatz=0;
  stelleUhr();
  if(!ruhig)zeichne(dt);
  auge.style.transform=`translate(${ax}px,${ay}px)`;auge.style.setProperty('--r',`${(Date.now()+versatz)/1000*6%360}deg`);
  requestAnimationFrame(schleife);
}
new ResizeObserver(neu).observe(hero);
requestAnimationFrame(schleife);

/* ---------- Stadt der fressenden Zeit ---------- */
const stadt=$('#stadt');
$('#feld').innerHTML=Array.from({length:120},(_,i)=>`<span>${ROM[i%12]}</span>`).join('');
stadt.addEventListener('pointermove',e=>{const r=stadt.getBoundingClientRect();stadt.style.setProperty('--mx',`${e.clientX-r.left}px`);stadt.style.setProperty('--my',`${e.clientY-r.top}px`)},{passive:true});

/* ---------- Galerie ---------- */
const ALLE=[...WIKI,...COS];
let gFilter='alle',zahl=24,liste=[];
const mas=$('#masonry'),mehr=$('#mehr'),lb=$('#lb');
function credit(b){
  if(b.src==='wiki')return `Bild: <a href="${esc(safe(b.p))}">Date A Live Wiki</a> · © Koushi Tachibana, Tsunako / KADOKAWA`;
  return `Cosplay-Foto: ${esc(b.a)} · Lizenz <a href="${esc(safe(b.lu||b.p))}">${esc(b.l)}</a> · <a href="${esc(safe(b.p))}">Wikimedia Commons</a>`;
}
function galerie(){
  liste=ALLE.filter(b=>gFilter==='alle'||b.src===gFilter);
  mas.innerHTML=liste.slice(0,zahl).map((b,i)=>`<button type="button" data-i="${i}" aria-label="Bild ${i+1} groß ansehen"><img src="${esc(safe(b.t))}" alt="Kurumi Tokisaki, ${b.src==='wiki'?'Anime-Bild':'Cosplay-Foto'}" loading="lazy" width="${b.w||600}" height="${b.h||800}"><span class="src">${b.src==='wiki'?'Anime':'Cosplay'}</span></button>`).join('');
  mehr.hidden=zahl>=liste.length;
  mehr.textContent=`Mehr Bilder laden (${liste.length-Math.min(zahl,liste.length)} weitere)`;
}
$('#gtabs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;gFilter=b.dataset.g;zahl=24;document.querySelectorAll('#gtabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));galerie()});
mehr.addEventListener('click',()=>{zahl+=24;galerie()});
let lbI=0;
function oeffne(i){
  lbI=(i+liste.length)%liste.length;const b=liste[lbI];
  lb.innerHTML=`<figure><img src="${esc(safe(b.t))}" alt="Kurumi Tokisaki, Bild ${lbI+1} von ${liste.length}"><figcaption>${lbI+1} / ${liste.length} · ${credit(b)}</figcaption></figure>
    <button class="nv l" type="button" data-d="-1" aria-label="Vorheriges Bild">‹</button><button class="nv r" type="button" data-d="1" aria-label="Nächstes Bild">›</button><button class="x" type="button" aria-label="Schließen" data-x>×</button>`;
  if(!lb.open)lb.showModal();
}
mas.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)oeffne(+b.dataset.i)});
lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('[data-x]'))lb.close();const d=e.target.closest('[data-d]');if(d)oeffne(lbI+ +d.dataset.d)});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')oeffne(lbI+1);if(e.key==='ArrowLeft')oeffne(lbI-1)});
lb.addEventListener('close',()=>{lb.innerHTML=''});
galerie();
}
