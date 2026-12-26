const root="https://camushellraiser.github.io/";
const apps=[
["ip","IP Pulse","Monitoreo de IP y equipos","Tecnología","ip-pulse/","#3cbe9b","#147d79","wifi"],
["plex","Plex Library","Catálogo familiar de películas","Entretenimiento","plex-library/","#edbe52","#c17a18","film"],
["tools","Plex Tools","Portal de herramientas de Plex","Tecnología","plex-tools/","#f5a44d","#c56a23","server"],
["analytics","Plex Analytics","Estadísticas, subtítulos, actividad y usuarios","Tecnología","plex-tools/analytics/","#dfa75a","#aa7536","chart"],
["games","GameVault","Colección de videojuegos","Entretenimiento","gamevault/","#a78bf5","#7052ca","game"],
["family","FamilyHub","Organización familiar","Familia","https://familyhub.camushellraiser.workers.dev/","#f090a6","#cb5274","users"],
["travel","TravelSpend","Registro de gastos de viaje","Finanzas","plex-tools/travelspend/","#5fa8ef","#3271bf","plane"],
["balance","Balance Compartido","Deudas y abonos","Finanzas","plex-tools/balance/","#60bcad","#238577","wallet"],
["ireland","Encargos Irlanda","Registro de compras y encargos","Familia","encargos-irlanda/","#65b684","#29764f","bag"],
["money","Billetes del Mundo","Catálogo internacional de billetes","Colecciones","billetes-del-mundo/","#bd9b63","#8e6b3b","money"],
["aldo","Descubriendo a Aldo","Exploración y autoconocimiento","Colecciones","descubriendo-aldo/","#a18dd9","#6c55a8","brain"],
["music","MusicHub","Tu música, biblioteca y estadísticas de Spotify","Entretenimiento","musichub/","#3bca88","#17854d","music"],
["music-analytics","Music Analytics","Análisis de tu historial de Spotify","Entretenimiento","musichub/analytics.html","#4fba9b","#187c68","chart"],
["flags","FlagQuest · Banderas del Mundo","Banderas, geografía y juegos educativos","Familia","flagquest/","#7294f8","#3f57bf","flag"],
["colors","Chromatica","Combinaciones, paletas y mezclas de colores","Colecciones","chromatica/","#e392bd","#ae557f","palette"],
["homevisit","HomeVisit","Visitas escolares y portal familiar · Demo","Familia","homevisit/","#69b8dc","#367ea4","home"],
["recipes","Julia Recipebook","Recetario y biblioteca de pastelería","Familia","julia-recipebook/","#b76d8b","#7e3c56","book"],
["moviehub","MovieHub","Gestión remota de tu biblioteca multimedia","Tecnología","moviehub/","#657fd8","#394d9f","download"],
["cosmiatria","Cosmiatría Jalisco","Comparador de escuelas, costos y movilidad","Colecciones","cosmiatria-jalisco/","#d982ac","#a14a76","school"],
["animals","Animal Quest","Animales, sonidos y juegos bilingües","Familia","animal-quest/","#67bc81","#287b51","paw"],
["wonderquest","WonderQuest","Aprendizaje bilingüe y actividades de primaria","Familia","wonderquest/","#739bfa","#4e55b7","spark"],
["pokeatlas","PokéAtlas","Pokédex, cartas, evoluciones y juegos para aprender","Familia","pokeatlas/","#e8b74b","#b86a20","pokeball"],
["marvelatlas","MarvelAtlas","Personajes, poderes y mundos de Marvel en español e inglés","Familia","marvelatlas/","#e97a83","#ac344d","hero"]];
const paths={pokeball:"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h6m6 0h6\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",hero:"<path d=\"M12 2 4 5v7c0 5 4 8 8 10 4-2 8-5 8-10V5l-8-3Z\"/><path d=\"m12 6 1.5 3.4 3.7.4-2.8 2.5.8 3.7-3.2-2-3.2 2 .8-3.7-2.8-2.5 3.7-.4L12 6Z\"/>",copy:"<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/>",check:"<path d=\"m5 12 4 4L19 6\"/>",paw:"<ellipse cx=\"5.5\" cy=\"8\" rx=\"2\" ry=\"2.8\" transform=\"rotate(-25 5.5 8)\"/><ellipse cx=\"10\" cy=\"5\" rx=\"2\" ry=\"2.8\"/><ellipse cx=\"15\" cy=\"5\" rx=\"2\" ry=\"2.8\"/><ellipse cx=\"19\" cy=\"8\" rx=\"2\" ry=\"2.8\" transform=\"rotate(25 19 8)\"/><path d=\"M4.5 17c0-2.5 3-3.8 4.4-6 1.5-2.2 4.7-2.2 6.2 0 1.4 2.2 4.4 3.5 4.4 6 0 3-3.1 4-5.2 2.7a4.4 4.4 0 0 0-4.6 0C7.6 21 4.5 20 4.5 17Z\"/>",spark:"<path d=\"M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Zm7 0v4m-2-2h4M4 19v3m-1.5-1.5h3\"/>",download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',school:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m3-1v7"/>',music:"<path d=\"M9 18V5l12-3v13M9 9l12-3\"/><ellipse cx=\"6\" cy=\"18\" rx=\"3\" ry=\"2\"/><ellipse cx=\"18\" cy=\"15\" rx=\"3\" ry=\"2\"/>",flag:"<path d=\"M5 22V3m0 1c5-4 9 4 15 0v12c-6 4-10-4-15 0\"/>",palette:"<path d=\"M12 3a9 9 0 1 0 0 18h1a2.5 2.5 0 0 0 1-4.8 1 1 0 0 1 .5-1.9H17A4 4 0 0 0 21 10c0-4-4-7-9-7Z\"/><circle cx=\"7.5\" cy=\"10\" r=\".8\"/><circle cx=\"11\" cy=\"6.5\" r=\".8\"/><circle cx=\"16\" cy=\"7.5\" r=\".8\"/><circle cx=\"6.5\" cy=\"15\" r=\".8\"/>",home:"<path d=\"m3 10 9-7 9 7v10H3zM9 20v-6h6v6\"/>",book:"<path d=\"M12 5c-4-3-7-3-10-2v16c4-1 7 0 10 2 3-2 6-3 10-2V3c-3-1-6-1-10 2Zm0 0v16M5 8h4m-4 4h4m6-4h4m-4 4h4\"/>",wifi:'<path d="M2 8.5a16 16 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a4.5 4.5 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',film:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4"/>',server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',chart:'<path d="M4 4v16h16M8 15v-3m4 3V8m4 7V5m4 10v-5"/>',game:'<path d="M7 6h10c2 0 3 2 4 5l1 4c.5 3-2 4-4 2l-3-3H9l-3 3c-2 2-4.5 1-4-2l1-4c1-3 2-5 4-5Z"/><path d="M7 9v5m-2.5-2.5h5m6-1h.01m3 2h.01"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',plane:'<path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/>',wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 8V6l13-3v2m5 6h-6a2 2 0 0 0 0 4h6m-5-2h.01"/>',bag:'<path d="M5 8h14l2 13H3L5 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',money:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M2 9a4 4 0 0 0 4-4m12 0a4 4 0 0 0 4 4M2 15a4 4 0 0 1 4 4m12 0a4 4 0 0 1 4-4"/>',brain:'<path d="M12 5a3 3 0 0 0-5-2 4 4 0 0 0-4 5 4 4 0 0 0 0 7 4 4 0 0 0 5 5c2 1 4 0 4-2V5Zm0 0a3 3 0 0 1 5-2 4 4 0 0 1 4 5 4 4 0 0 1 0 7 4 4 0 0 1-5 5c-2 1-4 0-4-2M7 7c2 0 3 2 2 4m8-4c-2 0-3 2-2 4M6 16c2-1 3 0 3 2m9-2c-2-1-3 0-3 2"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',arrow:'<path d="M6 18 18 6M8 6h10v10"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',moon:'<path d="M20 15a8.5 8.5 0 0 1-11-11A9 9 0 1 0 20 15Z"/>'};
const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[name]+'</svg>';
// Original application icons, copied from their declared Apple touch icon or favicon.
const appIcons={
 "tools": "app-icons/tools-252e330f.png",
 "ip": "app-icons/ip-ae38b15b.png",
 "plex": "app-icons/plex-a3f63bd5.png",
 "analytics": "app-icons/analytics-871c837c.png",
 "games": "app-icons/games-eaca9850.png",
 "family": "app-icons/family-32f541b5.png",
 "travel": "app-icons/travel-2b064afa.png",
 "aldo": "app-icons/aldo-c8c7e89d.svg",
 "money": "app-icons/money-55dbcf91.png",
 "music": "app-icons/music-06716761.png",
 "music-analytics": "app-icons/music-06716761.png",
 "ireland": "app-icons/ireland-3ca011ec.png",
 "balance": "app-icons/balance-369f1685.png",
 "flags": "app-icons/flags-ac85bf72.png",
 "moviehub": "app-icons/moviehub-f3de9ca6.png",
 "colors": "app-icons/colors-56180200.png",
 "marvelatlas": "app-icons/marvelatlas-6a28e9b8.png",
 "recipes": "app-icons/recipes-c9e0eb37.png",
 "pokeatlas": "app-icons/pokeatlas-510c7b7e.png",
 "wonderquest": "app-icons/wonderquest-536e6c21.png",
 "cosmiatria": "app-icons/cosmiatria-90da1495.png",
 "animals": "app-icons/animals-2c68cba8.png"
};
const $=id=>document.getElementById(id);
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function save(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch{}}
let stored=read("myhub-favorites",[]);let favorites=new Set(Array.isArray(stored)?stored:[]),filter="Todos";
const filters=["Todos","Favoritos","Tecnología","Entretenimiento","Familia","Finanzas","Colecciones"];
const normalized=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function setFilter(name){filter=name;render()}
function render(){const q=normalized($("search").value.trim());const visible=apps.filter(a=>(filter==="Todos"||filter==="Favoritos"&&favorites.has(a[0])||a[3]===filter)&&normalized(a.slice(1,4).join(" ")).includes(q));$("filters").replaceChildren(...filters.map(name=>{const b=document.createElement("button");b.type="button";b.className="filter";b.textContent=name;b.setAttribute("aria-pressed",String(name===filter));b.onclick=()=>setFilter(name);return b}));$("apps").replaceChildren(...visible.map(a=>{const [id,name,desc,category,url,color,deep,icon]=a;const card=document.createElement("article");card.className="app";card.style.setProperty("--tile",color);card.style.setProperty("--deep",deep);const link=document.createElement("a");link.className="app-link";link.href=url.startsWith("https://")?url:root+url;link.innerHTML='<span class="app-icon">'+svg(icon)+'</span><h3>'+name+'</h3><p>'+desc+'</p><div class="card-bottom"><span>'+(id==="analytics"?"Acceso remoto":category)+'</span>'+svg("arrow")+'</div>';const asset=appIcons[id];if(asset){const tile=link.querySelector(".app-icon");const image=document.createElement("img");image.alt="";image.width=46;image.height=46;image.hidden=true;image.addEventListener("load",()=>{tile.classList.add("app-icon--original");image.hidden=false},{once:true});image.addEventListener("error",()=>image.remove(),{once:true});tile.append(image);image.src=asset}const button=document.createElement("button");button.type="button";button.className="fav";button.setAttribute("aria-label",(favorites.has(id)?"Quitar de favoritos: ":"Añadir a favoritos: ")+name);button.setAttribute("aria-pressed",String(favorites.has(id)));button.innerHTML=svg("star");button.onclick=()=>{favorites.has(id)?favorites.delete(id):favorites.add(id);save("myhub-favorites",[...favorites]);render();document.querySelector('[data-favorite="'+id+'"]')?.focus()};button.dataset.favorite=id;const copy=document.createElement("button");copy.type="button";copy.className="copy-link";copy.setAttribute("aria-label","Copiar URL de "+name);copy.title="Copiar URL";copy.innerHTML=svg("copy");copy.onclick=()=>copyDashboardUrl(link.href,name,copy);card.append(link,copy,button);return card}));$("count").textContent=apps.length;$("fav-count").textContent=apps.filter(a=>favorites.has(a[0])).length;$("result-count").textContent=visible.length+" de "+apps.length;$("section-title").textContent=filter==="Todos"?"Todos los dashboards":filter;$("empty").hidden=visible.length>0}
const media=matchMedia("(prefers-color-scheme: dark)");let theme=read("myhub-theme","auto");function applyTheme(){if(theme==="auto")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=theme;const dark=theme==="dark"||theme==="auto"&&media.matches;$("theme").innerHTML=svg(dark?"sun":"moon");$("theme").setAttribute("aria-label",dark?"Cambiar a modo claro":"Cambiar a modo oscuro");document.querySelector('meta[name="theme-color"]').content=dark?"#0d1420":"#f3f5f9"}
$("theme").onclick=()=>{theme=(theme==="dark"||theme==="auto"&&media.matches)?"light":"dark";save("myhub-theme",theme);applyTheme()};media.addEventListener?.("change",applyTheme);$("search").addEventListener("input",render);$("reset").onclick=()=>{$("search").value="";setFilter("Todos")};document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("search").focus()}});applyTheme();render();

