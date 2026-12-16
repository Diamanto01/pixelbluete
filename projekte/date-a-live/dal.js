// Date A Live – Übersicht: Baum der Sephiroth, Charaktere, Dialog, Raumbeben
{
const C=window.DAL.chars,B=window.DAL_BILDER||{wiki:{},commons:{},links:{}},G=window.DAL.gruppen;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https:\/\//.test(u||'')?u:'';
const byId=Object.fromEntries(C.map(c=>[c.id,c]));
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bilder=id=>[
  ...(B.wiki[id]||[]).map(b=>({...b,src:'wiki'})),
  ...(B.commons[id]||[]).slice(0,8).map(b=>({...b,src:'commons'}))
];
const haupt=id=>(B.wiki[id]||[])[0]||(B.commons[id]||[])[0];

/* ---------- Baum der Sephiroth ---------- */
const POS={1:[210,50],2:[350,135],3:[70,135],4:[350,290],5:[70,290],6:[210,375],7:[350,520],8:[70,520],9:[210,610],10:[210,750]};
const PFADE=[[1,2],[1,3],[1,6],[2,3],[2,4],[2,6],[3,5],[3,6],[4,5],[4,6],[4,7],[5,6],[5,8],[6,7],[6,8],[6,9],[7,8],[7,9],[7,10],[8,9],[8,10],[9,10]];
const geister=C.filter(c=>c.nr>0);
const R=40;
$('#tree').innerHTML=`<svg viewBox="0 -10 420 840">
  <defs>${geister.map(g=>`<clipPath id="cp${g.nr}"><circle cx="${POS[g.nr][0]}" cy="${POS[g.nr][1]}" r="${R-4}"/></clipPath>`).join('')}</defs>
  ${PFADE.map(([a,b])=>`<line class="ln" x1="${POS[a][0]}" y1="${POS[a][1]}" x2="${POS[b][0]}" y2="${POS[b][1]}"/>`).join('')}
  ${geister.map(g=>{const [x,y]=POS[g.nr],h=haupt(g.id);return `<g class="nd" tabindex="0" role="button" data-id="${g.id}" aria-label="${esc(g.name)}, Geist Nummer ${g.nr}, ${esc(g.sephira)}">
    <circle class="glow" cx="${x}" cy="${y}" r="${R+8}" fill="${g.farbe}" opacity=".45"/>
    <circle class="r" cx="${x}" cy="${y}" r="${R}" stroke="${g.farbe}"/>
    ${h?`<image href="${esc(safe(h.t))}" x="${x-R}" y="${y-R}" width="${2*R}" height="${2*R*1.6}" preserveAspectRatio="xMidYMin slice" clip-path="url(#cp${g.nr})"/>`:''}
    <text x="${x}" y="${y+R+18}">${esc(g.id==='yamai'?'Yamai':g.name.split(' ')[0])}</text>
    <text class="n" x="${x}" y="${y+R+33}">${g.nr} · ${esc(g.sephira)}</text>
  </g>`}).join('')}
</svg>`;
$('#tree').addEventListener('click',e=>{const n=e.target.closest('.nd');if(n)zeige(n.dataset.id)});
$('#tree').addEventListener('keydown',e=>{const n=e.target.closest('.nd');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();zeige(n.dataset.id)}});

