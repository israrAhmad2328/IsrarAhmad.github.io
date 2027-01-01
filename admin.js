'use strict';
const $=s=>document.querySelector(s);
const sections={profile:'Profile, metrics and CV',news:'Latest news',works:'Publications',projects:'Projects',talks:'Talks and posters',education:'Education',experience:'Experience',awards:'Awards and grants',other:'Service and skills'};
const names={layout:'Project layout',jifYear:'Journal Impact Factor year',showJif:'Display journal metrics and sum',ccf:'CCF journal category',ccfLink:'CCF directory URL',jif:'Journal Impact Factor (one decimal)',jifLink:'Journal metrics source URL',role:'Research title',bio:'Introduction',focus:'Future research / contact',teaching:'Teaching and mentoring',source:'Citation source',date:'Date',hindex:'h-index',cvMode:'Download CV button',cvUrl:'External PDF URL',researchgate:'ResearchGate URL',linkedin:'LinkedIn URL',github:'GitHub URL',blog:'Blog URL',first:'I am the first author',info:'Volume, issue and pages',venue:'Journal or conference',doi:'DOI without https://doi.org/',url:'Link (optional)',label:'Link text',extra:'Second link text',second:'Second link URL',image:'Image URL or assets/filename',alt:'Image description',video:'Demo video',place:'Institution or event',detail:'Description'};
const choices={layout:['Standard','Engineering gallery','Multimodal study','Change detection'],ccf:['','A','B','C'],status:[...accepted,'Submitted','Under review','In revision','Second revision','Revised','Decision pending',...drafts],cvMode:['Automatic','Upload PDF','External link'],video:['','hnst-comparison','taolong-field-trial','taolong-development','taolong-dashboard','mahjong-tracking']};
const tips={profile:'Edit citations and h-index together with their date and source. The sum uses the selected year and counts each peer-reviewed journal paper with a matching JIF. Automatic rebuilds the PDF on each publish. Upload PDF keeps your own document until you replace it. External link points the buttons to a hosted PDF.',projects:'Describe the context, your action, the result and what you learned. The first three projects appear in the automatic CV. Images can use a local asset path or an HTTPS address.',works:'Change a status to move an entry between groups. Use Submitted for a new submission. Enter a journal’s CCF category, JIF, year and source where available. Leave an unknown JIF blank. All listed manuscripts will be public.',news:'Add the latest item at the top. Link it to a DOI, a project or an internal section such as #publications.'};
const schemas=Object.fromEntries(Object.keys(sections).filter(k=>k!=='profile').map(k=>[k,Object.keys(PROFILE[k][0]||{})]));
Object.assign(schemas,{works:'title authors venue year info doi status first url ccf ccfLink jif jifYear jifLink'.split(' '),news:['date','title','url'],projects:'category title context action result learning label url extra second image alt video layout'.split(' '),awards:['date','title'],other:['title','detail']});
for(const k of ['experience','education','talks'])schemas[k]=['date','title','place','detail'];
let original=structuredClone(PROFILE),draft=structuredClone(PROFILE),key='profile',custom=null,dirty=false,timer;
function msg(t){clearTimeout(timer);$('#message').textContent=t;timer=setTimeout(()=>$('#message').textContent='',10000)}
function update(){let a=stats(draft);$('#counts').textContent=a[0]+' peer-reviewed   /   '+a[1]+' first-author   /   '+a[2]+' under consideration   /   '+a[3]+' citations   /   h-index '+a[4]+'   /   '+draft.profile.jifYear+' JIF sum '+journalSum(draft).total+(dirty?'   /   Unpublished changes':'')}
function changed(){dirty=true;update()}
function node(tag,par,txt='',cls=''){const a=document.createElement(tag);a.className=cls;a.textContent=txt;par.append(a);return a}
function button(par,txt,fn,cls=''){let b=node('button',par,txt,cls);b.onclick=fn;return b}
function form(parent,record,summary){
 const g=node('div',parent,'','grid');
 for(const field of key==='profile'?Object.keys(PROFILE.profile):schemas[key]){
 const wide=['bio','focus','teaching','context','action','result','learning','authors','title','detail','venue','place'].includes(field);
 const l=node('label',g,key==='profile'&&field==='date'?'Metrics date':names[field]||field[0].toUpperCase()+field.slice(1),wide?'wide':'');
 const el=node(choices[field]?'select':wide?'textarea':'input',l);
 if(choices[field])for(let val of choices[field]){let o=node('option',el,val||(field==='video'?'No video':'Unranked or unspecified'));o.value=val}
 if(['citations','hindex'].includes(field)){el.type='number';el.min=0;el.step=1}
 if(field==='jif'){el.type='number';el.min=0;el.step=0.1} if(key==='profile'&&field==='date')el.type='date';
 if(field==='first'||field==='showJif'){el.type='checkbox';el.checked=record[field]}else el.value=record[field]??'';
 el.oninput=()=>{record[field]=(field==='first'||field==='showJif')?el.checked:el.type==='number'?(el.value===''?'':Number(el.value)):el.value;
 if(field==='title'&&summary)summary.textContent=el.value||'Untitled';
 changed()};
 }
 if(key==='profile'){
 const l=node('label',g,'Replacement PDF, up to 12 MB. Choosing a file switches to Upload PDF.','wide');
 const el=node('input',l);el.type='file';el.accept='application/pdf';const info=node('span',l,custom?'Replacement selected':'');
 el.onchange=async()=>{try{
 const f=el.files[0];if(!f)return;
 if(f.size>12*1024*1024)throw Error('Please choose a PDF smaller than 12 MB.');
 let bytes=new Uint8Array(await f.arrayBuffer());
 if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')throw Error('Please select a PDF.');
 custom=bytes;record.cvMode='Upload PDF';g.querySelector('select').value='Upload PDF';info.textContent=f.name;changed()
 }catch(e){msg(e.message)}};
 }
}
function show(open=-1){
 const a=$('#sections'),c=$('#content');a.replaceChildren();c.replaceChildren();
 for(let [k,t] of Object.entries(sections))button(a,t,()=>{key=k;show();window.scrollTo(0,0)},k===key?'on':'');
 node('h2',c,sections[key]);node('p',c,tips[key]||'Use the arrows to change the display order.');
 if(key==='profile')form(c,draft.profile);
 else{
 const list=draft[key];
 button(c,'+ Add entry',()=>{let r=Object.fromEntries(schemas[key].map(f=>[f,f==='first'?false:f==='status'?'Submitted':f==='layout'?'Standard':'']));list.unshift(r);changed();show(0)},'btn add');
 list.forEach((r,i)=>{
 const block=node('details',c,'','record');block.open=i===open;
 const summary=node('summary',block,r.title||'New entry');
 form(block,r,summary);
 const controls=node('div',block,'','links');
 for(const n of [-1,1])if(list[i+n])button(controls,n===-1?'↑ Move up':'↓ Move down',()=>{[list[i],list[i+n]]=[list[i+n],list[i]];changed();show(i+n)});
 button(controls,'Remove',()=>{if(confirm('Remove this entry from your draft?')){list.splice(i,1);changed();show()}},'del');
 if(block.open)requestAnimationFrame(()=>block.scrollIntoView({block:'nearest'}));
 });
 }
 update()
}
function validate(){
 const p=draft.profile;
 if(!/^\d{4}$/.test(p.jifYear))throw Error('Enter a four-digit year for the JIF sum.');
 if(draft.projects.filter(a=>a.layout==='Engineering gallery').length>1)throw Error('Use the engineering gallery layout on only one project.');
 if(![p.hindex,p.citations].every(x=>Number.isSafeInteger(x)&&x>=0)||!p.date||!p.source.trim())throw Error('Enter nonnegative whole numbers, a source and a metrics date.');
 if(!p.name.trim()||!/^\S+@\S+\.\S+$/.test(p.email))throw Error('Check your name and email address.');
 if(p.cvMode==='External link'&&(!safe(p.cvUrl)||!p.cvUrl.startsWith('https://')))throw Error('Please enter the full HTTPS link for the PDF.');
 if(p.cvMode==='Upload PDF'&&!custom&&original.profile.cvMode!=='Upload PDF')throw Error('Select your replacement PDF first.');
 for(const [k,rows] of Object.entries(draft)){
 for(const [i,r] of (k==='profile'?[rows]:rows).entries()){
 const prefix=sections[k]+' '+(i+1)+': ';
 if(k!=='profile'&&!r.title.trim())throw Error(prefix+'Add a title or remove the empty record.');
 if(k==='works'&&!r.authors.trim())throw Error(prefix+'Add the authors.');
 if(k==='works'&&r.jif!==''&&(!/^\d{4}$/.test(r.jifYear)||!/^\d+(\.\d)?$/.test(String(r.jif))))throw Error(prefix+'Check the JIF and its year.');
 if(r.doi&&!/^10\.\d{4,9}\/\S+$/.test(r.doi))throw Error(prefix+'Enter the DOI starting with 10.');
 for(const f of ['ccfLink','jifLink','url','second','image','researchgate','linkedin','github','blog'])if(r[f]&&!safe(r[f]))throw Error(prefix+'Check '+f+'. Use https://, assets/ or #section.');
 }}
 if(/[\u2013\u2014]/.test(JSON.stringify(draft)))throw Error('Use a hyphen or the word “to” in place of a long dash.');
}
function download(name,content,type){
 let a=node('a',document.body);a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000)
}
function check(fn){return ()=>{try{validate();fn()}catch(e){msg(e.message)}}}
$('#backup').onclick=()=>download('portfolio-backup.json',JSON.stringify(draft,null,2),'application/json');
$('#import').onchange=async e=>{try{
 const incoming=JSON.parse(await e.target.files[0].text());
 if(incoming.profile&&Array.isArray(incoming.works)&&Array.isArray(incoming.projects)){
   incoming.profile={jifYear:'2025',showJif:true,...incoming.profile};
   incoming.works=incoming.works.map(w=>{
    const found=PROFILE.works.find(r=>r.doi&&r.doi===w.doi||r.title===w.title)||{};
    return {ccf:found.ccf||'',ccfLink:found.ccfLink||'',jif:found.jif??'',jifLink:found.jifLink||'',jifYear:found.jifYear||'',...w};
   });
   incoming.projects=incoming.projects.map(r=>({layout:PROFILE.projects.find(a=>a.title===r.title)?.layout||'Standard',...r}));
 }
 if(!Object.keys(sections).every(k=>k==='profile'?Object.keys(PROFILE.profile).every(f=>Object.hasOwn(incoming.profile,f)):Array.isArray(incoming[k])&&incoming[k].every(r=>schemas[k].every(f=>Object.hasOwn(r,f)))))throw Error('Invalid backup format.');
 if(confirm('Replace this draft with the selected backup?')){draft=incoming;custom=null;changed();show()}
 }catch(err){msg(err.message)}e.target.value=''};
