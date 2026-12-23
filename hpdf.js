/* hpdf.js — ساخت کارت دعوت، تگ میز و گزارش مدیریت تالار (PDF) — فقط در برنامه‌ی ادمین */
const HD=(()=>{
const FONT=HP.FONT,toFa=HP.toFa,MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const dateFa=d=>{const m=/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(HK.fa2en(d||''));return m?toFa(+m[3])+' '+MN[+m[2]-1]+' '+toFa(m[1]):(d||'')};
const timeFa=t=>toFa(t||'');
const mealFa=e=>e.meal==='after'?'پس از شام (پذیرایی)':'شام';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function T(x,s,cx,y,sz,wt,col,maxw){x.font=wt+' '+sz+'px '+FONT;if(maxw){while(sz>14&&x.measureText(s).width>maxw){sz-=2;x.font=wt+' '+sz+'px '+FONT}}x.fillStyle=col;x.fillText(s,cx,y)}
function wrap(x,s,maxw,sz,wt){x.font=wt+' '+sz+'px '+FONT;const out=[];let cur='';for(const w of String(s).split(/\s+/)){const t=cur?cur+' '+w:w;if(cur&&x.measureText(t).width>maxw){out.push(cur);cur=w}else cur=t}if(cur)out.push(cur);return out}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function gold(x,W,H){const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#a87a12');g.addColorStop(.35,'#f1d98a');g.addColorStop(.6,'#c79a2e');g.addColorStop(1,'#8f6608');return g}
function heart(x,cx,cy,s,col){x.save();x.translate(cx,cy);x.scale(s/30,s/30);x.beginPath();x.moveTo(0,10);x.bezierCurveTo(-34,-14,-14,-38,0,-18);x.bezierCurveTo(14,-38,34,-14,0,10);x.fillStyle=col;x.fill();x.restore()}
function rose(x,cx,cy,r,c1,c2){const g=x.createRadialGradient(cx-r*.2,cy-r*.2,r*.05,cx,cy,r);g.addColorStop(0,c2);g.addColorStop(1,c1);
 x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=g;x.fill();x.strokeStyle='rgba(110,15,45,.5)';x.lineWidth=Math.max(1.5,r*.06);
 for(let i=0;i<5;i++){const rr_=r*(.9-i*.17),a0=i*1.3;x.beginPath();x.arc(cx+Math.cos(a0)*r*.05,cy+Math.sin(a0)*r*.05,rr_,a0,a0+4.2);x.stroke()}
 x.beginPath();for(let t=0;t<9;t+=.25){const rad=r*.04*t,a=t*1.2;const px=cx+Math.cos(a)*rad,py=cy+Math.sin(a)*rad;t?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
function leaf(x,cx,cy,len,ang,col){x.save();x.translate(cx,cy);x.rotate(ang);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(len*.5,-len*.3,len,0);x.quadraticCurveTo(len*.5,len*.3,0,0);x.fillStyle=col;x.fill();
 x.strokeStyle='rgba(0,70,40,.45)';x.lineWidth=1.5;x.beginPath();x.moveTo(0,0);x.lineTo(len*.92,0);x.stroke();x.restore()}
function bud(x,cx,cy,r){x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle='#f7c6d4';x.fill();x.strokeStyle='#d98aa3';x.lineWidth=2;x.stroke()}
/* دسته‌گل گوشه؛ dir: +1 گوشه‌ی چپ بالا / -1 راست (آینه)، vs: +1 بالا / -1 پایین */
function bouquet(x,cx,cy,k,flipX,flipY){x.save();x.translate(cx,cy);x.scale(flipX?-1:1,flipY?-1:1);x.scale(k,k);
 const greens=['#3f7d4f','#2f6b42','#58935f'];
 for(let i=0;i<9;i++){leaf(x,0,0,150+i%3*22,.05+i*.17,greens[i%3])}
 for(let i=0;i<4;i++)leaf(x,10,10,110,1.55+i*.12,greens[(i+1)%3]);
 x.strokeStyle='#c79a2e';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(120,40,200,10,300,70);x.stroke();
 x.beginPath();x.moveTo(0,0);x.bezierCurveTo(30,120,10,200,70,300);x.stroke();
 rose(x,58,50,54,'#c63a63','#f7b9c9');rose(x,138,34,38,'#d8567c','#fbd0dc');rose(x,34,128,40,'#d8567c','#fbd0dc');rose(x,108,110,30,'#e98aa6','#fde6ec');
 bud(x,200,22,11);bud(x,24,206,11);bud(x,168,86,9);bud(x,84,170,9);
 x.restore()}
function frame(x,W,H){x.strokeStyle=gold(x,W,H);x.lineWidth=7;rr(x,30,30,W-60,H-60,34);x.stroke();x.lineWidth=2.5;rr(x,50,50,W-100,H-100,24);x.stroke();
 for(const [a,b] of[[50,50],[W-50,50],[50,H-50],[W-50,H-50]]){x.beginPath();x.arc(a,b,13,0,7);x.fillStyle=gold(x,W,H);x.fill()}}
function divider(x,cx,y,w){x.strokeStyle=gold(x,1000,1500);x.lineWidth=2.5;x.beginPath();x.moveTo(cx-w/2,y);x.lineTo(cx-20,y);x.moveTo(cx+20,y);x.lineTo(cx+w/2,y);x.stroke();
 x.save();x.translate(cx,y);x.rotate(Math.PI/4);x.fillStyle=gold(x,1000,1500);x.fillRect(-6,-6,12,12);x.restore();x.beginPath();x.arc(cx-30,y,3,0,7);x.arc(cx+30,y,3,0,7);x.fill()}
function rings(x,cx,cy,r){x.lineWidth=7;x.strokeStyle=gold(x,1000,1500);x.beginPath();x.arc(cx-r*.55,cy,r,0,7);x.stroke();x.beginPath();x.arc(cx+r*.55,cy,r,0,7);x.stroke();
 x.fillStyle='#fff';x.strokeStyle='#8f6608';x.lineWidth=2;x.save();x.translate(cx,cy-r-4);x.rotate(Math.PI/4);x.fillRect(-7,-7,14,14);x.strokeRect(-7,-7,14,14);x.restore()}
function drawQR(x,text,cx,cy,size){const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount(),cell=Math.max(2,Math.floor(size/(n+4))),sz=cell*(n+4),ox=Math.round(cx-sz/2),oy=Math.round(cy-sz/2);
 x.fillStyle='#fff';x.fillRect(ox,oy,sz,sz);x.fillStyle='#000';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(ox+(k+2)*cell,oy+(r+2)*cell,cell,cell);return sz}

/* ---------- کارت دعوت (۱۰۰۰×۱۵۰۰) ---------- */
async function renderCard(ev,t){const W=1000,H=1500,c=mk(W,H),x=c.getContext('2d');x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
 const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#fffaf2');bg.addColorStop(.55,'#fdf0e6');bg.addColorStop(1,'#f8e4dc');x.fillStyle=bg;x.fillRect(0,0,W,H);
 const gl=x.createRadialGradient(W/2,560,50,W/2,560,620);gl.addColorStop(0,'rgba(255,255,255,.75)');gl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,W,H);
 frame(x,W,H);
 bouquet(x,62,62,1.05,false,false);bouquet(x,W-62,62,1.05,true,false);
 for(const sx of[1,-1]){const bx=sx>0?112:W-112;leaf(x,bx,1418,60,sx>0?-2.6:-.54,'#3f7d4f');leaf(x,bx,1418,52,sx>0?-3.4:.26,'#58935f');rose(x,bx,1412,24,'#c63a63','#f7b9c9');rose(x,bx+sx*40,1428,16,'#d8567c','#fbd0dc');heart(x,bx+sx*84,1425,13,'#e08aa6')}
 const dk='#4a2a1d',rs='#9d2449';
 T(x,'به نام خداوند مهر و محبت',W/2,150,34,'normal','#8f6608');
 T(x,'عروس',W/2,236,28,'normal','#a07a3a');
 T(x,HK.fullName(ev.bride)||'—',W/2,306,88,'bold',rs,760);
 rings(x,W/2,392,26);heart(x,W/2-120,392,26,'#e08aa6');heart(x,W/2+120,392,26,'#e08aa6');
 T(x,'داماد',W/2,470,28,'normal','#a07a3a');
 T(x,HK.fullName(ev.groom)||'—',W/2,540,88,'bold',rs,760);
 divider(x,W/2,616,560);
 T(x,'از خانواده‌ی محترم',W/2,672,36,'normal',dk);
 const fam=HK.fullName(t.fam);x.lineWidth=3;x.strokeStyle=gold(x,W,H);rr(x,110,708,780,108,28);x.fillStyle='rgba(255,255,255,.7)';x.fill();x.stroke();
 T(x,fam,W/2,763,64,'bold','#2b1a12',720);
 const ln=wrap(x,'دعوت می‌شود تا با حضور گرم خود، جشن پیوند ما را باشکوه‌تر کنند',700,32,'normal');
 ln.forEach((l,i)=>T(x,l,W/2,868+i*44,32,'normal',dk));
 divider(x,W/2,962,560);
 T(x,dateFa(ev.date),W/2,1016,50,'bold',dk,760);
 T(x,'ساعت '+timeFa(ev.start)+' تا '+timeFa(ev.end),W/2,1080,40,'normal',dk,760);
 T(x,'پذیرایی: '+mealFa(ev),W/2,1136,38,'normal',rs,760);
 const vip=HP.isVip(t,ev.plan),pill='میز شماره '+toFa(t.n)+(vip?'  ★ ویژه':'')+'   •   '+toFa(t.guests)+' نفر';
 x.font='bold 40px '+FONT;const pw=Math.min(800,x.measureText(pill).width+90);x.fillStyle=gold(x,W,H);rr(x,W/2-pw/2,1176,pw,72,36);x.fill();T(x,pill,W/2,1212,40,'bold','#fff',pw-50);
 const qs=drawQR(x,t.id+'.'+await HK.sigCard(ev,t.id),W/2,1346,150);x.strokeStyle=gold(x,W,H);x.lineWidth=4;rr(x,W/2-qs/2-8,1346-qs/2-8,qs+16,qs+16,16);x.stroke();
 T(x,'هنگام ورود، بارکد را به',W/2-300,1328,24,'normal',dk);T(x,'پذیرنده‌ی تالار نشان دهید',W/2-300,1362,24,'normal',dk);
 x.direction='ltr';T(x,t.id.toUpperCase(),W/2+300,1346,24,'normal','#8f6608');
 return c}
/* ---------- تگ میز (A4، ۴ عدد در هر برگ، تاشو) ---------- */
function tagPanel(x,ev,t,vip,sg){const w=780,h=550;x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
 x.fillStyle='#fffaf2';rr(x,6,6,w-12,h-12,30);x.fill();x.lineWidth=6;x.strokeStyle=gold(x,w,h);x.stroke();x.lineWidth=2;rr(x,20,20,w-40,h-40,22);x.stroke();
 T(x,(HK.fullName(ev.bride)||'')+'  ♥  '+(HK.fullName(ev.groom)||''),w/2,62,30,'bold','#9d2449',w-120);
 T(x,'میز شماره',w-250,128,34,'normal','#8f6608');
 T(x,toFa(t.n),w-250,255,210,'bold','#2b1a12');
 if(vip){x.fillStyle=gold(x,w,h);rr(x,w-340,365,180,54,27);x.fill();T(x,'★ VIP',w-250,392,34,'bold','#fff')}
 if(t.fam)T(x,'خانواده '+HK.fullName(t.fam),w-250,455,32,'bold','#333',420);
 const qs=drawQR(x,'T:'+t.id+'.'+sg,170,262,240);x.lineWidth=3;x.strokeStyle=gold(x,w,h);rr(x,170-qs/2-8,262-qs/2-8,qs+16,qs+16,14);x.stroke();
 T(x,'بارکد پذیرایی',170,430,26,'normal','#555');
 T(x,dateFa(ev.date),w/2,505,26,'normal','#8f6608')}
async function renderTags(ev,tables){const sgs={};for(const t of tables)sgs[t.id]=await HK.sigTag(ev,t.id);const pages=[],PW=1654,PH=2339,tw=780,th=1100,gx=(PW-2*tw)/3,gy=(PH-2*th)/3;
 for(let i=0;i<tables.length;i+=4){const c=mk(PW,PH),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,PW,PH);
  for(let j=0;j<4&&i+j<tables.length;j++){const t=tables[i+j],col=j%2,row=j>>1,ox=gx+col*(tw+gx),oy=gy+row*(th+gy),vip=HP.isVip(t,ev.plan);
   x.save();x.translate(ox,oy);
   x.save();x.translate(tw,th/2);x.rotate(Math.PI);tagPanel(x,ev,t,vip,sgs[t.id]);x.restore();   /* نیمه‌ی بالا وارونه */
   x.save();x.translate(0,th/2);tagPanel(x,ev,t,vip,sgs[t.id]);x.restore();
   x.setLineDash([14,10]);x.lineWidth=2;x.strokeStyle='#999';x.beginPath();x.moveTo(-18,th/2);x.lineTo(tw+18,th/2);x.stroke();x.setLineDash([]);
   x.font='20px '+FONT;x.fillStyle='#999';x.textAlign='left';x.fillText('✂ تا کنید',-16,th/2-14);x.textAlign='center';
   x.strokeStyle='#bbb';x.lineWidth=1.5;for(const [a,b] of[[0,0],[tw,0],[0,th],[tw,th]]){x.beginPath();x.moveTo(a-22,b);x.lineTo(a-6,b);x.moveTo(a,b-22);x.lineTo(a,b-6);x.stroke()}
   x.restore()}
  pages.push(c)}return pages}
/* ---------- گزارش مدیریت تالار ---------- */
function renderMgmt(ev){const PW=1240,PH=1754,pages=[],L=HP.live(ev).sort((a,b)=>a.n-b.n),S=HK.stats(ev);
 let guests=S.guests;const vipN=L.filter(t=>HP.isVip(t,ev.plan)).length;
 const hdr=(x,sub)=>{x.fillStyle='#fffaf2';x.fillRect(0,0,PW,PH);const g=x.createLinearGradient(0,0,PW,0);g.addColorStop(0,'#9d2449');g.addColorStop(1,'#c9496f');x.fillStyle=g;x.fillRect(0,0,PW,150);
  x.direction='rtl';x.textAlign='center';x.textBaseline='middle';T(x,ev.title||'مراسم',PW/2,62,54,'bold','#fff',1000);T(x,sub,PW/2,114,28,'normal','#ffe3ec',1000)};
 /* صفحه‌ی ۱ */
 let c=mk(PW,PH),x=c.getContext('2d');hdr(x,'گزارش مدیریت تالار • '+dateFa(ev.date));
 const info=[['عروس',HK.fullName(ev.bride)],['داماد',HK.fullName(ev.groom)],['ساعت','از '+timeFa(ev.start)+' تا '+timeFa(ev.end)],['پذیرایی',mealFa(ev)],['خدمات پذیرایی',(ev.svc||[]).map(HK.svName).join('، ')||'—']];
 x.textAlign='right';let y=210;for(const [k,v] of info){T(x,k+':',PW-70,y,32,'bold','#8f6608');T(x,v,PW-340,y,32,'normal','#222',800);y+=54}
 x.textAlign='center';const boxes=[['تعداد کل نفرات',toFa(guests)],['تعداد خانواده‌ها',toFa(S.fam)],['تعداد میزها',toFa(S.tables)],['میزهای VIP',toFa(vipN)]];
 boxes.forEach((b,i)=>{const bx=70+i*280;x.fillStyle='#fff';rr(x,bx,490,260,120,20);x.fill();x.lineWidth=3;x.strokeStyle=gold(x,PW,PH);x.stroke();T(x,b[1],bx+130,533,54,'bold','#9d2449');T(x,b[0],bx+130,584,24,'normal','#555')});
 const p=ev.plan;if(p){const sc=Math.min(1100/p.W,1060/p.H),pc=mk(Math.round(p.W*sc),Math.round(p.H*sc)),px=pc.getContext('2d');px.scale(sc,sc);HP.draw(px,ev,{});x.drawImage(pc,(PW-pc.width)/2,650)}
 pages.push(c);
 /* فهرست میزها */
 const per=36;for(let i=0;i<L.length;i+=per){c=mk(PW,PH);x=c.getContext('2d');hdr(x,'فهرست میزها و خانواده‌ها • صفحه '+toFa(pages.length+1-0));
  const cols=[['شماره',PW-70],['',0],['خانواده',PW-170],['موبایل',PW-520],['نسبت',PW-760],['نفرات',PW-960],['صندلی',PW-1050],['حضور',PW-1135]];
  x.fillStyle='#f3e3c4';x.fillRect(40,175,PW-80,56);x.textAlign='center';
  [['میز',PW-95,70],['خانواده',PW-330,300],['موبایل',PW-620,230],['نسبت',PW-860,230],['نفرات',PW-1010,90],['صندلی',PW-1095,70],['حضور',PW-1160,70]].forEach(h=>T(x,h[0],h[1],203,22,'bold','#5a3d0a'));
  let yy=262;for(const t of L.slice(i,i+per)){const vip=HP.isVip(t,ev.plan);if((yy/46|0)%2){x.fillStyle='#fbf3e6';x.fillRect(40,yy-22,PW-80,44)}
   T(x,toFa(t.n)+(vip?' ★':''),PW-95,yy,28,'bold',vip?'#a86d00':'#222');
   T(x,HK.fullName(t.fam)||'— خالی —',PW-330,yy,28,'normal',t.fam?'#222':'#aaa',280);
   x.direction='ltr';T(x,t.fam&&t.fam.mob||'',PW-620,yy,26,'normal','#222');x.direction='rtl';
   T(x,t.rel||'',PW-860,yy,26,'normal','#333',220);T(x,t.fam?toFa(t.guests):'',PW-1010,yy,28,'bold','#222');T(x,toFa(t.seats),PW-1095,yy,26,'normal','#555');
   x.strokeStyle='#888';x.lineWidth=2;x.strokeRect(PW-1160-14,yy-14,28,28);yy+=46}
  if(i+per>=L.length){T(x,'جمع کل: '+toFa(guests)+' نفر در '+toFa(S.fam)+' خانواده، '+toFa(S.tables)+' میز',PW/2,PH-70,34,'bold','#9d2449')}
  pages.push(c)}
 return pages}
/* ---------- PDF چندصفحه‌ای ---------- */
function makePdf(pg,pw){pw=pw||595.28;const enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const push=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length};const N=pg.length,obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n'+body+'\nendobj\n')};
 push('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids['+pg.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']/Count '+N+'>>');
 pg.forEach((p,i)=>{const o=3+i*3,ph=pw*p.h/p.w;
  obj(o,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw.toFixed(2)+' '+ph.toFixed(2)+']/Resources<</XObject<</Im0 '+(o+1)+' 0 R>>>>/Contents '+(o+2)+' 0 R>>');
  offs[o+1]=len;push((o+1)+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+p.w+'/Height '+p.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+p.jpg.length+'>>\nstream\n');push(p.jpg);push('\nendstream\nendobj\n');
  const cs='q '+pw.toFixed(2)+' 0 0 '+ph.toFixed(2)+' 0 0 cm /Im0 Do Q';obj(o+2,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream')});
 const total=2+N*3,xr=len;push('xref\n0 '+(total+1)+'\n0000000000 65535 f \n');for(let i=1;i<=total;i++)push(String(offs[i]).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<</Size '+(total+1)+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
async function pdfFile(canvases,name,q){const pg=[];for(const c of canvases){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',q||.9));pg.push({jpg:new Uint8Array(await b.arrayBuffer()),w:c.width,h:c.height})}
 return new File([makePdf(pg)],name,{type:'application/pdf'})}
const safe=s=>String(s).replace(/[\\\/:*?"<>|]/g,'').replace(/\s+/g,' ').trim();
const cardName=(ev,t)=>safe('کارت دعوت - '+HK.fullName(t.fam)+' - میز '+t.n)+'.pdf';
async function cardFile(ev,t){return pdfFile([await renderCard(ev,t)],cardName(ev,t),.93)}
function dl(f){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},4000)}
async function share(f){try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:f.name});return true}}catch(e){if(e&&e.name==='AbortError')return true}dl(f);return false}
return{renderCard,renderTags,renderMgmt,pdfFile,cardFile,cardName,dl,share,dateFa,mealFa,safe,makePdf}})();
