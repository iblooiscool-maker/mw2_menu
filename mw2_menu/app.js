const $=id=>document.getElementById(id),nav=$("nav"),flat=[],cache={};
let f=0,chosen=null,lastM=null,bgKey="",bgIdx=0;
function tryImg(url,ok){if(!url||cache[url]===false)return;if(cache[url]){ok(url);return}
const i=new Image();i.onload=()=>{cache[url]=true;ok(url)};i.onerror=()=>{cache[url]=false};i.src=url}

/* placeholder backdrop, drawn once; replaced by any image you add */
let BD=null;
function backdrop(){if(BD)return BD;try{const c=document.createElement("canvas");c.width=1280;c.height=720;const g=c.getContext("2d");
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
g.fillStyle="#080b09";g.fillRect(0,0,1280,720);
let r=g.createRadialGradient(700,260,40,700,300,720);r.addColorStop(0,"rgba(95,125,85,.6)");r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.fillRect(0,0,1280,720);
r=g.createRadialGradient(1020,660,20,1020,660,440);r.addColorStop(0,"rgba(225,125,45,.30)");r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.fillRect(0,0,1280,720);
[[520,-40,150,.10],[760,-40,200,.08],[980,-40,120,.07]].forEach(([x,y,w,al])=>{g.save();g.translate(x,y);g.rotate(-.32);const lg=g.createLinearGradient(0,0,0,860);lg.addColorStop(0,"rgba(170,205,150,"+al+")");lg.addColorStop(1,"rgba(170,205,150,0)");g.fillStyle=lg;g.fillRect(-w/2,0,w,860);g.restore()});
for(let i=0;i<16;i++){const x=R()*1280,y=380+R()*340,rad=160+R()*260,al=.05+R()*.07;g.save();g.translate(x,y);g.scale(1.8,.55);
const rg=g.createRadialGradient(0,0,0,0,0,rad);rg.addColorStop(0,"rgba(130,160,130,"+al+")");rg.addColorStop(1,"rgba(130,160,130,0)");g.fillStyle=rg;g.beginPath();g.arc(0,0,rad,0,7);g.fill();g.restore()}
r=g.createRadialGradient(640,360,260,640,360,780);r.addColorStop(0,"rgba(0,0,0,0)");r.addColorStop(1,"rgba(0,0,0,.8)");g.fillStyle=r;g.fillRect(0,0,1280,720);
for(let i=0;i<5000;i++){g.fillStyle="rgba(255,255,255,"+(R()*.05)+")";g.fillRect(R()*1280,R()*720,1.5,1.5)}
BD='url("'+c.toDataURL("image/jpeg",.82)+'")'}catch(e){BD="none"}return BD}

const BL=[$("bg"),$("bg2")];
function setBg(val){const key=val||"fallback";if(key===bgKey)return;bgKey=key;const n=BL[1-bgIdx],o=BL[bgIdx];
n.style.backgroundImage=val||backdrop();
n.classList.add("on");o.classList.remove("on");bgIdx=1-bgIdx}

/* build the mode list */
MENU.groups.forEach((grp,gi)=>{const s=document.createElement("section");s.className="group";s.setAttribute("aria-labelledby","g"+gi);
const h=document.createElement("h3");h.setAttribute("aria-level","2");h.id="g"+gi;h.textContent=grp.label;if(grp.hideLabel)h.className="sr";s.appendChild(h);
if(grp.note){const n=document.createElement("p");n.className="note";n.textContent=grp.note;s.appendChild(n)}
grp.modes.forEach(m=>{const idx=flat.length,b=document.createElement("button");b.className="row"+(m.primary?" qp":"");
b.innerHTML=(m.primary?'':'<span class="thumb" aria-hidden="true"></span>')+'<span class="arrow" aria-hidden="true">▶</span><span class="name"></span><span class="state"><i aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M4.5 12.5l5 5L19.5 6.5"/></svg></i><span class="lbl">Selected</span></span>';
b.querySelector(".name").textContent=m.name;
const th=b.querySelector(".thumb");if(th){th.style.backgroundImage=m.fallback;tryImg(m.thumb,u=>th.style.backgroundImage='url("'+u+'")')}
b.onclick=()=>{setFocus(idx);choose()};
b.onpointerenter=ev=>{if(ev.pointerType==="mouse"&&f!==idx){f=idx;render()}};
flat.push({b,m,gi});s.appendChild(b);
if(m.caption){const c=document.createElement("p");c.className="caption";c.textContent=m.caption;s.appendChild(c)}});nav.appendChild(s)});

function render(){flat.forEach((o,i)=>{o.b.classList.toggle("focus",i===f);o.b.classList.toggle("chosen",o.m===chosen);
o.b.tabIndex=i===f?0:-1;o.b.setAttribute("aria-current",i===f?"true":"false");
o.b.setAttribute("aria-label",o.m.name+(o.m===chosen?", selected":""))});
const m=flat[f].m;$("t").textContent=m.name;$("d").textContent=m.desc;$("tag").textContent=m.tag;const fl=$("facts");fl.textContent="";(m.facts||[]).forEach(([k,v])=>{const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=k;dd.textContent=v;fl.append(dt,dd)});
if(m!==lastM){lastM=m;const cd=document.querySelector(".card");cd.classList.remove("swap");void cd.offsetWidth;cd.classList.add("swap")}
setBg(cache[MENU.background]?'url("'+MENU.background+'")':null);
const pic=$("pic");pic.setAttribute("aria-label",m.alt||"");pic.style.backgroundImage=(m.fallback||"none")+","+backdrop();pic.style.backgroundBlendMode="soft-light,normal";$("artnote").textContent="";
tryImg(m.art,u=>{if(flat[f]&&flat[f].m===m){pic.style.backgroundImage='url("'+u+'")';pic.style.backgroundBlendMode="normal";$("artnote").textContent=m.credit||""}});
$("go").textContent=m===chosen?"Selected":"Select this mode"}
tryImg(MENU.background,()=>render());
function setFocus(i){f=Math.max(0,Math.min(flat.length-1,i));render();flat[f].b.focus({preventScroll:true});flat[f].b.scrollIntoView({block:"nearest"})}
function choose(){chosen=flat[f].m;render()}
function jumpGroup(d){const g=flat[f].gi+d,i=flat.findIndex(o=>o.gi===g);if(i>=0)setFocus(i)}
$("go").onclick=choose;

/* scaling */
const st=$("stage"),wrap=$("wrap");
function fit(){document.body.classList.toggle("flow",innerWidth<1100);st.style.transform="none";wrap.style.width="";wrap.style.height=""}

/* no options menu (out of scope): follow the system's contrast / motion settings only */
const mq=q=>{try{return matchMedia(q).matches}catch(e){return false}};
document.body.classList.toggle("hc",mq("(prefers-contrast: more)"));document.body.classList.toggle("rm",mq("(prefers-reduced-motion: reduce)"));
tryImg("assets/images/logo.png",u=>{const l=$("logo");l.src=u;l.hidden=false});

addEventListener("keydown",e=>{
if(e.key==="ArrowDown"){e.preventDefault();setFocus(f+1)}
else if(e.key==="ArrowUp"){e.preventDefault();setFocus(f-1)}
else if(e.key==="PageDown"){e.preventDefault();jumpGroup(1)}
else if(e.key==="PageUp"){e.preventDefault();jumpGroup(-1)}});
addEventListener("resize",fit);render();fit();
