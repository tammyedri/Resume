'use strict';
let v10RecFilter='All';
const SITE_DATA=window.PORTFOLIO_DATA;
let CAT=SITE_DATA.categories;
let PROJECTS=SITE_DATA.projects;
let PHOTO=SITE_DATA.photos;
const q=s=>document.querySelector(s);
const qa=s=>Array.from(document.querySelectorAll(s));
function esc(v){return String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function src(k){return PHOTO[k]||''}
function dims(k){const s=(SITE_DATA.imageSizes||{})[k];return s?` width="${s[0]}" height="${s[1]}"`:''}
function setPhoto(el,k){if(!el)return;const s=(SITE_DATA.imageSizes||{})[k];if(s){el.width=s[0];el.height=s[1]}el.src=src(k)}
function textAt(sel,val){const el=q(sel);if(el)el.textContent=val}
function renderCopy(){
 const f=SITE_DATA.fields;
 textAt('#footer-opportunity',f.availability);
 textAt('#resume-opportunity',f.availability);
 const bp=qa('#view-about .about-hero p');['about1','about2','about3'].forEach((key,i)=>{if(bp[i])bp[i].textContent=f[key]});
 const careers=qa('#view-about .text-section')[0];if(careers){const ps=careers.querySelectorAll('.career-item p');['aboutCareer1','aboutCareer2','aboutCareer3'].forEach((key,i)=>{if(ps[i])ps[i].textContent=f[key]})}
 const beyond=qa('#view-about .text-section').slice(-1)[0];if(beyond){let p=beyond.querySelector('p');if(p)p.textContent=f.aboutBeyond}
 qa('a[href^="mailto:"]').forEach(a=>a.href='mailto:'+String(f.email||'').replace(/[\s<>]/g,''));
 qa('a[data-social="instagram"]').forEach(a=>a.href=f.instagram);
 qa('a[data-social="linkedin"]').forEach(a=>a.href=f.linkedin);
}
function categoryCard(id){const c=CAT[id];return `<a class="cat-card" href="#category/${esc(id)}" aria-label="View ${esc(c.label)} projects"><img loading="lazy" src="${esc(src(c.img))}"${dims(c.img)} alt="${esc(c.label)} project photograph"><span class="idx">${esc(c.n)}</span><div class="content"><h3>${esc(c.label)}</h3><p>${esc(c.sub)}</p><span class="arrow" aria-hidden="true">↗</span></div></a>`}
const featuredIds=['arcade','wolt-event','wolt-hiring','wolt-careers','neo-pop'];
const proofByProject={arcade:'mor','wolt-hiring':'marie'};
const neoRelatedIds=['neo-shoot','neo-social','neo-packaging','neo-merchandising'];
function projectImage(key,alt,sizes,priority=false){
 const widths=SITE_DATA.imageWidths[key];
 const variants=widths?` srcset="assets/${esc(key)}-small.webp ${widths[0]}w, ${esc(src(key))} ${widths[1]}w" sizes="${esc(sizes)}"`:'';
 return `<img src="${esc(src(key))}"${dims(key)}${variants} loading="${priority?'eager':'lazy'}" decoding="async" alt="${esc(alt)}">`;
}
const v2Tags={'wolt-channel-optimization':['recruitment','digital'],'yozmot-community':['events','brand'],'neo-packaging':['brand','digital'],'neo-merchandising':['events','brand'],arcade:['events','recruitment'],campus:['events','recruitment'],'wolt-event':['events','recruitment'],'neo-pop':['events','brand'],exam:['events','recruitment'],employer:['recruitment','brand'],'wolt-awareness':['recruitment','digital'],studio:['production'],'neo-shoot':['production','brand'],'wolt-shoot':['production','recruitment'],'wolt-careers':['digital','recruitment'],virtual:['digital','brand'],'neo-social':['digital','brand'],'wolt-toolkit':['digital','recruitment'],'wolt-hiring':['recruitment','digital'],'intel-slides':['events','recruitment'],'wolt-mobility':['recruitment','brand']};
const v2Options=[['all','All projects'],['recruitment','Recruitment marketing'],['events','Events & activations'],['production','Creative production'],['digital','Digital & content'],['brand','Brand experience']];let v2Filter='all';
function v2RenderProjects(){const company=q('#v2-company').value,term=q('#v2-search').value.trim().toLowerCase();const visible=PROJECTS.filter(p=>(v2Filter==='all'||(v2Tags[p.id]||[p.category]).includes(v2Filter))&&(!company||p.company===company)&&(!term||[p.title,p.company,p.kind,p.short,p.date,p.proof].join(' ').toLowerCase().includes(term)));q('#all-projects').innerHTML=visible.length?visible.map(p=>projectCard(p)).join(''):'<p class="v2-empty">No projects match. Try a different keyword or clear your filters.</p>';qa('[data-v2-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v2Filter===v2Filter)));textAt('#v2-count',visible.length+' of '+PROJECTS.length+' projects');observeV2()}
function v2SetupFilters(){const ft=q('#p4-filter-toggle');if(ft&&!ft.dataset.ready){ft.dataset.ready='1';ft.addEventListener('click',()=>{const open=ft.getAttribute('aria-expanded')!=='true';ft.setAttribute('aria-expanded',String(open));q('.v2-filter-panel').classList.toggle('is-open',open);ft.querySelector('b').textContent=open?'–':'+'})}q('#v2-filters').innerHTML=v2Options.map(([id,label])=>'<button type="button" data-v2-filter="'+esc(id)+'" aria-pressed="'+(id===v2Filter)+'">'+esc(label)+'</button>').join('');q('#v2-company').innerHTML='<option value="">All companies</option>'+[...new Set(PROJECTS.map(p=>p.company))].sort().map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');q('#v2-filters').addEventListener('click',e=>{const b=e.target.closest('[data-v2-filter]');if(b){v2Filter=b.dataset.v2Filter;v2RenderProjects()}});q('#v2-company').addEventListener('change',v2RenderProjects);q('#v2-search').addEventListener('input',v2RenderProjects);q('#v2-reset').addEventListener('click',()=>{v2Filter='all';q('#v2-company').value='';q('#v2-search').value='';v2RenderProjects()});v2RenderProjects()}
function projectCard(p,showRole=false){
 const key=p.img||(p.gallery||[]).find(k=>src(k));const labels=(p.steps||[]).slice(0,4).map(([label])=>label);const flow=labels.length?'<div class="v2-cover-flow">'+labels.map((label,i)=>'<span><b>'+String(i+1).padStart(2,'0')+'</b> '+esc(label)+'</span>').join('')+'</div>':'<div class="v2-cover-type">'+esc(p.kind)+'</div>';
 const photo=key&&src(key)?'<div class="proj-image">'+projectImage(key,p.visual||p.company+' project visual','(max-width: 620px) 90vw, 50vw')+'</div>':'<div class="proj-image ed-type-cover"><span>'+esc(p.company)+' / '+esc(p.date||'')+'</span><strong>'+esc(p.diagramTitle||p.kind)+'</strong>'+(labels.length?flow:'')+'<div class="ed-cover-stripes" aria-hidden="true"></div></div>';
 return `<a class="proj" href="work/${encodeURIComponent(p.id)}/">${photo}<div class="proj-inner">
  <span class="company">${esc(p.company)} · ${esc(p.date||"")}</span><span class="ed-project-kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3>
  <p>${esc(p.short)}</p>${showRole&&p.proof?`<p class="v2-role"><strong>My role:</strong> ${esc(p.proof)}</p>`:''}<span class="more">Explore project <span aria-hidden="true">↗</span></span></div></a>`;
}

const v7Groups=[
{num:"01",title:"Corporate marketing.",subtitle:"Audience strategy · Recruitment campaigns · Campus experiences",theme:"corporate",featured:["arcade","wolt-event","wolt-hiring","wolt-careers"],other:["campus","exam","intel-slides","wolt-awareness","wolt-channel-optimization","wolt-toolkit","wolt-mobility","employer","virtual","yozmot-community"]},
{num:"02",title:"Founded & built.",subtitle:"Neo Funwear · Co-founder · Brand & customer experience",theme:"neo",featured:["neo-pop"],other:["neo-merchandising","neo-social","neo-packaging"]},
{num:"03",title:"Behind the frame.",subtitle:"Creative production · Photography · Content",theme:"production",featured:[],other:["wolt-shoot","studio","neo-shoot"]}];
function v7Evidence(p){
 if(p.id==='wolt-hiring')return '<div class="v7-strategy"><span class="v6-meta">TWO BUSINESSES / TWO AUDIENCES</span><div><h5>Wolt</h5><p>Support Associates</p><small>Flexibility, shifts and audience-specific messaging.</small></div><div><h5>Wolt Market</h5><p>Grocery Associates</p><small>Stability, availability and location-specific hiring needs.</small></div><footer>Audience → Proposition → Channel → Review</footer></div>';
 if(p.id==='wolt-shoot')return '<div class="v7-strategy v7-production"><span class="v6-meta">SELF-PRODUCED CONTENT / WOLT MARKET</span><strong>04</strong><h5>Short-form videos</h5><p>Plus still photography, planned and captured independently.</p><footer>Reference → Script → Shoot → Edit</footer></div>';
 const items=(p.steps||[]).slice(0,4);
 if(items.length)return '<div class="v7-strategy v7-flow"><span class="v6-meta">THE APPROACH / '+esc(p.company)+'</span>'+items.map(([label,copy],i)=>'<div><b>0'+(i+1)+'</b><section><h5>'+esc(label)+'</h5><p>'+esc(copy)+'</p></section></div>').join('')+'</div>';
 return '';
}
function v7Context(p){const id=p.id==='arcade'?'mor':p.id==='wolt-hiring'?'marie':null;return id?'<p class="v7-context"><a class="textlink" href="#recommendations/'+id+'">Read a recommendation from '+(id==='mor'?'my Intel manager':'a Wolt recruitment marketing lead')+' ↗</a></p>':''}
function v7Gallery(p,keys){return keys.length?'<div class="v7-gallery" data-v7-gallery><div class="v7-gallery-track" tabindex="0" aria-label="Project photographs">'+keys.map(k=>'<figure>'+projectImage(k,p.captions?.[k]||p.company+' project detail','(max-width: 620px) 85vw, 42vw')+'<figcaption>'+esc(p.captions?.[k]||p.company+' project visual')+'</figcaption></figure>').join('')+'</div><div class="v7-gallery-controls"><button type="button" data-v7-prev aria-label="Previous photograph">←</button><span data-v7-count>1 / '+keys.length+'</span><button type="button" data-v7-next aria-label="Next photograph">→</button></div></div>':''}
function v7Case(p,index,flag){
 const cover=p.img||(p.gallery||[]).find(k=>src(k));const keys=[...new Set([cover,...(p.gallery||[])].filter(k=>k&&src(k)))];
 const image=flag?(cover?'<div class="v6-cover">'+projectImage(cover,p.visual||p.company+' project photograph','(max-width: 620px) 90vw, 55vw')+'</div>':v7Evidence(p)):'';
 const gallery=flag?v7Gallery(p,keys):'';
 const copy='<div class="v6-case-copy"><span class="v6-meta">'+(flag?'FLAGSHIP / ':'')+String(index).padStart(2,'0')+' · '+esc(p.company)+' · '+esc(p.date||'')+'</span><h4>'+esc(p.title)+'</h4><p class="v6-kind">'+esc(p.kind)+'</p><p class="v6-desc">'+esc(p.short)+'</p><details class="v6-inline-case"><summary>'+ (flag?'Read case study':'Project spotlight') +' <span aria-hidden="true"></span></summary><div class="v6-case-detail">'+[['Opportunity',p.challenge],['Approach',p.idea||p.short],['My contribution',p.myRole||p.proof],['Result',p.outcome]].filter(([,v])=>v).map(([label,v])=>'<div><h5>'+esc(label)+'</h5><p>'+esc(v)+'</p></div>').join('')+gallery+'<a class="textlink" href="work/'+encodeURIComponent(p.id)+'/">Full project &amp; evidence ↗</a></div></details>'+v7Context(p)+'</div>';
 return '<article class="v6-case '+(flag?'v6-hero v7-flagship '+(cover?'v7-photo':'v7-diagram'):'v6-text')+'">'+image+copy+'</article>';
}
function updateLists(){let index=0;q('#v3-work-groups').innerHTML=v7Groups.map(g=>{const get=id=>PROJECTS.find(p=>p.id===id);return '<section class="v6-work-group v6-group-'+g.theme+'"><header class="v6-group-head"><span class="v6-meta">'+g.num+' / COLLECTION</span><div><h3>'+esc(g.title)+'</h3><p>'+esc(g.subtitle)+'</p></div></header>'+g.featured.map(get).filter(Boolean).map(p=>v7Case(p,++index,true)).join('')+'<div class="p2-also">'+g.other.slice(0,3).map(get).filter(Boolean).map(p=>'<a class="p2-also-card" href="work/'+encodeURIComponent(p.id)+'/"><span class="v6-meta">'+esc(p.company)+' · '+esc(p.date||'')+'</span><strong>'+esc(p.title)+'</strong><span class="p2-also-kind">'+esc(p.kind)+'</span><b aria-hidden="true">↗</b></a>').join('')+'</div></section>'}).join('');v2SetupFilters()}
function detailBlock(label,contents){
 return String(contents||'').trim()?`<section class="case-block"><h2>${esc(label)}</h2><p>${esc(contents)}</p></section>`:'';
}
function detail(p){
 const idx=PROJECTS.findIndex(item=>item.id===p.id),next=PROJECTS[(idx+1)%PROJECTS.length],prev=PROJECTS[(idx+PROJECTS.length-1)%PROJECTS.length];
 const cover=p.img&&src(p.img)&&!p.reel?`<figure class="case-image">${projectImage(p.img,p.visual||p.company+' project photograph','(max-width: 760px) 90vw, 900px',true)}${p.visual?`<figcaption>${esc(p.visual)}</figcaption>`:''}</figure>`:'';
 const blocks=[detailBlock('01 / The opportunity',p.challenge),detailBlock('02 / The approach',p.idea||p.short),detailBlock('03 / My contribution',p.myRole||p.proof),detailBlock('04 / The result',p.outcome),detailBlock('Collaborators',p.collaborators)].join('');
 const gallery=(p.gallery||[]).filter(key=>src(key)).map(key=>{
  const caption=p.captions?.[key];
  return `<figure>${projectImage(key,caption||p.company+' project detail','(max-width: 660px) 90vw, 440px')}${caption?`<figcaption>${esc(caption)}</figcaption>`:''}</figure>`;
 }).join('');
 const featured=featuredIds.map(id=>PROJECTS.find(project=>project.id===id));
 const contents=`<nav class="case-contents" aria-label="Featured case studies"><h2>Selected work</h2>${featured.map(project=>`<a href="work/${encodeURIComponent(project.id)}/"${project.id===p.id?' aria-current="page"':''}><span>${esc(project.company)}</span>${esc(project.title)}</a>`).join('')}</nav>`;
 const flow=p.steps?`<section class="case-flow"><h2>${esc(p.diagramTitle)}</h2><p>${esc(p.diagramCaption)}</p><div>${p.steps.map(([label,copy])=>`<details><summary>${esc(label)}</summary><p>${esc(copy)}</p></details>`).join('')}</div></section>`:'';
 const video=p.reel?`<figure class="case-video"><video controls playsinline preload="none" poster="${esc(src(p.img))}" aria-label="${esc(p.reelCaption)}"><source src="assets/${esc(p.reel)}.mp4" type="video/mp4"></video><figcaption>${esc(p.reelCaption)}</figcaption></figure>`:'';
 const rec=(SITE_DATA.recommendations||[]).find(r=>r.id===proofByProject[p.id]);
 const proof=rec?`<section class="case-proof" aria-label="Recommendation"><span class="eyebrow">IN THEIR WORDS</span><blockquote>“${esc(rec.quote)}”</blockquote><p><strong>${esc(rec.name)}</strong><span>${esc(rec.role)}</span><a class="textlink" href="#recommendations/${esc(rec.id)}">Read the full recommendation ↗</a></p></section>`:'';
 const flagIdx=featuredIds.indexOf(p.id),isFlag=flagIdx>-1;
 const navPrev=isFlag?PROJECTS.find(x=>x.id===featuredIds[(flagIdx+featuredIds.length-1)%featuredIds.length]):prev,navNext=isFlag?PROJECTS.find(x=>x.id===featuredIds[(flagIdx+1)%featuredIds.length]):next;
 const related=p.id==='neo-pop'?neoRelatedIds.map(id=>PROJECTS.find(project=>project.id===id)).filter(Boolean):[];
 const relatedWork=related.length?`<section class="related-work"><h2>More from Neo Funwear</h2><ul>${related.map(project=>`<li><a class="textlink" href="work/${encodeURIComponent(project.id)}/">${esc(project.title)}</a></li>`).join('')}</ul></section>`:'';
 return `<article class="detail case-spread">
  <div class="case-header"><header><a href="#work" class="crumb">← Project library</a><p class="eyebrow">${esc(p.company)} / ${esc(p.kind)} · ${esc(p.date||"")}</p><h1>${esc(p.title)}</h1><p class="lede">${esc(p.short)}</p>
  ${p.audience?`<p class="case-fact"><strong>Audience</strong> ${esc(p.audience)}</p>`:''}
  ${p.myRole?`<p class="case-fact"><strong>My contribution</strong> ${esc(p.proof||p.myRole)}</p>`:''}</header>${contents}</div>
  ${cover}${video}<div class="case-blocks">${blocks}</div>${flow}${proof}
  ${gallery?`<section class="case-photos"><h2>Project details</h2><div class="detail-gallery">${gallery}</div></section>`:''}${relatedWork}
  <nav class="v2-case-nav" aria-label="${isFlag?'Browse case studies':'Browse adjacent projects'}"><a href="work/${encodeURIComponent(navPrev.id)}/"><span>← PREVIOUS ${isFlag?'CASE STUDY':'PROJECT'}</span><strong>${esc(navPrev.title)}</strong></a><a href="work/${encodeURIComponent(navNext.id)}/"><span>NEXT ${isFlag?'CASE STUDY':'PROJECT'} →</span><strong>${esc(navNext.title)}</strong></a></nav><p class="case-end"><a href="#work" class="textlink">Browse all projects</a> · <a href="#contact" class="textlink">Let’s talk about the work ↗</a></p>
 </article>`;
}

// Back/forward returns to where the visitor was; a fresh navigation starts at the top.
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
// A project lives at /work/<id>/; every other view is a #hash on the root page.
function currentRoute(){
 const hash=location.hash.replace(/^#/,'');if(hash)return hash;
 const path=location.pathname;const m=path.match(/\/work\/([^/]+)\/?$/);
 if(m)return 'project/'+decodeURIComponent(m[1]);
 return /\/(index\.html)?$/.test(path)?'home':'notfound';
}
function urlFor(r){
 const m=r.match(/^project\/([^/]+)$/);
 if(m&&PROJECTS.some(p=>p.id===m[1]))return '/work/'+encodeURIComponent(m[1])+'/';
 return '/'+(r&&r!=='home'?'#'+r:'');
}
function routeFromHref(href){
 if(href.startsWith('#'))return href.slice(1)||'home';
 const m=href.match(/^\/?work\/([^/]+)\/?$/);return m?'project/'+decodeURIComponent(m[1]):null;
}
function route(){
 const hash=currentRoute();const [kind,id]=hash.split('/');
 if(kind==='main-content'){q('#main-content').focus();return}
 if(kind==='contact'&&q('.page.is-active')){const footer=q('#contact');footer.focus({preventScroll:true});footer.scrollIntoView({block:'start'});qa('[data-nav]').forEach(a=>a.removeAttribute('aria-current'));q('[data-nav="contact"]').setAttribute('aria-current','location');return}
 const sectionAnchor=['selected-work','perspective','field-notes','experience-chapter','contact'].includes(kind)?kind:null;
 let target=['home','work','about','resume','recommendations','social','brand-details'].includes(kind)?kind:['category','project'].includes(kind)?kind:sectionAnchor?'home':'notfound';
 if((target==='category'&&!CAT[id])||(target==='project'&&!PROJECTS.some(p=>p.id===id)))target='notfound';
 if(target==='project'&&location.pathname+location.hash!==urlFor(hash)){try{history.replaceState(history.state,'',urlFor(hash))}catch(e){}}
 qa('.page').forEach(p=>p.classList.toggle('is-active',p.id==='view-'+target));
 qa('video').forEach(video=>video.pause());
 if(target==='recommendations'&&!q('#v10-all-recommendations article'))v10RenderRecommendations();
 const activeNav=sectionAnchor==='perspective'?'about':sectionAnchor==='field-notes'?'about':sectionAnchor==='experience-chapter'?'resume':sectionAnchor==='selected-work'||['work','category','project','social'].includes(target)
  ?'work':sectionAnchor==='contact'?'contact':target==='resume'?'resume':target==='recommendations'?'recommendations':['about','brand-details'].includes(target)?'about':null;
 qa('[data-nav]').forEach(link=>{
  if(link.dataset.nav===activeNav)link.setAttribute('aria-current',sectionAnchor?'location':'page');
  else link.removeAttribute('aria-current');
 });
 if(target==='category'){const c=CAT[id];const ps=PROJECTS.filter(p=>p.category===id);q('#category-content').innerHTML=`<div class="view-head"><a class="crumb" href="#work">← All work</a><span class="eyebrow" style="display:block;margin-top:21px">${esc(c.n)} / CATEGORY</span><h1>${esc(c.label)}.</h1><p>${esc(c.sub)}. Explore the projects, the creative thinking and the people behind them.</p></div><div class="project-list">${ps.map(p=>projectCard(p)).join('')}</div>`}
 if(target==='project'){const p=PROJECTS.find(p=>p.id===id);q('#project-content').innerHTML=detail(p)}
 const pageTitle=target==='project'?PROJECTS.find(p=>p.id===id)?.title:({work:'Project library',about:'About',resume:'Career & CV',recommendations:'Kind words',social:'The feed edit','brand-details':'Down to the nails',notfound:'Page not found',category:CAT[id]?.label})[target];document.title=pageTitle?pageTitle+' | Tammy Edri':'Tammy Edri | Recruitment & Field Marketing';observeV2();
 if(target==='recommendations'&&id){
  v10RecFilter='All';
  v10RenderRecommendations();
  const card=document.getElementById('recommendation-'+id);
  if(card){
   card.focus({preventScroll:true});
   card.scrollIntoView();
   return;
  }
 }
 const revisit=enterHistoryEntry();
 if(revisit!==null){window.scrollTo({top:revisit,behavior:'instant'});return}
 if(sectionAnchor){
  const section=document.getElementById(sectionAnchor);
  section.focus({preventScroll:true});
  section.scrollIntoView();
 }else{
  window.scrollTo({top:0,behavior:'instant'});
 }
}

// V9 additions: authentic feed screenshots and paired nail / brand references.
let v9NailIndex=5;
function v9UpdateNailPreview(){
 const arr=SITE_DATA.nailPairs||[];if(!arr.length)return;
 v9NailIndex=(v9NailIndex+arr.length)%arr.length;
 const v=arr[v9NailIndex],i=v9NailIndex+1;
 const nail=q('#v9-nail-photo'),brand=q('#v9-nail-brand');
 setPhoto(nail,'nail_'+i);
 setPhoto(brand,'nail_brand_'+i);
 textAt('#v9-nail-label',v.context.toUpperCase());
 textAt('#v9-nail-subtitle',v.title);
 textAt('#v9-nail-count',String(i).padStart(2,'0')+' / '+String(arr.length).padStart(2,'0'));
}
function v9Render(){
 document.querySelectorAll('[data-v9-photo]').forEach(el=>{const k=el.dataset.v9Photo;if(src(k))setPhoto(el,k)});
 const f=SITE_DATA.fields;
 textAt('#v9-social-intro',f.socialIntro||'');
 textAt('#v9-social-studio-text',f.socialStudio||'');
 textAt('#v9-social-neo-text',f.socialNeo||'');
 textAt('#v9-social-personal-text',f.socialPersonal||'');
 textAt('#v9-nails-intro',f.nailsIntro||'');
 const container=q('#v9-nail-gallery');
 if(container){container.innerHTML=(SITE_DATA.nailPairs||[]).map((p,idx)=>{
  const i=idx+1;return `<article class="v9-nail-card"><div class="v9-nail-card-top"><div><strong>${esc(p.title)}</strong><small>${esc(p.context)}</small></div><span class="v9-num">${String(i).padStart(2,'0')} / 06</span></div><div class="v9-nail-card-grid"><figure><img loading="lazy" src="${esc(src('nail_brand_'+i))}"${dims('nail_brand_'+i)} alt="${esc(p.context)} visual reference"><figcaption>THE LOOK / THE INSPIRATION</figcaption></figure><figure><img loading="lazy" src="${esc(src('nail_'+i))}"${dims('nail_'+i)} alt="Matching manicure for ${esc(p.context)}"><figcaption>THE NAILS</figcaption></figure></div><p class="v9-nail-card-note">${esc(p.note)}</p></article>`
 }).join('')}
 v9UpdateNailPreview();
}
document.addEventListener('click',e=>{
 if(e.target.closest('#v9-nail-prev')){v9NailIndex--;v9UpdateNailPreview()}
 if(e.target.closest('#v9-nail-next')){v9NailIndex++;v9UpdateNailPreview()}
});

let v2NailIndex=0;
function renderV2Nails(){const pairs=SITE_DATA.nailPairs||[];if(!pairs.length)return;v2NailIndex=(v2NailIndex+pairs.length)%pairs.length;const p=pairs[v2NailIndex],i=v2NailIndex+1;const look=q('#v2-look'),nail=q('#v2-nails');setPhoto(look,'nail_brand_'+i);look.alt=p.context+' reference';setPhoto(nail,'nail_'+i);nail.alt='Manicure matching '+p.context;textAt('#v2-pair-label',i+' / '+pairs.length+' · '+p.context)}
q('#v2-prev').addEventListener('click',()=>{v2NailIndex--;renderV2Nails()});q('#v2-next').addEventListener('click',()=>{v2NailIndex++;renderV2Nails()});q('#v2-print-cv').addEventListener('click',()=>window.print());
const v2Observer=(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window)?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('v2-in-view');v2Observer.unobserve(entry.target)}})},{threshold:.14}):null;
function observeV2(){if(v2Observer)qa('.proj-image,.v2-personal-grid>article,.case-image,.detail-gallery figure,.v6-cover').forEach(el=>{if(!el.classList.contains('v2-in-view'))v2Observer.observe(el)})}
function refreshSite(){
 renderCopy();
 updateLists();
 v9Render();
 renderV2Nails();
 q('#v10-home-featured').innerHTML=SITE_DATA.recommendations.filter(rec=>rec.featured).slice(0,2).map(v10FeaturedCard).join('');
 route();
}

