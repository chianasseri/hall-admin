/* hpdf.js — کارت دعوت، تگ میز و گزارش مدیریت (PDF سیاه‌وسفید، مینیمال) — فقط ادمین. نیازمند: hlogo.js, hplan.js, hk.js, qr.js */
const HD=(()=>{
const FONT=HP.FONT,toFa=HP.toFa,MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const dateFa=d=>{const m=/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(HK.fa2en(d||''));return m?toFa(+m[3])+' '+MN[+m[2]-1]+' '+toFa(m[1]):(d||'')};
const mealFa=e=>e.meal==='after'?'پس از شام (پذیرایی)':'شام';
const kindOf=e=>e.kind||'wedding',KN=k=>({wedding:'عروسی',birthday:'تولد',funeral:'ختم'}[k]||'');
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function T(x,s,cx,y,sz,wt,col,maxw){x.font=wt+' '+sz+'px '+FONT;if(maxw){while(sz>14&&x.measureText(s).width>maxw){sz-=2;x.font=wt+' '+sz+'px '+FONT}}x.fillStyle=col||'#000';x.fillText(s,cx,y)}
function wrap(x,s,maxw,sz,wt){x.font=wt+' '+sz+'px '+FONT;const out=[];let cur='';for(const w of String(s).split(/\s+/)){const t=cur?cur+' '+w:w;if(cur&&x.measureText(t).width>maxw){out.push(cur);cur=w}else cur=t}if(cur)out.push(cur);return out}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const INK='#000',G1='#555',G2='#999',G3='#e6e6e6';
function heartPath(x,s){x.beginPath();x.moveTo(0,s*.35);x.bezierCurveTo(-s*1.1,-s*.45,-s*.5,-s*1.15,0,-s*.55);x.bezierCurveTo(s*.5,-s*1.15,s*1.1,-s*.45,0,s*.35);x.closePath()}
function heartAt(x,cx,cy,s,rot,fill,lw){x.save();x.translate(cx,cy);x.rotate(rot||0);heartPath(x,s);if(fill){x.fillStyle=INK;x.fill()}else{x.lineWidth=lw||3;x.strokeStyle=INK;x.stroke()}x.restore()}
/* گوشه‌ی قلب‌های مینیمال: دو خط ظریف و قلب‌های خطی با اندازه‌های کاهشی */
function heartCorner(x,ox,oy,fx,fy,k){x.save();x.translate(ox,oy);x.scale(fx*k,fy*k);x.strokeStyle=INK;x.lineWidth=2;
 x.beginPath();x.moveTo(0,0);x.bezierCurveTo(90,8,160,80,270,104);x.stroke();x.beginPath();x.moveTo(0,0);x.bezierCurveTo(8,90,80,160,104,270);x.stroke();
 [[78,78,46,-.15,1],[150,104,30,.28,0],[212,116,21,.5,0],[262,122,13,.6,1],[62,152,31,-.3,0],[106,206,21,.25,0],[120,258,13,.3,1],[160,168,17,.1,0],[34,34,14,0,0]].forEach(h=>heartAt(x,h[0],h[1],h[2],h[3],h[4],2.6));x.restore()}
function confetti(x,ox,oy,fx,fy,k,nb){x.save();x.translate(ox,oy);x.scale(fx*k,fy*k);x.strokeStyle=INK;x.fillStyle=INK;x.lineWidth=2.5;
 const P=[[40,30,'c'],[90,70,'t'],[150,40,'l'],[210,90,'c'],[60,130,'l'],[130,150,'c'],[250,40,'t'],[30,210,'t'],[110,230,'l'],[190,170,'c'],[270,130,'l'],[70,290,'c'],[170,260,'t']];
 P.forEach(([a,b,t],i)=>{x.save();x.translate(a,b);x.rotate(i*.9);if(t==='c'){x.beginPath();x.arc(0,0,i%2?7:11,0,7);i%3?x.stroke():x.fill()}else if(t==='t'){x.beginPath();x.moveTo(0,-12);x.lineTo(11,9);x.lineTo(-11,9);x.closePath();x.stroke()}else{x.beginPath();x.moveTo(-14,0);x.lineTo(14,0);x.stroke()}x.restore()});
x.restore()}
function balloon(x,cx,cy,r){x.lineWidth=2.5;x.strokeStyle=INK;x.beginPath();x.ellipse(cx,cy,r,r*1.2,0,0,7);x.stroke();x.beginPath();x.moveTo(cx,cy+r*1.2);x.bezierCurveTo(cx-14,cy+r*1.2+40,cx+14,cy+r*1.2+60,cx,cy+r*1.2+110);x.stroke();x.beginPath();x.arc(cx-r*.35,cy-r*.45,4,0,7);x.fillStyle=INK;x.fill()}
function frame(x,W,H,kind){if(kind==='funeral'){x.strokeStyle=INK;x.lineWidth=10;rr(x,30,30,W-60,H-60,4);x.stroke();x.lineWidth=2;rr(x,56,56,W-112,H-112,2);x.stroke();return}
 x.strokeStyle=INK;x.lineWidth=3;rr(x,34,34,W-68,H-68,30);x.stroke();x.lineWidth=1.2;rr(x,50,50,W-100,H-100,22);x.stroke()}
function rule(x,cx,y,w){x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.moveTo(cx-w/2,y);x.lineTo(cx-18,y);x.moveTo(cx+18,y);x.lineTo(cx+w/2,y);x.stroke();x.save();x.translate(cx,y);x.rotate(Math.PI/4);x.fillStyle=INK;x.fillRect(-5,-5,10,10);x.restore()}
function rings(x,cx,cy,r){x.lineWidth=4;x.strokeStyle=INK;x.beginPath();x.arc(cx-r*.55,cy,r,0,7);x.stroke();x.beginPath();x.arc(cx+r*.55,cy,r,0,7);x.stroke()}
function drawQR(x,text,cx,cy,size){const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount(),cell=Math.max(2,Math.floor(size/(n+4))),sz=cell*(n+4),ox=Math.round(cx-sz/2),oy=Math.round(cy-sz/2);
 x.fillStyle='#fff';x.fillRect(ox,oy,sz,sz);x.fillStyle='#000';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(ox+(k+2)*cell,oy+(r+2)*cell,cell,cell);return sz}
const personName=e=>HK.fullName(e.person);
/* ---------- کارت دعوت (۱۰۰۰×۱۵۰۰) ---------- */
async function renderCard(ev,t){const W=1000,H=1500,c=mk(W,H),x=c.getContext('2d'),kind=kindOf(ev);x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
 x.fillStyle='#fff';x.fillRect(0,0,W,H);frame(x,W,H,kind);
 if(kind==='wedding'){heartCorner(x,66,66,1,1,.8);heartCorner(x,W-66,66,-1,1,.8);heartCorner(x,66,H-66,1,-1,.3);heartCorner(x,W-66,H-66,-1,-1,.3)}
 else if(kind==='birthday'){confetti(x,66,66,1,1,.8);confetti(x,W-66,66,-1,1,.8);confetti(x,66,H-66,1,-1,.34);confetti(x,W-66,H-66,-1,-1,.34);balloon(x,104,330,26);balloon(x,W-104,330,26);balloon(x,150,420,20);balloon(x,W-150,420,20)}
 else{x.fillStyle=INK;x.fillRect(W/2-120,84,240,3);x.fillRect(W/2-120,H-87,240,3)}
 drawLogo(x,W/2,112,170,INK);
 let y;
 if(kind==='wedding'){T(x,'به نام خداوند مهر و محبت',W/2,232,30,'normal',G1);T(x,'عروس',W/2,300,26,'normal',G2);T(x,HK.fullName(ev.bride)||'—',W/2,366,80,'bold',INK,760);
  rings(x,W/2,436,24);heartAt(x,W/2-110,436,24,0,1);heartAt(x,W/2+110,436,24,0,1);T(x,'داماد',W/2,500,26,'normal',G2);T(x,HK.fullName(ev.groom)||'—',W/2,566,80,'bold',INK,760);y=632}
 else if(kind==='birthday'){T(x,'جشن تولد',W/2,238,46,'bold',G1);T(x,personName(ev)||'—',W/2,338,92,'bold',INK,640);
  T(x,ev.person&&ev.person.age?toFa(ev.person.age)+' سالگی':'با شادی و صفا',W/2,426,38,'normal',G1);T(x,'شما را با مهر به این جشن دعوت می‌کنیم',W/2,500,30,'normal',G1);y=600}
 else{T(x,'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',W/2,238,38,'normal',G1);T(x,'با نهایت تأسف و اندوه، درگذشت',W/2,310,30,'normal',G1);
  T(x,(ev.person&&ev.person.title||'مرحوم'),W/2,376,34,'normal',G2);T(x,personName(ev)||'—',W/2,458,84,'bold',INK,780);T(x,'را به اطلاع می‌رسانیم و مراسم ختم برگزار می‌شود',W/2,540,28,'normal',G1);y=612}
 rule(x,W/2,y+20,560);
 T(x,'از خانواده‌ی محترم',W/2,y+74,34,'normal',INK);
 x.lineWidth=3;x.strokeStyle=INK;rr(x,110,y+106,780,104,26);x.stroke();T(x,HK.fullName(t.fam),W/2,y+158,60,'bold',INK,720);
 const msg=kind==='wedding'?'دعوت می‌شود تا با حضور گرم خود، جشن پیوند ما را باشکوه‌تر کنند':kind==='birthday'?'دعوت می‌شود تا با حضور خود، شادی این جشن را کامل کنند':'دعوت می‌شود تا با حضور خود، خانواده‌ی داغدار را تسلی دهند';
 wrap(x,msg,700,30,'normal').forEach((l,i)=>T(x,l,W/2,y+256+i*42,30,'normal',INK));
 const y2=y+346;rule(x,W/2,y2,560);
 T(x,dateFa(ev.date),W/2,y2+52,48,'bold',INK,760);T(x,'ساعت '+toFa(ev.start||'')+' تا '+toFa(ev.end||''),W/2,y2+112,38,'normal',INK,760);T(x,'پذیرایی: '+mealFa(ev),W/2,y2+166,34,'normal',G1,760);
 const vip=HP.isVip(t,ev.plan),pill='میز شماره '+toFa(t.n)+'   •   '+toFa(t.guests)+' نفر';
 x.font='bold 38px '+FONT;const pw=Math.min(700,x.measureText(pill).width+90),py=y2+206;x.lineWidth=4;x.strokeStyle=INK;rr(x,W/2-pw/2,py,pw,68,34);x.stroke();T(x,pill,W/2,py+34,38,'bold',INK,pw-50);
 if(vip){x.fillStyle=INK;rr(x,W/2+pw/2+14,py+9,96,50,12);x.fill();x.direction='ltr';T(x,'VIP',W/2+pw/2+62,py+34,30,'bold','#fff');x.direction='rtl'}
 const qy=1392,qs=drawQR(x,t.id+'.'+await HK.sigCard(ev,t.id),W/2,qy,140);x.lineWidth=3;x.strokeStyle=INK;rr(x,W/2-qs/2-8,qy-qs/2-8,qs+16,qs+16,12);x.stroke();
 T(x,'هنگام ورود، بارکد را به',W/2-275,qy-18,24,'normal',G1);T(x,'پذیرنده‌ی تالار نشان دهید',W/2-275,qy+16,24,'normal',G1);x.direction='ltr';T(x,t.id.toUpperCase(),W/2+290,qy,24,'normal',G1);
 return c}
/* ---------- تگ میز: A4، دو عدد در هر برگ، تاشو، سیاه‌وسفید ---------- */
function tagPanel(x,ev,t,vip,sg){const w=1360,h=520;x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
 x.fillStyle='#fff';rr(x,6,6,w-12,h-12,26);x.fill();x.lineWidth=7;x.strokeStyle=INK;x.stroke();x.lineWidth=2;rr(x,22,22,w-44,h-44,18);x.stroke();
 drawLogo(x,150,78,150,INK);
 if(vip){x.fillStyle=INK;rr(x,w-230,48,170,56,14);x.fill();x.direction='ltr';T(x,'VIP',w-145,77,36,'bold','#fff');x.direction='rtl'}
 T(x,'میز شماره',w-560,100,52,'normal',G1);T(x,toFa(t.n),w-560,285,300,'bold',INK);
 if(t.fam)T(x,'خانواده '+HK.fullName(t.fam),w-560,455,40,'bold',INK,640);
 const qs=drawQR(x,'T:'+t.id+'.'+sg,230,300,330);x.lineWidth=3;rr(x,230-qs/2-10,300-qs/2-10,qs+20,qs+20,14);x.stroke();T(x,'بارکد پذیرایی',230,478,28,'normal',G1);
}
async function renderTags(ev,tables){const sgs={};for(const t of tables)sgs[t.id]=await HK.sigTag(ev,t.id);const pages=[],PW=1654,PH=2339,tw=1360,th=1040,gx=(PW-tw)/2;
 for(let i=0;i<tables.length;i+=2){const c=mk(PW,PH),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,PW,PH);
  for(let j=0;j<2&&i+j<tables.length;j++){const t=tables[i+j],oy=110+j*(th+90),vip=HP.isVip(t,ev.plan);x.save();x.translate(gx,oy);
   x.save();x.translate(tw,th/2);x.rotate(Math.PI);tagPanel(x,ev,t,vip,sgs[t.id]);x.restore();x.save();x.translate(0,th/2);tagPanel(x,ev,t,vip,sgs[t.id]);x.restore();
   x.setLineDash([14,10]);x.lineWidth=2;x.strokeStyle=G2;x.beginPath();x.moveTo(-26,th/2);x.lineTo(tw+26,th/2);x.stroke();x.setLineDash([]);
   x.strokeStyle=G2;x.lineWidth=1.5;for(const [a,b] of[[0,0],[tw,0],[0,th],[tw,th]]){x.beginPath();x.moveTo(a-26,b);x.lineTo(a-8,b);x.moveTo(a,b-26);x.lineTo(a,b-8);x.stroke()}x.restore()}
  pages.push(c)}return pages}
/* ---------- گزارش مدیریت ---------- */
function infoRows(ev){const k=kindOf(ev),r=[];
 if(k==='wedding'){r.push(['عروس',HK.fullName(ev.bride)],['داماد',HK.fullName(ev.groom)])}else if(k==='birthday')r.push(['جشن تولد',personName(ev)+(ev.person&&ev.person.age?' ('+toFa(ev.person.age)+' ساله)':'')]);else r.push([(ev.person&&ev.person.title)||'مرحوم',personName(ev)]);
 r.push(['ساعت','از '+toFa(ev.start||'')+' تا '+toFa(ev.end||'')],['پذیرایی',mealFa(ev)],['خدمات پذیرایی',(ev.svc||[]).map(HK.svName).join('، ')||'—']);return r}
const nm=v=>HK.money(v).replace(' تومان','');
function renderMgmt(ev){const PW=1240,PH=1754,pages=[],L=HP.live(ev).sort((a,b)=>a.n-b.n),S=HK.stats(ev),q=HK.quote(ev);const vipN=L.filter(t=>HP.isVip(t,ev.plan)).length;
 const hdr=(x,sub)=>{x.fillStyle='#fff';x.fillRect(0,0,PW,PH);x.fillStyle=INK;x.fillRect(0,0,PW,150);x.direction='rtl';x.textAlign='center';x.textBaseline='middle';drawLogo(x,150,75,150,'#fff');T(x,ev.title||'مراسم',PW/2+60,58,52,'bold','#fff',860);T(x,sub,PW/2+60,112,26,'normal','#ddd',860)};
 let c=mk(PW,PH),x=c.getContext('2d');hdr(x,'گزارش مدیریت تالار • مراسم '+KN(kindOf(ev))+' • '+dateFa(ev.date));
 x.textAlign='right';let y=212;for(const [k,v] of infoRows(ev)){T(x,k+':',PW-70,y,30,'bold',INK);T(x,v,PW-340,y,30,'normal',INK,800);y+=52}
 x.textAlign='center';[['تعداد کل نفرات',toFa(S.guests)],['تعداد خانواده‌ها',toFa(S.fam)],['تعداد میزها',toFa(S.tables)],['میزهای VIP',toFa(vipN)]].forEach((b,i)=>{const bx=70+i*280;x.lineWidth=3;x.strokeStyle=INK;rr(x,bx,y+16,260,116,16);x.stroke();T(x,b[1],bx+130,y+60,52,'bold',INK);T(x,b[0],bx+130,y+110,24,'normal',G1)});
 const p=ev.plan,py=y+160;if(p){const sc=Math.min(1100/p.W,(PH-py-40)/p.H),pc=mk(Math.round(p.W*sc),Math.round(p.H*sc)),px=pc.getContext('2d');px.scale(sc,sc);HP.draw(px,ev,{mono:true});x.drawImage(pc,(PW-pc.width)/2,py)}
 pages.push(c);
 if(q.lines.length){c=mk(PW,PH);x=c.getContext('2d');hdr(x,'برآورد هزینه • '+toFa(q.persons)+' نفر');x.textAlign='center';x.fillStyle=G3;x.fillRect(40,190,PW-80,56);
  [['شرح',PW-420],['مبلغ واحد (تومان)',640],['تعداد',420],['جمع (تومان)',190]].forEach(h=>T(x,h[0],h[1],218,26,'bold',INK));let yy=290;
  for(const l of q.lines){if((yy/58|0)%2){x.fillStyle='#f4f4f4';x.fillRect(40,yy-28,PW-80,56)}x.textAlign='right';T(x,l.n,PW-70,yy,28,'normal',INK,600);x.textAlign='center';T(x,nm(l.unit),640,yy,26,'normal',INK);T(x,l.per?toFa(l.qty)+' نفر':'ثابت',420,yy,26,'normal',G1);T(x,nm(l.total),190,yy,26,'bold',INK);yy+=58}
  x.fillStyle=INK;x.fillRect(40,yy+10,PW-80,4);x.textAlign='right';T(x,'جمع کل',PW-70,yy+64,36,'bold',INK);x.textAlign='center';T(x,HK.money(q.total),PW-620,yy+64,40,'bold',INK);pages.push(c)}
 const per=36;for(let i=0;i<L.length;i+=per){c=mk(PW,PH);x=c.getContext('2d');hdr(x,'فهرست میزها و خانواده‌ها');x.textAlign='center';x.fillStyle=G3;x.fillRect(40,175,PW-80,56);
  [['میز',PW-95],['خانواده',PW-330],['موبایل',PW-620],['نسبت',PW-860],['نفرات',PW-1010],['صندلی',PW-1090],['حضور',PW-1160]].forEach(h=>T(x,h[0],h[1],203,22,'bold',INK));
  let yy=262;for(const t of L.slice(i,i+per)){const vip=HP.isVip(t,ev.plan);if((yy/46|0)%2){x.fillStyle='#f4f4f4';x.fillRect(40,yy-22,PW-80,44)}
   T(x,toFa(t.n)+(vip?' ★':''),PW-95,yy,28,'bold',INK);T(x,HK.fullName(t.fam)||'— خالی —',PW-330,yy,28,'normal',t.fam?INK:G2,280);
   x.direction='ltr';T(x,t.fam&&t.fam.mob||'',PW-620,yy,26,'normal',INK);x.direction='rtl';T(x,t.rel||'',PW-860,yy,26,'normal',G1,220);T(x,t.fam?toFa(t.guests):'',PW-1010,yy,28,'bold',INK);T(x,toFa(t.seats),PW-1090,yy,26,'normal',G1);
   x.strokeStyle=INK;x.lineWidth=2;x.strokeRect(PW-1160-14,yy-14,28,28);yy+=46}
  if(i+per>=L.length)T(x,'جمع کل: '+toFa(S.guests)+' نفر در '+toFa(S.fam)+' خانواده، '+toFa(S.tables)+' میز',PW/2,PH-70,34,'bold',INK);pages.push(c)}
 return pages}
function makePdf(pg,pw){pw=pw||595.28;const enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const push=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length};const N=pg.length,obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n'+body+'\nendobj\n')};
 push('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids['+pg.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']/Count '+N+'>>');
 pg.forEach((p,i)=>{const o=3+i*3,ph=pw*p.h/p.w;
  obj(o,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw.toFixed(2)+' '+ph.toFixed(2)+']/Resources<</XObject<</Im0 '+(o+1)+' 0 R>>>>/Contents '+(o+2)+' 0 R>>');
  offs[o+1]=len;push((o+1)+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+p.w+'/Height '+p.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+p.jpg.length+'>>\nstream\n');push(p.jpg);push('\nendstream\nendobj\n');
  const cs='q '+pw.toFixed(2)+' 0 0 '+ph.toFixed(2)+' 0 0 cm /Im0 Do Q';obj(o+2,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream')});
 const total=2+N*3,xr=len;push('xref\n0 '+(total+1)+'\n0000000000 65535 f \n');for(let i=1;i<=total;i++)push(String(offs[i]).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<</Size '+(total+1)+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
async function pdfFile(canvases,name){const pg=[];for(const c of canvases){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));pg.push({jpg:new Uint8Array(await b.arrayBuffer()),w:c.width,h:c.height,rgb:1})}
 return new File([makePdf(pg.map(p=>p),595.28)],name,{type:'application/pdf'})}
const safe=s=>String(s).replace(/[\\\/:*?"<>|]/g,'').replace(/\s+/g,' ').trim();
const cardName=(ev,t)=>safe('کارت دعوت - '+HK.fullName(t.fam)+' - میز '+t.n)+'.pdf';
async function cardFile(ev,t){return pdfFile([await renderCard(ev,t)],cardName(ev,t))}
function dl(f){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},4000)}
async function share(f){try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:f.name});return true}}catch(e){if(e&&e.name==='AbortError')return true}dl(f);return false}
return{renderCard,renderTags,renderMgmt,pdfFile,cardFile,cardName,dl,share,dateFa,mealFa,safe,makePdf,KN}})();
