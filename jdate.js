/* انتخاب‌گر تاریخ شمسی (سال / ماه فارسی / روز) */
const JD=(()=>{
const MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const fa=s=>String(s).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const en=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const leap=y=>[1,5,9,13,17,22,26,30].includes(y%33);
const dim=(y,m)=>m<=6?31:m<=11?30:(leap(y)?30:29);
function g2j(gy,gm,gd){const gdm=[0,31,59,90,120,151,181,212,243,273,304,334];let jy=gy<=1600?0:979;gy-=gy<=1600?621:1600;
 const gy2=gm>2?gy+1:gy;let days=365*gy+Math.floor((gy2+3)/4)-Math.floor((gy2+99)/100)+Math.floor((gy2+399)/400)-80+gd+gdm[gm-1];
 jy+=33*Math.floor(days/12053);days%=12053;jy+=4*Math.floor(days/1461);days%=1461;
 if(days>365){jy+=Math.floor((days-1)/365);days=(days-1)%365}
 const jm=days<186?1+Math.floor(days/31):7+Math.floor((days-186)/30),jd=1+(days<186?days%31:(days-186)%30);return[jy,jm,jd]}
const today=()=>{const d=new Date();return g2j(d.getFullYear(),d.getMonth()+1,d.getDate())};
const pad=n=>String(n).padStart(2,'0');
function fillDays(el,y,m,d){const s=el.querySelector('.jd-d'),n=dim(y,m);let h='';for(let i=1;i<=n;i++)h+='<option value="'+i+'">'+fa(i)+'</option>';s.innerHTML=h;s.value=Math.min(d,n)}
function mount(id,val){const el=document.getElementById(id);if(!el)return;const t=today();let y=t[0],m=t[1],d=t[2];
 const p=/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(en(val||''));if(p){y=+p[1];m=+p[2];d=+p[3]}
 let yh='';for(let i=Math.min(y,t[0])-1;i<=Math.max(y,t[0])+5;i++)yh+='<option value="'+i+'">'+fa(i)+'</option>';
 el.innerHTML='<select class="jd-d"></select><select class="jd-m">'+MN.map((n,i)=>'<option value="'+(i+1)+'">'+n+'</option>').join('')+'</select><select class="jd-y">'+yh+'</select>';
 el.querySelector('.jd-y').value=y;el.querySelector('.jd-m').value=m;fillDays(el,y,m,d);
 el.onchange=e=>{if(e.target.classList.contains('jd-d'))return;fillDays(el,+el.querySelector('.jd-y').value,+el.querySelector('.jd-m').value,+el.querySelector('.jd-d').value)}}
function get(id){const el=document.getElementById(id);if(!el)return'';const v=c=>+el.querySelector(c).value;return v('.jd-y')+'/'+pad(v('.jd-m'))+'/'+pad(v('.jd-d'))}
return{mount,set:mount,get,g2j,dim,leap,MN,today}})();
if(typeof module!=='undefined')module.exports=JD;
