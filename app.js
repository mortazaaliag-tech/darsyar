const paths={
 book:'<path d="M3 5c3-1 6-1 9 2 3-3 6-3 9-2v14c-3-1-6-1-9 2-3-3-6-3-9-2z"/><path d="M12 7v14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/>',
 list:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m7 9 1.5 1.5L11 8m2 2h4m-10 6 1.5 1.5L11 15m2 2h4"/>',
 timer:'<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 0v4m6 2 2-2m-8 5v4l3 2"/>',
 chart:'<path d="M4 20h17M7 16v-5m5 5V5m5 11V9"/>',
 settings:'<path d="M10 3h4l.7 2.5 2 .9 2.3-1 2 3.4-1.8 1.8v2.8l1.8 1.8-2 3.4-2.3-1-2 .9L14 21h-4l-.7-2.5-2-.9-2.3 1-2-3.4 1.8-1.8v-2.8L3 8.8l2-3.4 2.3 1 2-.9z"/><circle cx="12" cy="12" r="3"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-9 12c1 2 5 2 6 0"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12 4 4L19 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 flame:'<path d="M12 22c-5 0-8-3-8-7 0-3 2-6 5-8 0 3 1 4 2 5 2-3 3-6 2-10 5 4 8 8 8 13 0 4-4 7-9 7z"/><path d="M12 21c-3 0-4-2-4-4s2-4 4-5c0 3 4 3 4 6 0 2-2 3-4 3z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 spark:'<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',
 arrow:'<path d="m14 6-6 6 6 6"/>',play:'<path d="m8 5 12 7-12 7z"/>',pause:'<path d="M8 5v14m8-14v14"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 math:'<path d="M18 5H7l7 7-7 7h11"/>',science:'<path d="M9 3h6m-5 0v7l-6 9c-1 2 1 2 3 2h10c2 0 4 0 3-2l-6-9V3M7 15h10"/>',
 language:'<path d="M3 5h12M9 3v2m4 0c-1 6-5 10-10 12m2-9c2 4 5 7 9 9m1 4 4-11 4 11m-6-4h5"/>',
 edit:'<path d="m4 20 4-1L20 7l-3-3L5 16zM15 6l3 3"/>',
 moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>'
};
const icon=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(paths[n]||paths.book)+'</svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fa=n=>Number(n).toLocaleString('fa-IR');
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const dateOf=s=>new Date(s+'T12:00:00');
const shift=(s,n)=>{let d=dateOf(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date());
const fmt=(s,opts={day:'numeric',month:'long'})=>new Intl.DateTimeFormat('fa-IR-u-ca-persian',opts).format(dateOf(s));
const digits=s=>String(s).replace(/[0-9]/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x]);
const months=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const persianParts=new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});
function parts(s){let p=Object.fromEntries(persianParts.formatToParts(dateOf(s)).map(x=>[x.type,x.value]));return {y:Number(p.year),m:Number(p.month),d:Number(p.day)}}
const yearMaps=new Map();
function yearMap(y){if(yearMaps.has(y))return yearMaps.get(y);
 let map=new Map(),start=iso(new Date(y+621,2,15));
 for(let i=0;i<380;i++){let s=shift(start,i),p=parts(s);if(p.y===y)map.set(p.m+'-'+p.d,s)}
 yearMaps.set(y,map);return map;
}
function datePicker(name,s){let p=parts(s),current=parts(today()).y;
 let years=Array.from({length:13},(_,i)=>current-6+i);if(!years.includes(p.y))years.push(p.y);years.sort((a,b)=>a-b);
 let opt=(v,l,sel)=>`<option value="${v}" ${sel?'selected':''}>${l}</option>`;
 let days=p.m<=6?31:p.m<=11?30:yearMap(p.y).has('12-30')?30:29;
 return `<div class="jalali-picker" onchange="updateDatePicker(this)"><select aria-label="روز شمسی" data-part="d">${Array.from({length:days},(_,i)=>opt(i+1,fa(i+1),i+1===p.d)).join('')}</select>
 <select aria-label="ماه شمسی" data-part="m">${months.map((m,i)=>opt(i+1,m,i+1===p.m)).join('')}</select>
 <select aria-label="سال شمسی" data-part="y">${years.map(y=>opt(y,digits(y),y===p.y)).join('')}</select><input type="hidden" name="${name}" value="${s}"></div>`;
}
function updateDatePicker(el){let y=Number(el.querySelector('[data-part=y]').value),m=Number(el.querySelector('[data-part=m]').value),day=el.querySelector('[data-part=d]'),d=Number(day.value),map=yearMap(y);
 let max=m<=6?31:m<=11?30:map.has('12-30')?30:29;d=Math.min(d,max);
 day.innerHTML=Array.from({length:max},(_,i)=>`<option value="${i+1}" ${i+1===d?'selected':''}>${fa(i+1)}</option>`).join('');
 el.querySelector('input').value=map.get(m+'-'+d)||'';
}
function timePicker(name,t){let [h,m]=t.split(':').map(Number),opt=(v,s)=>`<option value="${v}" ${v===s?'selected':''}>${digits(String(v).padStart(2,'0'))}</option>`;
 return `<div class="time-picker" onchange="updateTimePicker(this)"><select aria-label="ساعت" data-hour>${Array.from({length:24},(_,i)=>opt(i,h)).join('')}</select><span>‌:‌</span><select aria-label="دقیقه" data-minute>${Array.from({length:60},(_,i)=>opt(i,m)).join('')}</select><input type="hidden" name="${name}" value="${t}"></div>`;
}
function updateTimePicker(el){el.querySelector('input').value=String(el.querySelector('[data-hour]').value).padStart(2,'0')+':'+String(el.querySelector('[data-minute]').value).padStart(2,'0')}
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const subjects=[
 {name:'ریاضی',color:'lav',icon:'math'}, {name:'شیمی',color:'mint',icon:'science'},
 {name:'زبان انگلیسی',color:'peach',icon:'language'}, {name:'فیزیک',color:'blue',icon:'science'},
 {name:'ادبیات',color:'rose',icon:'book'}
];
const subjectInfo=n=>subjects.find(s=>s.name===n)||{name:n,color:'lav',icon:'book'};
function seed(){
 let d=today();
 return {name:'دانش‌آموز',dark:false,reminders:false,sample:true,subjects:[],sessions:[
  {id:uid(),subject:'ریاضی',title:'مرور مشتق و حل تمرین',date:d,time:'09:00',minutes:60,done:true,level:'سخت'},
  {id:uid(),subject:'شیمی',title:'فصل دوم شیمی',date:d,time:'11:00',minutes:45,done:false,level:'متوسط'},
  {id:uid(),subject:'زبان انگلیسی',title:'مرور واژگان',date:d,time:'16:00',minutes:30,done:false,level:'آسان'}
 ],tasks:[{id:uid(),title:'حل تمرین‌های فصل مشتق',date:d,done:false},{id:uid(),title:'مرور جزوه شیمی',date:shift(d,1),done:false}],
 logs:[{date:d,subject:'ریاضی',minutes:60},...Array.from({length:5},(_,i)=>({date:shift(d,-i-1),subject:subjects[i%3].name,minutes:[85,110,65,100,75][i]}))]};
}
const KEY='darsyar-data-v1';
const SYNC_KEY='darsyar-sync-v1';
let syncState;try{syncState=JSON.parse(localStorage.getItem(SYNC_KEY))||{token:'',revision:0,dirty:false}}catch{syncState={token:'',revision:0,dirty:false}}
let syncTimeout=0,syncBusy=false,syncStatus='';
let data;try{data=JSON.parse(localStorage.getItem(KEY))||seed()}catch{data=seed()}
if(Array.isArray(data.subjects))for(const s of data.subjects)if(s&&typeof s.name==='string'&&!subjects.some(x=>x.name===s.name))subjects.push({name:s.name,color:'blue',icon:'book'});
for(const item of [...(data.sessions||[]),...(data.logs||[])])if(item.subject&&!subjects.some(s=>s.name===item.subject))subjects.push({name:item.subject,color:'blue',icon:'book'});
function save(markDirty=true){try{localStorage.setItem(KEY,JSON.stringify(data))}catch{toast('ذخیره‌سازی مرورگر در دسترس نیست')}
 if(markDirty&&syncState.token){syncState.dirty=true;storeSyncState();queueSync()}}
