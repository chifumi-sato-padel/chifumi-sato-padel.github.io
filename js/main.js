/* ===== 差し替えポイント / EDIT HERE ===== */
const INSTAGRAM_ID = "chifumi1204_107";   // Instagram ID（@なし）
const EMAIL = "your-email@example.com";      // 連絡用メールアドレス
/* ====================================== */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const IG="https://www.instagram.com/"+INSTAGRAM_ID+"/";
const page=document.body.dataset.page||"top";
const NAV=[["index.html","TOP","n_top","top"],["profile.html","PROFILE","n_profile","profile"],["support.html","SUPPORT PROJECT","n_support","support"],["media.html","MEDIA","n_media","media"],["contact.html","CONTACT","n_contact","contact"]];
const igSvg='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>';
const mailSvg='<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.200L4.500 7H4v.6l8 5.600 8-5.600V7h-.5L12 12.200zM4 9.100V17h16V9.100l-8 5.600-8-5.600z"/></svg>';
const heart='<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 21s-8-5.300-8-11a4.500 4.500 0 018-2.800A4.500 4.500 0 0120 10c0 5.700-8 11-8 11z"/></svg>';

/* header */
const hd=document.createElement("header");hd.className="header";
hd.innerHTML=`
<div class="menu_area"><a class="menu" role="button" tabindex="0" aria-label="Menu"><span class="menu_line menu_line--top"></span><span class="menu_line menu_line--bottom"></span><span class="menu_label">MENU</span></a></div>
<ul class="header_icon"><li><a href="support.html" aria-label="Support">${heart}</a></li><li><a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${igSvg}</a></li><li><a href="mailto:${EMAIL}" aria-label="Mail">${mailSvg}</a></li></ul>
<div class="lang"><button data-l="ja">JP</button><button data-l="en">EN</button><button data-l="es">ES</button></div>
<div class="header_name en"><a href="index.html">CHIFUMI SATO</a></div>
<nav class="gnav"><div class="gnav_wrap">
<ul class="gnav_menu">${NAV.map(n=>`<li><a href="${n[0]}"><span class="en">${n[1]}</span><span class="jp" data-i="${n[2]}"></span></a></li>`).join("")}</ul>
<ul class="gnav_sns"><li><a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${igSvg}</a></li><li><a href="mailto:${EMAIL}" aria-label="Mail">${mailSvg}</a></li></ul>
<a class="gnav_banner" href="support.html"><img src="img/samui2.jpg" alt="Support Project" style="aspect-ratio:4/3;object-fit:cover;object-position:50% 30%"></a>
</div></nav>`;
document.body.prepend(hd);
const menu=hd.querySelector(".menu");
const toggle=()=>{hd.classList.toggle("open");document.body.classList.toggle("noscroll",hd.classList.contains("open"))};
menu.onclick=toggle;menu.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle()}};
$$(".gnav a").forEach(a=>a.addEventListener("click",()=>{if(hd.classList.contains("open"))toggle()}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&hd.classList.contains("open"))toggle()});

/* footer */
const ft=document.createElement("footer");ft.className="footer";
ft.innerHTML=`<a class="to_top en" href="#">▲ <span data-i="back"></span></a>
<ul class="f_nav en">${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join("")}</ul>
<p class="f_credit" data-i="credit"></p><p class="en">© Chifumi Sato</p>`;
document.body.appendChild(ft);

/* i18n */
function setLang(l){
  if(!T[l])l="ja";
  document.documentElement.lang=l;
  $$("[data-i]").forEach(e=>{const v=T[l][e.dataset.i];if(v==null)return;
    if(v.includes("<em>"))e.innerHTML=v;
    else if(v.includes("\n")){e.textContent="";v.split("\n").forEach((p,i)=>{if(i)e.appendChild(document.createElement("br"));e.appendChild(document.createTextNode(p))})}
    else e.textContent=v});
  $$(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===l));
  const t=T[l]["title_"+page];if(t)document.title=t+" | CHIFUMI SATO";
  try{localStorage.setItem("lang",l)}catch(e){}
}
$$(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
let init="ja";
try{init=localStorage.getItem("lang")||(navigator.language||"ja").slice(0,2)}catch(e){}
setLang(["ja","en","es"].includes(init)?init:"en");
$$("[data-ig]").forEach(a=>{a.href=IG;a.target="_blank";a.rel="noopener"});
$$("[data-mail]").forEach(a=>a.href="mailto:"+EMAIL);
$$("[data-mailtext]").forEach(a=>a.textContent=EMAIL);
$$("[data-igtext]").forEach(a=>a.textContent="@"+INSTAGRAM_ID);

/* hero slider (crossfade + slow zoom, like the reference) */
const slides=$$(".kv .slide");
if(slides.length>1){let i=0;setInterval(()=>{slides[i].classList.remove("on");i=(i+1)%slides.length;slides[i].classList.add("on")},6000)}

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(e=>io.observe(e));
})();
