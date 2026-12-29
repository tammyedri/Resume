// Preview of the redesign: renders the project wall and the case-study page from the site's own data.
const D=window.PORTFOLIO_DATA,P=D.projects,byId=Object.fromEntries(P.map(p=>[p.id,p]));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const src=k=>D.photos[k]||'';
const size=k=>{const s=(D.imageSizes||{})[k];return s?` width="${s[0]}" height="${s[1]}"`:''};
const cats=[['events','Events and activations'],['recruitment','Recruitment and employer brand'],['production','Photography and production'],['digital','Digital and content']];
const href=id=>'preview/project.html?id='+encodeURIComponent(id);
const proof={arcade:'mor','wolt-hiring':'marie'};

function tile(p,shape){
 const title=p.title.replace(/\.$/,'');
 const fit=title.length>30?'long':title.length>18?'mid':'';
 const face=p.img&&src(p.img)
  ?`<img src="${esc(src(p.img))}"${size(p.img)} loading="lazy" alt="${esc(p.visual||p.title)}">`
  :`<span class="poster"><b class="${fit}">${esc(title)}</b><span>${esc(p.company)}</span></span>`;
 const cap=p.img&&src(p.img)?`<strong>${esc(p.title)}</strong><span>${esc(p.company)}, ${esc(p.kind)}</span>`:`<span>${esc(p.kind)}, ${esc(p.date||'')}</span>`;
 return `<a class="tile c-${esc(p.category)} ${shape||''}" data-cat="${esc(p.category)}" href="${href(p.id)}"><span class="tile-face">${face}<span class="tile-more">${esc(p.short)}</span></span><span class="tile-cap">${cap}</span></a>`;
}

function home(){
 const wall=document.querySelector('#wall');if(!wall)return;
 // Order sets the rhythm of the wall: two halves, two rows of thirds, repeat.
 const order=[['arcade','f3'],['neo-pop','f3'],['neo-social'],['wolt-awareness'],['studio'],['wolt-shoot'],['exam'],['neo-shoot'],['wolt-event','f3'],['wolt-hiring','f3'],['campus'],['wolt-toolkit'],['neo-merchandising'],['employer'],['intel-slides'],['wolt-mobility'],['wolt-careers','f4'],['neo-packaging'],['virtual'],['wolt-channel-optimization'],['yozmot-community']];
 const listed=new Set(order.map(o=>o[0]));
 P.forEach(p=>{if(!listed.has(p.id))order.push([p.id])});
 wall.innerHTML=order.filter(o=>byId[o[0]]).map(o=>tile(byId[o[0]],o[1])).join('');
 const tabs=document.querySelector('#tabs');
 tabs.innerHTML=`<button type="button" data-cat="all" aria-pressed="true">All work <i>${P.length}</i></button>`+cats.map(([k,l])=>`<button type="button" class="c-${k}" data-cat="${k}" aria-pressed="false">${l} <i>${P.filter(p=>p.category===k).length}</i></button>`).join('');
 tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.cat;
  tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  wall.classList.toggle('is-filtered',c!=='all');
  wall.querySelectorAll('.tile').forEach(t=>{t.hidden=c!=='all'&&t.dataset.cat!==c});
  document.querySelector('#wall-count').textContent=c==='all'?`${P.length} projects`:`${wall.querySelectorAll('.tile:not([hidden])').length} of ${P.length} projects`});
 const r=D.recommendations.find(r=>r.id==='mor');
 document.querySelector('#words').innerHTML=`<blockquote>“${esc(r.quote)}”</blockquote><div><p><b>${esc(r.name)}</b>${esc(r.role.split(' · ').join(', '))}</p><p style="margin-top:14px"><a href="#recommendations">Read all ${D.recommendations.length} recommendations</a></p></div>`;
}

function project(){
 const el=document.querySelector('#case');if(!el)return;
 const p=byId[new URLSearchParams(location.search).get('id')]||P[0];
 document.title=p.title+' | Tammy Edri (preview)';
 const media=p.reel?`<figure class="case-media"><video controls playsinline preload="none" poster="${esc(src(p.img))}"><source src="assets/${esc(p.reel)}.mp4" type="video/mp4"></video><figcaption>${esc(p.reelCaption||'')}</figcaption></figure>`
  :p.img&&src(p.img)?`<figure class="case-media"><img src="${esc(src(p.img))}"${size(p.img)} alt="${esc(p.visual||p.title)}"><figcaption>${esc(p.visual||'')}</figcaption></figure>`:'';
 const steps=(p.steps||[]).length?`<div class="steps c-${esc(p.category)}" aria-label="${esc(p.diagramTitle||'How it worked')}">${p.steps.map(s=>`<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div>`:'';
 const parts=[['The opportunity',p.challenge],['The approach',p.idea],['My contribution',p.myRole],['The result',p.outcome]].filter(x=>x[1]);
 const story=`<div class="story">${parts.map(([h,t])=>`<section><h2>${h}</h2><p>${esc(t)}</p></section>`).join('')}${parts.length%2?'<section></section>':''}${p.audience?`<section class="wide"><h2>Who it was for</h2><p>${esc(p.audience)}</p></section>`:''}${p.collaborators?`<section class="wide"><h2>Made with</h2><p>${esc(p.collaborators)}</p></section>`:''}</div>`;
 const r=D.recommendations.find(r=>r.id===proof[p.id]);
 const words=r?`<div class="case-words words"><blockquote>“${esc(r.quote)}”</blockquote><div><p><b>${esc(r.name)}</b>${esc(r.role.split(' · ').join(', '))}</p><p style="margin-top:14px"><a href="#recommendations/${esc(r.id)}">Read the full recommendation</a></p></div></div>`:'';
 const shots=(p.gallery||[]).filter(src).length?`<div class="shots">${p.gallery.filter(src).map(k=>`<figure><img src="${esc(src(k))}"${size(k)} loading="lazy" alt="${esc((p.captions||{})[k]||p.title)}"><figcaption>${esc((p.captions||{})[k]||'')}</figcaption></figure>`).join('')}</div>`:'';
 const i=P.indexOf(p),prev=P[(i+P.length-1)%P.length],next=P[(i+1)%P.length];
 el.innerHTML=`<header class="case-band c-${esc(p.category)}"><a class="back" href="preview/#work">All work</a><h1>${esc(p.title.replace(/\.$/,''))}</h1><p>${esc(p.short)}</p></header>
 <div class="facts"><div><b>${esc(p.company)}</b><span>Company</span></div><div><b>${esc(p.kind)}</b><span>What it was</span></div><div><b>${esc(p.date||'')}</b><span>When</span></div></div>
 ${media}${steps}${story}${words}${shots}
 <nav class="next" aria-label="More projects"><a class="c-${esc(prev.category)}" href="${href(prev.id)}"><small>Previous project</small><b>${esc(prev.title.replace(/\.$/,''))}</b></a><a class="c-${esc(next.category)}" href="${href(next.id)}"><small>Next project</small><b>${esc(next.title.replace(/\.$/,''))}</b></a></nav>`;
}
home();project();