save(false);
let page='dashboard',view='week',anchor=today(),reportView='week',sidebarOpen=false;
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
window.addEventListener('appinstalled',()=>{installPrompt=null;toast('درس‌یار نصب شد')});
const defaultFocusDurations={study:25,short:5,long:15};
function focusDuration(mode){let n=Number(data.focusDurations?.[mode]);return Number.isInteger(n)&&n>=1&&n<=180?n:defaultFocusDurations[mode]}
let timer={mode:'study',duration:focusDuration('study'),remaining:focusDuration('study')*60,end:0,running:false,recorded:false,subject:'ریاضی'};
const nav=[['dashboard','grid','داشبورد'],['planner','calendar','برنامه درسی'],['tasks','list','وظایف و تکالیف'],['focus','timer','تایمر تمرکز'],['reports','chart','گزارش پیشرفت']];
const labels=Object.fromEntries([...nav,['settings','settings','تنظیمات']].map(x=>[x[0],x[2]]));
const art=`<svg viewBox="0 0 330 235" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<defs>
 <linearGradient id="cover" x2="1" y2="1"><stop stop-color="#b8a6ff"/><stop offset="1" stop-color="#7658d9"/></linearGradient>
 <linearGradient id="pages" x2="0" y2="1"><stop stop-color="#fff8e5"/><stop offset="1" stop-color="#d8c9f3"/></linearGradient>
 <linearGradient id="paper" x2=".9" y2="1"><stop stop-color="#fff9e7"/><stop offset="1" stop-color="#e4d8ff"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#b69cff" stop-opacity=".6"/><stop offset="1" stop-color="#a58bff" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="160" cy="119" rx="158" ry="110" fill="url(#glow)"/>
<g fill="none" stroke="#d5c6ff" opacity=".38"><ellipse cx="163" cy="121" rx="142" ry="62" transform="rotate(-19 163 121)"/><ellipse cx="163" cy="121" rx="122" ry="82" transform="rotate(24 163 121)"/></g>
<ellipse cx="164" cy="202" rx="105" ry="14" fill="#2e216d" opacity=".27"/>
<g stroke-linejoin="round">
 <path d="m64 162 111-27 91 28-111 34z" fill="#6042bc"/>
 <path d="m64 162 91 29 111-31v15l-110 32-92-31z" fill="#483197"/>
 <path d="m69 164 87 28 105-30v10l-105 31-87-29z" fill="url(#pages)"/>
 <path d="m74 170 82 26 100-29m-182 7 82 26 100-29" fill="none" stroke="#b7a7d9" stroke-width="1.2"/>
 <path d="m71 146 103-28 84 24-105 35z" fill="#f4b966"/>
 <path d="m71 146 82 28 105-32v14l-105 33-82-28z" fill="#db864e"/>
 <path d="m76 148 77 27 100-30v8l-100 31-77-26z" fill="url(#pages)"/>
 <path d="m77 153 76 26 99-30" fill="none" stroke="#c8a6bd"/>
 <path d="M54 101q47-21 102 8 40-36 103-33l8 57q-55-1-108 29-50-21-100-15z" fill="#5237aa"/>
 <path d="M57 96q48-18 99 11 43-38 99-35l8 55q-55 1-105 29-48-23-98-15z" fill="url(#cover)"/>
 <path d="M62 92q47-15 94 16 40-39 94-39l9 52q-52 1-102 30-46-25-94-16z" fill="url(#paper)"/>
 <path d="M63 87q48-11 93 21 41-38 92-43l8 50q-52 3-100 32-44-26-92-18z" fill="#fff5df"/>
 <path d="M65 83q48-10 91 25 40-38 89-46l9 48q-53 5-98 36-42-29-91-22z" fill="url(#paper)"/>
 <path d="M156 108v37" stroke="#baa5df" stroke-width="2"/>
 <g fill="none" stroke="#c0addc" stroke-width="2" stroke-linecap="round" opacity=".8">
 <path d="M78 94q34-4 65 18m-64-11q33-3 64 17m-63-10q32-2 61 15m-60-9q29-1 52 12"/>
 <path d="M170 109q33-28 67-34m-66 41q31-26 67-33m-67 39q32-24 68-32m-68 39q32-23 69-31"/>
 </g>
 <path d="m217 69 7 27 5-7 7 3-7-28z" fill="#83dcc1"/>
</g>
<g fill="#ffe1a1"><path d="m58 54 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="m268 38 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><circle cx="93" cy="40" r="2.5"/><circle cx="281" cy="104" r="2.5"/></g>
<g transform="translate(96 57) rotate(-24)"><rect x="0" y="0" width="73" height="9" rx="3" fill="#ffd185"/><path d="m73 0 11 4.5L73 9z" fill="#f3dfbc"/><path d="m81 3 3 1.5-3 1.5z" fill="#503b80"/><rect x="1" width="9" height="9" rx="2" fill="#f49ab3"/><path d="M13 3h57" stroke="#e7a54f" stroke-width="2"/></g>
</svg>`;
function toast(msg){let el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2600)}
function btn(label,ic,action,cls='primary'){return '<button class="btn '+cls+'" onclick="'+action+'">'+(ic?icon(ic):'')+label+'</button>'}
function navigate(p){page=p;sidebarOpen=false;closeModal();render();window.scrollTo(0,0)}
function toggleMenu(){sidebarOpen=!sidebarOpen;document.querySelector('.sidebar').classList.toggle('open',sidebarOpen)}
function shell(body){
 return `<div class="shell"><aside class="sidebar ${sidebarOpen?'open':''}">
 <div class="brand"><div class="brand-mark">${icon('book')}</div><div><div class="brand-name">درس‌یار</div><div class="brand-caption">همراه برنامه‌ریزی مطالعه</div></div></div>
 <div class="nav-label">فضای مطالعه</div><nav class="nav">${nav.map(([id,ic,l])=>`<button class="${page===id?'active':''}" onclick="navigate('${id}')">${icon(ic)}${l}</button>`).join('')}</nav>
 <div class="side-bottom"><div class="side-note">${icon('award')}<strong>نشان استمرار</strong>${streak()>=3?'نشان سه روز مطالعه را کسب کردی.':'با ۳ روز مطالعه پیاپی نشان بگیر.'}</div><div class="divider"></div><button class="${page==='settings'?'active':''}" onclick="navigate('settings')">${icon('settings')}تنظیمات</button></div>
 </aside><main class="main"><header class="topbar">
 <button class="icon-btn menu-toggle" onclick="toggleMenu()" aria-label="فهرست">${icon('menu')}</button>
 <div class="crumb"><span class="crumb-home">فضای مطالعه</span>${icon('arrow')}<strong>${labels[page]}</strong></div>
 <div class="top-actions"><button class="icon-btn" onclick="showReminders()" aria-label="یادآوری‌ها">${icon('bell')}${upcoming().length?'<i class="dot"></i>':''}</button>
 <button class="profile" onclick="navigate('settings')"><span class="avatar">${esc(data.name.charAt(0)||'د')}</span><span class="profile-text"><b>${esc(data.name)}</b><small>حساب محلی</small></span></button></div></header>
 <div class="content">${body}</div></main></div>`;
}
function head(title,sub,action=''){return `<div class="page-head"><div><h1>${title}</h1><p class="sub">${sub}</p></div>${action}</div>`}
function todaySessions(){return data.sessions.filter(s=>s.date===today()).sort((a,b)=>a.time.localeCompare(b.time))}
function minutesFor(d){return data.logs.filter(l=>l.date===d).reduce((a,l)=>a+Number(l.minutes),0)}
function streak(){let d=today(),n=0;if(!minutesFor(d))d=shift(d,-1);while(minutesFor(d)>0&&n<3660){n++;d=shift(d,-1)}return n}
function duration(m){m=Math.round(m);return m>=60?fa(Math.floor(m/60))+' ساعت'+(m%60?' و '+fa(m%60)+' دقیقه':''):fa(m)+' دقیقه'}
function stat(ic,cl,label,value,foot,percent){return `<div class="stat"><div class="stat-top"><div class="stat-icon ${cl}">${icon(ic)}</div><span class="stat-label">${label}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div>${percent===undefined?'':`<div class="mini-bar"><i style="width:${percent}%"></i></div>`}</div>`}
function row(s){let info=subjectInfo(s.subject);return `<div class="schedule-row" draggable="true" ondragstart="dragSession(event,'${s.id}')">
 <span class="subject-icon ${info.color}">${icon(info.icon)}</span><button class="row-info row-edit" title="ویرایش برنامه" onclick="sessionModal('${s.id}')"><b class="${s.done?'done-text':''}">${esc(s.title)}</b><small>${esc(s.subject)} · ${duration(s.minutes)} · ${esc(s.level)}</small></button>
 <span class="time">${s.time.replace(/[0-9]/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x])}</span><button class="check ${s.done?'done':''}" onclick="toggleSession('${s.id}')" aria-label="تغییر وضعیت برنامه">${s.done?icon('check'):''}</button></div>`}