/* ---------- Charaktere ---------- */
let filter='alle',q='';
$('#chips').innerHTML=[['alle','Alle'],...Object.entries(G)].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${k==='alle'}">${l}</button>`).join('');
function raster(){
  const t=q.trim().toLowerCase();
  const list=C.filter(c=>(filter==='alle'||c.gruppen.includes(filter))&&(!t||[c.name,c.jp,c.rolle,c.engel,c.codename,c.sephira].join(' ').toLowerCase().includes(t)));
  $('#grid').innerHTML=list.length?list.map(c=>{const h=haupt(c.id);return `<button class="cc" type="button" data-id="${c.id}" style="--c:${c.farbe}">
    ${h?`<img src="${esc(safe(h.t))}" alt="" loading="lazy">`:`<span class="noimg">${esc(c.name[0])}</span>`}
    <span class="cap"><b>${esc(c.name)}</b><span>${esc(c.rolle)}</span></span></button>`}).join(''):'<p class="none">Keine Figur gefunden.</p>';
}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;filter=b.dataset.f;document.querySelectorAll('#chips button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));raster()});
$('#such').addEventListener('input',e=>{q=e.target.value;raster()});
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.cc');if(b)zeige(b.dataset.id)});
raster();

/* ---------- Dialog ---------- */
const dlg=$('#dlg');
function credit(b){
  if(b.src==='wiki')return `Bild: <a href="${esc(safe(b.p))}">Date A Live Wiki</a>`;
  return `Cosplay-Foto: ${esc(b.a)} · <a href="${esc(safe(b.lu||b.p))}">${esc(b.l)}</a> · <a href="${esc(safe(b.p))}">Commons</a>`;
}
function zeige(id){
  const c=byId[id];if(!c)return;
  const bs=bilder(id);
  const fakten=[['Deckname',c.codename],['Engel',c.engel],['Sephira',c.nr?`${c.nr} · ${c.sephira}`:c.sephira],['Geburtstag',c.geb],['Größe',c.groesse]].filter(f=>f[1]);
  dlg.innerHTML=`<button class="x" type="button" aria-label="Schließen" data-close>×</button>
  <div class="in" style="--c:${c.farbe}">
    <div class="pics">
      ${bs.length>1?`<span class="cnt" id="cnt">1 / ${bs.length}</span><button class="nv l" type="button" data-nv="-1" aria-label="Vorheriges Bild">‹</button><button class="nv r" type="button" data-nv="1" aria-label="Nächstes Bild">›</button>`:''}
      <div class="strip" id="strip" tabindex="0" aria-label="Bilder von ${esc(c.name)}">
        ${bs.length?bs.map((b,i)=>`<figure><img src="${esc(safe(b.t))}" alt="${esc(c.name)}, Bild ${i+1}" ${i?'loading="lazy"':''}><figcaption>${credit(b)}</figcaption></figure>`).join(''):`<figure><span class="noimg" style="position:static">${esc(c.name[0])}</span></figure>`}
      </div>
    </div>
    <div class="txt">
      <span class="tag">${esc(c.rolle)}</span>
      <h2 id="dlgName">${esc(c.name)}</h2>
      <p class="jp" lang="ja">${esc(c.jp)}</p>
      ${fakten.length?`<dl class="facts">${fakten.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}
      <p>${esc(c.text)}</p>
      ${c.mehr?`<p>${esc(c.mehr)}</p>`:''}
      ${c.spoiler?`<details class="sp"><summary>Spoiler anzeigen</summary><p>${esc(c.spoiler)}</p></details>`:''}
      ${c.id==='kurumi'?'<a class="dbtn" href="kurumi/index.html">Zur Kurumi-Fanseite</a>':''}
      ${B.links[id]?`<p class="ext">Mehr Details: <a href="${esc(safe(B.links[id]))}">${esc(c.name)} im Date A Live Wiki</a></p>`:''}
    </div>
  </div>`;
  dlg.showModal();
  const st=$('#strip'),cnt=$('#cnt');
  if(st&&cnt)st.addEventListener('scroll',()=>{cnt.textContent=`${Math.round(st.scrollLeft/st.clientWidth)+1} / ${bs.length}`},{passive:true});
}
function blaettern(d){const st=$('#strip');if(st)st.scrollBy({left:d*st.clientWidth,behavior:lowMotion?'auto':'smooth'})}
dlg.addEventListener('click',e=>{
  if(e.target===dlg||e.target.closest('[data-close]'))dlg.close();
  const n=e.target.closest('[data-nv]');if(n)blaettern(+n.dataset.nv);
});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')blaettern(1);if(e.key==='ArrowLeft')blaettern(-1)});
dlg.addEventListener('close',()=>{dlg.innerHTML=''});
if(location.hash.length>1&&byId[location.hash.slice(1)])zeige(location.hash.slice(1));

/* ---------- Raumbeben (Himmel) ---------- */
const hero=$('.dhero'),cv=$('#sky'),ctx=cv.getContext('2d');
let W=0,H=0,dpr=1,sterne=[],beben=[],teile=[],läuft=false;
function groesse(){
  dpr=Math.min(devicePixelRatio||1,2);W=hero.clientWidth;H=hero.clientHeight;
  cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  sterne=Array.from({length:Math.round(W*H/9000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,p:Math.random()*6}));
  if(!läuft)male(0);
}
function male(t){
  ctx.clearRect(0,0,W,H);
  for(const s of sterne){ctx.globalAlpha=lowMotion?.7:.35+.35*Math.sin(t/900+s.p);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()}
  ctx.globalAlpha=1;
  for(const b of beben){
    const k=Math.min(1,(t-b.t0)/1400),r=b.max*(1-(1-k)**3);
    const g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,r);
    g.addColorStop(0,`rgba(255,255,255,${.85*(1-k)})`);g.addColorStop(.55,`rgba(196,150,255,${.55*(1-k)})`);g.addColorStop(1,'rgba(120,80,255,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill();
    ctx.strokeStyle=`rgba(255,120,160,${1-k})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,r*1.08,0,7);ctx.stroke();
  }
  beben=beben.filter(b=>t-b.t0<1400);
  for(const p of teile){p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.l-=1;ctx.globalAlpha=Math.max(0,p.l/60);ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.s,p.s)}
  teile=teile.filter(p=>p.l>0);ctx.globalAlpha=1;
}
function schleife(t){male(t);if(!lowMotion&&(beben.length||teile.length||document.visibilityState==='visible')){requestAnimationFrame(schleife)}else läuft=false}
hero.addEventListener('click',e=>{
  if(e.target.closest('a,button,.nd'))return;
  const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,t=performance.now();
  beben.push({x,y,t0:t,max:Math.max(W,H)*.45});
  for(let i=0;i<(lowMotion?0:70);i++){const a=Math.random()*7,v=2+Math.random()*7;teile.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:40+Math.random()*30,s:2+Math.random()*3,c:['#fff','#ffb3c6','#c9a8ff'][i%3]})}
  if(!lowMotion){const w=hero.querySelector('.wrap');w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake')}
  if(lowMotion)male(t);
});
const ro=new ResizeObserver(groesse);ro.observe(hero);
if(!lowMotion){läuft=true;requestAnimationFrame(schleife)}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!läuft&&!lowMotion){läuft=true;requestAnimationFrame(schleife)}});

/* ---------- kleine Uhr im Kurumi-Band ---------- */
$('#miniTicks').innerHTML=Array.from({length:12},(_,i)=>`<rect x="-3" y="-98" width="6" height="${i%3?10:18}" transform="rotate(${i*30})"/>`).join('');
function uhr(){
  const d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=(d.getHours()%12)+m/60;
  $('#miniH').setAttribute('transform',`rotate(${h*30})`);$('#miniM').setAttribute('transform',`rotate(${m*6})`);$('#miniS').setAttribute('transform',`rotate(${Math.floor(s)*6})`);
}
uhr();setInterval(uhr,1000);
}
