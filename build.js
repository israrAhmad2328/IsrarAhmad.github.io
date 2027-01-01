'use strict';
const accepted=['Published','In production','Accepted'], drafts=['In preparation','Ready for submission'];
const group=w=>accepted.includes(w.status)?0:drafts.includes(w.status)?2:1;
const groups=['Peer-reviewed papers','Submitted, under review and in revision','Working manuscripts'];
const fileName='Israr-Ahmad-CV.pdf';
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const safe=s=>/^(https:\/\/[^\s]+|#[\w-]+|assets\/[\w.-]+)$/i.test(s)?esc(s):'';
const link=(s,t,cls='')=>safe(s)?`<a class="${cls}" href="${safe(s)}">${esc(t)}${s.startsWith('#')?'':' <span aria-hidden="true">↗</span>'}</a>`:'';
function stats(d){let a=d.works.filter(w=>group(w)===0);return [a.length,a.filter(w=>w.first).length,d.works.filter(w=>group(w)===1).length,d.profile.citations,d.profile.hindex]}
function journalSum(d){
 const year=d.profile.jifYear;
 const records=d.works.filter(w=>group(w)===0&&year&&String(w.jifYear)===String(year)&&w.jif!==''&&Number.isFinite(+w.jif)&&+w.jif>=0);
 const total=rows=>(rows.reduce((n,w)=>n+Math.round(Number(w.jif)*10),0)/10).toFixed(1);
 const published=records.filter(w=>w.status==='Published');
 return {year,records,total:total(records),published:total(published),count:published.length};
}
function ccfList(d){return d.works.filter(w=>group(w)===0&&['A','B','C'].includes(w.ccf))}
function highlights(d){
 const j=journalSum(d);
 const links=ccfList(d).map(w=>'<a href="#ref'+d.works.indexOf(w)+'"><strong>CCF '+esc(w.ccf)+'</strong> '+esc(w.venue)+' <span>↘</span></a>').join('');
 return '<div class="highlights">'+links+(d.profile.showJif&&j.records.length?'<a href="#journal-metrics" class="metric-link"><strong>'+j.total+'</strong> '+esc(j.year)+' JIF sum <span>↘</span></a>':'')+'</div>';
}
function breakdown(d){
 const j=journalSum(d);
 if(!d.profile.showJif||!j.records.length)return '';
 return `<details class="audit" id="journal-metrics"><summary>Journal Impact Factors for ${esc(j.year)} <span>${j.total} across ${j.records.length} papers</span></summary>
 <p>The ${j.count} published articles with a recorded ${esc(j.year)} Journal Impact Factor sum to ${j.published}. Including accepted papers and articles in production brings the sum to ${j.total}. Each eligible paper contributes its journal’s value once.</p>
 <p>These figures describe the journals. The sum excludes conference papers, journals without a recorded value and manuscripts under consideration.</p>
 <table><thead><tr><th>Journal and source</th><th>Status</th><th>JIF</th></tr></thead><tbody>${j.records.map(w=>'<tr><td>'+(link(w.jifLink,w.venue)||esc(w.venue))+'</td><td>'+esc(w.status)+'</td><td>'+Number(w.jif).toFixed(1)+'</td></tr>').join('')}</tbody><tfoot><tr><td colspan="2">Sum across eligible papers</td><td>'+j.total+'</td></tr></tfoot></table></details>`;
}
function makeSite(d){
 const p=d.profile, v=stats(d), cv=p.cvMode==='External link'?safe(p.cvUrl):fileName;
 const download=`<a class="btn dark cv" ${cv===fileName?'download':''} href="${cv}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6"/></svg>Download CV</a>`;
 const social=[['researchgate','ResearchGate'],['github','GitHub'],['linkedin','LinkedIn'],['blog','Blog']].map(([k,t])=>link(p[k],t)).join('');
 const mail='mailto:'+esc(p.email);
 const row=r=>`<article class="row"><time>${esc(r.date)}</time><div><h3>${esc(r.title)}</h3>${r.place?'<div class="place">'+esc(r.place)+'</div>':''}${r.detail?'<p>'+esc(r.detail)+'</p>':''}</div></article>`;
 const heading=(id,t)=>`<h2 id="${id}">${t}</h2>`;
 const video=(id,title)=>`<figure><video controls playsinline preload="none" poster="assets/${esc(id)}-poster.webp" aria-label="${esc(title)}" src="https://raw.githubusercontent.com/israrAhmad2328/AOTF/main/portfolio-assets/${esc(id)}.mp4"></video><figcaption>${esc(title)} · ${link('https://github.com/israrAhmad2328/AOTF/blob/main/portfolio-assets/'+id+'.mp4','Video')}</figcaption></figure>`;
 const hardware=()=>`<div class="gallery">${[['taolong-camera-bench','Camera, compute and power'],['taolong-controller-board','Controller and motor drivers'],['taolong-tof-camera','Time-of-flight camera'],['taolong-rov-integration','Inside the underwater robot']].map(([f,t])=>'<figure><a href="assets/'+f+'.webp"><img loading="lazy" src="assets/'+f+'.webp" alt="'+t+'"></a><figcaption>'+t+'</figcaption></figure>').join('')}</div>
 <details class="more" id="engineering"><summary>Development footage and water trial</summary><div class="videos">${video('taolong-development','Development bench')}${video('taolong-dashboard','Live dashboard')}${video('taolong-field-trial','Water trial')}</div></details>`;
 const project=(a,i)=>{
 const hw=a.layout==='Engineering gallery', mm=a.layout==='Multimodal study', change=a.layout==='Change detection', kind=hw?'hardware':mm?'multimodal':change?'urban':'standard';
 const paper=d.works.find(w=>w.doi&&a.url==='https://doi.org/'+w.doi);
 const tag=paper?.ccf&&group(paper)===0?'<a class="venue" href="#ref'+d.works.indexOf(paper)+'">CCF '+esc(paper.ccf)+' / '+esc(paper.venue)+'</a>':'';
 const credit=mm?'Fig. 1, Pandey, Mi, Ahmad et al. (2026), CC BY 4.0':change?'Fig. 8, Ahmad et al. (2025), CC BY 4.0':'';
 const image=safe(a.image);
 const fig=image?`<a class="shot" href="${credit?safe(a.second)||image:image}"><img loading="lazy" ${credit?'data-fallback="assets/'+kind+'.svg"':''} src="${image}" alt="${esc(a.alt)}">${credit?'<span class="credit">'+credit+'</span>':''}</a>`:'';
 return `<article class="project" data-kind="${kind}" id="${hw?'ia-engineering':'project-'+i}"><div class="spread ${image?'':'plain'}">${fig}
 <div class="project-copy"><div class="lineup"><div class="eyebrow">${esc(a.category)}</div>${tag}</div><h3>${esc(a.title)}</h3><p>${esc(a.context)} ${esc(a.action)}</p>
 ${hw?'<p>'+esc(a.result)+' '+esc(a.learning)+'</p>':'<details><summary>Results and lessons</summary><p>'+esc(a.result)+'</p><p>'+esc(a.learning)+'</p></details>'}
 <div class="links">${link(a.url,a.label)}${link(a.second,a.extra)}${a.video?'<button class="watch" data-dialog="demo'+i+'">▷ Watch demo</button><dialog id="demo'+i+'"><form method="dialog"><button aria-label="Close video">Close ×</button></form>'+video(a.video,a.title)+'</dialog>':''}</div></div></div>${hw?hardware():''}</article>`;
 };
 const record=(w,i)=>`<article class="paper" id="ref${i}" data-first="${!!w.first}"><div class="year">${esc(w.year)||String(i+1).padStart(2,'0')}</div><div>
 <h3>${esc(w.title)}</h3><div class="authors">${esc(w.authors).replace(/Israr Ahmad/g,'<strong>Israr Ahmad</strong>')}</div>
 <div class="meta">${esc([w.venue,w.info].filter(Boolean).join(', '))}</div>
 <div class="links">${group(w)===0&&w.ccf?(link(w.ccfLink,'CCF '+w.ccf,'rank')||'<span class="rank">CCF '+esc(w.ccf)+'</span>'):''}${p.showJif&&group(w)===0&&w.jif!==''&&w.jifYear?'<span class="jif">'+esc(w.jifYear)+' JIF '+Number(w.jif).toFixed(1)+'</span>':''}${w.status==='Published'?'':'<span class="tag">'+esc(w.status)+'</span>'}${w.doi?link('https://doi.org/'+w.doi,'DOI '+w.doi):''}${link(w.url,'Open resource')}</div></div></article>`;
 const data=JSON.stringify({'@context':'https://schema.org','@type':'Person',name:p.name,jobTitle:p.role,description:p.bio,email:p.email,sameAs:[p.github,p.linkedin,p.researchgate,p.blog].filter(Boolean)}).replace(/</g,'\\u003c');
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${esc(p.name)} | ${esc(p.role)}</title><meta name="description" content="${esc(p.bio)}"><link rel="icon" href="assets/mark.svg"><link rel="stylesheet" href="style.css"><script type="application/ld+json">${data}</script><script defer src="ui.js"></script></head><body class="portfolio">
 <a class="skip" href="#main">Skip to profile</a><header><div class="wrap bar"><a href="#main" class="brand"><img width="32" height="32" src="assets/mark.svg" alt="">${esc(p.name.replace(/^Dr\. /,''))}</a>
 <nav id="menu"><a href="#projects">Projects</a><a href="#publications">Publications</a><a href="#talks">Talks</a><a href="#background">Background</a><a href="#contact">Contact</a></nav>${download}<button id="toggle" aria-label="Menu" aria-controls="menu" aria-expanded="false">☰</button></div></header>
 <main id="main"><section class="intro"><div class="wrap lead"><div class="identity">${p.availability?'<div class="available"><i></i>'+esc(p.availability)+'</div>':''}<h1>${esc(p.name)}</h1><div class="role">${esc(p.role)}</div></div>
 <div class="portrait"><img width="675" height="1200" fetchpriority="high" src="assets/israr-portrait.webp" alt="${esc(p.name)}"></div>
 <div class="summary">${p.bio.split(/\n+/).filter(Boolean).map(t=>'<p>'+esc(t)+'</p>').join('')}${highlights(d)}<div class="actions"><a class="btn" href="#projects">Explore research <span>↓</span></a><a class="btn outline" href="${mail}">Get in touch <span>↗</span></a></div><div class="links social">${social}</div></div></div></section>
 <section class="wrap numbers" aria-label="Research metrics"><div class="counts">${['Peer-reviewed papers','First-author papers','Under consideration','Citations','h-index'].map((t,i)=>'<div><b>'+esc(v[i])+'</b>'+t+'</div>').join('')}</div><div class="note">${esc(p.source)} citation metrics as of ${esc(p.date)}. Peer-reviewed totals include accepted papers.</div>${breakdown(d)}</section>
 <div class="tint projects-background"><section class="wrap section" id="projects"><span id="ia-research"></span>${heading('research','Research projects')}<div class="projgrid">${d.projects.map(project).join('')}</div>
 <details class="more"><summary>Software and research code</summary><p>I maintain PyTorch implementations for sensing, tracking and drone coordination. An earlier Flask project recommends films by comparing vectors of keywords from movie descriptions.</p><div class="links">${link(p.github,'Research code')}${link('https://github.com/shari45/Movie-Recommender','Movie recommender')}${link('https://aboutprogrammingtrends.blogspot.com/2021/12/building-hollywood-movie-recommender.html','Walkthrough')}</div></details></section></div>
 <section class="wrap section latest"><h2>Latest</h2><div>${d.news.map(a=>'<div class="news"><time>'+esc(a.date)+'</time><div>'+(link(a.url,a.title)||esc(a.title))+'</div></div>').join('')}</div></section>
 <section class="wrap section" id="publications"><h2>Publications and manuscripts</h2>
 <div class="controls"><div class="filters">${['All','Peer-reviewed','Under consideration','Working'].map((n,i)=>'<button aria-pressed="'+(i===0)+'" data-filter="'+(i-1)+'">'+n+' '+(i?d.works.filter(w=>group(w)==i-1).length:d.works.length)+'</button>').join('')}</div>
 <label><input id="first" type="checkbox"> First author</label><input type="search" id="query" aria-label="Search publications" placeholder="Search title, author, venue or CCF"></div>
 <div id="found" aria-live="polite"></div>${groups.map((g,i)=>'<section class="group" id="'+['papers','manuscripts','working'][i]+'"><h3 class="groupname">'+g+'</h3>'+d.works.map((w,j)=>group(w)===i?record(w,j):'').join('')+'</section>').join('')}</section>
 <div class="tint"><section class="wrap section" id="talks"><h2>Talks and posters</h2>${d.talks.map(row).join('')}</section></div>
 <section class="wrap section" id="background"><h2>Education</h2>${d.education.map(row).join('')}
 <h2 class="subhead">Research and experience</h2>${d.experience.map(row).join('')}
 <div class="teach"><div><h3>Teaching and mentoring</h3><p>${esc(p.teaching)}</p>${link('https://www.researchgate.net/lab/MLC-Lab-Javed-Rashid','MLC Lab')}</div><img src="assets/teaching-ai-classroom.webp" loading="lazy" alt="Israr Ahmad teaching an AI class"><img src="assets/teaching-cv-seminar.webp" loading="lazy" alt="Seminar at the University of Okara"></div>
 <details class="more"><summary>Fellowships, awards and grants</summary>${d.awards.map(row).join('')}</details><details class="more"><summary>Academic service, skills and languages</summary>${d.other.map(row).join('')}</details></section></main>
 <footer id="contact"><div class="wrap"><div class="eyebrow">${esc(p.location)}</div><h2>Research inquiries</h2><p>${esc(p.focus)}</p><a class="address" href="${mail}">${esc(p.email)} ↗</a><div class="bottom"><span>© ${esc(p.name)}</span><div class="links">${social}</div>${download}<a href="#main">Back to top ↑</a></div></div></footer></body></html>`;
}