function ring(){let pct=1-timer.remaining/(timer.duration*60);return `<div class="timer-ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="66" fill="none" stroke="var(--soft)" stroke-width="9"/><circle class="ring-progress" cx="75" cy="75" r="66" fill="none" stroke="var(--purple)" stroke-width="9" stroke-linecap="round" stroke-dasharray="414.69" stroke-dashoffset="${414.69*pct}"/></svg><div class="timer-face"><strong id="timer-value">${clockText()}</strong><small>${timer.mode==='study'?'زمان مطالعه':'زمان استراحت'}</small></div></div>`}
function clockText(){return digits(String(Math.floor(timer.remaining/60)).padStart(2,'0')+':'+String(timer.remaining%60).padStart(2,'0'))}
function focusCard(){return `<section class="card focus-card"><div class="section-title"><h2>تمرکز امروز</h2><span class="stat-icon lav" style="width:32px;height:32px">${icon('timer')}</span></div>${ring()}
 <p class="sub">یک بازه آرام برای مطالعه عمیق</p><div style="margin-top:12px">${btn(timer.running?'مشاهده تایمر':'ورود به تایمر', 'play',"navigate('focus')")}</div></section>`}
function dashboard(){
 let sessions=todaySessions(),done=sessions.filter(s=>s.done).length,pct=sessions.length?Math.round(done/sessions.length*100):0;
 return head('داشبورد مطالعه',fmt(today(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})+(data.sample?' · داده‌های نمونه':''),btn('برنامه جدید','plus','sessionModal()'))+
 `<section class="hero"><div class="hero-copy"><span class="hero-tag">${icon('spark')} مسیر یادگیری تو</span>
 <h2>امروز، یک قدم جلوتر</h2><p>برنامه‌ات را دنبال کن و با تمرکز، پیشرفتت را ببین.</p>
 ${btn('شروع تمرکز','play',"navigate('focus')","")}</div><div class="hero-art">${art}</div></section>`+
 `<div class="stats">${stat('clock','lav','مطالعه امروز',duration(minutesFor(today())),'زمان ثبت‌شده امروز')}${stat('target','mint','اجرای برنامه',fa(pct)+'٪',fa(done)+' از '+fa(sessions.length)+' برنامه',pct)}${stat('flame','peach','زنجیره مطالعه',fa(streak())+' روز','روزهای متوالی مطالعه')}</div>
 <div class="dashboard-grid"><section class="card"><div class="section-title"><h2>برنامه امروز</h2><button class="link-btn" onclick="navigate('planner')">تقویم کامل ${icon('arrow')}</button></div>
 ${sessions.length?sessions.map(row).join(''):'<div class="empty">برای امروز برنامه‌ای نداری. <button class="link-btn" onclick="sessionModal()">افزودن برنامه</button></div>'}</section>${focusCard()}</div>`;
}
function changeView(v){view=v;render()}
function moveAnchor(n){if(view==='month'){let f=s=>new Intl.DateTimeFormat('en-US-u-ca-persian',{month:'numeric',year:'numeric'}).format(dateOf(s)),m=f(anchor),d=anchor;while(f(d)===m)d=shift(d,n);anchor=d}else anchor=shift(anchor,n*(view==='week'?7:1));render()}
function weekStart(s){return shift(s,-((dateOf(s).getDay()+1)%7))}
function planner(){
 let start=view==='week'?weekStart(anchor):anchor,days=[];
 if(view==='month'){
   let d=dateOf(anchor);d.setDate(1);start=weekStart(iso(d));
   let month=new Intl.DateTimeFormat('en-US-u-ca-persian',{month:'numeric'}).format(dateOf(anchor));
   while(new Intl.DateTimeFormat('en-US-u-ca-persian',{month:'numeric'}).format(dateOf(start))!==month&&shift(start,7)<=anchor)start=shift(start,7);
   // Find the first day of the Persian month, then align to Saturday.
   let first=anchor;while(new Intl.DateTimeFormat('en-US-u-ca-persian',{month:'numeric'}).format(dateOf(shift(first,-1)))===month)first=shift(first,-1);
   start=weekStart(first);let end=anchor;while(new Intl.DateTimeFormat('en-US-u-ca-persian',{month:'numeric'}).format(dateOf(shift(end,1)))===month)end=shift(end,1);
   let count=Math.ceil((Math.round((dateOf(end)-dateOf(start))/86400000)+1)/7)*7;
   days=Array.from({length:count},(_,i)=>shift(start,i));
 }else days=Array.from({length:view==='week'?7:1},(_,i)=>shift(start,i));
 let selected=days.includes(anchor)?anchor:start;
 let cells=days.map(d=>`<button class="day-cell ${d===selected?'today':''}" onclick="selectDay('${d}')" ondragover="event.preventDefault()" ondrop="dropSession(event,'${d}')"><small>${fmt(d,{weekday:'short'})}</small><b>${fmt(d,{day:'numeric'})}</b>${data.sessions.filter(s=>s.date===d).map(s=>`<span class="event-chip">${esc(s.title)}</span>`).join('')}</button>`).join('');
 let items=data.sessions.filter(s=>s.date===selected).sort((a,b)=>a.time.localeCompare(b.time));
 return head('برنامه درسی','برنامه‌ها را انتخاب کن یا روی یک روز بکش.',`<div style="display:flex;gap:7px;flex-wrap:wrap">${btn('جبران عقب‌ماندگی','spark','reschedule()','secondary')}${btn('برنامه جدید','plus',"sessionModal()")}</div>`)+
 `<section class="card"><div class="toolbar"><div class="tabs">${[['day','روزانه'],['week','هفتگی'],['month','ماهانه']].map(([v,l])=>`<button class="${v===view?'active':''}" onclick="changeView('${v}')">${l}</button>`).join('')}</div>
 <div style="display:flex;align-items:center;gap:8px"><button class="icon-btn" onclick="moveAnchor(-1)" aria-label="قبلی">›</button><b>${fmt(anchor,{month:'long',year:'numeric'})}</b><button class="icon-btn" onclick="moveAnchor(1)" aria-label="بعدی">‹</button></div></div>
 <div class="${view==='day'?'':'calendar-grid'}">${cells}</div><div class="section-title" style="margin-top:22px"><h2>${fmt(selected,{weekday:'long',day:'numeric',month:'long'})}</h2><button class="link-btn" onclick="sessionModal(null,'${selected}')">${icon('plus')} افزودن</button></div>
 ${items.length?items.map(row).join(''):'<div class="empty">برنامه‌ای برای این روز ثبت نشده است.</div>'}</section>`;
}
function selectDay(d){anchor=d;render()}
function dragSession(e,id){e.dataTransfer.setData('text/plain',id);e.dataTransfer.effectAllowed='move'}
function dropSession(e,d){e.preventDefault();let s=data.sessions.find(x=>x.id===e.dataTransfer.getData('text/plain'));if(s){s.date=d;anchor=d;save();render();toast('برنامه به روز جدید منتقل شد')}}
function toggleSession(id){let s=data.sessions.find(x=>x.id===id);if(!s)return;s.done=!s.done;
 // Completed plans are tracked separately from measured study time.
 save();render();toast(s.done?'برنامه انجام شد':'وضعیت برنامه تغییر کرد')}
