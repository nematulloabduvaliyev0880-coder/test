const defaultChallenges=[
{id:1,title:"Shaxsiy profil sahifasi",desc:"HTML va CSS yordamida o‘zing haqingda zamonaviy, moslashuvchan profil sahifasi yarat.",level:"Boshlang‘ich",time:"45 daqiqa",skills:"HTML · CSS",done:false},
{id:2,title:"Interaktiv hisoblagich",desc:"JavaScript yordamida qiymatni oshirish, kamaytirish va qayta tiklash funksiyalarini yarat.",level:"Boshlang‘ich",time:"60 daqiqa",skills:"JavaScript · DOM",done:false},
{id:3,title:"Ob-havo dashboardi",desc:"API ma’lumotlarini ko‘rsatadigan ob-havo interfeysini loyihala. Xatolik holatlarini ham hisobga ol.",level:"O‘rta",time:"2 soat",skills:"API · JavaScript",done:false},
{id:4,title:"Mahsulot katalogi",desc:"Qidiruv, kategoriya filtri va savatchaga qo‘shish imkoniyatiga ega katalog yarat.",level:"O‘rta",time:"3 soat",skills:"JavaScript · UI",done:false},
{id:5,title:"Portfolio dizayni",desc:"Ishlaringni namoyish qiladigan professional portfolio maketini ishlab chiq.",level:"Boshlang‘ich",time:"90 daqiqa",skills:"UI · CSS",done:true},
{id:6,title:"Formani tekshirish",desc:"Ro‘yxatdan o‘tish formasida foydalanuvchi ma’lumotlarini tekshirish qoidalarini yoz.",level:"O‘rta",time:"90 daqiqa",skills:"JavaScript · Validation",done:true}
];
const initialProjects=[{id:1,title:"My First Portfolio",desc:"Shaxsiy ishlarim va men haqimda ma’lumot beruvchi portfolio.",tag:"HTML / CSS",mark:"01"},{id:2,title:"Interactive Counter",desc:"JavaScript yordamida yaratilgan interaktiv hisoblagich.",tag:"JavaScript",mark:"02"}];
const $=s=>document.querySelector(s);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let state={name:localStorage.getItem("proofyName")||"Nematullo",career:localStorage.getItem("proofyCareer")||"Frontend Developer",challenges:read("proofyChallenges",defaultChallenges),projects:read("proofyProjects",initialProjects),dark:localStorage.getItem("proofyDark")==="1",filter:"all"};
function save(){localStorage.setItem("proofyChallenges",JSON.stringify(state.challenges));localStorage.setItem("proofyProjects",JSON.stringify(state.projects));localStorage.setItem("proofyName",state.name);localStorage.setItem("proofyCareer",state.career);localStorage.setItem("proofyDark",state.dark?"1":"0")}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function showPage(name){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));document.querySelectorAll(".nav-link[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===name));$("#pageName").textContent=({dashboard:"Bosh sahifa",challenges:"Topshiriqlar",portfolio:"Portfolio",passport:"Skill Passport",roadmap:"Rivojlanish rejasi",settings:"Sozlamalar"})[name];$("#sidebar").classList.remove("open");if(name==="dashboard")renderDashboard();if(name==="challenges")renderChallenges();if(name==="portfolio")renderProjects();if(name==="passport")renderPassport();if(name==="roadmap")renderRoadmap();if(name==="settings"){$("#settingsName").value=state.name;$("#careerSelect").value=state.career}}
function openModal(html){$("#modalContent").innerHTML=html;$("#modalBackdrop").classList.add("show")}
function closeModal(){$("#modalBackdrop").classList.remove("show")}
function completed(){return state.challenges.filter(c=>c.done).length}
function renderDashboard(){
$("#welcomeName").textContent=state.name;$("#sideName").textContent=state.name;$("#completedCount").textContent=completed();$("#projectCount").textContent=state.projects.length;$("#challengeCount").textContent=state.challenges.filter(c=>!c.done).length;
let pct=Math.min(100,Math.round(20+completed()*9+state.projects.length*2));$("#overallProgress").textContent=pct+"%";$("#overallBar").style.width=pct+"%";
const skills=[["HTML",72],["CSS",58],["JavaScript",34],["Responsive design",41]];
$("#skillList").innerHTML=skills.map(([n,v])=>`<div class="skill-row"><b>${n}</b><div class="progress"><span style="width:${v}%"></span></div><small>${v}%</small></div>`).join("");
$("#recommendedList").innerHTML=state.challenges.filter(c=>!c.done).slice(0,3).map(c=>`<div class="recommend-card"><div class="mini-icon">◇</div><b>${c.title}</b><p>${c.desc}</p><button data-challenge="${c.id}">Topshiriqni ko‘r →</button></div>`).join("")||"<p class='muted'>Hozircha yangi tavsiya yo‘q.</p>";
}
function renderChallenges(){
const level=$("#levelFilter").value;let items=state.challenges.filter(c=>level==="all"||c.level===level).filter(c=>state.filter==="all"||(state.filter==="open"?!c.done:c.done));
$("#challengeGrid").innerHTML=items.map(c=>`<article class="challenge-card"><div class="card-top"><span class="tag ${c.done?"done":""}">${c.done?"Bajarilgan":c.level}</span><span class="muted">${c.time}</span></div><h3>${c.title}</h3><p>${c.desc}</p><div class="challenge-meta"><span>◇ ${c.skills}</span></div><button data-challenge="${c.id}" ${c.done?"disabled":""}>${c.done?"✓ Yakunlangan":"Topshiriqni ochish →"}</button></article>`).join("")||"<p class='muted'>Bu filtrda topshiriq topilmadi.</p>";
}
function renderProjects(){$("#portfolioGrid").innerHTML=state.projects.map(p=>`<article class="project-card"><div class="project-art">${p.mark||"P."}</div><div class="project-body"><b>${escapeHtml(p.title)}</b><p>${escapeHtml(p.desc)}</p><span class="tag">${escapeHtml(p.tag||"Loyiha")}</span><br><button data-delete-project="${p.id}">Loyihani o‘chirish</button></div></article>`).join("")||"<p class='muted'>Portfolio hozircha bo‘sh. Birinchi loyihangni qo‘sh!</p>"}
function renderPassport(){
$("#passportName").textContent=state.name;$("#passportScore").textContent=Math.min(99,20+completed()*9+state.projects.length*2);
$("#passportSkills").innerHTML=[["HTML & CSS","Boshlang‘ich · Demo ma’lumot"],["JavaScript","Boshlang‘ich · Demo ma’lumot"],["Amaliy topshiriqlar",completed()+" ta bajarilgan"],["Portfolio",state.projects.length+" ta loyiha"]].map(x=>`<div class="passport-skill"><b>${x[0]}</b><small>${x[1]}</small></div>`).join("");
}
function renderRoadmap(){
const steps=[["HTML asoslari","Semantika, sahifa tuzilishi va formalar bilan ishlash.","1-bosqich · Tavsiya etiladi"],["CSS va Responsive dizayn","Flexbox, Grid, ranglar va mobil qurilmaga moslash.","2-bosqich · Tavsiya etiladi"],["JavaScript asoslari","O‘zgaruvchilar, funksiyalar, massivlar va obyektlar.","3-bosqich · Tavsiya etiladi"],["DOM va API","Interaktiv sahifalar, hodisalar va tashqi API bilan ishlash.","4-bosqich · Keyingi qadam"],["Portfolio va real loyiha","O‘rganganlaringni bitta to‘liq loyihada namoyish et.","5-bosqich · Maqsad"]];
$("#roadmapList").innerHTML=steps.map((s,i)=>`<article class="roadmap-item"><h3>${s[0]}</h3><p>${s[1]}</p><small>${s[2]}</small></article>`).join("")
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function challengeModal(id){
const c=state.challenges.find(x=>x.id===id);if(!c)return;
openModal(`<div class="eyebrow">AMALIY TOPSHIRIQ</div><h2>${escapeHtml(c.title)}</h2><p>${escapeHtml(c.desc)}</p><div class="challenge-meta"><span>${c.level}</span><span>${c.time}</span><span>${c.skills}</span></div><label>Ishing havolasi yoki bajargan ishing haqida izoh<textarea id="submissionText" placeholder="Masalan: GitHub havolasi yoki bajargan ishim haqida qisqacha..."></textarea></label><p>Demo rejim: yuborilgan matn saqlanadi va namunaviy tavsiya beriladi. Bu haqiqiy AI baholashi emas.</p><button class="primary-btn" id="submitChallenge" data-id="${id}">Ishni topshirish</button>`);
}
function submitChallenge(id){
const val=$("#submissionText").value.trim();if(val.length<8){toast("Iltimos, ishing haqida batafsilroq yoz.");return}
const c=state.challenges.find(x=>x.id===id);c.done=true;c.submission=val;c.submittedAt=new Date().toISOString();save();closeModal();
openModal(`<div class="eyebrow">TOPSHIRIQ QABUL QILINDI</div><h2>Yaxshi ish!</h2><p><b>${escapeHtml(c.title)}</b> topshirig‘i demo rejimida yakunlandi.</p><div class="evaluation"><strong>Demo natija</strong><p>Topshirig‘ing saqlandi. Haqiqiy ball olish uchun PROOFY backend va AI baholash xizmatiga ulanishi kerak.</p><ul><li>Keyingi safar ishga GitHub yoki demo havolasini qo‘sh.</li><li>Kodingni boshqa qurilmalarda ham sinab ko‘r.</li><li>README va loyiha tavsifini yoz.</li></ul></div><button class="primary-btn" id="doneModal">Davom etish</button>`);
renderDashboard();renderChallenges();
}
document.addEventListener("click",e=>{
const nav=e.target.closest("[data-page]");if(nav){showPage(nav.dataset.page);return}
const go=e.target.closest("[data-go]");if(go){showPage(go.dataset.go);return}
const ch=e.target.closest("[data-challenge]");if(ch){challengeModal(Number(ch.dataset.challenge));return}
const del=e.target.closest("[data-delete-project]");if(del){state.projects=state.projects.filter(p=>p.id!==Number(del.dataset.deleteProject));save();renderProjects();renderDashboard();toast("Loyiha o‘chirildi.");return}
if(e.target.id==="submitChallenge"){submitChallenge(Number(e.target.dataset.id));return}
if(e.target.id==="doneModal"){closeModal();showPage("dashboard")}
});
$("#modalClose").onclick=closeModal;$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
document.querySelectorAll(".filter-chip").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter-chip").forEach(x=>x.classList.remove("active"));b.classList.add("active");state.filter=b.dataset.filter;renderChallenges()}));
$("#levelFilter").addEventListener("change",renderChallenges);
$("#addProject").onclick=()=>openModal(`<div class="eyebrow">PORTFOLIO</div><h2>Yangi loyiha qo‘shish</h2><label>Loyiha nomi<input id="projectTitle" maxlength="60" placeholder="Masalan: Online do‘kon"></label><label>Qisqacha tavsif<textarea id="projectDesc" maxlength="220" placeholder="Loyihang nima vazifa bajaradi?"></textarea></label><label>Texnologiyalar<input id="projectTag" maxlength="40" placeholder="HTML, CSS, JavaScript"></label><button class="primary-btn" id="saveProject">Portfolioga qo‘shish</button>`);
document.addEventListener("click",e=>{if(e.target.id==="saveProject"){const title=$("#projectTitle").value.trim(),desc=$("#projectDesc").value.trim(),tag=$("#projectTag").value.trim();if(!title||!desc){toast("Loyiha nomi va tavsifini kiriting.");return}state.projects.push({id:Date.now(),title,desc,tag:tag||"Loyiha",mark:String(state.projects.length+1).padStart(2,"0")});save();closeModal();renderProjects();renderDashboard();toast("Loyiha portfolioga qo‘shildi.")}});
$("#saveSettings").onclick=()=>{const n=$("#settingsName").value.trim();if(!n){toast("Ismingizni kiriting.");return}state.name=n;state.career=$("#careerSelect").value;save();renderDashboard();renderPassport();toast("Profil saqlandi.")};
$("#editProfile").onclick=()=>showPage("settings");
$("#copyPassport").onclick=async()=>{const link=location.href.split("#")[0]+"#passport";try{await navigator.clipboard.writeText(link);toast("Demo profil havolasi nusxalandi.")}catch{toast("Havola: "+link)}};
$("#resetDemo").onclick=()=>{if(confirm("Barcha demo o‘zgarishlarini tiklaysizmi?")){localStorage.clear();location.reload()}};
$("#themeToggle").onclick=()=>{state.dark=!state.dark;document.body.classList.toggle("dark",state.dark);save()};
$("#menuToggle").onclick=()=>$("#sidebar").classList.toggle("open");
document.body.classList.toggle("dark",state.dark);
renderDashboard();renderChallenges();renderProjects();renderPassport();renderRoadmap();
if(location.hash==="#passport")showPage("passport");
