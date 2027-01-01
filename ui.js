'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const toggle=b=>{$('#menu').classList.toggle('open',b);$('#toggle').setAttribute('aria-expanded',b)};
$('#toggle').onclick=()=>toggle(!$('#menu').classList.contains('open'));
$('#menu').onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let selected=-1;
function filter(){
 const q=$('#query').value.trim().toLowerCase(), first=$('#first').checked;
 let count=0;
 all('.group').forEach((section,i)=>{
   let n=0;
   section.querySelectorAll('.paper').forEach(item=>{
    item.hidden=(selected!==-1&&selected!==i)||(first&&item.dataset.first!=='true')||!item.textContent.toLowerCase().includes(q);
    if(!item.hidden)n++;
   });
   count+=n;section.hidden=!n;
 });
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filter===selected));
 $('#found').textContent=count?((q||first||selected!==-1)?count+' matching record'+(count===1?'':'s'):''):'No matching records. Clear the search or choose a different filter.';
}
all('[data-filter]').forEach(b=>b.onclick=()=>{selected=+b.dataset.filter;filter()});
$('#query').oninput=$('#first').onchange=filter;
all('.watch').forEach(b=>b.onclick=()=>{const d=document.getElementById(b.dataset.dialog);d.showModal();d.querySelector('video').play().catch(()=>{})});
all('dialog').forEach(d=>d.onclose=()=>d.querySelector('video').pause());
function jump(hash){
 if(hash==='#engineering'||hash==='#journal-metrics'){const t=document.getElementById(hash.slice(1));if(t)t.open=true;}
 if(/^#ref[0-9]+$/.test(hash)||['#manuscripts','#working','#papers','#publications'].includes(hash)){
 selected=-1;$('#query').value='';$('#first').checked=false;filter();
 }
}
all('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>jump(a.hash)));filter();jump(location.hash);

all('img[data-fallback]').forEach(img=>{
 const fallback=()=>{
   const note=img.parentNode.querySelector('.credit');
   if(note)note.textContent='Reported result  /  View original figure ↗';
   img.onerror=null; img.src=img.dataset.fallback;img.alt='Study results. Open the original published figure.';
 };
 img.onerror=fallback;
 if(img.complete&&!img.naturalWidth)fallback();
});