function taskPage(){
 let sorted=[...data.tasks].sort((a,b)=>Number(a.done)-Number(b.done)||a.date.localeCompare(b.date));
 return head('وظایف و تکالیف','مهلت‌ها و کارهای درسی‌ات را یک‌جا نگه دار.',btn('وظیفه جدید','plus','taskModal()'))+
 `<section class="card"><div class="section-title"><h2>فهرست وظایف</h2><span class="pill">${fa(sorted.filter(t=>!t.done).length)} باقی‌مانده</span></div>
 ${sorted.length?sorted.map(t=>`<div class="task-row"><button class="check ${t.done?'done':''}" onclick="toggleTask('${t.id}')" aria-label="تغییر وضعیت وظیفه">${t.done?icon('check'):''}</button>
 <div class="row-info"><b class="${t.done?'done-text':''}">${esc(t.title)}</b><small>مهلت ${fmt(t.date,{day:'numeric',month:'long',year:'numeric'})}</small></div><button class="icon-btn" onclick="taskModal('${t.id}')" aria-label="ویرایش">${icon('edit')}</button></div>`).join(''):'<div class="empty">هنوز وظیفه‌ای ثبت نشده است.</div>'}</section>`;
}
function toggleTask(id){let t=data.tasks.find(x=>x.id===id);if(t){t.done=!t.done;save();render();toast(t.done?'وظیفه انجام شد':'وضعیت تغییر کرد')}}
function focusPage(){return head('تایمر تمرکز','یک بازه مطالعه را شروع کن و زمان آن را ثبت کن.')+
 `<section class="card focus-card focus-large"><div class="tabs" style="justify-content:center">
 ${[['study','مطالعه'],['short','استراحت کوتاه'],['long','استراحت بلند']].map(([m,l])=>`<button class="${timer.mode===m?'active':''}" onclick="setMode('${m}')">${l}</button>`).join('')}</div>
 ${ring()}<div class="field"><label for="focus-subject">درس این بازه</label>${subjectControl(timer.subject,true)}</div>
 <div class="duration-panel">
 <label for="focus-duration">مدت این بازه</label>
 <div class="duration-control">
 <button type="button" class="duration-step" onclick="chooseFocusDuration(timer.duration-5)" aria-label="۵ دقیقه کمتر">−</button>
 <select id="focus-duration" aria-label="مدت به دقیقه" onchange="chooseFocusDuration(this.value)">
 ${Array.from({length:180},(_,i)=>`<option value="${i+1}" ${timer.duration===i+1?'selected':''}>${fa(i+1)} دقیقه</option>`).join('')}</select>
 <button type="button" class="duration-step" onclick="chooseFocusDuration(timer.duration+5)" aria-label="۵ دقیقه بیشتر">+</button>
 </div>
 <div class="duration-presets">${(timer.mode==='study'?[15,25,45,60,90]:[5,10,15,20,30]).map(n=>`<button type="button" class="${timer.duration===n?'selected':''}" aria-pressed="${timer.duration===n}" onclick="chooseFocusDuration(${n})">${fa(n)} دقیقه</button>`).join('')}</div>
 <small class="muted">انتخاب بلافاصله اعمال می‌شود. زمان سپری‌شده حفظ می‌شود.</small></div>
 <div class="focus-controls">${btn(timer.running?'مکث':'شروع',timer.running?'pause':'play','toggleTimer()')}${btn('بازنشانی',null,'resetTimer()','secondary')}</div>
 <button class="link-btn" onclick="logModal()">ثبت دستی زمان مطالعه</button>
 <p class="sub">زمان مطالعه هنگام پایان بازه یا بازنشانی ثبت می‌شود.</p></section>`;
}
let subjectListId=0;
function subjectControl(selected,focus=false){
 let list='subject-list-'+(++subjectListId);
 return `<input ${focus?'id="focus-subject"':''} name="subject" list="${list}" value="${esc(selected)}" maxlength="60" placeholder="نام درس را بنویس یا انتخاب کن" required
 ${focus?`${timer.running||timer.remaining!==timer.duration*60?'disabled':''} onchange="setFocusSubject(this)"`:''}>
 <datalist id="${list}">${subjects.filter(s=>s.name!=='سایر').map(s=>`<option value="${esc(s.name)}"></option>`).join('')}</datalist>`;
}
function normalizeSubject(name){return String(name||'').replace(/ي/g,'ی').replace(/ك/g,'ک').trim().replace(/\s+/g,' ')}
function ensureSubject(value){
 let name=normalizeSubject(value);if(!name)return '';
 let found=subjects.find(s=>normalizeSubject(s.name)===name);if(found)return found.name;
 data.subjects.push({name});subjects.push({name,color:'blue',icon:'book'});return name;
}
function setFocusSubject(el){let name=ensureSubject(el.value);if(!name){el.value=timer.subject;return}timer.subject=name;el.value=name;save()}
function setMode(m){if(timer.running)timer.remaining=Math.max(0,Math.ceil((timer.end-Date.now())/1000));finishPartial();let d=focusDuration(m);timer.mode=m;timer.duration=d;timer.remaining=d*60;timer.running=false;timer.recorded=false;render()}
function updateFocusDuration(value){
 let raw=String(value).trim().replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
 let n=Number(raw);if(!/^\d+$/.test(raw)||!Number.isInteger(n)||n<1||n>180){toast('مدت باید بین ۱ تا ۱۸۰ دقیقه باشد');return false}
 if(n===timer.duration)return true;
 let remaining=timer.running?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.remaining;
 if(timer.running&&remaining===0){timer.remaining=0;timer.running=false;finishPartial()}
 let elapsed=remaining===0?0:timer.duration*60-remaining;
 if(n*60<=elapsed){toast('مدت جدید باید از زمان سپری‌شده بیشتر باشد');return false}
 data.focusDurations={...data.focusDurations,[timer.mode]:n};timer.duration=n;timer.remaining=n*60-elapsed;timer.recorded=false;
 if(timer.running)timer.end=Date.now()+timer.remaining*1000;
 save();return true;
}
function chooseFocusDuration(value){
 let n=Math.max(1,Math.min(180,Number(value)));
 if(updateFocusDuration(n)){render();document.getElementById('focus-duration')?.focus({preventScroll:true})}
 else render();
}
function finishPartial(){let elapsed=timer.duration*60-timer.remaining;if(!timer.recorded&&timer.mode==='study'&&elapsed>0){data.logs.push({date:today(),subject:timer.subject,minutes:Math.round(elapsed/60*100)/100});save();timer.recorded=true}}
function toggleTimer(){if(timer.running){timer.remaining=Math.max(0,Math.ceil((timer.end-Date.now())/1000));timer.running=false}else{
 if(timer.remaining<=0){timer.remaining=timer.duration*60;timer.recorded=false}timer.end=Date.now()+timer.remaining*1000;timer.running=true
 }render()}
