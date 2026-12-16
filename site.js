// Pixelblüte – baut die Seitenleiste und die Projektlisten aus projekte.js.
// Hier musst du normalerweise nichts ändern.
{
const b=document.body,h=document.documentElement;
const root=b.dataset.root||'./',page=b.dataset.page||'';
const lokal=location.protocol==='file:'; // direkt aus dem Ordner geöffnet
const P=(window.PROJEKTE||[]).filter(p=>p&&p.slug&&p.titel);
const ST={'geplant':'Geplant','in-arbeit':'In Arbeit','fertig':'Fertig'};
const st=s=>ST[s]?s:'geplant';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const home=root+(lokal?'index.html':'');
const url=p=>root+'projekte/'+encodeURIComponent(p.slug)+'/'+(lokal?'index.html':'');
const K='pixelbluete.sb';

const MARK='<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#e63b2e"/><path d="M6 10.5Q18 8 30 10.5L29 13.6Q18 11.8 7 13.6Z" fill="#fff"/><rect x="9" y="15.5" width="18" height="2.4" fill="#fff"/><rect x="11.2" y="13" width="2.8" height="15" fill="#fff"/><rect x="22" y="13" width="2.8" height="15" fill="#fff"/></svg>';
const CHEV='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const HOME='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
const MENU='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

// Wolken-Bild für Projektkarten und Projektseiten (jedes Projekt etwas anders)
function wolken(seed,links=true){
  const n=[...String(seed)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
  const dx=-(n%3)*60;
  const T=[[860,330,90],[960,315,100],[1070,335,85],[1160,350,70],[760,360,55],[920,240,78],[1020,220,85],[1110,250,62],[970,150,62],[1045,140,52],[1010,80,40]];
  const L=[[110,365,46],[180,352,58],[250,372,42],[420,380,34]];
  const c=([x,y,r])=>`<circle cx="${x-r*.14}" cy="${y+r*.18}" r="${r}" fill="#c4d6f0"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
  return `<svg viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><g transform="translate(${dx} 0)">${T.map(c).join('')}</g>${links?L.map(c).join(''):''}<rect y="386" width="1200" height="34" fill="#1d5fc0"/><rect y="386" width="1200" height="2" fill="#fff" opacity=".55"/></svg>`;
}

/* ---------- Seitenleiste ---------- */
let sb=document.getElementById('sidebar');
if(!sb){sb=document.createElement('aside');sb.id='sidebar';b.prepend(sb)}
sb.className='sb';
sb.setAttribute('aria-label','Seitenleiste');
const item=p=>{
  const on=p.slug===page,s=st(p.status);
  return `<li><a class="it${on?' on':''}" href="${url(p)}"${on?' aria-current="page"':''} title="${esc(p.titel)}"><span class="ic ini s-${s}">${esc(([...p.titel.trim()][0]||'?').toUpperCase())}</span><span class="nm">${esc(p.titel)}<small>${ST[s]}</small></span></a></li>`;
};
sb.innerHTML=`<div class="sb-top">
  <a class="brand" href="${home}" title="Startseite">${MARK}<span class="nm"><b>Pixelblüte</b><small>ピクセルブリューテ</small></span></a>
  <button class="sb-tog" id="sbtog" type="button" aria-controls="sidebar">${CHEV}</button>
</div>
<nav class="sb-nav" aria-label="Seiten">
  <a class="it${page?'':' on'}" href="${home}"${page?'':' aria-current="page"'} title="Startseite"><span class="ic">${HOME}</span><span class="nm">Startseite</span></a>
  <p class="sb-h"><span>Projekte</span><span>${P.length}</span></p>
  ${P.length?'<ul>'+P.map(item).join('')+'</ul>':'<p class="sb-empty">Noch keine Projekte. Das erste kommt bald.</p>'}
</nav>
<p class="sb-foot">Neue Projekte kommen laufend dazu.</p>`;

b.insertAdjacentHTML('afterbegin',`<div class="topbar"><button type="button" id="sbopen" aria-controls="sidebar" aria-expanded="false">${MENU}<span>Projekte</span></button><a class="brand" href="${home}">${MARK}<b>Pixelblüte</b></a></div><div class="scrim" id="scrim"></div>`);

const tog=document.getElementById('sbtog'),opn=document.getElementById('sbopen');
const mq=matchMedia('(max-width:899px)');
function sync(){
  const mob=mq.matches,auf=h.classList.contains('sb-auf'),zu=h.classList.contains('sb-zu');
  sb.inert=mob&&!auf;
  if(mob){tog.setAttribute('aria-label','Seitenleiste schließen');tog.setAttribute('aria-expanded',String(auf))}
  else{tog.setAttribute('aria-label',zu?'Seitenleiste ausklappen':'Seitenleiste einklappen');tog.setAttribute('aria-expanded',String(!zu))}
  opn.setAttribute('aria-expanded',String(auf));
}
function setAuf(o){h.classList.toggle('sb-auf',o);sync();(o?tog:opn).focus()}
tog.addEventListener('click',()=>{
  if(mq.matches){setAuf(false);return}
  const zu=!h.classList.contains('sb-zu');
  h.classList.toggle('sb-zu',zu);
  try{localStorage.setItem(K,zu?'zu':'auf')}catch(e){}
  sync();
});
opn.addEventListener('click',()=>setAuf(true));
document.getElementById('scrim').addEventListener('click',()=>setAuf(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('sb-auf'))setAuf(false)});
mq.addEventListener('change',()=>{h.classList.remove('sb-auf');sync()});
sync();

/* ---------- Links, Bilder, Listen ---------- */
document.querySelectorAll('a[data-home]').forEach(a=>a.href=home);
document.querySelectorAll('[data-wolken]').forEach(el=>el.innerHTML=wolken(el.dataset.wolken||page,false));

const liste=document.getElementById('projektliste');
if(liste){
  liste.innerHTML=P.length
    ?P.map(p=>{const s=st(p.status);return `<a class="card" href="${url(p)}"><div class="art">${wolken(p.slug)}</div><div class="bd"><span class="chip s-${s}">${ST[s]}</span><h3>${esc(p.titel)}</h3>${p.kurz?`<p>${esc(p.kurz)}</p>`:''}<span class="go">Seite öffnen →</span></div></a>`}).join('')
    :'<div class="empty"><h3>Noch keine Projekte</h3><p>Das erste kommt bald.</p></div>';
}
const anzahl=document.getElementById('anzahl');
if(anzahl)anzahl.textContent=P.length===1?'1 Projekt':P.length+' Projekte';
const neu=document.getElementById('neuestes');
if(neu){if(P.length)neu.href=url(P[P.length-1]);else neu.hidden=true}

// Auf Projektseiten: Status anzeigen und zu den Nachbarprojekten verlinken
const ich=P.findIndex(p=>p.slug===page);
const chip=document.getElementById('status');
if(chip&&ich>=0){const s=st(P[ich].status);chip.textContent=ST[s];chip.className='chip s-'+s}
const pn=document.getElementById('pnav');
if(pn&&ich>=0&&P.length>1){
  const vor=P[(ich-1+P.length)%P.length],nach=P[(ich+1)%P.length];
  pn.innerHTML=(P.length>2?`<a class="btn line" href="${url(vor)}">← ${esc(vor.titel)}</a>`:'<span></span>')+`<a class="btn line" href="${url(nach)}">${esc(nach.titel)} →</a>`;
}
}