function v10FeaturedCard(rec){
 return `<article class="v10-featured"><div class="v10-spark" aria-hidden="true">“</div><blockquote>“${esc(rec.quote)}”</blockquote><footer><div><strong>${esc(rec.name)}</strong><span>${esc(rec.role)}</span></div><a class="textlink" href="#recommendations/${encodeURIComponent(rec.id)}">Read more</a></footer></article>`;
}

function v10Card(rec){
 const photo=src(rec.photo);
 const body=rec.text
  ?`<span class="rec-label">LinkedIn recommendation · <time datetime="${esc(rec.date)}">${esc(new Date(rec.date+"T12:00:00").toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}))}</time></span><blockquote class="rec-body">${rec.text.map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}</blockquote>`
  :rec.translation
   ?`<span class="rec-label">English translation${rec.id==='tom'?' of visible text':''}</span><blockquote class="rec-body">${esc(rec.translation)}</blockquote>`
   :`<blockquote class="rec-body">“${esc(rec.quote)}”</blockquote>`;
 const frame=rec.frame?` style="--frame-ratio:${rec.frame.join('/')}"`:'';
 const screenshot=photo
  ?`<details class="rec-original"><summary>View the original ${rec.kind.endsWith('comment')?'comment':'recommendation'} <span aria-hidden="true">+</span></summary><figure class="rec-source"><div class="rec-frame"${frame}><img src="${esc(photo)}"${dims(rec.photo)} loading="lazy" alt="Original LinkedIn ${rec.kind.endsWith('comment')?'comment':'recommendation'} from ${esc(rec.name)}"></div></figure></details>`
  :'';
 return `<article class="v10-rec-card" id="recommendation-${esc(rec.id)}" tabindex="-1"><span class="v10-kicker">${esc(rec.group)} / ${esc(rec.kind)}</span><h3>${esc(rec.name)}</h3><div class="v10-role">${esc(rec.role)}</div>${body}${screenshot}</article>`;
}