function resetTimer(){if(timer.running)timer.remaining=Math.max(0,Math.ceil((timer.end-Date.now())/1000));finishPartial();timer.running=false;timer.remaining=timer.duration*60;timer.recorded=false;render();toast('تایمر بازنشانی شد')}
function tick(){if(!timer.running)return;let n=Math.max(0,Math.ceil((timer.end-Date.now())/1000));timer.remaining=n;
 if(n===0){timer.running=false;finishPartial();toast(timer.mode==='study'?'بازه مطالعه تمام شد':'استراحت تمام شد');render();return}
 let val=document.getElementById('timer-value');if(val)val.textContent=clockText();let ringEl=document.querySelector('.ring-progress');if(ringEl)ringEl.setAttribute('stroke-dashoffset',414.69*(1-n/(timer.duration*60)));
}
function setReport(v){reportView=v;render()}
function reports(){
 let end=today(),start=reportView==='day'?end:reportView==='week'?weekStart(end):yearMap(parts(end).y).get(parts(end).m+'-1'); let dates=[];for(let d=start;d<=end;d=shift(d,1))dates.push(d);let count=dates.length;
 let total=dates.reduce((a,d)=>a+minutesFor(d),0),vals=dates.map(minutesFor),max=Math.max(1,...vals);
 let planned=data.sessions.filter(s=>dates.includes(s.date)),done=planned.filter(s=>s.done).length,pct=planned.length?Math.round(done/planned.length*100):0;
 let bySubject=subjects.map(s=>({name:s.name,min:data.logs.filter(l=>dates.includes(l.date)&&l.subject===s.name).reduce((a,l)=>a+Number(l.minutes),0)})).filter(s=>s.min>0).sort((a,b)=>b.min-a.min);
 return head('گزارش پیشرفت','زمان مطالعه و میزان اجرای برنامه را بررسی کن.')+
 `<div class="toolbar"><div class="tabs">${[['day','امروز'],['week','هفته جاری'],['month','ماه شمسی جاری']].map(([v,l])=>`<button class="${v===reportView?'active':''}" onclick="setReport('${v}')">${l}</button>`).join('')}</div></div>
 <div class="stats">${stat('clock','lav','مجموع مطالعه',duration(total),'در بازه انتخاب‌شده')}${stat('target','mint','اجرای برنامه',fa(pct)+'٪',fa(done)+' از '+fa(planned.length)+' برنامه',pct)}${stat('flame','peach','زنجیره مطالعه',fa(streak())+' روز','روزهای متوالی')}</div>
 <section class="card"><div class="section-title"><h2>زمان مطالعه روزانه</h2><span class="muted">دقیقه</span></div>
 <div class="chart" style="gap:${count>7?'3px':'12px'};direction:ltr">${vals.map((v,i)=>`<div class="bar-col" title="${fmt(dates[i])} · ${duration(v)}"><small>${v&&count<=7?fa(Math.round(v)):''}</small><i style="height:${Math.max(2,v/max*78)}%;width:${count===1?'48px':count>7?'85%':'65%'}"></i></div>`).join('')}</div>
 <div class="bar-labels" style="direction:ltr">${dates.map((d,i)=>`<span>${count<=7?fmt(d,{weekday:'short'}):i%5===0?fmt(d,{day:'numeric'}):''}</span>`).join('')}</div></section>
 <section class="card" style="margin-top:16px"><div class="section-title"><h2>مطالعه به تفکیک درس</h2></div>
 ${bySubject.length?bySubject.map(s=>`<div class="progress-line"><b>${esc(s.name)}</b><div class="mini-bar"><i style="width:${s.min/total*100}%"></i></div><span class="muted">${duration(s.min)}</span></div>`).join(''):'<div class="empty">زمان مطالعه‌ای ثبت نشده است.</div>'}</section>`;
}
function modal(title,body){document.getElementById('modal-root').innerHTML=`<div class="overlay" onclick="if(event.target===this)closeModal()"><section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" onclick="closeModal()" aria-label="بستن">${icon('close')}</button></div>${body}</section></div>`;document.querySelector('.modal input,.modal select,.modal button')?.focus()}
function closeModal(){document.getElementById('modal-root').innerHTML=''}
let fieldId=0;
function field(label,control){let id='field-'+(++fieldId);return `<div class="field"><label for="${id}">${label}</label>${control.replace(/<(input|select|textarea)(?=[ >])/, '<$1 id="'+id+'"')}</div>`}
function input(name,type,value,extra=''){return `<input name="${name}" type="${type}" value="${esc(value)}" ${extra} required>`}
function sessionModal(id=null,d=null){
 let s=data.sessions.find(x=>x.id===id)||{title:'',subject:'ریاضی',date:d||today(),time:'09:00',minutes:45,level:'متوسط'};
 modal(id?'ویرایش برنامه':'برنامه جدید',`<form onsubmit="saveSession(event,'${id||''}')">
 ${field('عنوان برنامه',input('title','text',s.title,'maxlength="100" placeholder="مثلاً مرور فصل اول"'))}
 ${field('درس',subjectControl(s.subject))}
 ${field('تاریخ شمسی',datePicker('date',s.date))}
 ${field('ساعت',timePicker('time',s.time))}
 <div class="form-grid">${field('مدت به دقیقه',input('minutes','number',s.minutes,'min="1" max="1440"'))}
 ${field('سطح دشواری',`<select name="level">${['آسان','متوسط','سخت'].map(l=>`<option ${l===s.level?'selected':''}>${l}</option>`).join('')}</select>`)}</div>
 <div class="modal-actions"><button class="btn primary" type="submit">ذخیره برنامه</button>${id?`<button type="button" class="btn secondary danger" onclick="removeItem('sessions','${id}')">حذف</button>`:''}</div></form>`);
}
function saveSession(e,id){e.preventDefault();let f=Object.fromEntries(new FormData(e.target));f.title=f.title.trim();if(!f.title)return;f.subject=ensureSubject(f.subject);if(!f.subject)return;f.minutes=Number(f.minutes);let s=data.sessions.find(x=>x.id===id);if(s)Object.assign(s,f);else data.sessions.push({...f,id:uid(),done:false});save();closeModal();render();toast('برنامه ذخیره شد')}
function taskModal(id=null){let t=data.tasks.find(x=>x.id===id)||{title:'',date:today()};modal(id?'ویرایش وظیفه':'وظیفه جدید',`<form onsubmit="saveTask(event,'${id||''}')">
 ${field('عنوان وظیفه',input('title','text',t.title,'maxlength="100"'))}${field('مهلت انجام شمسی',datePicker('date',t.date))}
 <div class="modal-actions"><button class="btn primary">ذخیره وظیفه</button>${id?`<button type="button" class="btn secondary danger" onclick="removeItem('tasks','${id}')">حذف</button>`:''}</div></form>`)}
