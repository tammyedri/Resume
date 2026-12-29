// Renders the portfolio from js/data.js. A project lives at /work/<id>/; every other view is a #hash on the root page.
const D=window.PORTFOLIO_DATA,P=D.projects,CAT=D.categories,F=D.fields;
const q=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s));
// Straight apostrophes inside words become typographic ones before the text is escaped.
const esc=v=>String(v??'').replace(/(\w)'(?=\w)/g,'$1’').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=k=>D.photos[k]||'';
const dims=k=>{const s=(D.imageSizes||{})[k];return s?` width="${s[0]}" height="${s[1]}"`:''};
const bare=t=>String(t).replace(/\.$/,'');
const list=s=>String(s||'').split(' · ').join(', ');
const workUrl=id=>'work/'+encodeURIComponent(id)+'/';
function photo(key,alt,sizes,eager){
 const w=(D.imageWidths||{})[key];
 const set=w?` srcset="assets/${esc(key)}-small.webp ${w[0]}w, ${esc(src(key))} ${w[1]}w" sizes="${esc(sizes)}"`:'';
 return `<img src="${esc(src(key))}"${dims(key)}${set} loading="${eager?'eager':'lazy'}" decoding="async" alt="${esc(alt)}">`;
}
const text=(sel,val)=>{const el=q(sel);if(el)el.textContent=String(val||'').replace(/(\w)'(?=\w)/g,'$1’')};

// Category colours and tab labels. The keys are the categories in the data.
const tabs=[['events','Events and activations'],['recruitment','Recruitment and employer brand'],['production','Photography and production'],['digital','Digital and content']];
// The wall's order sets its rhythm: a row of two large tiles, two rows of three, and again.
const wallOrder=[['arcade','f3'],['neo-pop','f3'],['neo-social'],['wolt-awareness'],['studio'],['wolt-shoot'],['exam'],['neo-shoot'],['wolt-event','f3'],['wolt-hiring','f3'],['campus'],['wolt-toolkit'],['neo-merchandising'],['employer'],['intel-slides'],['wolt-mobility'],['wolt-careers','f4'],['neo-packaging'],['virtual'],['wolt-channel-optimization'],['yozmot-community']];
// On the wall this project shows its second photo, so two neighbouring tiles do not look alike.
const tilePhoto={arcade:'intel_play'};
const proofByProject={arcade:'mor','wolt-hiring':'marie'};
const neoRelated=['neo-shoot','neo-social','neo-packaging','neo-merchandising'];
const byId=id=>P.find(p=>p.id===id);
let wallFilter='all',recFilter='All';

function tile(p,shape){
 const key=tilePhoto[p.id]&&src(tilePhoto[p.id])?tilePhoto[p.id]:p.img&&src(p.img)?p.img:null;
 const title=bare(p.title),fit=title.length>30?'long':title.length>18?'mid':'';
 const face=key?photo(key,p.visual||p.title,'(max-width:620px) 92vw, (max-width:900px) 46vw, 46vw')
  :`<span class="poster"><b class="${fit}">${esc(title)}</b><span>${esc(p.company)}</span></span>`;
 const cap=key?`<strong>${esc(title)}</strong><span>${esc(p.company)}, ${esc(p.kind)}</span>`:`<span>${esc(p.kind)}, ${esc(p.date||'')}</span>`;
 return `<a class="tile c-${esc(p.category)} ${shape||''}" data-cat="${esc(p.category)}" href="${workUrl(p.id)}"${key?'':` aria-label="${esc(title)}, ${esc(p.company)}"`}><span class="tile-face">${face}<span class="tile-more">${esc(p.short)}</span></span><span class="tile-cap">${cap}</span></a>`;
}
function renderWall(){
 const order=wallOrder.filter(o=>byId(o[0]));
 P.forEach(p=>{if(!order.some(o=>o[0]===p.id))order.push([p.id])});
 q('#wall').innerHTML=order.map(o=>tile(byId(o[0]),o[1])).join('');
 q('#tabs').innerHTML=`<button type="button" data-cat="all">All work <i>${P.length}</i></button>`+tabs.filter(t=>CAT[t[0]]).map(([k,l])=>`<button type="button" class="c-${k}" data-cat="${k}">${l} <i>${P.filter(p=>p.category===k).length}</i></button>`).join('');
 applyWallFilter();
}
function applyWallFilter(){
 if(wallFilter!=='all'&&!CAT[wallFilter])wallFilter='all';
 qa('#tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===wallFilter)));
 q('#wall').classList.toggle('is-filtered',wallFilter!=='all');
 let n=0;qa('#wall .tile').forEach(t=>{t.hidden=wallFilter!=='all'&&t.dataset.cat!==wallFilter;if(!t.hidden)n++});
 text('#wall-count',wallFilter==='all'?`Showing all ${P.length} projects`:`Showing ${n} of ${P.length} projects`);
}

function quoteBlock(rec,link,label){
 return `<blockquote>“${esc(rec.quote)}”</blockquote><div><p><b>${esc(rec.name)}</b>${esc(list(rec.role))}</p><p><a href="${link}">${label}</a></p></div>`;
}
function detail(p){
 const i=P.indexOf(p),prev=P[(i+P.length-1)%P.length],next=P[(i+1)%P.length];
 const media=p.reel?`<figure class="case-media"><video controls playsinline preload="none" poster="${esc(src(p.img))}" aria-label="${esc(p.reelCaption)}"><source src="assets/${esc(p.reel)}.mp4" type="video/mp4"></video><figcaption>${esc(p.reelCaption||'')}</figcaption></figure>`
  :p.img&&src(p.img)?`<figure class="case-media">${photo(p.img,p.visual||p.company+' project photograph','(max-width:760px) 92vw, 1300px',true)}${p.visual?`<figcaption>${esc(p.visual)}</figcaption>`:''}</figure>`:'';
 const steps=(p.steps||[]).length?`<section class="steps-wrap"><h2>${esc(p.diagramTitle||'How it worked')}</h2>${p.diagramCaption?`<p>${esc(p.diagramCaption)}</p>`:''}<ol class="steps c-${esc(p.category)}">${p.steps.map(s=>`<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join('')}</ol></section>`:'';
 const parts=[['The opportunity',p.challenge],['The approach',p.idea||p.short],['My contribution',p.myRole||p.proof],['The result',p.outcome]].filter(x=>String(x[1]||'').trim());
 const story=`<div class="story">${parts.map(([h,t])=>`<section><h2>${h}</h2><p>${esc(t)}</p></section>`).join('')}${parts.length%2?'<section aria-hidden="true"></section>':''}${p.audience?`<section class="wide"><h2>Who it was for</h2><p>${esc(p.audience)}</p></section>`:''}${p.collaborators?`<section class="wide"><h2>Made with</h2><p>${esc(p.collaborators)}</p></section>`:''}</div>`;
 const rec=D.recommendations.find(r=>r.id===proofByProject[p.id]);
 const words=rec?`<section class="case-words words" aria-label="Recommendation">${quoteBlock(rec,'#recommendations/'+esc(rec.id),'Read the full recommendation')}</section>`:'';
 const keys=(p.gallery||[]).filter(k=>src(k)&&k!==p.img);
 const shots=keys.length?`<section class="shots" aria-label="Project photographs">${keys.map(k=>{const c=(p.captions||{})[k];return `<figure>${photo(k,c||p.company+' project detail','(max-width:660px) 92vw, 640px')}${c?`<figcaption>${esc(c)}</figcaption>`:''}</figure>`}).join('')}</section>`:'';
 const related=p.id==='neo-pop'?neoRelated.map(byId).filter(Boolean):[];
 const more=related.length?`<section class="related"><h2>More from Neo Funwear</h2><ul>${related.map(r=>`<li><a href="${workUrl(r.id)}">${esc(bare(r.title))}</a></li>`).join('')}</ul></section>`:'';
 return `<article><header class="band c-${esc(p.category)}"><a class="back" href="#work">All work</a><h1>${esc(bare(p.title))}</h1><p>${esc(p.short)}</p></header>
 <div class="facts"><div><b>${esc(p.company)}</b><span>Company</span></div><div><b>${esc(p.kind)}</b><span>What it was</span></div><div><b>${esc(p.date||'')}</b><span>When</span></div></div>
 ${media}${steps}${story}${words}${shots}${more}
 <nav class="next" aria-label="More projects"><a class="c-${esc(prev.category)}" href="${workUrl(prev.id)}"><small>Previous project</small><b>${esc(bare(prev.title))}</b></a><a class="c-${esc(next.category)}" href="${workUrl(next.id)}"><small>Next project</small><b>${esc(bare(next.title))}</b></a></nav></article>`;
}

function recCard(rec){
 const shot=src(rec.photo),what=rec.kind.endsWith('comment')?'comment':'recommendation';
 const body=rec.text
  ?`<p class="rec-kind">LinkedIn recommendation, <time datetime="${esc(rec.date)}">${esc(new Date(rec.date+'T12:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}))}</time></p><blockquote>${rec.text.map(t=>`<p>${esc(t)}</p>`).join('')}</blockquote>`
  :rec.translation?`<p class="rec-kind">English translation${rec.id==='tom'?' of visible text':''}</p><blockquote><p>${esc(rec.translation)}</p></blockquote>`
  :`<blockquote><p>“${esc(rec.quote)}”</p></blockquote>`;
 const frame=rec.frame?` style="--frame-ratio:${rec.frame.join('/')}"`:'';
 const original=shot?`<details><summary>View the original ${what}</summary><figure><div class="rec-frame"${frame}><img src="${esc(shot)}"${dims(rec.photo)} loading="lazy" alt="Original LinkedIn ${what} from ${esc(rec.name)}"></div></figure></details>`:'';
 return `<article class="rec" id="recommendation-${esc(rec.id)}" tabindex="-1"><header><h2>${esc(rec.name)}</h2><p>${esc(list(rec.role))}</p></header><div>${body}${original}</div></article>`;
}
function renderRecs(){
 const recs=D.recommendations,groups=['All','Leadership','Partners','Colleagues','Community'];
 q('#rec-filters').innerHTML=groups.map(g=>`<button type="button" data-group="${g}" aria-pressed="${recFilter===g}">${g} <i>${g==='All'?recs.length:recs.filter(r=>r.group===g).length}</i></button>`).join('');
 const shown=recFilter==='All'?recs:recs.filter(r=>r.group===recFilter);
 q('#rec-list').innerHTML=shown.map(recCard).join('');
 text('#rec-count',`Showing ${shown.length} of ${recs.length}`);
}

function renderStatic(){
 text('#hero-intro',F.heroIntro);
 ['about1','about2','about3'].forEach((k,i)=>text('#about-'+(i+1),F[k]));
 ['aboutCareer1','aboutCareer2','aboutCareer3'].forEach((k,i)=>text('#about-c'+(i+1),F[k]));
 text('#about-beyond',F.aboutBeyond);text('#about-nails',F.nailsIntro);
 text('#social-intro',F.socialIntro);text('#social-studio',F.socialStudio);text('#social-neo',F.socialNeo);text('#social-personal',F.socialPersonal);
 const open=list(F.availability)+'.';text('#resume-open',open);text('#footer-open',open);
 qa('a[href^="mailto:"]').forEach(a=>a.href='mailto:'+String(F.email||'').replace(/[\s<>]/g,''));
 qa('a[data-social="instagram"]').forEach(a=>a.href=F.instagram);
 qa('a[data-social="linkedin"]').forEach(a=>a.href=F.linkedin);
 qa('[data-photo]').forEach(el=>{const k=el.dataset.photo,s=(D.imageSizes||{})[k];if(!src(k))return;if(s){el.width=s[0];el.height=s[1]}el.src=src(k)});
 const mor=D.recommendations.find(r=>r.id==='mor');
 if(mor)q('#home-words').innerHTML=quoteBlock(mor,'#recommendations',`Read all ${D.recommendations.length} recommendations`);
 q('#nail-gallery').innerHTML=(D.nailPairs||[]).map((p,n)=>{const i=n+1;return `<article><h2>${esc(list(p.title))}</h2><div><figure><img loading="lazy" src="${esc(src('nail_brand_'+i))}"${dims('nail_brand_'+i)} alt="${esc(p.context)} visual reference"><figcaption>The look</figcaption></figure><figure><img loading="lazy" src="${esc(src('nail_'+i))}"${dims('nail_'+i)} alt="Matching manicure for ${esc(p.context)}"><figcaption>The nails</figcaption></figure></div><p>${esc(p.note)}</p></article>`}).join('');
}

// Back and forward return to where the visitor was; a fresh navigation starts at the top.
let scrollKey=null;const scrollStore={};
try{Object.assign(scrollStore,JSON.parse(sessionStorage.getItem('scrollStore')||'{}'))}catch(e){}
if('scrollRestoration' in history)history.scrollRestoration='manual';
function enterHistoryEntry(){
 const known=history.state&&history.state.scrollKey;
 if(known){scrollKey=known;return known in scrollStore?scrollStore[known]:null}
 scrollKey=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 try{history.replaceState({...(history.state||{}),scrollKey},'')}catch(e){}
 return null;
}
let scrollSaveTimer=0;
window.addEventListener('scroll',()=>{if(!scrollKey)return;const key=scrollKey,y=window.scrollY;clearTimeout(scrollSaveTimer);scrollSaveTimer=setTimeout(()=>{scrollStore[key]=y;try{sessionStorage.setItem('scrollStore',JSON.stringify(scrollStore))}catch(e){}},120)},{passive:true});

function currentRoute(){
 const hash=location.hash.replace(/^#/,'');if(hash)return hash;
 const m=location.pathname.match(/\/work\/([^/]+)\/?$/);
 if(m)return 'project/'+decodeURIComponent(m[1]);
 return /\/(index\.html)?$/.test(location.pathname)?'home':'notfound';
}
function urlFor(r){
 const m=r.match(/^project\/([^/]+)$/);
 if(m&&byId(m[1]))return '/work/'+encodeURIComponent(m[1])+'/';
 return '/'+(r&&r!=='home'?'#'+r:'');
}
function routeFromHref(href){
 if(href.startsWith('#'))return href.slice(1)||'home';
 const m=href.match(/^\/?work\/([^/]+)\/?$/);return m?'project/'+decodeURIComponent(m[1]):null;
}
// Places on the home page, including the names older links used for them.
const homeAnchors={work:'work','selected-work':'work',category:'work',how:'how',perspective:'how','field-notes':'how',experience:'experience','experience-chapter':'experience'};
const titles={about:'About',resume:'Career & CV',recommendations:'Kind words',social:'The feed edit','brand-details':'Down to the nails',notfound:'Page not found'};
function route(){
 const hash=currentRoute();const [kind,id]=hash.split('/');
 if(kind==='main-content'){q('#main-content').focus();return}
 if(kind==='contact'&&q('.page.is-active')){const f=q('#contact');f.focus({preventScroll:true});f.scrollIntoView({block:'start'});return}
 const anchor=homeAnchors[kind]||(kind==='contact'?'contact':null);
 let target=['home','about','resume','recommendations','social','brand-details','project'].includes(kind)?kind:anchor?'home':'notfound';
 if((kind==='category'&&!CAT[id])||(target==='project'&&!byId(id)))target='notfound';
 if(target==='project'&&location.pathname+location.hash!==urlFor(hash)){try{history.replaceState(history.state,'',urlFor(hash))}catch(e){}}
 qa('.page').forEach(p=>p.classList.toggle('is-active',p.id==='view-'+target));
 qa('video').forEach(v=>v.pause());
 if(target==='home'&&(kind==='category'||kind==='work')){wallFilter=kind==='category'?id:'all';applyWallFilter()}
 if(target==='project')q('#project-content').innerHTML=detail(byId(id));
 if(target==='recommendations'){if(id)recFilter='All';renderRecs()}
 const nav=target==='home'?(anchor==='work'?'work':null):['project','social'].includes(target)?'work':['about','brand-details'].includes(target)?'about':target==='resume'?'resume':null;
 qa('[data-nav]').forEach(a=>{if(a.dataset.nav===nav)a.setAttribute('aria-current',target==='home'?'location':'page');else a.removeAttribute('aria-current')});
 const title=target==='project'?byId(id).title:kind==='category'&&target==='home'?CAT[id].label:titles[target];
 document.title=title?title+' | Tammy Edri':'Tammy Edri | Employer Branding, Recruitment & Field Marketing';
 if(target==='recommendations'&&id){const card=document.getElementById('recommendation-'+id);if(card){enterHistoryEntry();card.focus({preventScroll:true});card.scrollIntoView();return}}
 const revisit=enterHistoryEntry();
 if(revisit!==null){window.scrollTo({top:revisit,behavior:'instant'});return}
 if(target==='home'&&anchor){const s=document.getElementById(anchor);s.focus({preventScroll:true});s.scrollIntoView({behavior:'instant'})}
 else window.scrollTo({top:0,behavior:'instant'});
}

q('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;wallFilter=b.dataset.cat;applyWallFilter()});
q('#rec-filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;recFilter=b.dataset.group;renderRecs();q('#rec-filters [aria-pressed="true"]').focus()});
q('#print-cv').addEventListener('click',()=>window.print());
renderStatic();renderWall();route();
document.documentElement.classList.remove('is-booting');
let navQueued=false;
function onNavigate(){if(navQueued)return;navQueued=true;setTimeout(()=>{navQueued=false;route()},0)}
window.addEventListener('hashchange',onNavigate);window.addEventListener('popstate',onNavigate);
// In-site links change the view without a page load, whichever address the visitor arrived on.
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest('a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
 const r=routeFromHref(a.getAttribute('href'));if(r===null)return;
 e.preventDefault();
 const inPage=['contact','main-content'].includes(r);
 const url=inPage?location.pathname+'#'+r:urlFor(r);
 if(url!==location.pathname+location.hash)history.pushState(null,'',url);
 onNavigate();
});