let copyTimer;
function copyNotice(message){
 const toast=$("copy-toast");toast.textContent=message;toast.hidden=false;
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>{toast.hidden=true},2600);
}
async function copyDashboardUrl(url,name,button){
 let copied=false;
 try{
  if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url);copied=true;}
 }catch{}
 if(!copied){
  const previous=document.activeElement;
  const field=document.createElement("textarea");field.value=url;field.setAttribute("readonly","");
  field.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px";
  document.body.append(field);field.focus();field.select();field.setSelectionRange(0,url.length);
  try{copied=document.execCommand("copy")}catch{}finally{field.remove();previous?.focus?.()}
 }
 if(copied){button.innerHTML=svg("check");copyNotice("URL de "+name+" copiada");setTimeout(()=>{button.innerHTML=svg("copy")},1600);}
 else{window.prompt("Copia el enlace de "+name,url)}
}

// Update checks bypass cached HTML; user data and other dashboards are never cleared.
(function initializeUpdates(){
 const version=document.querySelector('meta[name="myhub-version"]')?.content;
 const scriptUrl=document.getElementById("myhub-app-script")?.getAttribute("src");
 if(!version||!scriptUrl)return;
 const button=$("check-update"),status=$("update-status"),base=new URL("./",document.baseURI);
 let running=false,lastCheck=0,registration=null,lastWorkerCheck=0;
 const setStatus=text=>{status.textContent=text};
 function versionFrom(page){const source=page.getElementById("myhub-app-script")?.getAttribute("src")||page.querySelector('script[src^="app.js"]')?.getAttribute("src");return source&&new URL(source,base).searchParams.get("v")}
 const current=versionFrom(document)||version;
 $("app-version").textContent="Versión "+current;
 function recentlyAttempted(next){
  try{const key="myhub-update-attempt",value=JSON.parse(sessionStorage.getItem(key)||"null");
   if(value?.version===next&&Date.now()-value.time<30000)return true;
   sessionStorage.setItem(key,JSON.stringify({version:next,time:Date.now()}))
  }catch{}
  return false;
 }
 async function checkForUpdate(manual=false){
  if(running||(!manual&&document.hidden)||(!manual&&Date.now()-lastCheck<2500))return;
  running=true;lastCheck=Date.now();button.disabled=true;
  if(manual)setStatus("Comprobando…");
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
  try{
   const probe=new URL("index.html",base);probe.searchParams.set("__myhub_check",String(Date.now()));
   const response=await fetch(probe,{cache:"no-store",credentials:"same-origin",signal:controller.signal});
   if(!response.ok)throw Error("Version unavailable");
   const page=new DOMParser().parseFromString(await response.text(),"text/html");
   const next=versionFrom(page);
   if(!next||!/^\d{8}-\d+$/.test(next))throw Error("Invalid version");
   const newer=next.localeCompare(current,undefined,{numeric:true})>0;
   if(newer){
    if(recentlyAttempted(next)){if(manual)setStatus("Actualización pendiente; inténtalo en unos segundos.");return;}
    setStatus("Actualizando…");
    const target=new URL(base);target.searchParams.set("v",next);target.searchParams.set("refresh",String(Date.now()));
    window.location.replace(target.href);return;
   }
   if(manual)setStatus("Estás al día");
  }catch{if(manual)setStatus("Sin conexión; intenta de nuevo.")}
  finally{clearTimeout(timeout);running=false;button.disabled=false}
  if(registration&&Date.now()-lastWorkerCheck>30000){lastWorkerCheck=Date.now();registration.update().catch(()=>{})}
 }
 button.addEventListener("click",()=>void checkForUpdate(true));
 const resume=()=>{if(!document.hidden)void checkForUpdate()};
 window.addEventListener("pageshow",resume);window.addEventListener("focus",resume);
 window.addEventListener("online",resume);document.addEventListener("visibilitychange",resume);
 setInterval(resume,300000);
 if("serviceWorker" in navigator&&location.protocol==="https:"){
  navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})
   .then(value=>{registration=value;lastWorkerCheck=Date.now()}).catch(()=>{});
 }
 void checkForUpdate();
})();