function saveTask(e,id){e.preventDefault();let f=Object.fromEntries(new FormData(e.target));f.title=f.title.trim();if(!f.title)return;let t=data.tasks.find(x=>x.id===id);if(t)Object.assign(t,f);else data.tasks.push({...f,id:uid(),done:false});save();closeModal();render();toast('وظیفه ذخیره شد')}
function logModal(){modal('ثبت زمان مطالعه',`<form onsubmit="saveLog(event)">
 ${field('درس',subjectControl(timer.subject))}
 ${field('تاریخ شمسی',datePicker('date',today()))}
 ${field('مدت به دقیقه',input('minutes','number',30,'min="1" max="1440"'))}
 <button class="btn primary">ثبت زمان</button></form>`)}
function saveLog(e){e.preventDefault();let f=Object.fromEntries(new FormData(e.target));f.subject=ensureSubject(f.subject);if(!f.subject)return;f.minutes=Number(f.minutes);data.logs.push(f);save();closeModal();render();toast('زمان مطالعه ثبت شد')}
function removeItem(key,id){if(!confirm('این مورد حذف شود؟'))return;data[key]=data[key].filter(x=>x.id!==id);save();closeModal();render();toast('مورد حذف شد')}
function reschedule(){
 let late=data.sessions.filter(s=>!s.done&&s.date<today()).sort((a,b)=>a.date.localeCompare(b.date));
 modal('جبران عقب‌ماندگی',late.length?`<p class="sub">برنامه‌های عقب‌افتاده به‌ترتیب در روزهای آینده قرار می‌گیرند. سقف روزانه شامل برنامه‌های موجود هم می‌شود.</p>
 ${field('سقف مطالعه روزانه به دقیقه',`<input id="daily-cap" type="number" min="30" max="1440" value="180">`)}
 <p>${fa(late.length)} برنامه عقب‌افتاده</p><button class="btn primary" onclick="applyReschedule()">انتقال خودکار</button>`:'<div class="empty">برنامه عقب‌افتاده‌ای وجود ندارد.</div>');
}
function applyReschedule(){let cap=Number(document.getElementById('daily-cap').value);if(!Number.isFinite(cap)||cap<30||cap>1440){toast('سقف روزانه معتبر نیست');return}
 let late=data.sessions.filter(s=>!s.done&&s.date<today()).sort((a,b)=>a.date.localeCompare(b.date));
 if(late.some(s=>s.minutes>cap)){toast('سقف روزانه از مدت یکی از برنامه‌ها کمتر است');return}
 for(let s of late){let d=today(),tries=0;while(data.sessions.filter(x=>x.date===d&&!x.done).reduce((a,x)=>a+Number(x.minutes),0)+s.minutes>cap&&tries++<3660)d=shift(d,1);s.date=d;
 // Place the moved session after existing sessions when its time overlaps.
 let mins=Number(s.time.slice(0,2))*60+Number(s.time.slice(3,5));
 let others=data.sessions.filter(x=>x!==s&&x.date===d).map(x=>({start:Number(x.time.slice(0,2))*60+Number(x.time.slice(3,5)),len:Number(x.minutes)})).sort((a,b)=>a.start-b.start);
 for(let o of others)if(mins<o.start+o.len&&mins+s.minutes>o.start)mins=o.start+o.len;
 if(mins+s.minutes<=1440)s.time=String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');
 }
 save();closeModal();render();toast('برنامه‌های عقب‌افتاده منتقل شدند');
}
function upcoming(){let d=today(),tom=shift(d,1);return [...data.tasks.filter(t=>!t.done&&t.date<=tom).map(t=>({title:t.title,date:t.date,type:'مهلت وظیفه'})),...data.sessions.filter(s=>!s.done&&s.date===d).map(s=>({title:s.title,date:s.date,type:'برنامه امروز'}))].sort((a,b)=>a.date.localeCompare(b.date))}
function showReminders(){let list=upcoming();modal('یادآوری‌ها',list.length?list.map(x=>`<div class="task-row"><span class="stat-icon peach">${icon('bell')}</span><div class="row-info"><b>${esc(x.title)}</b><small>${x.type} · ${fmt(x.date)}</small></div></div>`).join(''):'<div class="empty">یادآوری نزدیکی وجود ندارد.</div>')}
function settings(){return head('تنظیمات','ظاهر، داده‌ها و یادآوری‌های درس‌یار را مدیریت کن.')+
 `<div class="stack"><section class="card"><h2>نمایه و ظاهر</h2><form onsubmit="saveProfile(event)">
 ${field('نام نمایشی',input('name','text',data.name,'maxlength="40"'))}
 <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="dark" ${data.dark?'checked':''}> حالت تاریک</label>
 <button class="btn primary" style="margin-top:14px">ذخیره تنظیمات</button></form></section>
 <section class="card"><h2>درس‌ها</h2><p class="sub">${subjects.map(s=>esc(s.name)).join('، ')}</p>
 <form onsubmit="addSubject(event)" style="display:flex;gap:8px;margin-top:12px"><input class="select" name="subject" placeholder="نام درس جدید" maxlength="40" required><button class="btn secondary">افزودن</button></form></section>
 <section class="card"><h2>یادآوری مرورگر</h2><p class="sub">در زمان باز بودن برنامه، شروع بازه‌ها و مهلت‌های نزدیک بررسی می‌شوند.</p>
 ${btn(data.reminders?'غیرفعال کردن':'فعال کردن اعلان‌ها','bell','toggleNotifications()','secondary')}</section>
 <section class="card"><h2>نصب و استفاده آفلاین</h2><p class="sub">پس از اولین بازدید از نسخه HTTPS، برنامه می‌تواند آفلاین باز شود.</p>
 ${btn('راهنمای نصب','download','installGuide()','secondary')}</section>
 <section class="card"><h2>پشتیبان‌گیری و انتقال</h2><p class="sub">داده‌ها در همین مرورگر ذخیره می‌شوند. برای انتقال به دستگاه دیگر فایل پشتیبان را صادر و سپس وارد کن.</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${btn('خروجی پشتیبان','download','exportData()','secondary')}
 <button class="btn secondary" onclick="document.getElementById('import-file').click()">ورود پشتیبان</button>
 <input id="import-file" type="file" accept=".json,application/json" hidden onchange="importData(this.files[0])"></div></section>
 ${syncPanel()}
 <section class="card"><h2>داده‌های نمونه</h2><p class="sub">برای شروع با اطلاعات خالی یا بازگرداندن نمونه‌ها از این گزینه‌ها استفاده کن.</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
 ${btn('شروع با داده خالی',null,'resetData(false)','secondary danger')}${btn('بازگرداندن نمونه',null,'resetData(true)','secondary')}</div></section></div>`;
}
function saveProfile(e){e.preventDefault();let f=new FormData(e.target);data.name=String(f.get('name')).trim()||'دانش‌آموز';data.dark=f.has('dark');save();render();toast('تنظیمات ذخیره شد')}
function addSubject(e){e.preventDefault();let name=normalizeSubject(new FormData(e.target).get('subject'));if(!name||subjects.some(s=>normalizeSubject(s.name)===name)){toast('این درس وجود دارد یا نام معتبر نیست');return}
 ensureSubject(name);save();render();toast('درس اضافه شد')}
