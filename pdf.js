const widths=[[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 350, 556, 350, 222, 556, 333, 1000, 556, 556, 333, 1000, 667, 333, 1000, 350, 611, 350, 350, 222, 222, 333, 333, 350, 556, 1000, 333, 1000, 500, 333, 944, 350, 500, 667, 278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611, 667, 667, 667, 667, 667, 667, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 556, 556, 556, 556, 556, 556, 556, 584, 611, 556, 556, 556, 556, 500, 556, 500], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 350, 556, 350, 278, 556, 500, 1000, 556, 556, 333, 1000, 667, 333, 1000, 350, 611, 350, 350, 278, 278, 500, 500, 350, 556, 1000, 333, 1000, 556, 333, 944, 350, 500, 667, 278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611, 722, 722, 722, 722, 722, 722, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556, 278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 250, 333, 408, 500, 500, 833, 778, 180, 333, 333, 500, 564, 250, 333, 250, 278, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 278, 278, 564, 564, 564, 444, 921, 722, 667, 667, 722, 611, 556, 722, 722, 333, 389, 722, 611, 889, 722, 722, 556, 722, 667, 556, 611, 722, 722, 944, 722, 722, 611, 333, 278, 333, 469, 500, 333, 444, 500, 444, 500, 444, 333, 500, 500, 278, 278, 500, 278, 778, 500, 500, 500, 500, 333, 389, 278, 500, 500, 722, 500, 500, 444, 480, 200, 480, 541, 350, 500, 350, 333, 500, 444, 1000, 500, 500, 333, 1000, 556, 333, 889, 350, 611, 350, 350, 333, 333, 444, 444, 350, 500, 1000, 333, 980, 389, 333, 722, 350, 444, 722, 250, 333, 500, 500, 500, 500, 200, 500, 333, 760, 276, 500, 564, 333, 760, 333, 400, 564, 300, 300, 333, 500, 453, 250, 333, 300, 310, 500, 750, 750, 750, 444, 722, 722, 722, 722, 722, 722, 889, 667, 611, 611, 611, 611, 333, 333, 333, 333, 722, 722, 722, 722, 722, 722, 722, 564, 722, 722, 722, 722, 722, 722, 556, 500, 444, 444, 444, 444, 444, 444, 667, 444, 444, 444, 444, 444, 278, 278, 278, 278, 500, 500, 500, 500, 500, 500, 500, 564, 500, 500, 500, 500, 500, 500, 500, 500]];
// Small offline PDF writer. Built-in PDF fonts, WinAnsi text and clickable links.
function makePDF(d){
 const j=journalSum(d);
 const listed=ccfList(d).map(w=>'CCF '+w.ccf+'  '+w.venue).join('   |   ');
 const note=d.profile.showJif&&j.records.length?j.year+' JIF sum '+j.total+' across '+j.records.length+' papers':'';
 
 const p=d.profile,v=stats(d), ink='0.06 0.16 0.25', body='0.16 0.23 0.29', teal='0.06 0.25 0.55';
 const pages=[],obj=['','',...['Helvetica','Helvetica-Bold','Times-Roman'].map(s=>'<< /Type /Font /Subtype /Type1 /Encoding /WinAnsiEncoding /BaseFont /'+s+' >>')];
 let page,y,section='';
 function norm(s){
  let t=String(s).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\s+/g,' ').trim();
  if(/[^\x20-\x7e\xa0-\xff]/.test(t))throw Error('Automatic PDF supports Western European text. Change "'+t.match(/[^\x20-\x7e\xa0-\xff]/)[0]+'" or choose a custom PDF.');
  return t;
 }
 const width=(t,f,z)=>[...t].reduce((n,c)=>n+widths[f][c.charCodeAt(0)]*z/1000,0);
 const str=t=>'('+t.replace(/[\\()]/g,c=>'\\'+c)+')';
 function draw(t,x,top,z=10,f=0,col=body,url=''){
  const yy=842-top;
  page.ops+='BT '+col+' rg /F'+f+' '+z+' Tf '+x+' '+yy.toFixed(2)+' Td '+str(t)+' Tj ET\n';
  if(url&&/^(https:\/\/|mailto:)/i.test(url))page.links.push('<< /Type /Annot /Subtype /Link /Rect ['+x+' '+(yy-2)+' '+(x+width(t,f,z))+' '+(yy+z)+'] /Border [0 0 0] /A << /S /URI /URI '+str(encodeURI(url))+' >> >>');
 }
 function line(top){page.ops+='0.78 0.84 0.85 RG 0.6 w 43 '+(842-top)+' m 552 '+(842-top)+' l S\n'}
 function fresh(){
  page={ops:'',links:[]};pages.push(page);y=45;
  if(pages.length>1){draw(norm(p.name),43,35,10,1,ink);draw('CURRICULUM VITAE',462,35,9,1,teal);line(46);y=59}
 }
 function ensure(h){if(y+h>787){fresh();if(section)heading(section+' (continued)',false)}}
 function heading(s,save=true){
  if(save){section=s;if(y+90>787)fresh()}
  y+=19;draw(s,43,y,17,2,teal);y+=9
 }
 function item(lines,gap=7){
  let parts=[];
  for(let [s,z=10,f=0,c=body,url='',step=z*1.25] of lines){
   if(!s)continue;
   let t='',w=0;
   for(let word of norm(s).split(' ')){
    let test=t?t+' '+word:word;
    if(width(test,f,z)>508&&t){parts.push([t,z,f,c,url,step]);t=''}
    for(const ch of (t?' ':'')+word){
     if(width(t+ch,f,z)>508){parts.push([t,z,f,c,url,step]);t=''}
     t+=ch
    }
   }
   if(t)parts.push([t,z,f,c,url,step])
  }
  let h=parts.reduce((n,l)=>n+l[5],0);
  ensure(Math.min(h,637));
  for(const [t,z,f,c,u,k] of parts){ensure(k);y+=k;draw(t,43,y,z,f,c,u)}
  y+=gap;
 }
 function exp(a){item([[a.title+'  |  '+a.date,10.6,1,ink],[a.place,9.7,0,teal],[a.detail,9.8]],4)}
 fresh();draw(norm(p.name),43,63,28,2,ink);draw(norm(p.location),420,61,10,0,teal);y=72;
 item([[p.role,12,1,teal]],5);
 let x=43;
 for(const [label,u] of [[p.email,'mailto:'+p.email],['Homepage','https://israrahmad2328.github.io/'],['GitHub',p.github],['ResearchGate',p.researchgate],['LinkedIn',p.linkedin]]){
 if(!u)continue;draw(norm(label),x,107,10,0,teal,u);x+=width(norm(label),0,10)+19}
 line(118);y=121;
 heading('Research profile');item([[p.bio,9.9],[v[0]+' peer-reviewed papers ('+v[1]+' first-author)   |   '+v[2]+' under consideration   |   '+v[3]+' citations   |   h-index '+v[4],10,1,ink,'',18],[[listed,note].filter(Boolean).join('  |  '),9.5,1,teal,'https://israrahmad2328.github.io/#journal-metrics',14],[p.source+' citation metrics as of '+p.date+'. Totals include accepted papers.',9,0,teal]],3);
 heading('Education');d.education.forEach(exp);
 heading('Research and professional experience');d.experience.forEach(exp);
 item([['COVID-19 travel restrictions delayed my move to Chongqing. I worked in Okara until 2023 and conducted on-campus doctoral research from 2024 to 2026.',9]],0);
 function bibliography(k){
 const records=d.works.filter(w=>group(w)===k);if(!records.length)return;
 heading(k===2&&records.length===1?"Working manuscript":groups[k]);
 for(const w of records){
  const meta=[w.venue,w.info,w.year,...(!k&&w.ccf?['CCF '+w.ccf]:[]),...(!k&&p.showJif&&w.jif!==''&&w.jifYear?[w.jifYear+' JIF '+Number(w.jif).toFixed(1)]:[]),w.status==='Published'?'':w.status].filter(Boolean).join(', ');
  item([[w.title,10.2,1,ink,"",12],[w.authors,9.5,0,body,"",11.3],[meta,9.35,0,teal],[w.doi?'doi:'+w.doi:w.url?'Online resource':'',9,0,teal,w.doi?'https://doi.org/'+w.doi:w.url]],k?(d.works.length>22?6:10):3.8);
 }}
 fresh();bibliography(0);
 if(y>360)fresh();bibliography(1);bibliography(2);
 heading('Research software and open data');
 item([['UAV-OBB  |  Mendeley Data, version 4',10.3,1,ink],['Lead author and curator. The benchmark includes 1,617 images and 46,807 oriented vehicle annotations across six classes in Chongqing and Wuhan.',10],['doi:10.17632/6snrjwcpkh.4',9.5,0,teal,'https://doi.org/10.17632/6snrjwcpkh.4']]);
 item([['PyTorch implementations for autonomous sensing, tracking and multi-UAV coordination',10,0,teal,p.github]]);
 if(y>360)fresh();heading('Talks and posters');d.talks.forEach(exp);
 heading('Fellowships, awards and grants');d.awards.forEach(a=>item([[[a.date,a.title].filter(Boolean).join('  |  '),10]],5));
 if(y>440)fresh();heading('Teaching, service and technical expertise');d.other.forEach(a=>item([[a.title,10.5,1,ink],[a.detail,10]],7));
 if(d.projects.length){heading('Selected projects');d.projects.slice(0,3).forEach(a=>item([[a.title,10,0,teal,'https://israrahmad2328.github.io/#projects']],3))}
 const ids=[];
 for(const [i,q] of pages.entries()){
  page=q;line(801);draw('israrahmad2328.github.io',43,818,9,0,teal,'https://israrahmad2328.github.io/');draw((i+1)+' / '+pages.length,526,818,9,0,body);
  const content=obj.push('<< /Length '+q.ops.length+' >>\nstream\n'+q.ops+'endstream');
  ids.push(obj.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents '+content+' 0 R /Resources << /Font << /F0 3 0 R /F1 4 0 R /F2 5 0 R >> >> /Annots ['+q.links.join(' ')+'] >>')+' 0 R');
 }
 obj[0]='<< /Type /Catalog /Pages 2 0 R >>';obj[1]='<< /Type /Pages /Kids ['+ids.join(' ')+'] /Count '+pages.length+' >>';
 let out='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n',xref='xref\n0 '+(obj.length+1)+'\n0000000000 65535 f \n';
 obj.forEach((o,i)=>{xref+=String(out.length).padStart(10,'0')+' 00000 n \n';out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
 out+=xref+'trailer\n<< /Size '+(obj.length+1)+' /Root 1 0 R >>\nstartxref\n'+out.length+'\n%%EOF\n';
 return Uint8Array.from(out,c=>c.charCodeAt(0));
}