function v10RenderRecommendations(){
 const recs=SITE_DATA.recommendations;
 const filters=['All','Leadership','Partners','Colleagues','Community'];
 q('#v10-rec-filters').innerHTML=filters.map(group=>`<button type="button" data-v10-filter="${esc(group)}" aria-pressed="${v10RecFilter===group}">${esc(group)}</button>`).join('');
 const visible=v10RecFilter==='All'?recs:recs.filter(rec=>rec.group===v10RecFilter);
 q('#v10-all-recommendations').innerHTML=visible.map(v10Card).join('');
 textAt('#v10-rec-count',`${visible.length} recommendation${visible.length===1?'':'s'}`);
}

q('#v10-rec-filters').addEventListener('click',event=>{
 const filter=event.target.closest('[data-v10-filter]');
 if(!filter)return;
 v10RecFilter=filter.dataset.v10Filter;
 v10RenderRecommendations();
 q('[data-v10-filter][aria-pressed="true"]').focus();
});
refreshSite();
document.documentElement.classList.remove('is-booting');
function v7UpdateScroll(){
 const bar=q('.v7-reading-progress');const el=document.documentElement;if(bar&&el){const max=el.scrollHeight-el.clientHeight;bar.style.transform='scaleX('+(max>0?Math.max(0,Math.min(1,window.scrollY/max)):0)+')'}
 if(!q('#view-home').classList.contains('is-active')||location.hash==='#contact')return;
 const head=q('.site-head');const threshold=(head?head.getBoundingClientRect().bottom:70)+64;const sections=[['selected-work','work'],['perspective','about'],['field-notes','about'],['experience-chapter','resume']];let active=null;for(const [id,nav] of sections){const item=q('#'+id);if(item&&item.getBoundingClientRect().top<=threshold)active=nav}
 qa('[data-nav]').forEach(a=>{if(a.dataset.nav===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
let v7Frame=false;function v7QueueScroll(){if(v7Frame)return;v7Frame=true;window.requestAnimationFrame(()=>{v7Frame=false;v7UpdateScroll()})}
window.addEventListener('scroll',v7QueueScroll,{passive:true});window.addEventListener('resize',v7QueueScroll,{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest('[data-v7-prev],[data-v7-next]');if(!b)return;const g=b.closest('[data-v7-gallery]'),track=g.querySelector('.v7-gallery-track');const item=track.firstElementChild;if(!item)return;const gap=parseFloat(getComputedStyle(track).columnGap)||0;track.scrollBy({left:(b.hasAttribute('data-v7-prev')?-1:1)*(item.getBoundingClientRect().width+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
document.addEventListener('scroll',e=>{const track=e.target;if(!track.matches?.('.v7-gallery-track'))return;const g=track.closest('[data-v7-gallery]'),item=track.firstElementChild;if(!item)return;const gap=parseFloat(getComputedStyle(track).columnGap)||0;const count=track.children.length;const index=Math.min(count,Math.max(1,Math.round(track.scrollLeft/(item.getBoundingClientRect().width+gap))+1));g.querySelector('[data-v7-count]').textContent=index+' / '+count},true);
function playEditorialReveal(){const stage=q('.v5-stage');if(!stage)return;stage.classList.remove('v5-motion');if(q('#view-home').classList.contains('is-active')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){void stage.offsetWidth;stage.classList.add('v5-motion')}}
playEditorialReveal();
let navQueued=false;
function onNavigate(){if(navQueued)return;navQueued=true;setTimeout(()=>{navQueued=false;route();if(currentRoute()==='home')playEditorialReveal()},0)}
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