async function toggleNotifications(){if(data.reminders){data.reminders=false;save();render();return}if(!('Notification' in window)){toast('مرورگر از اعلان پشتیبانی نمی‌کند');return}
 let p=await Notification.requestPermission();if(p==='granted'){data.reminders=true;save();render();toast('اعلان‌ها فعال شدند')}else toast('اجازه اعلان در مرورگر صادر نشد')}
function exportData(){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),p=parts(today());a.href=url;a.download='darsyar-'+p.y+'-'+p.m+'-'+p.d+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function importData(file){if(!file)return;let reader=new FileReader();reader.onload=()=>{try{
 let v=JSON.parse(reader.result);let validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(dateOf(s));
 if(!v||!Array.isArray(v.sessions)||!Array.isArray(v.tasks)||!Array.isArray(v.logs)||!Array.isArray(v.subjects)||
 !v.sessions.every(s=>typeof s.title==='string'&&typeof s.subject==='string'&&validDate(s.date)&&/^\d{2}:\d{2}$/.test(s.time)&&Number.isFinite(s.minutes)&&s.minutes>0&&s.minutes<=1440)||
 !v.tasks.every(t=>typeof t.title==='string'&&validDate(t.date))||!v.logs.every(l=>validDate(l.date)&&typeof l.subject==='string'&&Number.isFinite(l.minutes)&&l.minutes>=0)||
 !v.subjects.every(s=>s&&typeof s.name==='string'))throw Error();
 if(!confirm('پشتیبان جایگزین داده‌های فعلی شود؟'))return;
 v.sessions.forEach(s=>s.id=uid());v.tasks.forEach(t=>t.id=uid());v.name=String(v.name||'دانش‌آموز').slice(0,40);data=v;save();location.reload();
 }catch{toast('فایل پشتیبان معتبر نیست')}};reader.readAsText(file)}
function resetData(sample){if(!confirm('داده‌های فعلی جایگزین شوند؟'))return;data=seed();if(!sample){data.sessions=[];data.tasks=[];data.logs=[];data.sample=false}save();location.reload()}
function installGuide(){modal('نصب درس‌یار',`<p class="sub">در اندروید از منوی Chrome گزینه نصب برنامه یا افزودن به صفحه اصلی را بزن. در آیفون، در Safari از اشتراک‌گذاری گزینه افزودن به صفحه اصلی را انتخاب کن.</p>
 <p class="sub">برای نصب، نسخه HTTPS یا localhost لازم است. اولین بار برنامه را آنلاین باز کن تا فایل‌ها ذخیره شوند.</p>
 ${installPrompt?btn('نصب برنامه','download','installApp()'):''}`)}
