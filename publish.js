'use strict';
const repo='israrAhmad2328/israrahmad2328.github.io';
function sourceText(data){return 'window.PROFILE = '+JSON.stringify(data,null,2)+';\n'}
function b64(bytes){
 let bin='';
 for(let i=0;i<bytes.length;i+=16384) bin+=String.fromCharCode(...bytes.subarray(i,i+16384));
 return btoa(bin);
}
async function publish(data,original,token,custom,report){
 const api=async(path,method='GET',body)=>{
 const res=await fetch('https://api.github.com/repos/'+repo+'/'+path,{method,redirect:'error',cache:'no-store',credentials:'omit',headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json',...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});
 if(!res.ok)throw Error(({401:'The token is invalid or expired.',403:'Check Contents write permission, token limits and branch rules.',404:'Check the repository name, main branch, uploaded files and token access.',409:'The branch changed. Back up and reload.',422:'The branch may have changed or be protected. Back up, check GitHub and reload.'})[res.status]||'GitHub response '+res.status+'. Check the latest commit before retrying.');
 return res.json();
 };
 report('Checking the latest version…');
 const head=(await api('git/ref/heads/main')).object.sha;
 const old=await api('contents/profile.js?ref='+head);
 const remote=new TextDecoder().decode(Uint8Array.from(atob(old.content),c=>c.charCodeAt(0)));
 if(remote.trim().replaceAll('\r','')!==sourceText(original).trim())throw Error('A newer or different profile exists on GitHub. Save a backup and reload the latest editor. Reapply your changes before publishing.');
 const base=(await api('git/commits/'+head)).tree.sha;
 const files={'profile.js':sourceText(data),'index.html':makeSite(data)};
 const pdf=data.profile.cvMode==='Automatic'?makePDF(data):data.profile.cvMode==='Upload PDF'?custom:null;
 if(pdf)files[fileName]=pdf;
 report('Preparing the site files…');
 const tree=[];
 for(const [path,content] of Object.entries(files)){
 const blob=await api('git/blobs','POST',{encoding:'base64',content:b64(typeof content==='string'?new TextEncoder().encode(content):content)});
 tree.push({path,mode:'100644',type:'blob',sha:blob.sha});
 }
 const next=await api('git/trees','POST',{base_tree:base,tree});
 if(next.sha===base)throw Error('There are no new changes to publish.');
 const commit=await api('git/commits','POST',{message:'Update academic portfolio and CV',tree:next.sha,parents:[head]});
 report('Updating the main branch…');
 await api('git/refs/heads/main','PATCH',{sha:commit.sha,force:false});
 return commit.sha;
}
