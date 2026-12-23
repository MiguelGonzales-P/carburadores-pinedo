(function(){
const C=window.CONFIG,$=s=>document.querySelector(s);

// ÚNICA salida a WhatsApp: construye la URL solo con el mensaje recibido.
function openWhatsApp(message){
  const url="https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent(String(message));
  window.open(url,"_blank","noopener,noreferrer");
}
// Único listener para todos los [data-wa] (header, hero, cierre, menú flotante, estado vacío).
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-wa]");
  if(!el)return;
  e.preventDefault();
  openWhatsApp(el.dataset.wa);
  if(el.classList.contains("opt"))toggleMenu(false);
});

$("#yr").textContent=new Date().getFullYear();

// ---- Vitrina con pestañas ----
const grid=$("#grid"),tabs=$("#tabs"),LONG=450,MOVE=10;
function makeCard(p){
  const card=document.createElement("div");
  card.className="pcard";card.tabIndex=0;card.setAttribute("role","button");
  card.setAttribute("aria-label",p.title+". Especificaciones y detalle");
  card.innerHTML=`<img loading="lazy" draggable="false" src="${p.image}" alt="${p.title}">
    <div class="ptitle">${p.title}</div>
    <div class="pspecs"><ul>${p.specs.map(s=>`<li>${s}</li>`).join("")}</ul></div>`;
  let timer=null,sx=0,sy=0,fired=false,type="mouse";
  const cancel=()=>{clearTimeout(timer);timer=null};
  card.addEventListener("pointerdown",e=>{
    type=e.pointerType;fired=false;sx=e.clientX;sy=e.clientY;
    if(type==="mouse")return;
    cancel();timer=setTimeout(()=>{timer=null;fired=true;openModal(p)},LONG);
  });
  card.addEventListener("pointermove",e=>{if(timer&&Math.hypot(e.clientX-sx,e.clientY-sy)>MOVE)cancel()});
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>card.addEventListener(ev,cancel));
  card.addEventListener("contextmenu",e=>e.preventDefault());
  card.addEventListener("click",e=>{
    if(fired){fired=false;return}
    if(e.detail===0||type==="mouse"){openModal(p);return}
    const was=card.classList.contains("open");
    grid.querySelectorAll(".pcard.open").forEach(c=>c.classList.remove("open"));
    if(!was)card.classList.add("open");
  });
  card.addEventListener("keydown",e=>{if(e.key===" "){e.preventDefault();openModal(p)}});
  return card;
}
function render(cat){
  grid.innerHTML="";
  const list=C.vitrina.filter(p=>cat==="todo"||p.categoria===cat);
  if(!list.length){
    const label=(C.categorias.find(c=>c[0]===cat)||[,cat])[1].toLowerCase();
    const d=document.createElement("div");d.className="empty";
    d.innerHTML=`<p>Por ahora no mostramos ${label} en la muestra. ${C.disponibilidadTexto}.</p>
      <a class="btn btn-wa" href="#" data-wa="Hola, quiero consultar disponibilidad de ${label}.">💬 Consultar ${label}</a>`;
    grid.appendChild(d);return;
  }
  list.forEach(p=>grid.appendChild(makeCard(p)));
}
C.categorias.forEach(([id,label],i)=>{
  const b=document.createElement("button");
  b.type="button";b.className="tab";b.id="tab-"+id;b.textContent=label;
  b.setAttribute("role","tab");b.setAttribute("aria-selected",i===0);
  b.onclick=()=>{tabs.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t===b));render(id)};
  tabs.appendChild(b);
});
render("todo");

// ---- Modal de detalle ----
const lb=$("#lb");
function openModal(p){
  $("#lbImg").src=p.image;$("#lbImg").alt=p.title;$("#lbCap").textContent=p.title;
  $("#lbSpecs").innerHTML=p.specs.map(s=>`<li>${s}</li>`).join("");
  $("#lbWa").dataset.wa=p.waMessage;
  lb.hidden=false;document.body.style.overflow="hidden";$("#lbX").focus();
}
function closeModal(){lb.hidden=true;document.body.style.overflow=""}
$("#lbX").onclick=closeModal;lb.onclick=e=>{if(e.target===lb)closeModal()};

// ---- Botón flotante ----
const fab=$("#fab"),menu=$("#fabMenu");
function toggleMenu(o){menu.hidden=!o;fab.setAttribute("aria-expanded",o)}
fab.onclick=()=>toggleMenu(menu.hidden);$("#fabClose").onclick=()=>toggleMenu(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();toggleMenu(false)}});

// ---- Redes ----
$("#fbLink").href=C.facebook||"https://www.facebook.com/search/top?q="+encodeURIComponent("Carburadores Pinedo");
$("#igLink").href=C.instagram||"https://www.instagram.com/explore/search/keyword/?q=carburadores%20pinedo";
$("#ttLink").href=C.tiktok||"https://www.tiktok.com/search?q="+encodeURIComponent("Carburadores Pinedo");
if(C.facebook&&C.facebookEmbed){
  const e=$("#fbEmbed");e.hidden=false;
  e.innerHTML=`<iframe title="Facebook Carburadores Pinedo" loading="lazy" width="340" height="400" src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(C.facebook)}&tabs=timeline&width=340&height=400&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false" allow="encrypted-media"></iframe>`;
}
})();