async function installApp(){if(!installPrompt)return;let p=installPrompt;installPrompt=null;await p.prompt();await p.userChoice;closeModal()}
function storeSyncState(){localStorage.setItem(SYNC_KEY,JSON.stringify(syncState))}
function syncPanel(){
 if(location.protocol==='file:'||location.hostname.endsWith('github.io'))return `<section class="card"><h2>همگام‌سازی بین دستگاه‌ها</h2><p class="sub">این نسخه داده‌ها را روی دستگاه نگه می‌دارد. همگام‌سازی خودکار به سرور درس‌یار نیاز دارد. برای انتقال از پشتیبان استفاده کن.</p></section>`;
 return `<section class="card"><h2>همگام‌سازی بین دستگاه‌ها</h2>
 <p class="sub">با کلید خصوصی، داده‌ها را از طریق سرور همین برنامه همگام کن. برای دسترسی از دستگاه دیگر، برنامه را از همان نشانی سرور باز کن.</p>
 ${syncState.token?`<p class="notice" id="sync-status">${esc(syncStatus||'همگام‌سازی فعال است')}</p>
 <div class="sync-key">${esc(syncState.token)}</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
 ${btn('کپی کلید',null,'copySyncKey()','secondary')}${btn('همگام‌سازی',null,'syncNow()','primary')}
 ${btn('قطع اتصال',null,'disconnectSync()','secondary')}</div>
 ${syncStatus.includes('تداخل')?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${btn('دریافت نسخه سرور',null,'resolveSync(false)','secondary')}${btn('ارسال نسخه این دستگاه',null,'resolveSync(true)','secondary')}</div>`:''}
 <p class="sub">کلید را محرمانه نگه دار. هرکس آن را داشته باشد به داده‌ها دسترسی دارد.</p>`:
 `<div style="margin-top:12px">${btn('ساخت کلید همگام‌سازی',null,'createSync()','primary')}</div>
 <form onsubmit="joinSync(event)" style="display:flex;gap:8px;margin-top:12px"><input class="select" name="token" type="password" placeholder="کلید دستگاه دیگر" minlength="64" maxlength="64" required autocomplete="off"><button class="btn secondary">اتصال</button></form>`}</section>`}
function syncMessage(s){syncStatus=s;let el=document.getElementById('sync-status');if(el)el.textContent=s}
async function syncFetch(token,method='GET',body=null){return fetch(new URL('./api/sync',location.href),{method,headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),cache:'no-store'})}
function queueSync(){clearTimeout(syncTimeout);syncTimeout=setTimeout(()=>syncNow(),1200)}
function validRemote(v){
 let validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(dateOf(s));
 return v&&Array.isArray(v.sessions)&&Array.isArray(v.tasks)&&Array.isArray(v.logs)&&Array.isArray(v.subjects)&&
 v.sessions.every(s=>s&&typeof s.title==='string'&&typeof s.subject==='string'&&validDate(s.date)&&/^\d{2}:\d{2}$/.test(s.time)&&Number.isFinite(s.minutes)&&s.minutes>0&&s.minutes<=1440)&&
 v.tasks.every(t=>t&&typeof t.title==='string'&&validDate(t.date))&&v.logs.every(l=>l&&validDate(l.date)&&typeof l.subject==='string'&&Number.isFinite(l.minutes)&&l.minutes>=0)&&
 v.subjects.every(s=>s&&typeof s.name==='string');
}
function receiveData(v,revision){if(!validRemote(v))throw Error('invalid');
 for(let x of [...v.sessions,...v.tasks])if(!/^[a-zA-Z0-9-]+$/.test(x.id||''))x.id=uid();
 v.name=String(v.name||'دانش‌آموز').slice(0,40);data=v;syncState.revision=revision;syncState.dirty=false;storeSyncState();save(false);location.reload();
}
async function syncNow(){
 if(!syncState.token||syncBusy)return;
 if(!navigator.onLine){syncMessage('آفلاین · تغییرات در این دستگاه محفوظ است');return}
 syncBusy=true;let token=syncState.token;
 try{
  if(syncState.dirty){
   let snapshot=JSON.stringify(data),r=await syncFetch(token,'PUT',{revision:syncState.revision,data:JSON.parse(snapshot)});
   if(r.status===409){syncMessage('تداخل نسخه‌ها · در تنظیمات نسخه موردنظر را انتخاب کن');if(page==='settings')render();return}
   if(!r.ok)throw Error();let result=await r.json();if(syncState.token!==token)return;
   syncState.revision=result.revision;syncState.dirty=JSON.stringify(data)!==snapshot;storeSyncState();
   syncMessage(syncState.dirty?'در انتظار همگام‌سازی':'همگام‌سازی شد');if(syncState.dirty)queueSync();
  }else{
   let r=await syncFetch(token);if(!r.ok)throw Error();let remote=await r.json();
   if(syncState.token!==token||syncState.dirty)return;
   if(remote.revision!==syncState.revision){
    if(document.querySelector('.overlay')||document.activeElement?.matches('input,select,textarea')||timer.running){syncMessage('نسخه جدید سرور در انتظار دریافت است');return}
    receiveData(remote.data,remote.revision);return;
   }
   syncMessage('همگام‌سازی شد');
  }
 }catch{syncMessage('اتصال به سرور برقرار نشد · تلاش دوباره خودکار انجام می‌شود')}
 finally{syncBusy=false}
}
async function createSync(){
 if(!globalThis.crypto?.getRandomValues){toast('برای ساخت کلید، برنامه را روی HTTPS یا localhost باز کن');return}
 let token=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
 try{let r=await syncFetch(token,'PUT',{revision:0,data});if(!r.ok)throw Error();let result=await r.json();
 syncState={token,revision:result.revision,dirty:false};storeSyncState();syncStatus='همگام‌سازی شد';render();toast('کلید خصوصی ساخته شد')
 }catch{toast('سرویس همگام‌سازی در دسترس نیست')}
}
async function joinSync(e){e.preventDefault();let token=String(new FormData(e.target).get('token')).trim().toLowerCase();
 if(!/^[a-f0-9]{64}$/.test(token)){toast('کلید معتبر نیست');return}
 try{let r=await syncFetch(token);if(!r.ok)throw Error();let remote=await r.json();if(!validRemote(remote.data))throw Error();
 if(!confirm('داده‌های این دستگاه با نسخه سرور جایگزین شود؟'))return;
 syncState={token,revision:remote.revision,dirty:false};receiveData(remote.data,remote.revision)
 }catch{toast('کلید یا اتصال سرور معتبر نیست')}
}
async function copySyncKey(){try{await navigator.clipboard.writeText(syncState.token);toast('کلید کپی شد')}catch{toast('کلید را از کادر انتخاب و کپی کن')}}
function disconnectSync(){if(!confirm('اتصال این دستگاه قطع شود؟ داده‌های محلی حفظ می‌شوند.'))return;syncState={token:'',revision:0,dirty:false};storeSyncState();syncStatus='';render()}
async function resolveSync(push){if(!syncState.token)return;
 try{let r=await syncFetch(syncState.token);if(!r.ok)throw Error();let remote=await r.json();
 if(!confirm(push?'نسخه سرور با داده‌های این دستگاه جایگزین شود؟':'داده‌های این دستگاه با نسخه سرور جایگزین شود؟'))return;
 if(push){let w=await syncFetch(syncState.token,'PUT',{revision:remote.revision,data});if(!w.ok)throw Error();syncState.revision=(await w.json()).revision;syncState.dirty=false;storeSyncState();syncStatus='همگام‌سازی شد';render()}
 else receiveData(remote.data,remote.revision)
 }catch{toast('رفع تداخل انجام نشد؛ دوباره تلاش کن')}
}
function render(){document.body.classList.toggle('dark',!!data.dark);let pages={dashboard,planner,tasks:taskPage,focus:focusPage,reports,settings};document.getElementById('app').innerHTML=shell(pages[page]());}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();if(sidebarOpen)toggleMenu()}});
document.addEventListener('click',e=>{if(sidebarOpen&&!e.target.closest('.sidebar')&&!e.target.closest('.menu-toggle'))toggleMenu()});
let notified=new Set();
function checkReminders(){if(!data.reminders||!('Notification' in window)||Notification.permission!=='granted')return;
 let now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 let items=[...data.sessions.filter(s=>!s.done&&s.date===today()&&s.time===hm).map(s=>({key:s.id+today(),title:s.title})),...data.tasks.filter(t=>!t.done&&t.date===today()).map(t=>({key:t.id+today(),title:'مهلت امروز · '+t.title}))];
 for(let x of items)if(!notified.has(x.key)){try{new Notification('درس‌یار',{body:x.title});notified.add(x.key)}catch{}}}
render();setInterval(tick,250);setInterval(checkReminders,30000);checkReminders();
setInterval(()=>syncNow(),30000);window.addEventListener('online',()=>syncNow());if(syncState.token)queueSync();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
