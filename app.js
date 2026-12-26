const apps = [
 {id:"nova-ai",name:"Nova AI Assistant",category:"Inteligență artificială",icon:"✧",gradient:"linear-gradient(135deg,#62e4ed,#a68aff)",developer:"KYRIE LAB • demo",version:"Demo 1.0",description:"Un concept de asistent digital pentru întrebări, idei, planificare și organizarea activităților zilnice.",features:["Interfață de asistent conversațional","Pregătit pentru conectarea unui serviciu AI","Istoric și instrumente — planificate"],source:"Înregistrare demonstrativă",url:"",featured:1},
 {id:"pixel-forge",name:"Pixel Forge Studio",category:"Creativitate",icon:"✦",gradient:"linear-gradient(135deg,#ff9a9e,#fad0c4)",developer:"Creative tools • demo",version:"Demo 1.0",description:"Spațiu conceptual pentru instrumente foto, design și creație vizuală.",features:["Spațiu de lucru creativ","Fluxuri foto și design — planificate","Exporturi — planificate"],source:"Înregistrare demonstrativă",url:"",featured:2},
 {id:"orbit-notes",name:"Orbit Notes",category:"Productivitate",icon:"◉",gradient:"linear-gradient(135deg,#a1c4fd,#c2e9fb)",developer:"Productivity • demo",version:"Demo 1.0",description:"Un concept de notițe și organizare pentru idei, proiecte și liste personale.",features:["Organizare pe proiecte","Căutare și etichete — planificate","Sincronizare — necesită backend"],source:"Înregistrare demonstrativă",url:"",featured:3},
 {id:"neon-racer",name:"Neon Racer",category:"Jocuri",icon:"➤",gradient:"linear-gradient(135deg,#f6d365,#fda085)",developer:"Games • demo",version:"Demo 1.0",description:"Titlu demonstrativ pentru categoria jocuri și divertisment.",features:["Pagină de prezentare","Compatibilitate și distribuție — de implementat","Nu include joc instalabil"],source:"Înregistrare demonstrativă",url:"",featured:4},
 {id:"file-pilot",name:"File Pilot",category:"Utilitare",icon:"▱",gradient:"linear-gradient(135deg,#84fab0,#8fd3f4)",developer:"Utilities • demo",version:"Demo 1.0",description:"Concept de instrument pentru organizarea și explorarea fișierelor digitale.",features:["Fișă de aplicație","Sistem de categorii","Nu accesează fișierele dispozitivului"],source:"Înregistrare demonstrativă",url:"",featured:5},
 {id:"voice-weaver",name:"Voice Weaver",category:"Creativitate",icon:"♫",gradient:"linear-gradient(135deg,#d4fc79,#96e6a1)",developer:"Audio tools • demo",version:"Demo 1.0",description:"Concept pentru unelte audio, voce și producție creativă.",features:["Prezentare instrumente audio","Generare audio — necesită integrare","Nu redă și nu generează audio în această versiune"],source:"Înregistrare demonstrativă",url:"",featured:6},
 {id:"task-pulse",name:"Task Pulse",category:"Productivitate",icon:"✓",gradient:"linear-gradient(135deg,#fbc2eb,#a6c1ee)",developer:"Productivity • demo",version:"Demo 1.0",description:"Concept de planificator pentru obiective, sarcini și progres.",features:["Fișă de produs","Liste și mementouri — planificate","Notificări — necesită backend/aplicație nativă"],source:"Înregistrare demonstrativă",url:"",featured:7},
 {id:"secure-check",name:"Secure Check",category:"Utilitare",icon:"◇",gradient:"linear-gradient(135deg,#89f7fe,#66a6ff)",developer:"Security • demo",version:"Demo 1.0",description:"Fișă demonstrativă pentru viitorul centru de transparență și siguranță al platformei.",features:["Politică de surse","Pregătit pentru afișarea rezultatelor unui audit real","Nu scanează fișiere în această versiune"],source:"Înregistrare demonstrativă",url:"",featured:8}
];
const $ = s => document.querySelector(s);
const appGrid=$("#appGrid"), searchInput=$("#searchInput");
let activeCategory="Toate", favorites=JSON.parse(localStorage.getItem("kf-favorites")||"[]"), favoritesOnly=false;
let userApps=JSON.parse(localStorage.getItem("kf-submissions")||"[]");
let toastTimer;
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
function allApps(){return [...userApps,...apps]}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 let q=searchInput.value.trim().toLowerCase();
 let list=allApps().filter(a=>(activeCategory==="Toate"||a.category===activeCategory)&&(!favoritesOnly||favorites.includes(a.id))&&(!q||[a.name,a.category,a.description,a.developer].join(" ").toLowerCase().includes(q)));
 const sort=$("#sortSelect").value;if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));else if(sort==="new")list.reverse();else list.sort((a,b)=>(a.featured||99)-(b.featured||99));
 $("#catalogTitle").textContent=favoritesOnly?"Aplicațiile tale favorite":activeCategory==="Toate"?"Aplicații recomandate":activeCategory;
 $("#resultCount").textContent=`${list.length} ${list.length===1?"rezultat":"rezultate"} · catalog demonstrativ`;
 $("#favCount").textContent=favorites.length;
 appGrid.innerHTML=list.map(a=>`<article class="app-card">
   <div class="app-top"><div class="app-icon" style="background:${a.gradient||"linear-gradient(135deg,#62e4ed,#a68aff)"}">${escapeHTML(a.icon||"✧")}</div><div class="app-title"><b>${escapeHTML(a.name)}</b><small>${escapeHTML(a.developer)}</small></div><button class="heart ${favorites.includes(a.id)?"saved":""}" data-fav="${escapeHTML(a.id)}" aria-label="Adaugă la favorite">${favorites.includes(a.id)?"♥":"♡"}</button></div>
   <p class="app-desc">${escapeHTML(a.description)}</p><div class="app-meta"><span class="tag">${escapeHTML(a.category)}</span><span class="version">${escapeHTML(a.version||"Propunere")}</span></div>
   <div class="card-bottom"><button class="details-btn" data-detail="${escapeHTML(a.id)}">Vezi detalii ↗</button><span class="source-note">DEMO / PREVIEW</span></div></article>`).join("");
 $("#emptyState").hidden=list.length>0;
}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("kf-favorites",JSON.stringify(favorites));render()}
function openDetails(id){
 const a=allApps().find(x=>x.id===id);if(!a)return;
 $("#appDetails").innerHTML=`<div class="eyebrow">FIȘĂ APLICAȚIE · PREVIEW</div><div class="detail-head"><div class="app-icon" style="background:${a.gradient||"linear-gradient(135deg,#62e4ed,#a68aff)"}">${escapeHTML(a.icon||"✧")}</div><div><h2>${escapeHTML(a.name)}</h2><p>${escapeHTML(a.developer)} · ${escapeHTML(a.category)}</p></div></div><p class="detail-copy">${escapeHTML(a.description)}</p><div class="detail-block"><h3>Informații</h3><p class="detail-copy">Versiune afișată: ${escapeHTML(a.version||"Nespecificată")}<br>Sursă: ${escapeHTML(a.source||"Nespecificată")}</p></div><div class="detail-block"><h3>Funcții / note</h3><ul class="detail-copy">${(a.features||["Detalii în curs de completare"]).map(x=>`<li>${escapeHTML(x)}</li>`).join("")}</ul></div><div class="notice">Aceasta este o înregistrare demonstrativă. Nu este disponibil un fișier de instalare și nu a fost efectuată o scanare de securitate. Instalează aplicații numai din surse oficiale verificate.</div><div class="detail-actions">${a.url?`<a class="primary-btn" href="${escapeHTML(a.url)}" target="_blank" rel="noopener noreferrer">Deschide sursa oficială ↗</a>`:""}<button class="secondary-btn" id="detailFav">${favorites.includes(a.id)?"♥ În favorite":"♡ Adaugă la favorite"}</button></div>`;
 $("#detailFav").addEventListener("click",()=>{toggleFavorite(id);openDetails(id)});$("#appDialog").showModal();
}
document.addEventListener("click",e=>{
 const fav=e.target.closest("[data-fav]");if(fav){toggleFavorite(fav.dataset.fav);return}
 const detail=e.target.closest("[data-detail]");if(detail)openDetails(detail.dataset.detail);
 const close=e.target.closest("[data-close]");if(close)$("#"+close.dataset.close).close();
});
searchInput.addEventListener("input",render);$("#clearSearch").addEventListener("click",()=>{searchInput.value="";render();searchInput.focus()});
$("#sortSelect").addEventListener("change",render);
$("#categoryGrid").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;favoritesOnly=false;$("#showFavorites").classList.remove("selected");document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("selected",x===b));render()});
$("#showFavorites").addEventListener("click",()=>{favoritesOnly=!favoritesOnly;activeCategory="Toate";document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("selected",x.dataset.category==="Toate"));$("#showFavorites").classList.toggle("selected",favoritesOnly);render()});
$("#favoritesNav").addEventListener("click",()=>{$("#showFavorites").click();$("#catalog").scrollIntoView({behavior:"smooth"})});
$("#resetFilters").addEventListener("click",()=>{activeCategory="Toate";favoritesOnly=false;searchInput.value="";$("#showFavorites").classList.remove("selected");document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("selected",x.dataset.category==="Toate"));render()});
$("#submitOpen").addEventListener("click",()=>$("#submitDialog").showModal());
$("#submitForm").addEventListener("submit",e=>{e.preventDefault();const name=$("#newName").value.trim(),url=$("#newUrl").value.trim();if(url&&!/^https:\/\//i.test(url)){toast("Folosește un link HTTPS.");return}userApps.unshift({id:"user-"+Date.now(),name,category:$("#newCategory").value,icon:"✧",gradient:"linear-gradient(135deg,#62e4ed,#a68aff)",developer:"Propunere comunitate",version:"În așteptarea verificării",description:$("#newDescription").value.trim(),features:["Propunere salvată local în acest browser","Necesită verificarea sursei înainte de publicare"],source:"Propunere locală",url,featured:0});localStorage.setItem("kf-submissions",JSON.stringify(userApps));e.target.reset();$("#submitDialog").close();activeCategory="Toate";favoritesOnly=false;$("#resetFilters").click();toast("Propunerea a fost salvată pe acest dispozitiv.");});
$("#themeBtn").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("kf-theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("kf-theme")==="light")document.body.classList.add("light");
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&document.activeElement!==searchInput&&document.activeElement.tagName!=="TEXTAREA"&&document.activeElement.tagName!=="INPUT"){searchInput.focus()}});
$("#year").textContent=new Date().getFullYear();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