$('#source').onclick=check(()=>download('profile.js',sourceText(draft),'text/javascript'));
$('#html').onclick=check(()=>download('index.html',makeSite(draft),'text/html'));
$('#manual').onclick=$('#pdf').onclick=check(()=>{
 if(draft.profile.cvMode==='External link'){window.open(draft.profile.cvUrl,'_blank','noopener');return}
 if(draft.profile.cvMode==='Upload PDF'&&!custom){window.open(fileName,'_blank','noopener');return}
 download(fileName,draft.profile.cvMode==='Automatic'?makePDF(draft):custom,'application/pdf')
});
$('#preview').onclick=check(()=>{const view=structuredClone(draft);
 for(const r of view.projects){if(r.layout==='Multimodal study')r.image='assets/multimodal.svg';if(r.layout==='Change detection')r.image='assets/urban.svg'}
 $('iframe').srcdoc=makeSite(view).replace(/Fig\. [18], [^<]*CC BY 4\.0/g,'Study results / Original figure online').replace('<script defer src="ui.js"></script>','');$('#review').showModal()});
$('#closePreview').onclick=()=>$('#review').close();
$('#auth').onclose=()=>{$('#token').value=''};
$('#cancel').onclick=()=>$('#auth').close();
$('#save').onclick=check(()=>{
 if(location.origin!=='https://israrahmad2328.github.io'||location.pathname!=='/admin.html')return msg('Publish from https://israrahmad2328.github.io/admin.html after the first upload. You can use the manual downloads below.');
 if(window.top!==window.self)return msg('Open the editor in its own tab.');
 if(draft.profile.cvMode==='Automatic')makePDF(draft);
 $('#progress').textContent='';$('#auth').showModal()
});
$('#confirm').onclick=async()=>{
 let token=$('#token').value.trim();$('#token').value='';
 const report=s=>$('#progress').textContent=s;
 if(!token.startsWith('github_pat_'))return report('Use a fine-grained GitHub token.');
 $('#confirm').disabled=$('#cancel').disabled=true;$('#auth').oncancel=e=>e.preventDefault();
 try{
 const sha=await publish(draft,original,token,custom,report);
 original=structuredClone(draft);dirty=false;update();$('#auth').close();msg('Committed '+sha.slice(0,7)+'. GitHub Pages can take up to 10 minutes to update.');
 }catch(e){report(e.message+' Check the commit history before retrying.')}
 finally{token='';$('#confirm').disabled=$('#cancel').disabled=false;$('#auth').oncancel=null}
};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
show();
