var sm=Object.defineProperty;var $s=(n,e)=>{for(var t in e)sm(n,t,{get:e[t],enumerable:!0})};var G=n=>document.querySelector(n),ee=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),fe=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`,ct={lire(n,e){try{return JSON.parse(localStorage.getItem("ka."+n))??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("ka."+n,JSON.stringify(e))}catch{}}},It=n=>{let e=String(n??"").split(" // ");return e.length===1?ee(n):e.map(t=>{let i=t.match(/^([^:]{2,60}) : (.*)$/);return`<span class="pz">${i?`<b>${ee(i[1])}</b> ${ee(i[2])}`:ee(t)}</span>`}).join("")};var jh=(n,e,t)=>{for(let i=n;i&&i!==e.parentElement;i=i.parentElement){let[s,r,a]=t==="y"?[i.scrollHeight,i.clientHeight,i.scrollTop]:[i.scrollWidth,i.clientWidth,i.scrollLeft];if(s>r+2&&a>1&&/auto|scroll/.test(getComputedStyle(i)[t==="y"?"overflowY":"overflowX"]))return!0}return!1},rm=n=>{let e=n.closest(".zoomable");return e&&/scale\((?!1\))/.test(e.style.transform)},Xh=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Ws(n,e){let t=null,i=()=>n.querySelector(".corps")||n,s=(c,l)=>{c.style.transform=l},r=()=>{n.classList.remove("tire"),s(n,""),i()!==n&&(i().style.transition="",s(i(),"")),n.style.opacity=""};n.addEventListener("touchstart",c=>{t&&(r(),t=null);let l=c.target;if(c.touches.length!==1||e.libre?.()===!1||l.closest("input,select,textarea,.poignee")||rm(l))return;let h=c.touches[0];t={x:h.clientX,y:h.clientY,c:l,h:"",p:[[c.timeStamp,h.clientX,h.clientY]]}},{passive:!0}),n.addEventListener("touchmove",c=>{if(!t)return;if(c.touches.length>1){r(),t=null;return}let l=c.touches[0],h=l.clientX-t.x,u=l.clientY-t.y;if(t.p.push([c.timeStamp,l.clientX,l.clientY]),t.p.length>6&&t.p.shift(),!t.h){if(Math.max(Math.abs(h),Math.abs(u))<4)return;let d=!!t.c.closest(".tete");if(Math.abs(u)>Math.abs(h)?t.h=u>0&&e.ferme&&(d||!jh(t.c,n,"y"))?"bas":u<0&&d&&e.monte?"haut":"non":t.h=h>0&&e.recule&&h>Math.abs(u)*1.4&&!jh(t.c,n,"x")?"droite":"non",t.h==="non"||!c.cancelable){t=null;return}t.h==="bas"&&(n.classList.add("tire"),document.activeElement?.blur?.()),t.h==="droite"&&(i().style.transition="none")}c.cancelable&&c.preventDefault(),t.h==="bas"?s(n,`translateY(${Math.max(0,u)}px)`):t.h==="droite"&&s(i(),`translateX(${Math.max(0,h*.6).toFixed(1)}px)`)},{passive:!1});let a=c=>{if(!t)return;let l=t,h=c.changedTouches[0],u=h.clientX-l.x,d=h.clientY-l.y,[p,m,v]=l.p[0],g=Math.max(16,c.timeStamp-p),f=(h.clientX-m)/g,w=(h.clientY-v)/g,S=c.type==="touchend";if(t=null,!!l.h){if(l.h==="bas"&&S&&(d>Math.min(170,n.offsetHeight*.3)&&w>-.1||d>28&&w>.45))return o(d);if(r(),l.h==="haut"&&S&&d<-24&&e.monte(),l.h==="droite"&&S&&(u>innerWidth*.38&&f>-.1||u>45&&f>.3)){e.recule();let x=i();x!==n&&n.classList.contains("ouvre")&&(x.classList.remove("revient"),x.offsetWidth,x.classList.add("revient"))}}},o=c=>{if(n.classList.remove("tire"),e.feuille&&/transform/.test(getComputedStyle(n).transitionProperty)){n.offsetWidth,e.ferme(),s(n,"");return}n.style.transition=Xh()?"none":"transform .18s ease-in, opacity .18s",s(n,`translateY(${c+90}px)`),n.style.opacity=0,setTimeout(()=>{e.ferme(),n.style.transition=n.style.opacity="",s(n,"")},Xh()?0:180)};n.addEventListener("touchend",a,{passive:!0}),n.addEventListener("touchcancel",a,{passive:!0})}var am=()=>[...document.querySelectorAll("#grand .tete button")].find(n=>/^Revenir/.test(n.getAttribute("aria-label")||""));function Yh({fermer:n,deselectionner:e,jeu:t,grandir:i}){let s=()=>(am()||G("#grand .tete [data-p=ferme]"))?.click(),r=u=>G(u).classList.contains("ouvre"),a=()=>!t();Ws(G("#grand"),{feuille:1,libre:a,recule:s,monte:()=>i("grand"),ferme:()=>G("#grand .tete [data-p=ferme]")?G("#grand .tete [data-p=ferme]").click():n("grand")}),Ws(G("#panneau"),{feuille:1,libre:a,monte:()=>i("panneau"),ferme:()=>n("panneau")}),Ws(G("#info"),{feuille:1,libre:a,monte:()=>i("info"),ferme:e}),Ws(G("#menu"),{ferme:()=>{G("#menu").hidden=!0}}),Ws(G("#recherche .rech"),{ferme:()=>{G("#recherche").hidden=!0}}),Ws(G("#aide"),{ferme:()=>G("#aide").close()});let o=()=>G("#aide").open||!G("#recherche").hidden||!G("#menu").hidden||["#grand","#info","#panneau"].some(r),c=!1,l=()=>{if(!(c||!o()))try{history.pushState({ka:1},""),c=!0}catch{}};addEventListener("popstate",()=>{c=!1,G("#aide").open?G("#aide").close():G("#recherche").hidden?G("#menu").hidden?t()||(r("#grand")?s():r("#info")?e():r("#panneau")&&n("panneau")):G("#menu").hidden=!0:G("#recherche").hidden=!0,setTimeout(l,0)});let h=new MutationObserver(l);for(let u of["#grand","#info","#panneau","#menu","#recherche","#aide"])h.observe(G(u),{attributes:!0,attributeFilter:["class","hidden","open"]});addEventListener("click",()=>setTimeout(l,0),!0)}var ls=navigator.userAgent,om=/iPad/.test(ls)||/Macintosh/.test(ls)&&navigator.maxTouchPoints>1,Oi=om||/iPhone|iPod/.test(ls),Mc=/Android/.test(ls),cm=()=>!!window.__KA_PWA,lm=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,yc=/FBAN|FBAV|Instagram|Snapchat|musical_ly|TikTok|Bytedance|LinkedInApp|Pinterest|\bLine\/|GSA\/|; wv\)/.test(ls)||Oi&&!/Safari\//.test(ls),um='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M8 7l4-3.8L16 7M8 10H6.5A1.5 1.5 0 0 0 5 11.500v7A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.500v-7a1.5 1.5 0 0 0-1.5-1.500H16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',Jh=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${n.map(([e,t])=>`<circle cx="${e}" cy="${t}" r="1.9"/>`).join("")}</svg>`,hm=Jh([[5,12],[12,12],[19,12]]),Kh=Jh([[12,5],[12,12],[12,19]]),dm='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',fm='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/></svg>',Na='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 8.500v7M8.5 12h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';function pm(){return yc?[[Oi?hm:Kh,"Ouvre le menu de cette page","Souvent trois points, en haut ou en bas"],[fm,Oi?"Choisis d\u2019ouvrir dans Safari":"Choisis d\u2019ouvrir dans le navigateur","Sinon, copie le lien et colle-le dans "+(Oi?"Safari":"Chrome")],[Na,"Suis les \xE9tapes qui s\u2019afficheront","Elles seront adapt\xE9es \xE0 ton navigateur"]]:Oi?[[um,"Touche Partager","Comme pour envoyer la page \xE0 un ami. Bouton en haut ou en bas, parfois rang\xE9 derri\xE8re les trois points"],[Na,"Choisis \xAB Sur l\u2019\xE9cran d\u2019accueil \xBB","Le petit logo plus, sous Messages et WhatsApp. Fais d\xE9filer vers le bas si besoin"],[fe("ok"),"Touche \xAB Ajouter \xBB","En haut \xE0 droite"]]:/SamsungBrowser/.test(ls)?[[dm,"Ouvre le menu","Les trois traits, en bas \xE0 droite"],[Na,"Choisis \xAB Ajouter la page \xE0 \xBB","Puis \xAB \xC9cran d\u2019accueil \xBB"],[fe("ok"),"Touche \xAB Ajouter \xBB","L\u2019ic\xF4ne appara\xEEt avec tes applis"]]:[[Kh,"Ouvre le menu du navigateur","Les trois points, en haut ou en bas \xE0 droite"],[Na,"Choisis \xAB Ajouter \xE0 l\u2019\xE9cran d\u2019accueil \xBB","Ou \xAB Installer l\u2019application \xBB"],[fe("ok"),"Confirme l\u2019ajout","L\u2019ic\xF4ne appara\xEEt avec tes applis"]]}var qs=null,Fn=null,Sc=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),qs=n,Fn?.open&&Fn.querySelector(".poser")&&Fa()});addEventListener("appinstalled",()=>{qs=null,Fn?.open&&Fn.querySelector(".poser")&&Fn.close(),Sc?.("Kin\xE9Atlas est sur ton \xE9cran d\u2019accueil")});var Zh=null,Qh=(n,e)=>{Zh=n,Sc=e},wc=()=>cm()&&!lm()&&(Oi||Mc||!!qs);function Fa(){let n=!!qs&&!yc,e=Oi||Mc;Fn=Zh(`<div class="poser"><div class="apercu"><img src="icone-192.png" width="64" height="64" alt=""><div><h2 id="aideT" tabindex="-1" autofocus>${e?"Mets Kin\xE9Atlas sur ton \xE9cran d\u2019accueil":"Installe Kin\xE9Atlas"}</h2></div></div>
<p>Il s\u2019ouvre comme une appli, en plein \xE9cran, m\xEAme sans connexion apr\xE8s la premi\xE8re ouverture.${e?" Commence par l\xE0 : tes r\xE9visions seront gard\xE9es dans l\u2019appli.":""}</p>
${n?"":`<ol>${pm().map(([s,r,a])=>`<li>${s}<div><b>${r}</b><span>${a}</span></div></li>`).join("")}</ol>`}
<p class="plus">Tu retrouveras cette aide en touchant le logo.</p>
<div class="pied">${n?`<button class="btn" data-f>Plus tard</button><button class="btn pr" data-poser>${e?"Ajouter":"Installer"}</button>`:yc?'<button class="btn" data-f>Continuer ici</button><button class="btn pr" data-lien>Copier le lien</button>':'<button class="btn" data-f>Continuer dans le navigateur</button>'}</div></div>`);let t=Fn.querySelector("[data-poser]"),i=Fn.querySelector("[data-lien]");t&&(t.onclick=async()=>{let s=qs;if(!s)return;qs=null,s.prompt();let r=await s.userChoice.catch(()=>null);Fn.open&&Fn.close(),r?.outcome==="accepted"&&Sc("L\u2019ic\xF4ne arrive sur ton \xE9cran d\u2019accueil")}),i&&(i.onclick=async()=>{let s=location.origin+location.pathname;try{await navigator.clipboard.writeText(s),i.textContent="Lien copi\xE9"}catch{let r=document.createElement("input");r.value=s,r.readOnly=!0,r.className="lienCopie",r.setAttribute("aria-label","Lien \xE0 copier"),i.replaceWith(r),r.focus(),r.select()}})}function ed(){return!wc()||!(Oi||Mc)||ct.lire("pose",0)?Promise.resolve():(ct.ecrire("pose",1),Fa(),new Promise(n=>Fn.addEventListener("close",()=>n(),{once:!0})))}var Ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},As={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gm=0,td=1,vm=2;var rf=1,bm=2,yi=3,ni=0,tn=1,Mn=2,Gn=0,cr=1,nd=2,id=3,sd=4,xm=5,vs=100,_m=101,ym=102,Mm=103,Sm=104,wm=200,Em=201,Tm=202,Am=203,tl=204,nl=205,Cm=206,Rm=207,Pm=208,Lm=209,Im=210,Dm=211,Um=212,Nm=213,Fm=214,il=0,sl=1,rl=2,dr=3,al=4,ol=5,cl=6,ll=7,af=0,Om=1,km=2,ti=0,zm=1,Bm=2,Hm=3,Vm=4,Gm=5,$m=6,Wm=7;var of=300,fr=301,pr=302,ul=303,hl=304,Lo=306,dl=1e3,_s=1001,fl=1002,Gt=1003,qm=1004;var Oa=1005;var ei=1006,Ec=1007;var ys=1008;var Ti=1009,cf=1010,lf=1011,sa=1012,gu=1013,Ai=1014,Mi=1015,Cs=1016,vu=1017,bu=1018,mr=1020,uf=35902,hf=1021,df=1022,Vn=1023,ff=1024,pf=1025,lr=1026,gr=1027,mf=1028,xu=1029,gf=1030,_u=1031;var yu=1033,ro=33776,ao=33777,oo=33778,co=33779,pl=35840,ml=35841,gl=35842,vl=35843,bl=36196,xl=37492,_l=37496,yl=37808,Ml=37809,Sl=37810,wl=37811,El=37812,Tl=37813,Al=37814,Cl=37815,Rl=37816,Pl=37817,Ll=37818,Il=37819,Dl=37820,Ul=37821,lo=36492,Nl=36494,Fl=36495,vf=36283,Ol=36284,kl=36285,zl=36286;var uo=2300,Bl=2301,Tc=2302,rd=2400,ad=2401,od=2402;var jm=3200,Xm=3201;var bf=0,Ym=1,$i="",dn="srgb",wr="srgb-linear",Io="linear",pt="srgb";var js=7680;var cd=519,Km=512,Jm=513,Zm=514,xf=515,Qm=516,eg=517,tg=518,ng=519,Hl=35044,_f=35048;var ld="300 es",Si=2e3,ho=2001,Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,ta=Math.PI/180,ra=180/Math.PI;function wi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function Mu(n,e){return(n%e+e)%e}function ig(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sg(n,e,t){return n!==e?(t-n)/(e-n):0}function na(n,e,t){return(1-t)*n+t*e}function rg(n,e,t,i){return na(n,e,1-Math.exp(-t*i))}function ag(n,e=1){return e-Math.abs(Mu(n,e*2)-e)}function og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function lg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ug(n,e){return n+Math.random()*(e-n)}function hg(n){return n*(.5-Math.random())}function dg(n){n!==void 0&&(ud=n);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fg(n){return n*ta}function pg(n){return n*ra}function mg(n){return(n&n-1)===0&&n!==0}function gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yf={DEG2RAD:ta,RAD2DEG:ra,generateUUID:wi,clamp:qt,euclideanModulo:Mu,mapLinear:ig,inverseLerp:sg,lerp:na,damp:rg,pingpong:ag,smoothstep:og,smootherstep:cg,randInt:lg,randFloat:ug,randFloatSpread:hg,seededRandom:dg,degToRad:fg,radToDeg:pg,isPowerOfTwo:mg,ceilPowerOfTwo:gg,floorPowerOfTwo:vg,setQuaternionFromProperEuler:bg,normalize:ht,denormalize:Hn},Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=s[0],g=s[3],f=s[6],w=s[1],S=s[4],x=s[7],L=s[2],C=s[5],A=s[8];return r[0]=a*v+o*w+c*L,r[3]=a*g+o*S+c*C,r[6]=a*f+o*x+c*A,r[1]=l*v+h*w+u*L,r[4]=l*g+h*S+u*C,r[7]=l*f+h*x+u*A,r[2]=d*v+p*w+m*L,r[5]=d*g+p*S+m*C,r[8]=d*f+p*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new Ge;function Mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xg(){let n=fo("canvas");return n.style.display="block",n}var hd={};function Qr(n){n in hd||(hd[n]=!0,console.warn(n))}function _g(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function yg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var tt={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Ei(n.r),n.g=Ei(n.g),n.b=Ei(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Io:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dd=[.64,.33,.3,.6,.15,.06],fd=[.2126,.7152,.0722],pd=[.3127,.329],md=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[wr]:{primaries:dd,whitePoint:pd,transfer:Io,toXYZ:md,fromXYZ:gd,luminanceCoefficients:fd,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:dd,whitePoint:pd,transfer:pt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:fd,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var Xs,Vl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xs===void 0&&(Xs=fo("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cc(s[a].image)):r.push(Cc(s[a]))}else r=Cc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wg=0,fn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_s,s=_s,r=ei,a=ys,o=Vn,c=Ti,l=n.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=wi(),this.name="",this.source=new po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dl:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dl:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=of;fn.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(p+1)/2,L=(f+1)/2,C=(h+d)/4,A=(u+v)/4,y=(m+g)/4;return S>x&&S>L?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=C/i,r=A/i):x>L?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=C/s,r=y/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=A/r,s=y/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Ci{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new po(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mo=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==d||l!==p||h!==m){let g=1-o,f=c*d+l*p+h*m+u*v,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let L=Math.sqrt(S),C=Math.atan2(L,f*w);g=Math.sin(g*C)/L,o=Math.sin(o*C)/L}let x=o*w;if(c=c*g+d*x,l=l*g+p*x,h=h*g+m*x,u=u*g+v*x,g===1-o){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new N,vd=new Sn,ii=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),za.subVectors(this.max,Xr),Ys.subVectors(e.a,Xr),Ks.subVectors(e.b,Xr),Js.subVectors(e.c,Xr),ki.subVectors(Ks,Ys),zi.subVectors(Js,Ks),us.subVectors(Ys,Js);let t=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-us.z,us.y,ki.z,0,-ki.x,zi.z,0,-zi.x,us.z,0,-us.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-us.y,us.x,0];return!Pc(t,Ys,Ks,Js,za)||(t=[1,0,0,0,1,0,0,0,1],!Pc(t,Ys,Ks,Js,za))?!1:(Ba.crossVectors(ki,zi),t=[Ba.x,Ba.y,Ba.z],Pc(t,Ys,Ks,Js,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new N,new N,new N,new N,new N,new N,new N,new N],On=new N,ka=new ii,Ys=new N,Ks=new N,Js=new N,ki=new N,zi=new N,us=new N,Xr=new N,za=new N,Ba=new N,hs=new N;function Pc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Eg=new ii,Yr=new N,Lc=new N,aa=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Eg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Lc)),this.expandByPoint(Yr.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new N,Ic=new N,Ha=new N,Bi=new N,Dc=new N,Va=new N,Uc=new N,oa=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ic.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(Ic);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ha),o=Bi.dot(this.direction),c=-Bi.dot(Ha),l=Bi.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ic).addScaledVector(Ha,d),p}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,s,r){Dc.subVectors(t,e),Va.subVectors(i,e),Uc.crossVectors(Dc,Va);let a=this.direction.dot(Uc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);let c=o*this.direction.dot(Va.crossVectors(Bi,Va));if(c<0)return null;let l=o*this.direction.dot(Dc.cross(Bi));if(l<0||c+l>a)return null;let h=-o*Bi.dot(Uc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,p,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,p,m,v,g)}set(e,t,i,s,r,a,o,c,l,h,u,d,p,m,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tg,e,Ag)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Hi.crossVectors(i,_n),Hi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Hi.crossVectors(i,_n)),Hi.normalize(),Ga.crossVectors(_n,Hi),s[0]=Hi.x,s[4]=Ga.x,s[8]=_n.x,s[1]=Hi.y,s[5]=Ga.y,s[9]=_n.y,s[2]=Hi.z,s[6]=Ga.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],g=i[10],f=i[14],w=i[3],S=i[7],x=i[11],L=i[15],C=s[0],A=s[4],y=s[8],b=s[12],_=s[1],T=s[5],k=s[9],D=s[13],j=s[2],q=s[6],V=s[10],Y=s[14],H=s[3],B=s[7],Z=s[11],ce=s[15];return r[0]=a*C+o*_+c*j+l*H,r[4]=a*A+o*T+c*q+l*B,r[8]=a*y+o*k+c*V+l*Z,r[12]=a*b+o*D+c*Y+l*ce,r[1]=h*C+u*_+d*j+p*H,r[5]=h*A+u*T+d*q+p*B,r[9]=h*y+u*k+d*V+p*Z,r[13]=h*b+u*D+d*Y+p*ce,r[2]=m*C+v*_+g*j+f*H,r[6]=m*A+v*T+g*q+f*B,r[10]=m*y+v*k+g*V+f*Z,r[14]=m*b+v*D+g*Y+f*ce,r[3]=w*C+S*_+x*j+L*H,r[7]=w*A+S*T+x*q+L*B,r[11]=w*y+S*k+x*V+L*Z,r[15]=w*b+S*D+x*Y+L*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],v=e[7],g=e[11],f=e[15];return m*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*p-i*c*p)+v*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+g*(+t*l*u-t*o*p-r*a*u+i*a*p+r*o*h-i*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],g=e[14],f=e[15],w=u*g*l-v*d*l+v*c*p-o*g*p-u*c*f+o*d*f,S=m*d*l-h*g*l-m*c*p+a*g*p+h*c*f-a*d*f,x=h*v*l-m*u*l+m*o*p-a*v*p-h*o*f+a*u*f,L=m*u*c-h*v*c-m*o*d+a*v*d+h*o*g-a*u*g,C=t*w+i*S+s*x+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=w*A,e[1]=(v*d*r-u*g*r-v*s*p+i*g*p+u*s*f-i*d*f)*A,e[2]=(o*g*r-v*c*r+v*s*l-i*g*l-o*s*f+i*c*f)*A,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*p-i*c*p)*A,e[4]=S*A,e[5]=(h*g*r-m*d*r+m*s*p-t*g*p-h*s*f+t*d*f)*A,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*f-t*c*f)*A,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*A,e[8]=x*A,e[9]=(m*u*r-h*v*r-m*i*p+t*v*p+h*i*f-t*u*f)*A,e[10]=(a*v*r-m*o*r+m*i*l-t*v*l-a*i*f+t*o*f)*A,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*p-t*o*p)*A,e[12]=L*A,e[13]=(h*v*s-m*u*s+m*i*d-t*v*d-h*i*g+t*u*g)*A,e[14]=(m*o*s-a*v*s-m*i*c+t*v*c+a*i*g-t*o*g)*A,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,m=r*u,v=a*h,g=a*u,f=o*u,w=c*l,S=c*h,x=c*u,L=i.x,C=i.y,A=i.z;return s[0]=(1-(v+f))*L,s[1]=(p+x)*L,s[2]=(m-S)*L,s[3]=0,s[4]=(p-x)*C,s[5]=(1-(d+f))*C,s[6]=(g+w)*C,s[7]=0,s[8]=(m+S)*A,s[9]=(g-w)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),o=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);let l=1/r,h=1/a,u=1/o;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Si){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,m;if(o===Si)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ho)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Si){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*l,p=(i+s)*h,m,v;if(o===Si)m=(a+r)*u,v=-2*u;else if(o===ho)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zs=new N,kn=new Et,Tg=new N(0,0,0),Ag=new N(1,1,1),Hi=new N,Ga=new N,_n=new N,bd=new Et,xd=new Sn,si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xd.setFromEuler(this),this.setFromQuaternion(xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,_d=new N,Qs=new Sn,bi=new Et,$a=new N,Kr=new N,Rg=new N,Pg=new Sn,yd=new N(1,0,0),Md=new N(0,1,0),Sd=new N(0,0,1),wd={type:"added"},Lg={type:"removed"},er={type:"childadded",child:null},Nc={type:"childremoved",child:null},pn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new si,i=new Sn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ge}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return _d.copy(e).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$a.copy(e):$a.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Kr,$a,this.up):bi.lookAt($a,Kr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(bi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,Rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new N(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new N,xi=new N,Fc=new N,_i=new N,tr=new N,nr=new N,Ed=new N,Oc=new N,kc=new N,zc=new N,Bc=new lt,Hc=new lt,Vc=new lt,bs=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zn.subVectors(s,t),xi.subVectors(i,t),Fc.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(xi),c=zn.dot(Fc),l=xi.dot(xi),h=xi.dot(Fc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(o,_i.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Bc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),Bc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,i),Vc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bc,r.x),a.addScaledVector(Hc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(e,t,i,s){return zn.subVectors(i,t),xi.subVectors(e,t),zn.cross(xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),nr.subVectors(r,i),Oc.subVectors(e,i);let c=tr.dot(Oc),l=nr.dot(Oc);if(c<=0&&l<=0)return t.copy(i);kc.subVectors(e,s);let h=tr.dot(kc),u=nr.dot(kc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(tr,a);zc.subVectors(e,r);let p=tr.dot(zc),m=nr.dot(zc);if(m>=0&&p<=m)return t.copy(r);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(nr,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Ed.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Ed,o);let f=1/(g+v+d);return a=v*f,o=d*f,t.copy(i).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Gc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=Mu(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Gc(a,r,e+1/3),this.g=Gc(a,r,e),this.b=Gc(a,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let i=Sf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return tt.fromWorkingColorSpace(en.copy(this),e),Math.round(qt(en.r*255,0,255))*65536+Math.round(qt(en.g*255,0,255))*256+Math.round(qt(en.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=dn){tt.fromWorkingColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Wa);let i=na(Vi.h,Wa.h,t),s=na(Vi.s,Wa.s,t),r=na(Vi.l,Wa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new je;je.NAMES=Sf;var Ig=0,Ms=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=wi(),this.name="",this.blending=cr,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tl&&(i.blendSrc=this.blendSrc),this.blendDst!==nl&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qi=class extends Ms{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new N,qa=new Oe,cn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hl,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var vo=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bo=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ln=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dg=0,Pn=new Et,$c=new pn,ir=new N,yn=new ii,Jr=new ii,Vt=new N,ri=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?bo:vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ln(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(yn.min,Jr.min),yn.expandByPoint(Vt),Vt.addVectors(yn.max,Jr.max),yn.expandByPoint(Vt)):(yn.expandByPoint(Jr.min),yn.expandByPoint(Jr.max))}yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(ir.fromBufferAttribute(e,l),Vt.add(ir)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let y=0;y<i.count;y++)o[y]=new N,c[y]=new N;let l=new N,h=new N,u=new N,d=new Oe,p=new Oe,m=new Oe,v=new N,g=new N;function f(y,b,_){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,_),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let T=1/(p.x*m.y-m.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(T),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(T),o[y].add(v),o[b].add(v),o[_].add(v),c[y].add(g),c[b].add(g),c[_].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let y=0,b=w.length;y<b;++y){let _=w[y],T=_.start,k=_.count;for(let D=T,j=T+k;D<j;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new N,x=new N,L=new N,C=new N;function A(y){L.fromBufferAttribute(s,y),C.copy(L);let b=o[y];S.copy(b),S.sub(L.multiplyScalar(L.dot(b))).normalize(),x.crossVectors(C,b);let T=x.dot(c[y])<0?-1:1;a.setXYZW(y,S.x,S.y,S.z,T)}for(let y=0,b=w.length;y<b;++y){let _=w[y],T=_.start,k=_.count;for(let D=T,j=T+k;D<j;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let f=0;f<h;f++)d[m++]=l[p++]}return new cn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new Et,ds=new oa,ja=new aa,Ad=new N,Xa=new N,Ya=new N,Ka=new N,Wc=new N,Ja=new N,Cd=new N,Za=new N,dt=class extends pn{constructor(e=new ri,t=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Wc.fromBufferAttribute(u,e),a?Ja.addScaledVector(Wc,h):Ja.addScaledVector(Wc.sub(t),h))}t.add(Ja)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ja.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ja,Ad)===null||ds.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Td),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],w=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=w,L=S;x<L;x+=3){let C=o.getX(x),A=o.getX(x+1),y=o.getX(x+2);s=Qa(this,f,e,i,l,h,u,C,A,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let w=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);s=Qa(this,a,e,i,l,h,u,w,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],w=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=w,L=S;x<L;x+=3){let C=x,A=x+1,y=x+2;s=Qa(this,f,e,i,l,h,u,C,A,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let w=g,S=g+1,x=g+2;s=Qa(this,a,e,i,l,h,u,w,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ug(n,e,t,i,s,r,a,o){let c;if(e.side===tn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ni,o),c===null)return null;Za.copy(o),Za.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Za);return l<t.near||l>t.far?null:{distance:l,point:Za.clone(),object:n}}function Qa(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Xa),n.getVertexPosition(c,Ya),n.getVertexPosition(l,Ka);let h=Ug(n,e,t,i,Xa,Ya,Ka,Cd);if(h){let u=new N;bs.getBarycoord(Cd,Xa,Ya,Ka,u),s&&(h.uv=bs.getInterpolatedAttribute(s,o,c,l,u,new Oe)),r&&(h.uv1=bs.getInterpolatedAttribute(r,o,c,l,u,new Oe)),a&&(h.normal=bs.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};bs.getNormal(Xa,Ya,Ka,d.normal),h.face=d,h.barycoord=u}return h}var Ss=class n extends ri{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ln(l,3)),this.setAttribute("normal",new Ln(h,3)),this.setAttribute("uv",new Ln(u,2));function m(v,g,f,w,S,x,L,C,A,y,b){let _=x/A,T=L/y,k=x/2,D=L/2,j=C/2,q=A+1,V=y+1,Y=0,H=0,B=new N;for(let Z=0;Z<V;Z++){let ce=Z*T-D;for(let ye=0;ye<q;ye++){let de=ye*_-k;B[v]=de*w,B[g]=ce*S,B[f]=j,l.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[f]=C>0?1:-1,h.push(B.x,B.y,B.z),u.push(ye/A),u.push(1-Z/y),Y+=1}}for(let Z=0;Z<y;Z++)for(let ce=0;ce<A;ce++){let ye=d+ce+q*Z,de=d+ce+q*(Z+1),I=d+(ce+1)+q*(Z+1),W=d+(ce+1)+q*Z;c.push(ye,de,W),c.push(de,I,W),H+=6}o.addGroup(p,H,b),p+=H,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=vr(n[t]);for(let s in i)e[s]=i[s]}return e}function Ng(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Fg={clone:vr,merge:on},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Ms{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xo=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new N,Rd=new Oe,Pd=new Oe,jt=class extends xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Pd),t.subVectors(Pd,Rd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,Wl=class extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new jt(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new jt(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new jt(sr,rr,e,t);o.layers=this.layers,this.add(o);let c=new jt(sr,rr,e,t);c.layers=this.layers,this.add(c);let l=new jt(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},_o=class extends fn{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ql=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new _o(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ss(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Gn});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===ys&&(t.minFilter=ei),new Wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},qc=new N,zg=new N,Bg=new Ge,Bn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qc.subVectors(i,t).cross(zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bg.getNormalMatrix(e),s=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new aa,eo=new N,ca=class{constructor(e=new Bn,t=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],f=s[12],w=s[13],S=s[14],x=s[15];if(i[0].setComponents(c-r,d-l,g-p,x-f).normalize(),i[1].setComponents(c+r,d+l,g+p,x+f).normalize(),i[2].setComponents(c+a,d+h,g+m,x+w).normalize(),i[3].setComponents(c-a,d-h,g-m,x-w).normalize(),i[4].setComponents(c-o,d-u,g-v,x-S).normalize(),t===Si)i[5].setComponents(c+o,d+u,g+v,x+S).normalize();else if(t===ho)i[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ef(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hg(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let v=u[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var br=class n extends ri{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){let w=f*d-a;for(let S=0;S<l;S++){let x=S*u-r;m.push(x,-w,0),v.push(0,0,1),g.push(S/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let S=w+l*f,x=w+l*(f+1),L=w+1+l*(f+1),C=w+1+l*f;p.push(S,x,C),p.push(x,L,C)}this.setIndex(p),this.setAttribute("position",new Ln(m,3)),this.setAttribute("normal",new Ln(v,3)),this.setAttribute("uv",new Ln(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,t0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,n0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,h0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,f0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,U0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,B0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,H0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Xv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ab=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ob=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ub=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,db=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_b=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:$g,alphamap_pars_fragment:Wg,alphatest_fragment:qg,alphatest_pars_fragment:jg,aomap_fragment:Xg,aomap_pars_fragment:Yg,batching_pars_vertex:Kg,batching_vertex:Jg,begin_vertex:Zg,beginnormal_vertex:Qg,bsdfs:e0,iridescence_fragment:t0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:a0,color_fragment:o0,color_pars_fragment:c0,color_pars_vertex:l0,color_vertex:u0,common:h0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:v0,colorspace_fragment:b0,colorspace_pars_fragment:x0,envmap_fragment:_0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:U0,envmap_vertex:w0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:P0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:I0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:k0,lights_physical_fragment:z0,lights_physical_pars_fragment:B0,lights_fragment_begin:H0,lights_fragment_maps:V0,lights_fragment_end:G0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:j0,map_fragment:X0,map_pars_fragment:Y0,map_particle_fragment:K0,map_particle_pars_fragment:J0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:ev,morphcolor_vertex:tv,morphnormal_vertex:nv,morphtarget_pars_vertex:iv,morphtarget_vertex:sv,normal_fragment_begin:rv,normal_fragment_maps:av,normal_pars_fragment:ov,normal_pars_vertex:cv,normal_vertex:lv,normalmap_pars_fragment:uv,clearcoat_normal_fragment_begin:hv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:gv,premultiplied_alpha_fragment:vv,project_vertex:bv,dithering_fragment:xv,dithering_pars_fragment:_v,roughnessmap_fragment:yv,roughnessmap_pars_fragment:Mv,shadowmap_pars_fragment:Sv,shadowmap_pars_vertex:wv,shadowmap_vertex:Ev,shadowmask_pars_fragment:Tv,skinbase_vertex:Av,skinning_pars_vertex:Cv,skinning_vertex:Rv,skinnormal_vertex:Pv,specularmap_fragment:Lv,specularmap_pars_fragment:Iv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Uv,transmission_fragment:Nv,transmission_pars_fragment:Fv,uv_pars_fragment:Ov,uv_pars_vertex:kv,uv_vertex:zv,worldpos_vertex:Bv,background_vert:Hv,background_frag:Vv,backgroundCube_vert:Gv,backgroundCube_frag:$v,cube_vert:Wv,cube_frag:qv,depth_vert:jv,depth_frag:Xv,distanceRGBA_vert:Yv,distanceRGBA_frag:Kv,equirect_vert:Jv,equirect_frag:Zv,linedashed_vert:Qv,linedashed_frag:eb,meshbasic_vert:tb,meshbasic_frag:nb,meshlambert_vert:ib,meshlambert_frag:sb,meshmatcap_vert:rb,meshmatcap_frag:ab,meshnormal_vert:ob,meshnormal_frag:cb,meshphong_vert:lb,meshphong_frag:ub,meshphysical_vert:hb,meshphysical_frag:db,meshtoon_vert:fb,meshtoon_frag:pb,points_vert:mb,points_frag:gb,shadow_vert:vb,shadow_frag:bb,sprite_vert:xb,sprite_frag:_b},pe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Qn={basic:{uniforms:on([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:on([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new je(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:on([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:on([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:on([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new je(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:on([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:on([pe.points,pe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:on([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:on([pe.common,pe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:on([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:on([pe.sprite,pe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:on([pe.common,pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:on([pe.lights,pe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Qn.physical={uniforms:on([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var to={r:0,b:0,g:0},ps=new si,yb=new Et;function Mb(n,e,t,i,s,r,a){let o=new je(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function m(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function v(w){let S=!1,x=m(w);x===null?f(o,c):x&&x.isColor&&(f(x,1),S=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,S){let x=m(S);x&&(x.isCubeTexture||x.mapping===Lo)?(h===void 0&&(h=new dt(new Ss(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:vr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(S.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yb.makeRotationFromEuler(ps)),h.material.toneMapped=tt.getTransfer(x.colorSpace)!==pt,(u!==x||d!==x.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new dt(new br(2,2),new nn({name:"BackgroundMaterial",uniforms:vr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,S){w.getRGB(to,wf(n)),i.buffers.color.setClear(to.r,to.g,to.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),c=S,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:v,addToRenderList:g}}function Sb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(_,T,k,D,j){let q=!1,V=u(D,k,T);r!==V&&(r=V,l(r.object)),q=p(_,D,k,j),q&&m(_,D,k,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(_,T,k,D),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,T,k){let D=k.wireframe===!0,j=i[_.id];j===void 0&&(j={},i[_.id]=j);let q=j[T.id];q===void 0&&(q={},j[T.id]=q);let V=q[D];return V===void 0&&(V=d(c()),q[D]=V),V}function d(_){let T=[],k=[],D=[];for(let j=0;j<t;j++)T[j]=0,k[j]=0,D[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:k,attributeDivisors:D,object:_,attributes:{},index:null}}function p(_,T,k,D){let j=r.attributes,q=T.attributes,V=0,Y=k.getAttributes();for(let H in Y)if(Y[H].location>=0){let Z=j[H],ce=q[H];if(ce===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),Z===void 0||Z.attribute!==ce||ce&&Z.data!==ce.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(_,T,k,D){let j={},q=T.attributes,V=0,Y=k.getAttributes();for(let H in Y)if(Y[H].location>=0){let Z=q[H];Z===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));let ce={};ce.attribute=Z,Z&&Z.data&&(ce.data=Z.data),j[H]=ce,V++}r.attributes=j,r.attributesNum=V,r.index=D}function v(){let _=r.newAttributes;for(let T=0,k=_.length;T<k;T++)_[T]=0}function g(_){f(_,0)}function f(_,T){let k=r.newAttributes,D=r.enabledAttributes,j=r.attributeDivisors;k[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),j[_]!==T&&(n.vertexAttribDivisor(_,T),j[_]=T)}function w(){let _=r.newAttributes,T=r.enabledAttributes;for(let k=0,D=T.length;k<D;k++)T[k]!==_[k]&&(n.disableVertexAttribArray(k),T[k]=0)}function S(_,T,k,D,j,q,V){V===!0?n.vertexAttribIPointer(_,T,k,j,q):n.vertexAttribPointer(_,T,k,D,j,q)}function x(_,T,k,D){v();let j=D.attributes,q=k.getAttributes(),V=T.defaultAttributeValues;for(let Y in q){let H=q[Y];if(H.location>=0){let B=j[Y];if(B===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(B=_.instanceColor)),B!==void 0){let Z=B.normalized,ce=B.itemSize,ye=e.get(B);if(ye===void 0)continue;let de=ye.buffer,I=ye.type,W=ye.bytesPerElement,ie=I===n.INT||I===n.UNSIGNED_INT||B.gpuType===gu;if(B.isInterleavedBufferAttribute){let le=B.data,Te=le.stride,Ie=B.offset;if(le.isInstancedInterleavedBuffer){for(let qe=0;qe<H.locationSize;qe++)f(H.location+qe,le.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let qe=0;qe<H.locationSize;qe++)g(H.location+qe);n.bindBuffer(n.ARRAY_BUFFER,de);for(let qe=0;qe<H.locationSize;qe++)S(H.location+qe,ce/H.locationSize,I,Z,Te*W,(Ie+ce/H.locationSize*qe)*W,ie)}else{if(B.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)f(H.location+le,B.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let le=0;le<H.locationSize;le++)g(H.location+le);n.bindBuffer(n.ARRAY_BUFFER,de);for(let le=0;le<H.locationSize;le++)S(H.location+le,ce/H.locationSize,I,Z,ce*W,ce/H.locationSize*le*W,ie)}}else if(V!==void 0){let Z=V[Y];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(H.location,Z);break;case 3:n.vertexAttrib3fv(H.location,Z);break;case 4:n.vertexAttrib4fv(H.location,Z);break;default:n.vertexAttrib1fv(H.location,Z)}}}}w()}function L(){y();for(let _ in i){let T=i[_];for(let k in T){let D=T[k];for(let j in D)h(D[j].object),delete D[j];delete T[k]}delete i[_]}}function C(_){if(i[_.id]===void 0)return;let T=i[_.id];for(let k in T){let D=T[k];for(let j in D)h(D[j].object),delete D[j];delete T[k]}delete i[_.id]}function A(_){for(let T in i){let k=i[T];if(k[_.id]===void 0)continue;let D=k[_.id];for(let j in D)h(D[j].object),delete D[j];delete k[_.id]}}function y(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function wb(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,i,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Eb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let y=A===Cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mi&&!y)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:L,maxSamples:C}}function Tb(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Bn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let w=r?0:i,S=w*4,x=f.clippingState||null;c.value=x,x=h(m,d,S,p);for(let L=0;L!==S;++L)x[L]=t[L];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let f=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,x=p;S!==v;++S,x+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ab(n){let e=new WeakMap;function t(a,o){return o===ul?a.mapping=fr:o===hl&&(a.mapping=pr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ul||o===hl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ql(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var xr=class extends xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},or=4,Ld=[.125,.215,.35,.446,.526,.582],xs=20,jc=new xr,Id=new je,Xc=null,Yc=0,Kc=0,Jc=!1,gs=(1+Math.sqrt(5))/2,ar=1/gs,Dd=[new N(-gs,ar,0),new N(gs,ar,0),new N(-ar,0,gs),new N(ar,0,gs),new N(0,gs,-ar),new N(0,gs,ar),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],_r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,Yc,Kc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Cs,format:Vn,colorSpace:wr,depthBuffer:!1},s=Ud(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cb(r)),this._blurMaterial=Rb(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,jc)}_sceneToCubeUV(e,t,i,s){let o=new jt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Id),h.toneMapping=ti,h.autoClear=!1;let p=new qi({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new dt(new Ss,p),v=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(Id),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):w===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let S=this._cubeSize;no(s,w*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fr||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;no(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,jc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dd[(s-r-1)%Dd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let f=[],w=0;for(let A=0;A<xs;++A){let y=A/v,b=Math.exp(-y*y/2);f.push(b),A===0?w+=b:A<g&&(w+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-i;let x=this._sizeLods[s],L=3*x*(s>S-or?s-S+or:0),C=4*(this._cubeSize-x);no(t,L,C,3*x,2*x),c.setRenderTarget(t),c.render(u,jc)}};function Cb(n){let e=[],t=[],i=[],s=n,r=n-or+1+Ld.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-or?c=Ld[a-n+or-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,v=3,g=2,f=1,w=new Float32Array(v*m*p),S=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let C=0;C<p;C++){let A=C%3*2/3-1,y=C>2?0:-1,b=[A,y,0,A+2/3,y,0,A+2/3,y+1,0,A,y,0,A+2/3,y+1,0,A,y+1,0];w.set(b,v*m*C),S.set(d,g*m*C);let _=[C,C,C,C,C,C];x.set(_,f*m*C)}let L=new ri;L.setAttribute("position",new cn(w,v)),L.setAttribute("uv",new cn(S,g)),L.setAttribute("faceIndex",new cn(x,f)),e.push(L),s>or&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ud(n,e,t){let i=new $t(n,e,t);return i.texture.mapping=Lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Rb(n,e,t){let i=new Float32Array(xs),s=new N(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Nd(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Fd(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pb(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ul||c===hl,h=c===fr||c===pr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new _r(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new _r(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Lb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ib(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,f=v.length;g<f;g++)e.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let v=p[m];for(let g=0,f=v.length;g<f;g++)e.update(v[g],n.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,m=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let S=0,x=w.length;S<x;S+=3){let L=w[S+0],C=w[S+1],A=w[S+2];d.push(L,C,C,A,A,L)}}else if(m!==void 0){let w=m.array;v=m.version;for(let S=0,x=w.length/3-1;S<x;S+=3){let L=S+0,C=S+1,A=S+2;d.push(L,C,C,A,A,L)}}else return;let g=new(Mf(d)?bo:vo)(d,1);g.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Db(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function l(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*a,m),t.update(p,i,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,i,1)}function u(d,p,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,m);let f=0;for(let w=0;w<m;w++)f+=p[w]*v[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ub(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Nb(n,e,t){let i=new WeakMap,s=new lt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let x=o.attributes.position.count*S,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*L*4*u),A=new mo(C,x,L,u);A.type=Mi,A.needsUpdate=!0;let y=S*4;for(let _=0;_<u;_++){let T=g[_],k=f[_],D=w[_],j=x*L*4*_;for(let q=0;q<T.count;q++){let V=q*y;p===!0&&(s.fromBufferAttribute(T,q),C[j+V+0]=s.x,C[j+V+1]=s.y,C[j+V+2]=s.z,C[j+V+3]=0),m===!0&&(s.fromBufferAttribute(k,q),C[j+V+4]=s.x,C[j+V+5]=s.y,C[j+V+6]=s.z,C[j+V+7]=0),v===!0&&(s.fromBufferAttribute(D,q),C[j+V+8]=s.x,C[j+V+9]=s.y,C[j+V+10]=s.z,C[j+V+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Oe(x,L)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Fb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var yr=class extends fn{constructor(e,t,i,s,r,a,o,c,l,h=lr){if(h!==lr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===lr&&(i=Ai),i===void 0&&h===gr&&(i=mr),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Gt,this.minFilter=c!==void 0?c:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tf=new fn,Od=new yr(1,1),Af=new mo,Cf=new $l,Rf=new _o,kd=[],zd=[],Bd=new Float32Array(16),Hd=new Float32Array(9),Vd=new Float32Array(4);function Er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Do(n,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ob(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function Hb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),Ft(t,i)}}function Vb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Hd.set(i),n.uniformMatrix3fv(this.addr,!1,Hd),Ft(t,i)}}function Gb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Bd.set(i),n.uniformMatrix4fv(this.addr,!1,Bd),Ft(t,i)}}function $b(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function Xb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function Kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function Jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function Zb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Od.compareFunction=xf,r=Od):r=Tf,t.setTexture2D(e||r,s)}function Qb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cf,s)}function ex(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Rf,s)}function tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Af,s)}function nx(n){switch(n){case 5126:return Ob;case 35664:return kb;case 35665:return zb;case 35666:return Bb;case 35674:return Hb;case 35675:return Vb;case 35676:return Gb;case 5124:case 35670:return $b;case 35667:case 35671:return Wb;case 35668:case 35672:return qb;case 35669:case 35673:return jb;case 5125:return Xb;case 36294:return Yb;case 36295:return Kb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Qb;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function ix(n,e){n.uniform1fv(this.addr,e)}function sx(n,e){let t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function rx(n,e){let t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function ax(n,e){let t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function ox(n,e){let t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cx(n,e){let t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lx(n,e){let t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ux(n,e){n.uniform1iv(this.addr,e)}function hx(n,e){n.uniform2iv(this.addr,e)}function dx(n,e){n.uniform3iv(this.addr,e)}function fx(n,e){n.uniform4iv(this.addr,e)}function px(n,e){n.uniform1uiv(this.addr,e)}function mx(n,e){n.uniform2uiv(this.addr,e)}function gx(n,e){n.uniform3uiv(this.addr,e)}function vx(n,e){n.uniform4uiv(this.addr,e)}function bx(n,e,t){let i=this.cache,s=e.length,r=Do(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Tf,r[a])}function xx(n,e,t){let i=this.cache,s=e.length,r=Do(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cf,r[a])}function _x(n,e,t){let i=this.cache,s=e.length,r=Do(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rf,r[a])}function yx(n,e,t){let i=this.cache,s=e.length,r=Do(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Af,r[a])}function Mx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return cx;case 35676:return lx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return yx}}var jl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}},Xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Gd(n,e){n.seq.push(e),n.map[e.id]=e}function Sx(n,e,t){let i=n.name,s=i.length;for(Zc.lastIndex=0;;){let r=Zc.exec(i),a=Zc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gd(t,l===void 0?new jl(o,n,e):new Xl(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Yl(o),Gd(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Sx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function $d(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var wx=37297,Ex=0;function Tx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Wd=new Ge;function Ax(n){tt._getMatrix(Wd,tt.workingColorSpace,n);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Io:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Tx(n.getShaderSource(e),a)}else return s}function Cx(n,e){let t=Ax(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rx(n,e){let t;switch(e){case zm:t="Linear";break;case Bm:t="Reinhard";break;case Hm:t="Cineon";break;case Vm:t="ACESFilmic";break;case $m:t="AgX";break;case Wm:t="Neutral";break;case Gm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var io=new N;function Px(){tt.getLuminanceCoefficients(io);let n=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Ix(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ea(n){return n!==""}function jd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(n){return n.replace(Ux,Fx)}var Nx=new Map;function Fx(n,e){let t=We[e];if(t===void 0){let i=Nx.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(n){return n.replace(Ox,kx)}function kx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function Bx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case pr:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===pr&&(e="ENVMAP_MODE_REFRACTION"),e}function Vx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case af:e="ENVMAP_BLENDING_MULTIPLY";break;case Om:e="ENVMAP_BLENDING_MIX";break;case km:e="ENVMAP_BLENDING_ADD";break}return e}function Gx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $x(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=zx(t),l=Bx(t),h=Hx(t),u=Vx(t),d=Gx(t),p=Lx(t),m=Ix(r),v=s.createProgram(),g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ea).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ea).join(`
`),f.length>0&&(f+=`
`)):(g=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),f=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?We.tonemapping_pars_fragment:"",t.toneMapping!==ti?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=Kl(a),a=jd(a,t),a=Xd(a,t),o=Kl(o),o=jd(o,t),o=Xd(o,t),a=Yd(a),o=Yd(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+g+a,x=w+f+o,L=$d(s,s.VERTEX_SHADER,S),C=$d(s,s.FRAGMENT_SHADER,x);s.attachShader(v,L),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(T){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(L).trim(),j=s.getShaderInfoLog(C).trim(),q=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,L,C);else{let Y=qd(s,L,"vertex"),H=qd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+Y+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||j==="")&&(V=!1);V&&(T.diagnostics={runnable:q,programLog:k,vertexShader:{log:D,prefix:g},fragmentShader:{log:j,prefix:f}})}s.deleteShader(L),s.deleteShader(C),y=new hr(s,v),b=Dx(s,v)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,wx)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ex++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=C,this}var Wx=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zl(e),t.set(e,i)),i}},Zl=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function qx(n,e,t,i,s,r,a){let o=new go,c=new Jl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,_,T,k,D){let j=k.fog,q=D.geometry,V=b.isMeshStandardMaterial?k.environment:null,Y=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),H=Y&&Y.mapping===Lo?Y.image.height:null,B=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let Z=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=Z!==void 0?Z.length:0,ye=0;q.morphAttributes.position!==void 0&&(ye=1),q.morphAttributes.normal!==void 0&&(ye=2),q.morphAttributes.color!==void 0&&(ye=3);let de,I,W,ie;if(B){let ut=Qn[B];de=ut.vertexShader,I=ut.fragmentShader}else de=b.vertexShader,I=b.fragmentShader,c.update(b),W=c.getVertexShaderID(b),ie=c.getFragmentShaderID(b);let le=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,qe=D.isBatchedMesh===!0,vt=!!b.map,Ye=!!b.matcap,At=!!Y,z=!!b.aoMap,Cn=!!b.lightMap,Je=!!b.bumpMap,Ze=!!b.normalMap,Ne=!!b.displacementMap,Mt=!!b.emissiveMap,Ue=!!b.metalnessMap,R=!!b.roughnessMap,M=b.anisotropy>0,X=b.clearcoat>0,se=b.dispersion>0,ae=b.iridescence>0,ne=b.sheen>0,Pe=b.transmission>0,ge=M&&!!b.anisotropyMap,Se=X&&!!b.clearcoatMap,et=X&&!!b.clearcoatNormalMap,ue=X&&!!b.clearcoatRoughnessMap,we=ae&&!!b.iridescenceMap,Fe=ae&&!!b.iridescenceThicknessMap,ke=ne&&!!b.sheenColorMap,Ee=ne&&!!b.sheenRoughnessMap,Qe=!!b.specularMap,$e=!!b.specularColorMap,bt=!!b.specularIntensityMap,U=Pe&&!!b.transmissionMap,me=Pe&&!!b.thicknessMap,Q=!!b.gradientMap,re=!!b.alphaMap,xe=b.alphaTest>0,ve=!!b.alphaHash,He=!!b.extensions,Lt=ti;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Lt=n.toneMapping);let Zt={shaderID:B,shaderType:b.type,shaderName:b.name,vertexShader:de,fragmentShader:I,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:qe,batchingColor:qe&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:wr,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:Ye,envMap:At,envMapMode:At&&Y.mapping,envMapCubeUVHeight:H,aoMap:z,lightMap:Cn,bumpMap:Je,normalMap:Ze,displacementMap:d&&Ne,emissiveMap:Mt,normalMapObjectSpace:Ze&&b.normalMapType===Ym,normalMapTangentSpace:Ze&&b.normalMapType===bf,metalnessMap:Ue,roughnessMap:R,anisotropy:M,anisotropyMap:ge,clearcoat:X,clearcoatMap:Se,clearcoatNormalMap:et,clearcoatRoughnessMap:ue,dispersion:se,iridescence:ae,iridescenceMap:we,iridescenceThicknessMap:Fe,sheen:ne,sheenColorMap:ke,sheenRoughnessMap:Ee,specularMap:Qe,specularColorMap:$e,specularIntensityMap:bt,transmission:Pe,transmissionMap:U,thicknessMap:me,gradientMap:Q,opaque:b.transparent===!1&&b.blending===cr&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:xe,alphaHash:ve,combine:b.combine,mapUv:vt&&v(b.map.channel),aoMapUv:z&&v(b.aoMap.channel),lightMapUv:Cn&&v(b.lightMap.channel),bumpMapUv:Je&&v(b.bumpMap.channel),normalMapUv:Ze&&v(b.normalMap.channel),displacementMapUv:Ne&&v(b.displacementMap.channel),emissiveMapUv:Mt&&v(b.emissiveMap.channel),metalnessMapUv:Ue&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:ge&&v(b.anisotropyMap.channel),clearcoatMapUv:Se&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(b.sheenRoughnessMap.channel),specularMapUv:Qe&&v(b.specularMap.channel),specularColorMapUv:$e&&v(b.specularColorMap.channel),specularIntensityMapUv:bt&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:me&&v(b.thicknessMap.channel),alphaMapUv:re&&v(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ze||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(vt||re),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ye,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Lt,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:Mt&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mn,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function f(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)_.push(T),_.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(w(_,b),S(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function w(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function S(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let _=m[b.type],T;if(_){let k=Qn[_];T=Fg.clone(k.uniforms)}else T=b.uniforms;return T}function L(b,_){let T;for(let k=0,D=h.length;k<D;k++){let j=h[k];if(j.cacheKey===_){T=j,++T.usedTimes;break}}return T===void 0&&(T=new $x(n,_,b,r),h.push(T)),T}function C(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function y(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:L,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:y}}function jx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,m,v,g){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=v,f.group=g),e++,f}function o(u,d,p,m,v,g){let f=a(u,d,p,m,v,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,m,v,g){let f=a(u,d,p,m,v,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||Xx),i.length>1&&i.sort(d||Jd),s.length>1&&s.sort(d||Jd)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Yx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Zd,n.set(i,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new je};break;case"SpotLight":t={position:new N,direction:new N,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Jx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zx=0;function Qx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function e_(n){let e=new Kx,t=Jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new Et,a=new Et;function o(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,w=0,S=0,x=0,L=0,C=0,A=0;l.sort(Qx);for(let b=0,_=l.length;b<_;b++){let T=l[b],k=T.color,D=T.intensity,j=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=k.r*D,u+=k.g*D,d+=k.b*D;else if(T.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(T.sh.coefficients[V],D);A++}else if(T.isDirectionalLight){let V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Y=T.shadow,H=t.get(T);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=T.shadow.matrix,w++}i.directional[p]=V,p++}else if(T.isSpotLight){let V=e.get(T);V.position.setFromMatrixPosition(T.matrixWorld),V.color.copy(k).multiplyScalar(D),V.distance=j,V.coneCos=Math.cos(T.angle),V.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),V.decay=T.decay,i.spot[v]=V;let Y=T.shadow;if(T.map&&(i.spotLightMap[L]=T.map,L++,Y.updateMatrices(T),T.castShadow&&C++),i.spotLightMatrix[v]=Y.matrix,T.castShadow){let H=t.get(T);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=q,x++}v++}else if(T.isRectAreaLight){let V=e.get(T);V.color.copy(k).multiplyScalar(D),V.halfWidth.set(T.width*.5,0,0),V.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=V,g++}else if(T.isPointLight){let V=e.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),V.distance=T.distance,V.decay=T.decay,T.castShadow){let Y=T.shadow,H=t.get(T);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=T.shadow.matrix,S++}i.point[m]=V,m++}else if(T.isHemisphereLight){let V=e.get(T);V.skyColor.copy(T.color).multiplyScalar(D),V.groundColor.copy(T.groundColor).multiplyScalar(D),i.hemi[f]=V,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let y=i.hash;(y.directionalLength!==p||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==g||y.hemiLength!==f||y.numDirectionalShadows!==w||y.numPointShadows!==S||y.numSpotShadows!==x||y.numSpotMaps!==L||y.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,y.directionalLength=p,y.pointLength=m,y.spotLength=v,y.rectAreaLength=g,y.hemiLength=f,y.numDirectionalShadows=w,y.numPointShadows=S,y.numSpotShadows=x,y.numSpotMaps=L,y.numLightProbes=A,i.version=Zx++)}function c(l,h){let u=0,d=0,p=0,m=0,v=0,g=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let S=l[f];if(S.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(S.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function Qd(n){let e=new e_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function t_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qd(n),e.set(s,[o])):r>=a.length?(o=new Qd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ql=class extends Ms{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eu=class extends Ms{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s_(n,e,t){let i=new ca,s=new Oe,r=new Oe,a=new lt,o=new Ql({depthPacking:Xm}),c=new eu,l={},h=t.maxTextureSize,u={[ni]:tn,[tn]:ni,[Mn]:Mn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ri;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rf;let f=this.type;this.render=function(C,A,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Gn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=f!==yi&&this.type===yi,j=f===yi&&this.type!==yi;for(let q=0,V=C.length;q<V;q++){let Y=C[q],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let B=H.getFrameExtents();if(s.multiply(B),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,H.mapSize.y=r.y)),H.map===null||D===!0||j===!0){let ce=this.type!==yi?{minFilter:Gt,magFilter:Gt}:{};H.map!==null&&H.map.dispose(),H.map=new $t(s.x,s.y,ce),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let Z=H.getViewportCount();for(let ce=0;ce<Z;ce++){let ye=H.getViewport(ce);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),k.viewport(a),H.updateMatrices(Y,ce),i=H.getFrustum(),x(A,y,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===yi&&w(H,y),H.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(b,_,T)};function w(C,A){let y=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new $t(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,y,d,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,y,p,v,null)}function S(C,A,y,b){let _=null,T=y.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)_=T;else if(_=y.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=_.uuid,D=A.uuid,j=l[k];j===void 0&&(j={},l[k]=j);let q=j[D];q===void 0&&(q=_.clone(),j[D]=q,A.addEventListener("dispose",L)),_=q}if(_.visible=A.visible,_.wireframe=A.wireframe,b===yi?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=n.properties.get(_);k.light=y}return _}function x(C,A,y,b,_){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===yi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,C.matrixWorld);let D=e.update(C),j=C.material;if(Array.isArray(j)){let q=D.groups;for(let V=0,Y=q.length;V<Y;V++){let H=q[V],B=j[H.materialIndex];if(B&&B.visible){let Z=S(C,B,b,_);C.onBeforeShadow(n,C,A,y,D,Z,H),n.renderBufferDirect(y,null,D,Z,C,H),C.onAfterShadow(n,C,A,y,D,Z,H)}}}else if(j.visible){let q=S(C,j,b,_);C.onBeforeShadow(n,C,A,y,D,q,null),n.renderBufferDirect(y,null,D,q,C,null),C.onAfterShadow(n,C,A,y,D,q,null)}}let k=C.children;for(let D=0,j=k.length;D<j;D++)x(k[D],A,y,b,_)}function L(C){C.target.removeEventListener("dispose",L);for(let y in l){let b=l[y],_=C.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var r_={[il]:sl,[rl]:cl,[al]:ll,[dr]:ol,[sl]:il,[cl]:rl,[ll]:al,[ol]:dr};function a_(n,e){function t(){let U=!1,me=new lt,Q=null,re=new lt(0,0,0,0);return{setMask:function(xe){Q!==xe&&!U&&(n.colorMask(xe,xe,xe,xe),Q=xe)},setLocked:function(xe){U=xe},setClear:function(xe,ve,He,Lt,Zt){Zt===!0&&(xe*=Lt,ve*=Lt,He*=Lt),me.set(xe,ve,He,Lt),re.equals(me)===!1&&(n.clearColor(xe,ve,He,Lt),re.copy(me))},reset:function(){U=!1,Q=null,re.set(-1,0,0,0)}}}function i(){let U=!1,me=!1,Q=null,re=null,xe=null;return{setReversed:function(ve){if(me!==ve){let He=e.get("EXT_clip_control");me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let Lt=xe;xe=null,this.setClear(Lt)}me=ve},getReversed:function(){return me},setTest:function(ve){ve?le(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(ve){Q!==ve&&!U&&(n.depthMask(ve),Q=ve)},setFunc:function(ve){if(me&&(ve=r_[ve]),re!==ve){switch(ve){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case cl:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=ve}},setLocked:function(ve){U=ve},setClear:function(ve){xe!==ve&&(me&&(ve=1-ve),n.clearDepth(ve),xe=ve)},reset:function(){U=!1,Q=null,re=null,xe=null,me=!1}}}function s(){let U=!1,me=null,Q=null,re=null,xe=null,ve=null,He=null,Lt=null,Zt=null;return{setTest:function(ut){U||(ut?le(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(ut){me!==ut&&!U&&(n.stencilMask(ut),me=ut)},setFunc:function(ut,Un,pi){(Q!==ut||re!==Un||xe!==pi)&&(n.stencilFunc(ut,Un,pi),Q=ut,re=Un,xe=pi)},setOp:function(ut,Un,pi){(ve!==ut||He!==Un||Lt!==pi)&&(n.stencilOp(ut,Un,pi),ve=ut,He=Un,Lt=pi)},setLocked:function(ut){U=ut},setClear:function(ut){Zt!==ut&&(n.clearStencil(ut),Zt=ut)},reset:function(){U=!1,me=null,Q=null,re=null,xe=null,ve=null,He=null,Lt=null,Zt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,w=null,S=null,x=null,L=null,C=null,A=new je(0,0,0),y=0,b=!1,_=null,T=null,k=null,D=null,j=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Y>=2);let B=null,Z={},ce=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),de=new lt().fromArray(ce),I=new lt().fromArray(ye);function W(U,me,Q,re){let xe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(U,ve),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<Q;He++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(me+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ve}let ie={};ie[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(dr),Je(!1),Ze(td),le(n.CULL_FACE),z(Gn);function le(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Te(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ie(U,me){return u[U]!==me?(n.bindFramebuffer(U,me),u[U]=me,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function qe(U,me){let Q=p,re=!1;if(U){Q=d.get(me),Q===void 0&&(Q=[],d.set(me,Q));let xe=U.textures;if(Q.length!==xe.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,He=xe.length;ve<He;ve++)Q[ve]=n.COLOR_ATTACHMENT0+ve;Q.length=xe.length,re=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,re=!0);re&&n.drawBuffers(Q)}function vt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Ye={[vs]:n.FUNC_ADD,[_m]:n.FUNC_SUBTRACT,[ym]:n.FUNC_REVERSE_SUBTRACT};Ye[Mm]=n.MIN,Ye[Sm]=n.MAX;let At={[wm]:n.ZERO,[Em]:n.ONE,[Tm]:n.SRC_COLOR,[tl]:n.SRC_ALPHA,[Im]:n.SRC_ALPHA_SATURATE,[Pm]:n.DST_COLOR,[Cm]:n.DST_ALPHA,[Am]:n.ONE_MINUS_SRC_COLOR,[nl]:n.ONE_MINUS_SRC_ALPHA,[Lm]:n.ONE_MINUS_DST_COLOR,[Rm]:n.ONE_MINUS_DST_ALPHA,[Dm]:n.CONSTANT_COLOR,[Um]:n.ONE_MINUS_CONSTANT_COLOR,[Nm]:n.CONSTANT_ALPHA,[Fm]:n.ONE_MINUS_CONSTANT_ALPHA};function z(U,me,Q,re,xe,ve,He,Lt,Zt,ut){if(U===Gn){v===!0&&(Te(n.BLEND),v=!1);return}if(v===!1&&(le(n.BLEND),v=!0),U!==xm){if(U!==g||ut!==b){if((f!==vs||x!==vs)&&(n.blendEquation(n.FUNC_ADD),f=vs,x=vs),ut)switch(U){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nd:n.blendFunc(n.ONE,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,S=null,L=null,C=null,A.set(0,0,0),y=0,g=U,b=ut}return}xe=xe||me,ve=ve||Q,He=He||re,(me!==f||xe!==x)&&(n.blendEquationSeparate(Ye[me],Ye[xe]),f=me,x=xe),(Q!==w||re!==S||ve!==L||He!==C)&&(n.blendFuncSeparate(At[Q],At[re],At[ve],At[He]),w=Q,S=re,L=ve,C=He),(Lt.equals(A)===!1||Zt!==y)&&(n.blendColor(Lt.r,Lt.g,Lt.b,Zt),A.copy(Lt),y=Zt),g=U,b=!1}function Cn(U,me){U.side===Mn?Te(n.CULL_FACE):le(n.CULL_FACE);let Q=U.side===tn;me&&(Q=!Q),Je(Q),U.blending===cr&&U.transparent===!1?z(Gn):z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let re=U.stencilWrite;o.setTest(re),re&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Je(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function Ze(U){U!==gm?(le(n.CULL_FACE),U!==T&&(U===td?n.cullFace(n.BACK):U===vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),T=U}function Ne(U){U!==k&&(V&&n.lineWidth(U),k=U)}function Mt(U,me,Q){U?(le(n.POLYGON_OFFSET_FILL),(D!==me||j!==Q)&&(n.polygonOffset(me,Q),D=me,j=Q)):Te(n.POLYGON_OFFSET_FILL)}function Ue(U){U?le(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function R(U){U===void 0&&(U=n.TEXTURE0+q-1),B!==U&&(n.activeTexture(U),B=U)}function M(U,me,Q){Q===void 0&&(B===null?Q=n.TEXTURE0+q-1:Q=B);let re=Z[Q];re===void 0&&(re={type:void 0,texture:void 0},Z[Q]=re),(re.type!==U||re.texture!==me)&&(B!==Q&&(n.activeTexture(Q),B=Q),n.bindTexture(U,me||ie[U]),re.type=U,re.texture=me)}function X(){let U=Z[B];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){de.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),de.copy(U))}function Ee(U){I.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),I.copy(U))}function Qe(U,me){let Q=l.get(me);Q===void 0&&(Q=new WeakMap,l.set(me,Q));let re=Q.get(U);re===void 0&&(re=n.getUniformBlockIndex(me,U.name),Q.set(U,re))}function $e(U,me){let re=l.get(me).get(U);c.get(me)!==re&&(n.uniformBlockBinding(me,re,U.__bindingPointIndex),c.set(me,re))}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,Z={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,w=null,S=null,x=null,L=null,C=null,A=new je(0,0,0),y=0,b=!1,_=null,T=null,k=null,D=null,j=null,de.set(0,0,n.canvas.width,n.canvas.height),I.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Te,bindFramebuffer:Ie,drawBuffers:qe,useProgram:vt,setBlending:z,setMaterial:Cn,setFlipSided:Je,setCullFace:Ze,setLineWidth:Ne,setPolygonOffset:Mt,setScissorTest:Ue,activeTexture:R,bindTexture:M,unbindTexture:X,compressedTexImage2D:se,compressedTexImage3D:ae,texImage2D:we,texImage3D:Fe,updateUBOMapping:Qe,uniformBlockBinding:$e,texStorage2D:et,texStorage3D:ue,texSubImage2D:ne,texSubImage3D:Pe,compressedTexSubImage2D:ge,compressedTexSubImage3D:Se,scissor:ke,viewport:Ee,reset:bt}}function ef(n,e,t,i){let s=o_(i);switch(t){case hf:return n*e;case ff:return n*e;case pf:return n*e*2;case mf:return n*e/s.components*s.byteLength;case xu:return n*e/s.components*s.byteLength;case gf:return n*e*2/s.components*s.byteLength;case _u:return n*e*2/s.components*s.byteLength;case df:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case yu:return n*e*4/s.components*s.byteLength;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:case vl:return Math.max(n,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(n,8)*Math.max(e,8)/2;case bl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lo:case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vf:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kl:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o_(n){switch(n){case Ti:case cf:return{byteLength:1,components:1};case sa:case lf:case Cs:return{byteLength:2,components:1};case vu:case bu:return{byteLength:2,components:4};case Ai:case gu:case Mi:return{byteLength:4,components:1};case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function c_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return p?new OffscreenCanvas(R,M):fo("canvas")}function v(R,M,X){let se=1,ae=Ue(R);if((ae.width>X||ae.height>X)&&(se=X/Math.max(ae.width,ae.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ne=Math.floor(se*ae.width),Pe=Math.floor(se*ae.height);u===void 0&&(u=m(ne,Pe));let ge=M?m(ne,Pe):u;return ge.width=ne,ge.height=Pe,ge.getContext("2d").drawImage(R,0,0,ne,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Pe+")."),ge}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function g(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,M,X,se,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ne=M;if(M===n.RED&&(X===n.FLOAT&&(ne=n.R32F),X===n.HALF_FLOAT&&(ne=n.R16F),X===n.UNSIGNED_BYTE&&(ne=n.R8)),M===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.R8UI),X===n.UNSIGNED_SHORT&&(ne=n.R16UI),X===n.UNSIGNED_INT&&(ne=n.R32UI),X===n.BYTE&&(ne=n.R8I),X===n.SHORT&&(ne=n.R16I),X===n.INT&&(ne=n.R32I)),M===n.RG&&(X===n.FLOAT&&(ne=n.RG32F),X===n.HALF_FLOAT&&(ne=n.RG16F),X===n.UNSIGNED_BYTE&&(ne=n.RG8)),M===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RG8UI),X===n.UNSIGNED_SHORT&&(ne=n.RG16UI),X===n.UNSIGNED_INT&&(ne=n.RG32UI),X===n.BYTE&&(ne=n.RG8I),X===n.SHORT&&(ne=n.RG16I),X===n.INT&&(ne=n.RG32I)),M===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),X===n.UNSIGNED_INT&&(ne=n.RGB32UI),X===n.BYTE&&(ne=n.RGB8I),X===n.SHORT&&(ne=n.RGB16I),X===n.INT&&(ne=n.RGB32I)),M===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),X===n.UNSIGNED_INT&&(ne=n.RGBA32UI),X===n.BYTE&&(ne=n.RGBA8I),X===n.SHORT&&(ne=n.RGBA16I),X===n.INT&&(ne=n.RGBA32I)),M===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),M===n.RGBA){let Pe=ae?Io:tt.getTransfer(se);X===n.FLOAT&&(ne=n.RGBA32F),X===n.HALF_FLOAT&&(ne=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ne=Pe===pt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(R,M){let X;return R?M===null||M===Ai||M===mr?X=n.DEPTH24_STENCIL8:M===Mi?X=n.DEPTH32F_STENCIL8:M===sa&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===mr?X=n.DEPTH_COMPONENT24:M===Mi?X=n.DEPTH_COMPONENT32F:M===sa&&(X=n.DEPTH_COMPONENT16),X}function L(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gt&&R.minFilter!==ei?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=R.target;M.removeEventListener("dispose",C),y(M),M.isVideoTexture&&h.delete(M)}function A(R){let M=R.target;M.removeEventListener("dispose",A),_(M)}function y(R){let M=i.get(R);if(M.__webglInit===void 0)return;let X=R.source,se=d.get(X);if(se){let ae=se[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(R),Object.keys(se).length===0&&d.delete(X)}i.remove(R)}function b(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let X=R.source,se=d.get(X);delete se[M.__cacheKey],a.memory.textures--}function _(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ae=0;ae<M.__webglFramebuffer[se].length;ae++)n.deleteFramebuffer(M.__webglFramebuffer[se][ae]);else n.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)n.deleteFramebuffer(M.__webglFramebuffer[se]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=R.textures;for(let se=0,ae=X.length;se<ae;se++){let ne=i.get(X[se]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(X[se])}i.remove(R)}let T=0;function k(){T=0}function D(){let R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function j(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function q(R,M){let X=i.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let se=R.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(X,R,M);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+M)}function V(R,M){let X=i.get(R);if(R.version>0&&X.__version!==R.version){I(X,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+M)}function Y(R,M){let X=i.get(R);if(R.version>0&&X.__version!==R.version){I(X,R,M);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+M)}function H(R,M){let X=i.get(R);if(R.version>0&&X.__version!==R.version){W(X,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+M)}let B={[dl]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[fl]:n.MIRRORED_REPEAT},Z={[Gt]:n.NEAREST,[qm]:n.NEAREST_MIPMAP_NEAREST,[Oa]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Ec]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},ce={[Km]:n.NEVER,[ng]:n.ALWAYS,[Jm]:n.LESS,[xf]:n.LEQUAL,[Zm]:n.EQUAL,[tg]:n.GEQUAL,[Qm]:n.GREATER,[eg]:n.NOTEQUAL};function ye(R,M){if(M.type===Mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ei||M.magFilter===Ec||M.magFilter===Oa||M.magFilter===ys||M.minFilter===ei||M.minFilter===Ec||M.minFilter===Oa||M.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,B[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,B[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,B[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Z[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Z[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==Oa&&M.minFilter!==ys||M.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function de(R,M){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C));let se=M.source,ae=d.get(se);ae===void 0&&(ae={},d.set(se,ae));let ne=j(M);if(ne!==R.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[ne].usedTimes++;let Pe=ae[R.__cacheKey];Pe!==void 0&&(ae[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(M)),R.__cacheKey=ne,R.__webglTexture=ae[ne].texture}return X}function I(R,M,X){let se=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=n.TEXTURE_3D);let ae=de(R,M),ne=M.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+X);let Pe=i.get(ne);if(ne.version!==Pe.__version||ae===!0){t.activeTexture(n.TEXTURE0+X);let ge=tt.getPrimaries(tt.workingColorSpace),Se=M.colorSpace===$i?null:tt.getPrimaries(M.colorSpace),et=M.colorSpace===$i||ge===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ue=v(M.image,!1,s.maxTextureSize);ue=Mt(M,ue);let we=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type),ke=S(M.internalFormat,we,Fe,M.colorSpace,M.isVideoTexture);ye(se,M);let Ee,Qe=M.mipmaps,$e=M.isVideoTexture!==!0,bt=Pe.__version===void 0||ae===!0,U=ne.dataReady,me=L(M,ue);if(M.isDepthTexture)ke=x(M.format===gr,M.type),bt&&($e?t.texStorage2D(n.TEXTURE_2D,1,ke,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,ke,ue.width,ue.height,0,we,Fe,null));else if(M.isDataTexture)if(Qe.length>0){$e&&bt&&t.texStorage2D(n.TEXTURE_2D,me,ke,Qe[0].width,Qe[0].height);for(let Q=0,re=Qe.length;Q<re;Q++)Ee=Qe[Q],$e?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ee.width,Ee.height,we,Fe,Ee.data):t.texImage2D(n.TEXTURE_2D,Q,ke,Ee.width,Ee.height,0,we,Fe,Ee.data);M.generateMipmaps=!1}else $e?(bt&&t.texStorage2D(n.TEXTURE_2D,me,ke,ue.width,ue.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue.width,ue.height,we,Fe,ue.data)):t.texImage2D(n.TEXTURE_2D,0,ke,ue.width,ue.height,0,we,Fe,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$e&&bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ke,Qe[0].width,Qe[0].height,ue.depth);for(let Q=0,re=Qe.length;Q<re;Q++)if(Ee=Qe[Q],M.format!==Vn)if(we!==null)if($e){if(U)if(M.layerUpdates.size>0){let xe=ef(Ee.width,Ee.height,M.format,M.type);for(let ve of M.layerUpdates){let He=Ee.data.subarray(ve*xe/Ee.data.BYTES_PER_ELEMENT,(ve+1)*xe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,ve,Ee.width,Ee.height,1,we,He)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ee.width,Ee.height,ue.depth,we,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,ke,Ee.width,Ee.height,ue.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ee.width,Ee.height,ue.depth,we,Fe,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,ke,Ee.width,Ee.height,ue.depth,0,we,Fe,Ee.data)}else{$e&&bt&&t.texStorage2D(n.TEXTURE_2D,me,ke,Qe[0].width,Qe[0].height);for(let Q=0,re=Qe.length;Q<re;Q++)Ee=Qe[Q],M.format!==Vn?we!==null?$e?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Ee.width,Ee.height,we,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ee.width,Ee.height,we,Fe,Ee.data):t.texImage2D(n.TEXTURE_2D,Q,ke,Ee.width,Ee.height,0,we,Fe,Ee.data)}else if(M.isDataArrayTexture)if($e){if(bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ke,ue.width,ue.height,ue.depth),U)if(M.layerUpdates.size>0){let Q=ef(ue.width,ue.height,M.format,M.type);for(let re of M.layerUpdates){let xe=ue.data.subarray(re*Q/ue.data.BYTES_PER_ELEMENT,(re+1)*Q/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,ue.width,ue.height,1,we,Fe,xe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,we,Fe,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ue.width,ue.height,ue.depth,0,we,Fe,ue.data);else if(M.isData3DTexture)$e?(bt&&t.texStorage3D(n.TEXTURE_3D,me,ke,ue.width,ue.height,ue.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,we,Fe,ue.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ue.width,ue.height,ue.depth,0,we,Fe,ue.data);else if(M.isFramebufferTexture){if(bt)if($e)t.texStorage2D(n.TEXTURE_2D,me,ke,ue.width,ue.height);else{let Q=ue.width,re=ue.height;for(let xe=0;xe<me;xe++)t.texImage2D(n.TEXTURE_2D,xe,ke,Q,re,0,we,Fe,null),Q>>=1,re>>=1}}else if(Qe.length>0){if($e&&bt){let Q=Ue(Qe[0]);t.texStorage2D(n.TEXTURE_2D,me,ke,Q.width,Q.height)}for(let Q=0,re=Qe.length;Q<re;Q++)Ee=Qe[Q],$e?U&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,we,Fe,Ee):t.texImage2D(n.TEXTURE_2D,Q,ke,we,Fe,Ee);M.generateMipmaps=!1}else if($e){if(bt){let Q=Ue(ue);t.texStorage2D(n.TEXTURE_2D,me,ke,Q.width,Q.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Fe,ue)}else t.texImage2D(n.TEXTURE_2D,0,ke,we,Fe,ue);g(M)&&f(se),Pe.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function W(R,M,X){if(M.image.length!==6)return;let se=de(R,M),ae=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);let ne=i.get(ae);if(ae.version!==ne.__version||se===!0){t.activeTexture(n.TEXTURE0+X);let Pe=tt.getPrimaries(tt.workingColorSpace),ge=M.colorSpace===$i?null:tt.getPrimaries(M.colorSpace),Se=M.colorSpace===$i||Pe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let et=M.isCompressedTexture||M.image[0].isCompressedTexture,ue=M.image[0]&&M.image[0].isDataTexture,we=[];for(let re=0;re<6;re++)!et&&!ue?we[re]=v(M.image[re],!0,s.maxCubemapSize):we[re]=ue?M.image[re].image:M.image[re],we[re]=Mt(M,we[re]);let Fe=we[0],ke=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),Qe=S(M.internalFormat,ke,Ee,M.colorSpace),$e=M.isVideoTexture!==!0,bt=ne.__version===void 0||se===!0,U=ae.dataReady,me=L(M,Fe);ye(n.TEXTURE_CUBE_MAP,M);let Q;if(et){$e&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Qe,Fe.width,Fe.height);for(let re=0;re<6;re++){Q=we[re].mipmaps;for(let xe=0;xe<Q.length;xe++){let ve=Q[xe];M.format!==Vn?ke!==null?$e?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,0,0,ve.width,ve.height,ke,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,Qe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,0,0,ve.width,ve.height,ke,Ee,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe,Qe,ve.width,ve.height,0,ke,Ee,ve.data)}}}else{if(Q=M.mipmaps,$e&&bt){Q.length>0&&me++;let re=Ue(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Qe,re.width,re.height)}for(let re=0;re<6;re++)if(ue){$e?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,we[re].width,we[re].height,ke,Ee,we[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,we[re].width,we[re].height,0,ke,Ee,we[re].data);for(let xe=0;xe<Q.length;xe++){let He=Q[xe].image[re].image;$e?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,0,0,He.width,He.height,ke,Ee,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,Qe,He.width,He.height,0,ke,Ee,He.data)}}else{$e?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke,Ee,we[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Qe,ke,Ee,we[re]);for(let xe=0;xe<Q.length;xe++){let ve=Q[xe];$e?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,0,0,ke,Ee,ve.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe+1,Qe,ke,Ee,ve.image[re])}}}g(M)&&f(n.TEXTURE_CUBE_MAP),ne.__version=ae.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ie(R,M,X,se,ae,ne){let Pe=r.convert(X.format,X.colorSpace),ge=r.convert(X.type),Se=S(X.internalFormat,Pe,ge,X.colorSpace),et=i.get(M),ue=i.get(X);if(ue.__renderTarget=M,!et.__hasExternalTextures){let we=Math.max(1,M.width>>ne),Fe=Math.max(1,M.height>>ne);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Se,we,Fe,M.depth,0,Pe,ge,null):t.texImage2D(ae,ne,Se,we,Fe,0,Pe,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ze(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ae,ue.__webglTexture,0,Je(M)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ae,ue.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(R,M,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let se=M.depthTexture,ae=se&&se.isDepthTexture?se.type:null,ne=x(M.stencilBuffer,ae),Pe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=Je(M);Ze(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ne,M.width,M.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ne,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ne,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,R)}else{let se=M.textures;for(let ae=0;ae<se.length;ae++){let ne=se[ae],Pe=r.convert(ne.format,ne.colorSpace),ge=r.convert(ne.type),Se=S(ne.internalFormat,Pe,ge,ne.colorSpace),et=Je(M);X&&Ze(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Se,M.width,M.height):Ze(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,Se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(M.depthTexture);se.__renderTarget=M,(!se.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let ae=se.__webglTexture,ne=Je(M);if(M.depthTexture.format===lr)Ze(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(M.depthTexture.format===gr)Ze(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ie(R){let M=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ae)};se.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=se}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Te(M.__webglFramebuffer,R)}else if(X){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=n.createRenderbuffer(),le(M.__webglDepthbuffer[se],R,!1);else{let ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),le(M.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(R,M,X){let se=i.get(R);M!==void 0&&ie(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ie(R)}function vt(R){let M=R.texture,X=i.get(R),se=i.get(M);R.addEventListener("dispose",A);let ae=R.textures,ne=R.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=M.version,a.memory.textures++),ne){X.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[ge]=[];for(let Se=0;Se<M.mipmaps.length;Se++)X.__webglFramebuffer[ge][Se]=n.createFramebuffer()}else X.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)X.__webglFramebuffer[ge]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ge=0,Se=ae.length;ge<Se;ge++){let et=i.get(ae[ge]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ze(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ge=0;ge<ae.length;ge++){let Se=ae[ge];X.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ge]);let et=r.convert(Se.format,Se.colorSpace),ue=r.convert(Se.type),we=S(Se.internalFormat,et,ue,Se.colorSpace,R.isXRRenderTarget===!0),Fe=Je(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,we,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,X.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),le(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ye(n.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)ie(X.__webglFramebuffer[ge][Se],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else ie(X.__webglFramebuffer[ge],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ge=0,Se=ae.length;ge<Se;ge++){let et=ae[ge],ue=i.get(et);t.bindTexture(n.TEXTURE_2D,ue.__webglTexture),ye(n.TEXTURE_2D,et),ie(X.__webglFramebuffer,R,et,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),g(et)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),ye(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)ie(X.__webglFramebuffer[Se],R,M,n.COLOR_ATTACHMENT0,ge,Se);else ie(X.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,ge,0);g(M)&&f(ge),t.unbindTexture()}R.depthBuffer&&Ie(R)}function Ye(R){let M=R.textures;for(let X=0,se=M.length;X<se;X++){let ae=M[X];if(g(ae)){let ne=w(R),Pe=i.get(ae).__webglTexture;t.bindTexture(ne,Pe),f(ne),t.unbindTexture()}}}let At=[],z=[];function Cn(R){if(R.samples>0){if(Ze(R)===!1){let M=R.textures,X=R.width,se=R.height,ae=n.COLOR_BUFFER_BIT,ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(R),ge=M.length>1;if(ge)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let et=i.get(M[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,X,se,0,0,X,se,ae,n.NEAREST),c===!0&&(At.length=0,z.length=0,At.push(n.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(At.push(ne),z.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let et=i.get(M[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Je(R){return Math.min(s.maxSamples,R.samples)}function Ze(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Mt(R,M){let X=R.colorSpace,se=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==wr&&X!==$i&&(tt.getTransfer(X)===pt?(se!==Vn||ae!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=qe,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ze}function l_(n,e){function t(i,s=$i){let r,a=tt.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return n.BYTE;if(i===lf)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===gu)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Cs)return n.HALF_FLOAT;if(i===hf)return n.ALPHA;if(i===df)return n.RGB;if(i===Vn)return n.RGBA;if(i===ff)return n.LUMINANCE;if(i===pf)return n.LUMINANCE_ALPHA;if(i===lr)return n.DEPTH_COMPONENT;if(i===gr)return n.DEPTH_STENCIL;if(i===mf)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===gf)return n.RG;if(i===_u)return n.RG_INTEGER;if(i===yu)return n.RGBA_INTEGER;if(i===ro||i===ao||i===oo||i===co)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===ml||i===gl||i===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===xl||i===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===xl)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_l)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yl||i===Ml||i===Sl||i===wl||i===El||i===Tl||i===Al||i===Cl||i===Rl||i===Pl||i===Ll||i===Il||i===Dl||i===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ml)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===El)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Al)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Il)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ul)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lo||i===Nl||i===Fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lo)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vf||i===Ol||i===kl||i===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tu=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Wi=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},u_={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),f=this._getHandJoint(l,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new fn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:h_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=new nu,g=t.getContextAttributes(),f=null,w=null,S=[],x=[],L=new Oe,C=null,A=new jt;A.viewport=new lt;let y=new jt;y.viewport=new lt;let b=[A,y],_=new tu,T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let W=S[I];return W===void 0&&(W=new ia,S[I]=W),W.getTargetRaySpace()},this.getControllerGrip=function(I){let W=S[I];return W===void 0&&(W=new ia,S[I]=W),W.getGripSpace()},this.getHand=function(I){let W=S[I];return W===void 0&&(W=new ia,S[I]=W),W.getHandSpace()};function D(I){let W=x.indexOf(I.inputSource);if(W===-1)return;let ie=S[W];ie!==void 0&&(ie.update(I.inputSource,I.frame,l||a),ie.dispatchEvent({type:I.type,data:I.inputSource}))}function j(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",q);for(let I=0;I<S.length;I++){let W=x[I];W!==null&&(x[I]=null,S[I].disconnect(W))}T=null,k=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",j),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let W={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new $t(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let W=null,ie=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=g.stencil?gr:lr,ie=g.stencil?mr:Ai);let Te={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new $t(d.textureWidth,d.textureHeight,{format:Vn,type:Ti,depthTexture:new yr(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(I){for(let W=0;W<I.removed.length;W++){let ie=I.removed[W],le=x.indexOf(ie);le>=0&&(x[le]=null,S[le].disconnect(ie))}for(let W=0;W<I.added.length;W++){let ie=I.added[W],le=x.indexOf(ie);if(le===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=x.length){x.push(ie),le=Ie;break}else if(x[Ie]===null){x[Ie]=ie,le=Ie;break}if(le===-1)break}let Te=S[le];Te&&Te.connect(ie)}}let V=new N,Y=new N;function H(I,W,ie){V.setFromMatrixPosition(W.matrixWorld),Y.setFromMatrixPosition(ie.matrixWorld);let le=V.distanceTo(Y),Te=W.projectionMatrix.elements,Ie=ie.projectionMatrix.elements,qe=Te[14]/(Te[10]-1),vt=Te[14]/(Te[10]+1),Ye=(Te[9]+1)/Te[5],At=(Te[9]-1)/Te[5],z=(Te[8]-1)/Te[0],Cn=(Ie[8]+1)/Ie[0],Je=qe*z,Ze=qe*Cn,Ne=le/(-z+Cn),Mt=Ne*-z;if(W.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Mt),I.translateZ(Ne),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),Te[10]===-1)I.projectionMatrix.copy(W.projectionMatrix),I.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Ue=qe+Ne,R=vt+Ne,M=Je-Mt,X=Ze+(le-Mt),se=Ye*vt/R*Ue,ae=At*vt/R*Ue;I.projectionMatrix.makePerspective(M,X,se,ae,Ue,R),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function B(I,W){W===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(W.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let W=I.near,ie=I.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(ie=v.depthFar)),_.near=y.near=A.near=W,_.far=y.far=A.far=ie,(T!==_.near||k!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,k=_.far),A.layers.mask=I.layers.mask|2,y.layers.mask=I.layers.mask|4,_.layers.mask=A.layers.mask|y.layers.mask;let le=I.parent,Te=_.cameras;B(_,le);for(let Ie=0;Ie<Te.length;Ie++)B(Te[Ie],le);Te.length===2?H(_,A,y):_.projectionMatrix.copy(A.projectionMatrix),Z(I,_,le)};function Z(I,W,ie){ie===null?I.matrix.copy(W.matrixWorld):(I.matrix.copy(ie.matrixWorld),I.matrix.invert(),I.matrix.multiply(W.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(W.projectionMatrix),I.projectionMatrixInverse.copy(W.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ra*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(I){c=I,d!==null&&(d.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ce=null;function ye(I,W){if(h=W.getViewerPose(l||a),m=W,h!==null){let ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let le=!1;ie.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let Ie=0;Ie<ie.length;Ie++){let qe=ie[Ie],vt=null;if(p!==null)vt=p.getViewport(qe);else{let At=u.getViewSubImage(d,qe);vt=At.viewport,Ie===0&&(e.setRenderTargetTextures(w,At.colorTexture,d.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(w))}let Ye=b[Ie];Ye===void 0&&(Ye=new jt,Ye.layers.enable(Ie),Ye.viewport=new lt,b[Ie]=Ye),Ye.matrix.fromArray(qe.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(qe.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(vt.x,vt.y,vt.width,vt.height),Ie===0&&(_.matrix.copy(Ye.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(Ye)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Ie=u.getDepthInformation(ie[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let ie=0;ie<S.length;ie++){let le=x[ie],Te=S[ie];le!==null&&Te!==void 0&&Te.update(le,W,l||a)}ce&&ce(I,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null}let de=new Ef;de.setAnimationLoop(ye),this.setAnimationLoop=function(I){ce=I},this.dispose=function(){}}},ms=new si,f_=new Et;function p_(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,wf(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,w,S):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===tn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===tn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,x=w.envMapRotation;S&&(g.envMap.value=S,ms.copy(x),ms.x*=-1,ms.y*=-1,ms.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(ms)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,w,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function m_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let x=S.program;i.uniformBlockBinding(w,x)}function l(w,S){let x=s[w.id];x===void 0&&(m(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",g));let L=S.program;i.updateUBOMapping(w,L);let C=e.render.frame;r[w.id]!==C&&(d(w),r[w.id]=C)}function h(w){let S=u();w.__bindingPointIndex=S;let x=n.createBuffer(),L=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],x=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,A=x.length;C<A;C++){let y=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,_=y.length;b<_;b++){let T=y[b];if(p(T,C,b,L)===!0){let k=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],j=0;for(let q=0;q<D.length;q++){let V=D[q],Y=v(V);typeof V=="number"||typeof V=="boolean"?(T.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,k+j,T.__data)):V.isMatrix3?(T.__data[0]=V.elements[0],T.__data[1]=V.elements[1],T.__data[2]=V.elements[2],T.__data[3]=0,T.__data[4]=V.elements[3],T.__data[5]=V.elements[4],T.__data[6]=V.elements[5],T.__data[7]=0,T.__data[8]=V.elements[6],T.__data[9]=V.elements[7],T.__data[10]=V.elements[8],T.__data[11]=0):(V.toArray(T.__data,j),j+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,S,x,L){let C=w.value,A=S+"_"+x;if(L[A]===void 0)return typeof C=="number"||typeof C=="boolean"?L[A]=C:L[A]=C.clone(),!0;{let y=L[A];if(typeof C=="number"||typeof C=="boolean"){if(y!==C)return L[A]=C,!0}else if(y.equals(C)===!1)return y.copy(C),!0}return!1}function m(w){let S=w.uniforms,x=0,L=16;for(let A=0,y=S.length;A<y;A++){let b=Array.isArray(S[A])?S[A]:[S[A]];for(let _=0,T=b.length;_<T;_++){let k=b[_],D=Array.isArray(k.value)?k.value:[k.value];for(let j=0,q=D.length;j<q;j++){let V=D[j],Y=v(V),H=x%L,B=H%Y.boundary,Z=H+B;x+=B,Z!==0&&L-Z<Y.storage&&(x+=L-Z),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=Y.storage}}}let C=x%L;return C>0&&(x+=L-C),w.__size=x,w.__cache={},this}function v(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var yo=class{constructor(e={}){let{canvas:t=xg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=ti,this.toneMappingExposure=1;let x=this,L=!1,C=0,A=0,y=null,b=-1,_=null,T=new lt,k=new lt,D=null,j=new je(0),q=0,V=t.width,Y=t.height,H=1,B=null,Z=null,ce=new lt(0,0,V,Y),ye=new lt(0,0,V,Y),de=!1,I=new ca,W=!1,ie=!1,le=new Et,Te=new Et,Ie=new N,qe=new lt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function At(){return y===null?H:1}let z=i;function Cn(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){let F="webgl2";if(z=Cn(F,E),z===null)throw Cn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Je,Ze,Ne,Mt,Ue,R,M,X,se,ae,ne,Pe,ge,Se,et,ue,we,Fe,ke,Ee,Qe,$e,bt,U;function me(){Je=new Lb(z),Je.init(),$e=new l_(z,Je),Ze=new Eb(z,Je,e,$e),Ne=new a_(z,Je),Ze.reverseDepthBuffer&&d&&Ne.buffers.depth.setReversed(!0),Mt=new Ub(z),Ue=new jx,R=new c_(z,Je,Ne,Ue,Ze,$e,Mt),M=new Ab(x),X=new Pb(x),se=new Hg(z),bt=new Sb(z,se),ae=new Ib(z,se,Mt,bt),ne=new Fb(z,ae,se,Mt),ke=new Nb(z,Ze,R),ue=new Tb(Ue),Pe=new qx(x,M,X,Je,Ze,bt,ue),ge=new p_(x,Ue),Se=new Yx,et=new t_(Je),Fe=new Mb(x,M,X,Ne,ne,p,c),we=new s_(x,ne,Ze),U=new m_(z,Mt,Ze,Ne),Ee=new wb(z,Je,Mt),Qe=new Db(z,Je,Mt),Mt.programs=Pe.programs,x.capabilities=Ze,x.extensions=Je,x.properties=Ue,x.renderLists=Se,x.shadowMap=we,x.state=Ne,x.info=Mt}me();let Q=new iu(x,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(V,Y,!1))},this.getSize=function(E){return E.set(V,Y)},this.setSize=function(E,F,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,Y=F,t.width=Math.floor(E*H),t.height=Math.floor(F*H),K===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*H,Y*H).floor()},this.setDrawingBufferSize=function(E,F,K){V=E,Y=F,H=K,t.width=Math.floor(E*K),t.height=Math.floor(F*K),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(ce)},this.setViewport=function(E,F,K,J){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,F,K,J),Ne.viewport(T.copy(ce).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(ye)},this.setScissor=function(E,F,K,J){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,F,K,J),Ne.scissor(k.copy(ye).multiplyScalar(H).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){Ne.setScissorTest(de=E)},this.setOpaqueSort=function(E){B=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(E=!0,F=!0,K=!0){let J=0;if(E){let O=!1;if(y!==null){let he=y.texture.format;O=he===yu||he===_u||he===xu}if(O){let he=y.texture.type,be=he===Ti||he===Ai||he===sa||he===mr||he===vu||he===bu,Ae=Fe.getClearColor(),Ce=Fe.getClearAlpha(),Be=Ae.r,Ve=Ae.g,Re=Ae.b;be?(m[0]=Be,m[1]=Ve,m[2]=Re,m[3]=Ce,z.clearBufferuiv(z.COLOR,0,m)):(v[0]=Be,v[1]=Ve,v[2]=Re,v[3]=Ce,z.clearBufferiv(z.COLOR,0,v))}else J|=z.COLOR_BUFFER_BIT}F&&(J|=z.DEPTH_BUFFER_BIT),K&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Se.dispose(),et.dispose(),Ue.dispose(),M.dispose(),X.dispose(),ne.dispose(),bt.dispose(),U.dispose(),Pe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",zh),Q.removeEventListener("sessionend",Bh),cs.stop()};function re(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=Mt.autoReset,F=we.enabled,K=we.autoUpdate,J=we.needsUpdate,O=we.type;me(),Mt.autoReset=E,we.enabled=F,we.autoUpdate=K,we.needsUpdate=J,we.type=O}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function He(E){let F=E.target;F.removeEventListener("dispose",He),Lt(F)}function Lt(E){Zt(E),Ue.remove(E)}function Zt(E){let F=Ue.get(E).programs;F!==void 0&&(F.forEach(function(K){Pe.releaseProgram(K)}),E.isShaderMaterial&&Pe.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,K,J,O,he){F===null&&(F=vt);let be=O.isMesh&&O.matrixWorld.determinant()<0,Ae=tm(E,F,K,J,O);Ne.setMaterial(J,be);let Ce=K.index,Be=1;if(J.wireframe===!0){if(Ce=ae.getWireframeAttribute(K),Ce===void 0)return;Be=2}let Ve=K.drawRange,Re=K.attributes.position,st=Ve.start*Be,xt=(Ve.start+Ve.count)*Be;he!==null&&(st=Math.max(st,he.start*Be),xt=Math.min(xt,(he.start+he.count)*Be)),Ce!==null?(st=Math.max(st,0),xt=Math.min(xt,Ce.count)):Re!=null&&(st=Math.max(st,0),xt=Math.min(xt,Re.count));let St=xt-st;if(St<0||St===1/0)return;bt.setup(O,J,Ae,K,Ce);let hn,at=Ee;if(Ce!==null&&(hn=se.get(Ce),at=Qe,at.setIndex(hn)),O.isMesh)J.wireframe===!0?(Ne.setLineWidth(J.wireframeLinewidth*At()),at.setMode(z.LINES)):at.setMode(z.TRIANGLES);else if(O.isLine){let Le=J.linewidth;Le===void 0&&(Le=1),Ne.setLineWidth(Le*At()),O.isLineSegments?at.setMode(z.LINES):O.isLineLoop?at.setMode(z.LINE_LOOP):at.setMode(z.LINE_STRIP)}else O.isPoints?at.setMode(z.POINTS):O.isSprite&&at.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)at.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))at.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Le=O._multiDrawStarts,mi=O._multiDrawCounts,ot=O._multiDrawCount,Nn=Ce?se.get(Ce).bytesPerElement:1,Gs=Ue.get(J).currentProgram.getUniforms();for(let xn=0;xn<ot;xn++)Gs.setValue(z,"_gl_DrawID",xn),at.render(Le[xn]/Nn,mi[xn])}else if(O.isInstancedMesh)at.renderInstances(st,St,O.count);else if(K.isInstancedBufferGeometry){let Le=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,mi=Math.min(K.instanceCount,Le);at.renderInstances(st,St,mi)}else at.render(st,St)};function ut(E,F,K){E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Ua(E,F,K),E.side=ni,E.needsUpdate=!0,Ua(E,F,K),E.side=Mn):Ua(E,F,K)}this.compile=function(E,F,K=null){K===null&&(K=E),f=et.get(K),f.init(F),S.push(f),K.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==K&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let J=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let he=O.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){let Ae=he[be];ut(Ae,K,O),J.add(Ae)}else ut(he,K,O),J.add(he)}),S.pop(),f=null,J},this.compileAsync=function(E,F,K=null){let J=this.compile(E,F,K);return new Promise(O=>{function he(){if(J.forEach(function(be){Ue.get(be).currentProgram.isReady()&&J.delete(be)}),J.size===0){O(E);return}setTimeout(he,10)}Je.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Un=null;function pi(E){Un&&Un(E)}function zh(){cs.stop()}function Bh(){cs.start()}let cs=new Ef;cs.setAnimationLoop(pi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(E){Un=E,Q.setAnimationLoop(E),E===null?cs.stop():cs.start()},Q.addEventListener("sessionstart",zh),Q.addEventListener("sessionend",Bh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(F),F=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,y),f=et.get(E,S.length),f.init(F),S.push(f),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),I.setFromProjectionMatrix(Te),ie=this.localClippingEnabled,W=ue.init(this.clippingPlanes,ie),g=Se.get(E,w.length),g.init(),w.push(g),Q.enabled===!0&&Q.isPresenting===!0){let he=x.xr.getDepthSensingMesh();he!==null&&_c(he,F,-1/0,x.sortObjects)}_c(E,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(B,Z),Ye=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ye&&Fe.addToRenderList(g,E),this.info.render.frame++,W===!0&&ue.beginShadows();let K=f.state.shadowsArray;we.render(K,E,F),W===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,O=g.transmissive;if(f.setupLights(),F.isArrayCamera){let he=F.cameras;if(O.length>0)for(let be=0,Ae=he.length;be<Ae;be++){let Ce=he[be];Vh(J,O,E,Ce)}Ye&&Fe.render(E);for(let be=0,Ae=he.length;be<Ae;be++){let Ce=he[be];Hh(g,E,Ce,Ce.viewport)}}else O.length>0&&Vh(J,O,E,F),Ye&&Fe.render(E),Hh(g,E,F);y!==null&&(R.updateMultisampleRenderTarget(y),R.updateRenderTargetMipmap(y)),E.isScene===!0&&E.onAfterRender(x,E,F),bt.resetDefaultState(),b=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],W===!0&&ue.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function _c(E,F,K,J){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||I.intersectsSprite(E)){J&&qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);let be=ne.update(E),Ae=E.material;Ae.visible&&g.push(E,be,Ae,K,qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||I.intersectsObject(E))){let be=ne.update(E),Ae=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qe.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),qe.copy(be.boundingSphere.center)),qe.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(Ae)){let Ce=be.groups;for(let Be=0,Ve=Ce.length;Be<Ve;Be++){let Re=Ce[Be],st=Ae[Re.materialIndex];st&&st.visible&&g.push(E,be,st,K,qe.z,Re)}}else Ae.visible&&g.push(E,be,Ae,K,qe.z,null)}}let he=E.children;for(let be=0,Ae=he.length;be<Ae;be++)_c(he[be],F,K,J)}function Hh(E,F,K,J){let O=E.opaque,he=E.transmissive,be=E.transparent;f.setupLightsView(K),W===!0&&ue.setGlobalState(x.clippingPlanes,K),J&&Ne.viewport(T.copy(J)),O.length>0&&Da(O,F,K),he.length>0&&Da(he,F,K),be.length>0&&Da(be,F,K),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Vh(E,F,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new $t(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?Cs:Ti,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let he=f.state.transmissionRenderTarget[J.id],be=J.viewport||T;he.setSize(be.z,be.w);let Ae=x.getRenderTarget();x.setRenderTarget(he),x.getClearColor(j),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Ye&&Fe.render(K);let Ce=x.toneMapping;x.toneMapping=ti;let Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),W===!0&&ue.setGlobalState(x.clippingPlanes,J),Da(E,K,J),R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Re=0,st=F.length;Re<st;Re++){let xt=F[Re],St=xt.object,hn=xt.geometry,at=xt.material,Le=xt.group;if(at.side===Mn&&St.layers.test(J.layers)){let mi=at.side;at.side=tn,at.needsUpdate=!0,Gh(St,K,J,hn,at,Le),at.side=mi,at.needsUpdate=!0,Ve=!0}}Ve===!0&&(R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he))}x.setRenderTarget(Ae),x.setClearColor(j,q),Be!==void 0&&(J.viewport=Be),x.toneMapping=Ce}function Da(E,F,K){let J=F.isScene===!0?F.overrideMaterial:null;for(let O=0,he=E.length;O<he;O++){let be=E[O],Ae=be.object,Ce=be.geometry,Be=J===null?be.material:J,Ve=be.group;Ae.layers.test(K.layers)&&Gh(Ae,F,K,Ce,Be,Ve)}}function Gh(E,F,K,J,O,he){E.onBeforeRender(x,F,K,J,O,he),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,F,K,J,E,he),O.transparent===!0&&O.side===Mn&&O.forceSinglePass===!1?(O.side=tn,O.needsUpdate=!0,x.renderBufferDirect(K,F,J,O,E,he),O.side=ni,O.needsUpdate=!0,x.renderBufferDirect(K,F,J,O,E,he),O.side=Mn):x.renderBufferDirect(K,F,J,O,E,he),E.onAfterRender(x,F,K,J,O,he)}function Ua(E,F,K){F.isScene!==!0&&(F=vt);let J=Ue.get(E),O=f.state.lights,he=f.state.shadowsArray,be=O.state.version,Ae=Pe.getParameters(E,O.state,he,F,K),Ce=Pe.getProgramCacheKey(Ae),Be=J.programs;J.environment=E.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(E.isMeshStandardMaterial?X:M).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",He),Be=new Map,J.programs=Be);let Ve=Be.get(Ce);if(Ve!==void 0){if(J.currentProgram===Ve&&J.lightsStateVersion===be)return Wh(E,Ae),Ve}else Ae.uniforms=Pe.getUniforms(E),E.onBeforeCompile(Ae,x),Ve=Pe.acquireProgram(Ae,Ce),Be.set(Ce,Ve),J.uniforms=Ae.uniforms;let Re=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=ue.uniform),Wh(E,Ae),J.needsLights=im(E),J.lightsStateVersion=be,J.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.lightProbe.value=O.state.probe,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.directionalShadowMap.value=O.state.directionalShadowMap,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotShadowMap.value=O.state.spotShadowMap,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMap.value=O.state.pointShadowMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),J.currentProgram=Ve,J.uniformsList=null,Ve}function $h(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=hr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Wh(E,F){let K=Ue.get(E);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function tm(E,F,K,J,O){F.isScene!==!0&&(F=vt),R.resetTextureUnits();let he=F.fog,be=J.isMeshStandardMaterial?F.environment:null,Ae=y===null?x.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:wr,Ce=(J.isMeshStandardMaterial?X:M).get(J.envMap||be),Be=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ve=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Re=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color,St=ti;J.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(St=x.toneMapping);let hn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,at=hn!==void 0?hn.length:0,Le=Ue.get(J),mi=f.state.lights;if(W===!0&&(ie===!0||E!==_)){let Rn=E===_&&J.id===b;ue.setState(J,E,Rn)}let ot=!1;J.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==mi.state.version||Le.outputColorSpace!==Ae||O.isBatchedMesh&&Le.batching===!1||!O.isBatchedMesh&&Le.batching===!0||O.isBatchedMesh&&Le.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Le.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Le.instancing===!1||!O.isInstancedMesh&&Le.instancing===!0||O.isSkinnedMesh&&Le.skinning===!1||!O.isSkinnedMesh&&Le.skinning===!0||O.isInstancedMesh&&Le.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Le.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Le.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Le.instancingMorph===!1&&O.morphTexture!==null||Le.envMap!==Ce||J.fog===!0&&Le.fog!==he||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ue.numPlanes||Le.numIntersection!==ue.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==Ve||Le.morphTargets!==Re||Le.morphNormals!==st||Le.morphColors!==xt||Le.toneMapping!==St||Le.morphTargetsCount!==at)&&(ot=!0):(ot=!0,Le.__version=J.version);let Nn=Le.currentProgram;ot===!0&&(Nn=Ua(J,F,O));let Gs=!1,xn=!1,qr=!1,wt=Nn.getUniforms(),Zn=Le.uniforms;if(Ne.useProgram(Nn.program)&&(Gs=!0,xn=!0,qr=!0),J.id!==b&&(b=J.id,xn=!0),Gs||_!==E){Ne.buffers.depth.getReversed()?(le.copy(E.projectionMatrix),yg(le),Mg(le),wt.setValue(z,"projectionMatrix",le)):wt.setValue(z,"projectionMatrix",E.projectionMatrix),wt.setValue(z,"viewMatrix",E.matrixWorldInverse);let Ni=wt.map.cameraPosition;Ni!==void 0&&Ni.setValue(z,Ie.setFromMatrixPosition(E.matrixWorld)),Ze.logarithmicDepthBuffer&&wt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,xn=!0,qr=!0)}if(O.isSkinnedMesh){wt.setOptional(z,O,"bindMatrix"),wt.setOptional(z,O,"bindMatrixInverse");let Rn=O.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),wt.setValue(z,"boneTexture",Rn.boneTexture,R))}O.isBatchedMesh&&(wt.setOptional(z,O,"batchingTexture"),wt.setValue(z,"batchingTexture",O._matricesTexture,R),wt.setOptional(z,O,"batchingIdTexture"),wt.setValue(z,"batchingIdTexture",O._indirectTexture,R),wt.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&wt.setValue(z,"batchingColorTexture",O._colorsTexture,R));let jr=K.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&ke.update(O,K,Nn),(xn||Le.receiveShadow!==O.receiveShadow)&&(Le.receiveShadow=O.receiveShadow,wt.setValue(z,"receiveShadow",O.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Zn.envMap.value=Ce,Zn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(Zn.envMapIntensity.value=F.environmentIntensity),xn&&(wt.setValue(z,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&nm(Zn,qr),he&&J.fog===!0&&ge.refreshFogUniforms(Zn,he),ge.refreshMaterialUniforms(Zn,J,H,Y,f.state.transmissionRenderTarget[E.id]),hr.upload(z,$h(Le),Zn,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(hr.upload(z,$h(Le),Zn,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(z,"center",O.center),wt.setValue(z,"modelViewMatrix",O.modelViewMatrix),wt.setValue(z,"normalMatrix",O.normalMatrix),wt.setValue(z,"modelMatrix",O.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Rn=J.uniformsGroups;for(let Ni=0,Fi=Rn.length;Ni<Fi;Ni++){let qh=Rn[Ni];U.update(qh,Nn),U.bind(qh,Nn)}}return Nn}function nm(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function im(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(E,F,K){Ue.get(E.texture).__webglTexture=F,Ue.get(E.depthTexture).__webglTexture=K;let J=Ue.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||Je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let K=Ue.get(E);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,K=0){y=E,C=F,A=K;let J=!0,O=null,he=!1,be=!1;if(E){let Ce=Ue.get(E);if(Ce.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(z.FRAMEBUFFER,null),J=!1;else if(Ce.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Ce.__hasExternalTextures)R.rebindTextures(E,Ue.get(E.texture).__webglTexture,Ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(Ce.__boundDepthTexture!==Re){if(Re!==null&&Ue.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(be=!0);let Ve=Ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?O=Ve[F][K]:O=Ve[F],he=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?O=Ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?O=Ve[K]:O=Ve,T.copy(E.viewport),k.copy(E.scissor),D=E.scissorTest}else T.copy(ce).multiplyScalar(H).floor(),k.copy(ye).multiplyScalar(H).floor(),D=de;if(Ne.bindFramebuffer(z.FRAMEBUFFER,O)&&J&&Ne.drawBuffers(E,O),Ne.viewport(T),Ne.scissor(k),Ne.setScissorTest(D),he){let Ce=Ue.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ce.__webglTexture,K)}else if(be){let Ce=Ue.get(E.texture),Be=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.__webglTexture,K||0,Be)}b=-1},this.readRenderTargetPixels=function(E,F,K,J,O,he,be){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){Ne.bindFramebuffer(z.FRAMEBUFFER,Ae);try{let Ce=E.texture,Be=Ce.format,Ve=Ce.type;if(!Ze.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-J&&K>=0&&K<=E.height-O&&z.readPixels(F,K,J,O,$e.convert(Be),$e.convert(Ve),he)}finally{let Ce=y!==null?Ue.get(y).__webglFramebuffer:null;Ne.bindFramebuffer(z.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,F,K,J,O,he,be){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){let Ce=E.texture,Be=Ce.format,Ve=Ce.type;if(!Ze.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-J&&K>=0&&K<=E.height-O){Ne.bindFramebuffer(z.FRAMEBUFFER,Ae);let Re=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Re),z.bufferData(z.PIXEL_PACK_BUFFER,he.byteLength,z.STREAM_READ),z.readPixels(F,K,J,O,$e.convert(Be),$e.convert(Ve),0);let st=y!==null?Ue.get(y).__webglFramebuffer:null;Ne.bindFramebuffer(z.FRAMEBUFFER,st);let xt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _g(z,xt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Re),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,he),z.deleteBuffer(Re),z.deleteSync(xt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,K=0){E.isTexture!==!0&&(Qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let J=Math.pow(2,-K),O=Math.floor(E.image.width*J),he=Math.floor(E.image.height*J),be=F!==null?F.x:0,Ae=F!==null?F.y:0;R.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,be,Ae,O,he),Ne.unbindTexture()},this.copyTextureToTexture=function(E,F,K=null,J=null,O=0){E.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,K=null);let he,be,Ae,Ce,Be,Ve,Re,st,xt,St=E.isCompressedTexture?E.mipmaps[O]:E.image;K!==null?(he=K.max.x-K.min.x,be=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,Ce=K.min.x,Be=K.min.y,Ve=K.isBox3?K.min.z:0):(he=St.width,be=St.height,Ae=St.depth||1,Ce=0,Be=0,Ve=0),J!==null?(Re=J.x,st=J.y,xt=J.z):(Re=0,st=0,xt=0);let hn=$e.convert(F.format),at=$e.convert(F.type),Le;F.isData3DTexture?(R.setTexture3D(F,0),Le=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Le=z.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Le=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let mi=z.getParameter(z.UNPACK_ROW_LENGTH),ot=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Nn=z.getParameter(z.UNPACK_SKIP_PIXELS),Gs=z.getParameter(z.UNPACK_SKIP_ROWS),xn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ce),z.pixelStorei(z.UNPACK_SKIP_ROWS,Be),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve);let qr=E.isDataArrayTexture||E.isData3DTexture,wt=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Zn=Ue.get(E),jr=Ue.get(F),Rn=Ue.get(Zn.__renderTarget),Ni=Ue.get(jr.__renderTarget);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Fi=0;Fi<Ae;Fi++)qr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(E).__webglTexture,O,Ve+Fi),E.isDepthTexture?(wt&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,O,xt+Fi),z.blitFramebuffer(Ce,Be,he,be,Re,st,he,be,z.DEPTH_BUFFER_BIT,z.NEAREST)):wt?z.copyTexSubImage3D(Le,O,Re,st,xt+Fi,Ce,Be,he,be):z.copyTexSubImage2D(Le,O,Re,st,xt+Fi,Ce,Be,he,be);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else wt?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Le,O,Re,st,xt,he,be,Ae,hn,at,St.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,O,Re,st,xt,he,be,Ae,hn,St.data):z.texSubImage3D(Le,O,Re,st,xt,he,be,Ae,hn,at,St):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,Re,st,he,be,hn,at,St.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,Re,st,St.width,St.height,hn,St.data):z.texSubImage2D(z.TEXTURE_2D,O,Re,st,he,be,hn,at,St);z.pixelStorei(z.UNPACK_ROW_LENGTH,mi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ot),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Nn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Gs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,xn),O===0&&F.generateMipmaps&&z.generateMipmap(Le),Ne.unbindTexture()},this.copyTextureToTexture3D=function(E,F,K=null,J=null,O=0){return E.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,K,J,O)},this.initRenderTarget=function(E){Ue.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Ne.unbindTexture()},this.resetState=function(){C=0,A=0,y=null,Ne.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var ji=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new N,Ri=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Hn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Mo=class extends fn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Gt,h=Gt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var So=class extends fn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mr=class extends Ms{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends Mr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function so(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function g_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Sr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},su=class extends Sr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ad:r=e,o=2*t-i;break;case od:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ad:a=e,c=2*i-t;break;case od:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,f=-d*g+2*d*v-d*m,w=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,S=(-1-p)*g+(1.5+p)*v+.5*m,x=p*g-p*v;for(let L=0;L!==o;++L)r[L]=f*a[h+L]+w*a[l+L]+S*a[c+L]+x*a[u+L];return r}},ru=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},au=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new su(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case Bl:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&g_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Bl;var ws=class extends $n{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=uo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends $n{};ou.prototype.ValueTypeName="color";var cu=class extends $n{};cu.prototype.ValueTypeName="number";var lu=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Sn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Eo=class extends $n{InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends $n{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=uo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends $n{};uu.prototype.ValueTypeName="vector";var hu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},v_=new hu,du=class{constructor(e){this.manager=e!==void 0?e:v_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};du.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Qc=new Et,tf=new N,nf=new N,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(tf),nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nf),t.updateMatrixWorld(),Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sf=new Et,Zr=new N,el=new N,fu=class extends Ao{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zr),el.copy(i.position),el.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(el),i.updateMatrixWorld(),s.makeTranslation(-Zr.x,-Zr.y,-Zr.z),sf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf)}},Co=class extends To{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pu=class extends Ao{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends To{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new pu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wu="\\[\\]\\.:\\/",b_=new RegExp("["+wu+"]","g"),Eu="[^"+wu+"]",x_="[^"+wu.replace("\\.","")+"]",__=/((?:WC+[\/:])*)/.source.replace("WC",Eu),y_=/(WCOD+)?/.source.replace("WCOD",x_),M_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),S_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),w_=new RegExp("^"+__+y_+M_+S_+"$"),E_=["material","materials","bones","map"],mu=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(e){let t=w_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);E_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=mu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);var la=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Po=class extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Pf={type:"change"},Au={type:"start"},If={type:"end"},Uo=new oa,Lf=new Bn,A_=Math.cos(70*yf.DEG2RAD),Ot=new N,mn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tu=1e-6,No=class extends Po{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ts.ROTATE,MIDDLE:Ts.DOLLY,RIGHT:Ts.PAN},this.touches={ONE:As.ROTATE,TWO:As.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Sn,this._lastTargetPosition=new N,this._quat=new Sn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new la,this._sphericalDelta=new la,this._scale=1,this._panOffset=new N,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new N,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R_.bind(this),this._onPointerDown=C_.bind(this),this._onPointerUp=P_.bind(this),this._onContextMenu=O_.bind(this),this._onMouseWheel=D_.bind(this),this._onKeyDown=U_.bind(this),this._onTouchStart=N_.bind(this),this._onTouchMove=F_.bind(this),this._onMouseDown=L_.bind(this),this._onMouseMove=I_.bind(this),this._interceptControlDown=k_.bind(this),this._interceptControlUp=z_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pf),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Ot.copy(t).sub(this.target),Ot.applyQuaternion(this._quat),this._spherical.setFromVector3(Ot),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ot.setFromSpherical(this._spherical),Ot.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ot),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ot.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ot.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Uo.origin.copy(this.object.position),Uo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uo.direction))<A_?this.object.lookAt(this.target):(Lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uo.intersectPlane(Lf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tu||this._lastTargetPosition.distanceToSquared(this.target)>Tu?(this.dispatchEvent(Pf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?mn/60*this.autoRotateSpeed*e:mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ot.setFromMatrixColumn(t,0),Ot.multiplyScalar(-e),this._panOffset.add(Ot)}_panUp(e,t){this.screenSpacePanning===!0?Ot.setFromMatrixColumn(t,1):(Ot.setFromMatrixColumn(t,0),Ot.crossVectors(this.object.up,Ot)),Ot.multiplyScalar(e),this._panOffset.add(Ot)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ot.copy(s).sub(this.target);let r=Ot.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function C_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function R_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function P_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(If),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=mt.DOLLY;break;case Ts.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}break;case Ts.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Au)}function I_(n){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function D_(n){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(n.preventDefault(),this.dispatchEvent(Au),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(If))}function U_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function N_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case As.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=mt.TOUCH_ROTATE;break;case As.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case As.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=mt.TOUCH_DOLLY_PAN;break;case As.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Au)}function F_(n){switch(this._trackPointer(n),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=mt.NONE}}function O_(n){this.enabled!==!1&&n.preventDefault()}function k_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fo=class extends ji{constructor(){super();let e=new Ss;e.deleteAttribute("uv");let t=new Mr({side:tn}),i=new Mr,s=new Co(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new dt(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new dt(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new dt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new dt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new dt(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new dt(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new dt(e,Tr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new dt(e,Tr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let m=new dt(e,Tr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new dt(e,Tr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new dt(e,Tr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let f=new dt(e,Tr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Tr(n){let e=new qi;return e.color.setScalar(n),e}var wn=Uint8Array,Ar=Uint16Array,B_=Int32Array,Df=new wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Uf=new wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),H_=new wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Nf=function(n,e){for(var t=new Ar(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new B_(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},Ff=Nf(Df,2),Of=Ff.b,V_=Ff.r;Of[28]=258,V_[258]=28;var kf=Nf(Uf,0),G_=kf.b,$y=kf.r,Pu=new Ar(32768);for(rt=0;rt<32768;++rt)Pi=(rt&43690)>>1|(rt&21845)<<1,Pi=(Pi&52428)>>2|(Pi&13107)<<2,Pi=(Pi&61680)>>4|(Pi&3855)<<4,Pu[rt]=((Pi&65280)>>8|(Pi&255)<<8)>>1;var Pi,rt,ua=(function(n,e,t){for(var i=n.length,s=0,r=new Ar(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Ar(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ar(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=e-n[s],u=a[n[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Pu[u]>>c]=l}else for(o=new Ar(i),s=0;s<i;++s)n[s]&&(o[s]=Pu[a[n[s]-1]++]>>15-n[s]);return o}),ha=new wn(288);for(rt=0;rt<144;++rt)ha[rt]=8;var rt;for(rt=144;rt<256;++rt)ha[rt]=9;var rt;for(rt=256;rt<280;++rt)ha[rt]=7;var rt;for(rt=280;rt<288;++rt)ha[rt]=8;var rt,zf=new wn(32);for(rt=0;rt<32;++rt)zf[rt]=5;var rt;var $_=ua(ha,9,1);var W_=ua(zf,5,1),Cu=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Wn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Ru=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},q_=function(n){return(n+7)/8|0},j_=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new wn(n.subarray(e,t))};var X_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],qn=function(n,e,t){var i=new Error(e||X_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,qn),!t)throw i;return i},Y_=function(n,e,t,i){var s=n.length,r=i?i.length:0;if(!s||e.f&&!e.l)return t||new wn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new wn(s*3));var l=function(vt){var Ye=t.length;if(vt>Ye){var At=new wn(Math.max(Ye*2,vt));At.set(t),t=At}},h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,g=e.n,f=s*8;do{if(!p){h=Wn(n,u,1);var w=Wn(n,u+1,3);if(u+=3,w)if(w==1)p=$_,m=W_,v=9,g=5;else if(w==2){var C=Wn(n,u,31)+257,A=Wn(n,u+10,15)+4,y=C+Wn(n,u+5,31)+1;u+=14;for(var b=new wn(y),_=new wn(19),T=0;T<A;++T)_[H_[T]]=Wn(n,u+T*3,7);u+=A*3;for(var k=Cu(_),D=(1<<k)-1,j=ua(_,k,1),T=0;T<y;){var q=j[Wn(n,u,D)];u+=q&15;var S=q>>4;if(S<16)b[T++]=S;else{var V=0,Y=0;for(S==16?(Y=3+Wn(n,u,3),u+=2,V=b[T-1]):S==17?(Y=3+Wn(n,u,7),u+=3):S==18&&(Y=11+Wn(n,u,127),u+=7);Y--;)b[T++]=V}}var H=b.subarray(0,C),B=b.subarray(C);v=Cu(H),g=Cu(B),p=ua(H,v,1),m=ua(B,g,1)}else qn(1);else{var S=q_(u)+4,x=n[S-4]|n[S-3]<<8,L=S+x;if(L>s){c&&qn(0);break}o&&l(d+x),t.set(n.subarray(S,L),d),e.b=d+=x,e.p=u=L*8,e.f=h;continue}if(u>f){c&&qn(0);break}}o&&l(d+131072);for(var Z=(1<<v)-1,ce=(1<<g)-1,ye=u;;ye=u){var V=p[Ru(n,u)&Z],de=V>>4;if(u+=V&15,u>f){c&&qn(0);break}if(V||qn(2),de<256)t[d++]=de;else if(de==256){ye=u,p=null;break}else{var I=de-254;if(de>264){var T=de-257,W=Df[T];I=Wn(n,u,(1<<W)-1)+Of[T],u+=W}var ie=m[Ru(n,u)&ce],le=ie>>4;ie||qn(3),u+=ie&15;var B=G_[le];if(le>3){var W=Uf[le];B+=Ru(n,u)&(1<<W)-1,u+=W}if(u>f){c&&qn(0);break}o&&l(d+131072);var Te=d+I;if(d<B){var Ie=r-B,qe=Math.min(B,Te);for(Ie+d<0&&qn(3);d<qe;++d)t[d]=i[Ie+d]}for(;d<Te;++d)t[d]=t[d-B]}}e.l=p,e.p=ye,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=g)}while(!h);return d!=t.length&&a?j_(t,0,d):t.subarray(0,d)};var K_=new wn(0);var J_=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&qn(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Z_=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Bf(n,e){var t=J_(n);return t+8>n.length&&qn(6,"invalid gzip data"),Y_(n.subarray(t,-8),{i:2},e&&e.out||new wn(Z_(n)),e&&e.dictionary)}var Q_=typeof TextDecoder<"u"&&new TextDecoder,e1=0;try{Q_.decode(K_,{stream:!0}),e1=1}catch{}var da=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var w=new Uint8Array(f.length),S=0;S<f.length;++S){var x=f.charCodeAt(S);w[S]=x>96?x-97:x>64?x-39:x+4}for(var L=0,S=0;S<f.length;++S)w[L++]=w[S]<60?i[w[S]]:(w[S]-60)*64+w[++S];return w.buffer.slice(0,L)}function c(f,w,S,x,L,C,A){var y=f.exports.sbrk,b=x+3&-4,_=y(b*L),T=y(C.length),k=new Uint8Array(f.exports.memory.buffer);k.set(C,T);var D=w(_,x,L,T,C.length);if(D==0&&A&&A(_,b,L),S.set(k.subarray(_,_+x*L)),y(_-y(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var w={object:new Worker(f),pending:0,requests:{}};return w.object.onmessage=function(S){var x=S.data;w.pending-=x.count,w.requests[x.id][x.action](x.value),delete w.requests[x.id]},w}function m(f){for(var w="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),S=new Blob([w],{type:"text/javascript"}),x=URL.createObjectURL(S),L=u.length;L<f;++L)u[L]=p(x);for(var L=f;L<u.length;++L)u[L].object.postMessage({});u.length=f,URL.revokeObjectURL(x)}function v(f,w,S,x,L){for(var C=u[0],A=1;A<u.length;++A)u[A].pending<C.pending&&(C=u[A]);return new Promise(function(y,b){var _=new Uint8Array(S),T=++d;C.pending+=f,C.requests[T]={resolve:y,reject:b},C.object.postMessage({id:T,count:f,size:w,source:_,mode:x,filter:L},[_.buffer])})}function g(f){var w=f.data;self.ready.then(function(S){if(!w.id)return self.close();try{var x=new Uint8Array(w.count*w.size);c(S,S.exports[w.mode],x,w.count,w.size,w.source,S.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:x},[x.buffer])}catch(L){self.postMessage({id:w.id,count:w.count,action:"reject",value:L})}})}return{ready:a,supported:!0,useWorkers:function(f){m(f)},decodeVertexBuffer:function(f,w,S,x,L){c(r,r.exports.meshopt_decodeVertexBuffer,f,w,S,x,r.exports[l[L]])},decodeIndexBuffer:function(f,w,S,x){c(r,r.exports.meshopt_decodeIndexBuffer,f,w,S,x)},decodeIndexSequence:function(f,w,S,x){c(r,r.exports.meshopt_decodeIndexSequence,f,w,S,x)},decodeGltfBuffer:function(f,w,S,x,L,C){c(r,r.exports[h[L]],f,w,S,x,r.exports[l[C]])},decodeGltfBufferAsync:function(f,w,S,x,L){return u.length>0?v(f,w,S,h[x],l[L]):a.then(function(){var C=new Uint8Array(f*w);return c(r,r.exports[h[x]],C,f,w,S,r.exports[l[L]]),C})}}})();var t1=n=>{let e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)},n1=[[/mammary/i,[232,200,158]],[/uterus/i,[186,96,92]],[/ovary/i,[226,194,176]],[/uterine tube/i,[208,132,122]],[/vagina/i,[196,110,112]],[/poumon|lung|lobe/i,[206,150,146]],[/liver|foie/i,[138,66,52]],[/gallbladder|bile/i,[96,128,70]],[/kidney/i,[148,70,58]],[/suprarenal/i,[206,164,92]],[/pancrea/i,[214,172,118]],[/stomach|oesoph/i,[204,136,120]],[/duoden|jejun/i,[212,150,128]],[/colon|appendix|taenia/i,[196,140,122]],[/oment/i,[226,196,128]],[/bladder|ureter|urethra/i,[214,178,128]],[/trachea|bronch|epiglott/i,[198,206,204]],[/thyroid gland|parathy/i,[170,82,74]],[/gingiva|tongue|palate|uvula|pharyn|mucosa/i,[204,118,116]],[/gland|parotid/i,[214,176,130]]],i1={"Frontal lobe":[222,176,160],"Parietal lobe":[214,186,140],"Temporal lobe":[186,194,150],"Occipital lobe":[168,184,200],"Limbic lobe":[206,160,184],Insula:[200,150,130],Cerebellum:[196,150,142],"White matter":[232,226,212],"Interlobar sulci":[170,128,120],Eye:[240,238,232],Cornea:[210,226,232],Iris:[92,116,104],LCR:[150,186,206]};function Hf(n,e){let t=t1(e-(n.m?1:0)),i=(s,r=8)=>s.map(a=>Math.max(0,Math.min(255,Math.round(a+(t-.5)*2*r))));switch(n.s){case"os":return/incisor|canine|premolar|molar/i.test(n.k)?[244,240,228]:i([222,205,172],4);case"mus":return i([158,72,62],9);case"fas":return/bursa/i.test(n.k)?[150,190,206]:i([222,214,196],5);case"lig":return/disc|menisc|labrum|pulposus/i.test(n.k)?[176,200,204]:i([216,208,182],6);case"art":return/pulmonary|lung/i.test(n.k)?[72,96,160]:i([196,44,38],8);case"vei":return/pulmonary|lung/i.test(n.k)?[190,60,54]:i([66,98,160],8);case"coe":return/leaflet/i.test(n.k)?[232,214,190]:i([172,66,58],10);case"ner":return i([236,192,62],8);case"enc":return i1[n.mt]||i([216,180,160],12);case"vis":return n1.find(s=>s[0].test(n.k))?.[1]||[206,146,126];case"lym":return i([112,152,84],8);case"ins":return n.ty==="o"?[206,58,44]:[38,104,196];default:return[214,164,136]}}var fa=64,Lu=`uniform sampler2D tBase, tHi, tAxe; ivec2 tc(float id){ int i=int(id+.5); return ivec2(i%${fa}, i/${fa}); }`,Iu="vec3 oct(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v);} ",Du="vec3 zhaut(vec4 w){ return vec3(w.x,-w.z,w.y); }",Uu="if(uCoupeOn>.5 && dot(vP,uCoupe.xyz)>uCoupe.w) discard;",Vf="if(b.a<.35&&b.a>.1){ float dv=-(modelViewMatrix*vec4(position,1.)).z; transformed+=objectNormal*min(b.a>.2?.0014:.0007,dv*(b.a>.2?.00042:.0002))/length(modelMatrix[0].xyz); }";async function $f(n){let e=window.__KA_DONNEES?.[n],t=r=>{let a=atob(r),o=new Uint8Array(a.length);for(let c=0;c<a.length;c++)o[c]=a.charCodeAt(c);return o};if(e)return t(e);let i=window.__KA_TEXTE&&n.endsWith(".bin"),s=await fetch("data/"+(i?n.replace(".bin",".json"):n));if(!s.ok)throw new Error("Fichier introuvable : "+n);return i?t(await s.json()):new Uint8Array(await s.arrayBuffer())}var gn=async n=>JSON.parse(new TextDecoder().decode(await $f(n)));async function Gf(n){let e=await $f(n);return e[0]!==31||e[1]!==139?e:window.DecompressionStream?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):Bf(e)}var Oo=class{constructor(e,t){this.canvas=e,this.S=t.S,this.base=t,this.paquets={},this.attente={},this.sexe="h";let i=this.S.length,s=Math.ceil(i/fa),r=()=>{let d=new Mo(new Uint8Array(fa*s*4),fa,s);return d.needsUpdate=!0,d};this.tBase=r(),this.tHi=r(),this.tAxe=r(),this.coul=[];let a={mus:255,peau:200,os:128,ner:70,art:35,vei:35};this.S.forEach((d,p)=>{d.i=p;let m=this.coul[p]=Hf(d,p);this.tBase.image.data.set([m[0],m[1],m[2],(/^Sinus of/.test(d.k)?120:a[d.s])??0],p*4),this.tAxe.image.data.set(d.a.map(v=>Math.round((v+1)*127.5)),p*4)}),this.etat=new Uint8Array(i),this.u={tBase:{value:this.tBase},tHi:{value:this.tHi},tAxe:{value:this.tAxe},uCoupe:{value:new lt},uCoupeOn:{value:0},uFantome:{value:new je(7176076)},uOeil:{value:new N},uGlobe:{value:new N}},this.yeux();let o=this.renderer=new yo({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"});o.toneMapping=ti,o.autoClear=!0,this.scene=new ji,this.pickScene=new ji;let c=new _r(o);this.scene.environment=c.fromScene(new Fo,.04).texture,this.scene.environmentIntensity=.5,this.cam=new jt(28,1,.02,30),this.scene.add(this.cam);let l=(d,p,m,v,g)=>{let f=new Ro(d,p);f.position.set(m,v,g),this.cam.add(f),this.cam.add(f.target),f.target.position.set(0,0,-2)};l(16773860,2.3,-1.5,1.9,1.1),l(14674687,.6,2.2,-.3,.4),l(16777215,1.1,.6,1.6,-4.5);let h=d=>{let p=new Wi;return p.rotation.x=-Math.PI/2,d.add(p),p.updateMatrixWorld(!0),p};this.racine=h(this.scene),this.racineP=h(this.pickScene),this.ctl=new No(this.cam,e),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.1,minDistance:.085,maxDistance:7,zoomToCursor:!0,rotateSpeed:.8,screenSpacePanning:!0}),this.ctl._clampDistance=d=>d>7+1e-5?7:d<.085-1e-5?.085:d,this.ctl.addEventListener("change",()=>this.sale()),this.ctl.addEventListener("start",()=>{this.anim=null}),this.ctl.addEventListener("end",()=>{this.ancre=1,this.finGeste?.()}),this.garder(e),this.inset={l:0,r:0,t:0,b:0},this.materiaux(),this.post(),this.cible=new $t(15,15),this.enImage=[],this.calme=matchMedia("(prefers-reduced-motion: reduce)").matches,this.dpr=this.vif=Math.min(devicePixelRatio||1,2),new ResizeObserver(()=>{this.taille(),this.rt&&this.image(performance.now())}).observe(e.parentElement),this.taille(),this.cam.position.set(0,.9,4.4),this.ctl.target.set(0,.87,0),this._sale=3;let u=d=>{requestAnimationFrame(u),this.image(d)};requestAnimationFrame(u)}yeux(){let e=this.sexe==="f";this.u.uOeil.value.set(...e?[.0326,-.0925,1.5257]:[.0298,-.0682,1.5909]),this.u.uGlobe.value.set(...e?[.0324,-.0895,1.5241]:[.0312,-.0633,1.5912])}garder(e){let t=()=>{let s=this.ctl;s._pointers.length&&(s._pointers.length=0,s._pointerPositions={},s.state=-1)};addEventListener("pointerdown",s=>{s.isPrimary&&t()},!0),addEventListener("blur",t),document.addEventListener("visibilitychange",()=>{t(),document.hidden||this.sale()});let i=()=>{let s=0;try{s=+sessionStorage.getItem("ka.gl")||0,sessionStorage.setItem("ka.gl",Date.now())}catch{}Date.now()-s>2e4&&location.reload()};e.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.pause=!0,setTimeout(i,1500)})}borner(){let e=this.ctl.target,t=this._b||=new N;t.set(Math.max(-.5,Math.min(.5,e.x)),Math.max(-.02,Math.min(1.8,e.y)),Math.max(-.3,Math.min(.3,e.z))).sub(e),t.lengthSq()>1e-12&&(e.add(t),this.cam.position.add(t),this.sale())}ancrer(){let e=this.cam,t=this.ctl.target,i=e.position.distanceTo(t);if(i>.9||!this.rt?.c)return;let s=this.rt.w,r=this.rt.h,a=t.clone().project(e),o=this.lireProfondeur([[a.x*.5+.5,a.y*.5+.5]],s,r)[0];if(!(o>.02)||o>2)return;let c=Math.max(.09,o+Math.min(.03,o*.12));Math.abs(c-i)<.004||t.copy(e.position).add(e.getWorldDirection(new N).multiplyScalar(c))}lireProfondeur(e,t,i){this.matZ();let s=this.rtZ||=new $t(1,1,{depthBuffer:!1}),r=new Uint8Array(4),a=this.cam.near,o=this.cam.far;s.setSize(t,i),this.mZ.uniforms.tD.value=this.rt.c.depthTexture,this.passe(this.mZ,s);let c=e.map(([l,h])=>{let u=Math.round(l*t),d=Math.round(h*i);if(u<0||d<0||u>=t||d>=i)return NaN;this.renderer.readRenderTargetPixels(s,u,d,1,1,r);let p=r[0]/255+r[1]/65025+r[2]/16581375;return p>.99999?NaN:a*o/(o-p*(o-a))});return this.renderer.setRenderTarget(null),c}sale(){this._sale=Math.max(this._sale,2)}centre(e){let t=this.S[e];return this.sexe==="f"?t.cf:t.c}rayon(e){let t=this.S[e];return this.sexe==="f"?t.ef:t.e}materiaux(){let e=()=>{let i=new wo({roughness:.5,metalness:0,side:Mn,clearcoat:0});return i.onBeforeCompile=t,i},t=i=>{Object.assign(i.uniforms,this.u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec2 aN; attribute vec2 aF; attribute float aI; attribute vec4 aG; vec2 finN(float w){ vec2 l=vec2(mod(w,256.),floor(w/256.)); return (l-step(127.5,l)*256.)/32512.; } // suite des normales, 8 bits de plus
        ${Lu} ${Iu} ${Du}
        varying vec3 vCol; varying vec4 vHi; varying vec3 vP; varying vec3 vG; varying vec2 vF; flat varying float vT;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = oct(aN+finN(aG.w));").replace("#include <begin_vertex>",`vec3 transformed = position; ivec2 q=tc(aI); vec4 b=texelFetch(tBase,q,0);
          vCol=pow(b.rgb,vec3(2.2)); vT=b.a; vHi=texelFetch(tHi,q,0); vHi.rgb=pow(vHi.rgb,vec3(2.2)); vF=aF; vP=zhaut(modelMatrix*vec4(position,1.)); vG=zhaut(modelMatrix*vec4(aG.xyz,1.)); ${Vf}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCol; varying vec4 vHi; varying vec3 vP; varying vec3 vG; varying vec2 vF; flat varying float vT; uniform vec4 uCoupe; uniform float uCoupeOn;
        // hasard entier : identique sur toutes les cartes graphiques, sans bandes ni scintillement
        float h3(vec3 p){ uvec3 q=uvec3(ivec3(p))*uvec3(1597334673u,3812015801u,2798796415u); uint n=q.x^q.y^q.z; n=(n^(n>>15u))*2246822519u; n^=n>>13u; return float(n>>8u)/16777215.; }
        float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
        vec3 bosse(vec3 N, float h, float k){ vec3 vp=-vViewPosition, sx=dFdx(vp), sy=dFdy(vp), r1=cross(sy,N), r2=cross(N,sx); float det=dot(sx,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(det)*N-k*g); }
        float relief=0., kR=0.; float rug=.55, vern=0.; uniform vec3 uOeil, uGlobe; float globe=0.; vec3 nOeil=vec3(0.);
        // \u0153il : blanc, iris, pupille, peints selon l'angle autour de l'axe du regard (vers l'avant, y n\xE9gatif)
        vec3 oeil(vec3 d, vec3 teinte, float aI_, float aP, float px){ // px : taille d'un pixel, mesur\xE9e hors de toute condition (sinon des traits apparaissent le long des triangles sur iPhone)
           vec3 e=normalize(d); float a=degrees(acos(clamp(-e.y,-1.,1.))), th=atan(e.z,e.x), w=clamp(px/.012*57.3,.4,6.);
          vec3 bl=mix(vec3(.80,.77,.74),vec3(.66,.47,.41),smoothstep(38.,78.,a)*.55); float st=vn(vec3(cos(th)*9.,sin(th)*9.,a*.16))*.6+vn(vec3(cos(th)*26.,sin(th)*26.,a*.1+4.))*.4;
          vec3 ir=teinte*(.62+.85*st)*mix(1.35,.75,smoothstep(aP,aI_,a)); ir=mix(ir,teinte*vec3(1.7,1.25,.7),(1.-smoothstep(aP+1.,aP+5.,a))*.4); ir*=1.-.72*smoothstep(aI_-4.5,aI_,a);
          vec3 c=mix(ir,bl,smoothstep(aI_-w,aI_+w+.6,a)); return mix(vec3(.006),c,smoothstep(aP-w,aP+w,a)); }`).replace("#include <clipping_planes_fragment>",Uu+` if(!gl_FrontFacing&&vT>.49&&vT<.7&&uCoupeOn<.5) discard; // os minces : la face interne ne traverse plus la face externe
`).replace("#include <color_fragment>",`
          vec3 col=vCol; float px=length(fwidth(vP));
          if(vT>.9){ // muscle : faisceaux et fibres le long du trajet r\xE9el, tendon nacr\xE9
            float te=smoothstep(.32,.68,vF.x); vec3 g=vG; vec3 w=vP*18.;
            float pg=length(fwidth(vG)); float k1=1.-smoothstep(.0002,.0008,pg), k2=1.-smoothstep(.0007,.0030,pg), k3=1.-smoothstep(.003,.012,pg);
            float f1=vn(g*2100.+w*.2), f2=vn(g*760.+w*.1+5.), f3=vn(g*230.+9.);
            float fib=(f1-.5)*.34*k1+(f2-.5)*.42*k2+(f3-.5)*.34*k3; float gr=vn(vP*34.)-.5;
            vec3 m=col*(1.+fib)*(1.+gr*.16); m=mix(m,m*vec3(1.12,.86,.84),smoothstep(.55,.85,f2)*.35*k2); m+=vec3(.10,.075,.055)*smoothstep(.70,.95,f2)*k2*.55;
            vec3 t=vec3(.71,.655,.545)*(1.+fib*.42); col=mix(m,t,te); relief=(f2*k2*.00026+f1*k1*.00009+f3*k3*.0005)*(1.-te*.6); kR=1.; rug=mix(.46,.36,te); vern=.35; }
          else if(vT>.7){ // peau
            float a=vn(vP*46.), b=vn(vP*13.+3.), p=vn(vP*2600.), p2=vn(vP*900.); float k=1.-smoothstep(.00007,.00024,px), kk=1.-smoothstep(.0002,.0007,px); // le grain s'efface avant d'\xEAtre plus fin qu'un pixel
            col*=mix(vec3(1.),vec3(1.05,.93,.90),smoothstep(.45,.85,a)*.8)*mix(vec3(.97,.99,1.),vec3(1.03,1.,.96),b); bool pe=vG.x+vG.y+vG.z>.06; if(pe) col*=pow(max(vG,vec3(0.))/vec3(.871,.690,.596),vec3(2.2)); else { col=mix(col,vec3(.36,.12,.085),vF.x*.62); if(uOeil.z>1.55&&vP.y<-.05){ float rm=length(vec2(abs(vP.x)-.1075,vP.z-1.28))+(vn(vP*420.)-.5)*.0014; col*=mix(vec3(1.),vec3(.74,.50,.43),(1.-smoothstep(.0080,.0118,rm))*.8); col*=mix(vec3(1.),vec3(.86,.76,.74),1.-smoothstep(.0026,.0044,rm)); } } col*=vec3(.86,.825,.79); col*=1.+(p2-.5)*.07*kk; relief=p*.00006*k+p2*.00009*kk; kR=1.; rug=.52; vec3 co=vec3(sign(vP.x)*uOeil.x,uOeil.yz);
            if(vF.x>.5&&distance(vP,co)<.030){ // globe pos\xE9 derri\xE8re les paupi\xE8res : blanc, iris, pupille, coin rose vers le nez
              vec3 d=vec3(vP.x-co.x,0.,vP.z-co.z); d.y=-sqrt(max(1e-6,.000144-dot(d,d))); bool hm=uOeil.z>1.55;
              col=oeil(d,hm?vec3(.105,.048,.018):vec3(.13,.085,.032),hm?26.5:25.,9.5,px); float nez=(co.x-vP.x)*sign(vP.x); col=mix(col,vec3(.50,.23,.18),smoothstep(.0098,.0124,nez)*.75);
              col*=mix(.55,1.,smoothstep(hm?.0046:.0042,hm?.0018:.0014,d.z)); nOeil=normalize(d); kR=0.; rug=.12; vern=1.; globe=1.; } }
          else if(vT>.4){ float g=vn(vP*260.)*.6+vn(vP*70.)*.4, po=vn(vP*1500.); float k=1.-smoothstep(.0003,.0012,px); col*=.88+.24*mix(.5,g,1.-smoothstep(.001,.006,px)); col*=1.-.22*smoothstep(.66,.9,po)*k; relief=(g*.0002-po*.00008*k)*(1.-smoothstep(.001,.004,px)); kR=1.;
            float ca=smoothstep(.4,.7,vF.x); col=mix(col,vec3(.52,.62,.65),ca*.8); rug=mix(.62,.3,ca); }
          else if(vT>.1){ rug=.34; vern=.4; } else { float g=vn(vP*160.); col*=.92+.16*g; rug=.45; vern=.25; vec3 d=vP-vec3(sign(vP.x)*uGlobe.x,uGlobe.yz); float l=length(d); if(l>.0098&&l<.0165&&-d.y>l*.35){ col=mix(col*vec3(1.,.985,.97),oeil(d,uGlobe.z>1.55?vec3(.105,.048,.018):vec3(.13,.085,.032),25.,9.5,px),smoothstep(.62,.80,-d.y/l)); rug=.12; vern=1.; globe=1.; } }
          col=mix(col,vHi.rgb,vHi.a*.8); diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rug;").replace("#include <normal_fragment_maps>","vec3 nBosse=bosse(normal,relief,1.); if(kR>.5) normal=nBosse; if(dot(nOeil,nOeil)>.5) normal=normalize((viewMatrix*vec4(nOeil.x,nOeil.z,-nOeil.y,0.)).xyz);").replace("#include <opaque_fragment>",`
          float nv=abs(dot(normal,normalize(vViewPosition))); float bas=globe>.5?.88:.5; if(vT>.7&&vT<.9) { float oe=1.-smoothstep(.016,.026,distance(vec3(abs(vP.x),vP.yz),uOeil)); bas=mix(.5,.80,oe); outgoingLight*=1.+.75*oe*max(0.,-dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)); } // paupi\xE8res : pas de tache sombre
          if(vT>.4&&vT<.7&&uGlobe.z<1.55) bas=mix(.96,bas,smoothstep(.024,.036,distance(vec3(abs(vP.x),vP.yz),vec3(.050,-.075,1.530)))); float ao=mix(bas,1.,vF.y); // tempe f\xE9minine : sutures affleurantes \xE9claircies outgoingLight*=mix(.70,1.,smoothstep(0.,.55,nv))*ao;
          if(vT>.7&&vT<.9) outgoingLight+=col*vec3(.30,.075,.04)*pow(1.-nv,2.2)*ao; // diffusion sous la peau
          #include <opaque_fragment>`)};this.mk=e,this.mat=e(),this.matF=new nn({uniforms:this.u,transparent:!0,depthWrite:!1,side:ni,vertexShader:`attribute vec2 aN; attribute float aI; ${Lu} ${Iu} ${Du} varying vec3 vN,vV,vC,vP; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*oct(aN); vV=-mv.xyz; vC=pow(texelFetch(tBase,tc(aI),0).rgb,vec3(2.2)); vP=zhaut(modelMatrix*vec4(position,1.)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec3 vN,vV,vC,vP; uniform vec3 uFantome; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${Uu} float nv=abs(dot(normalize(vN),normalize(vV))); float f=pow(1.-nv,2.6); gl_FragColor=vec4(mix(vC,uFantome,.4),.03+.30*f); }`}),this.matP=new nn({uniforms:this.u,side:Mn,vertexShader:`attribute vec2 aN; attribute float aI; ${Lu} ${Iu} ${Du} flat varying float vI; varying vec3 vP; void main(){ vI=aI; vP=zhaut(modelMatrix*vec4(position,1.)); vec3 transformed=position, objectNormal=oct(aN); vec4 b=texelFetch(tBase,tc(aI),0); ${Vf} gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.); }`,fragmentShader:`flat varying float vI; varying vec3 vP; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${Uu} float i=floor(vI+1.5); gl_FragColor=vec4(mod(i,256.)/255.,floor(i/256.)/255.,0.,1.); }`})}post(){this.quad=new dt(new br(2,2)),this.qs=new ji,this.qs.add(this.quad),this.quad.frustumCulled=!1,this.qc=new xr(-1,1,1,-1,0,1);let e="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }";this.uA={tD:{value:null},uPi:{value:new Et},uP:{value:new Et},uR:{value:.01},uT:{value:new Oe}};let t="uniform sampler2D tD; uniform mat4 uPi; vec3 vpos(vec2 u){ ivec2 s=textureSize(tD,0), q=clamp(ivec2(floor(u*vec2(s)+.25)),ivec2(0),s-1); float d=texelFetch(tD,q,0).x; u=(vec2(q)+.5)/vec2(s); vec4 p=uPi*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }";this.mA=new nn({uniforms:this.uA,depthTest:!1,depthWrite:!1,vertexShader:e,fragmentShader:`varying vec2 vU; ${t} uniform mat4 uP; uniform float uR; uniform vec2 uT;
      void main(){ float d=texelFetch(tD,ivec2(floor(vU*vec2(textureSize(tD,0))+.25)),0).x; if(d>=1.){ gl_FragColor=vec4(1.); return; } vec3 p=vpos(vU); vec2 e=uT;
        vec3 r=vpos(vU+vec2(e.x,0.))-p,l=p-vpos(vU-vec2(e.x,0.)),t=vpos(vU+vec2(0.,e.y))-p,b=p-vpos(vU-vec2(0.,e.y)); bool dr=vU.x+e.x*1.5>1., ga=vU.x-e.x*1.5<0., hau=vU.y+e.y*1.5>1., ba=vU.y-e.y*1.5<0.; vec3 n=normalize(cross(ga||(!dr&&abs(r.z)<abs(l.z))?r:l,ba||(!hau&&abs(t.z)<abs(b.z))?t:b)); // au bord de l'image, le voisin qui existe
        float s=uP[0][0]*uR/-p.z*.5, sy=uP[1][1]*uR/-p.z*.5, o=0.; vec2 m4=mod(floor(gl_FragCoord.xy),4.), mb=mod(m4,2.), mh=floor(m4*.5); float a=(4.*(abs(mb.x-mb.y)*2.+mb.y)+abs(mh.x-mh.y)*2.+mh.y)/16.*6.2832; // motif 4 x 4, effac\xE9 exactement par le flou 4 x 4
        for(int i=0;i<12;i++){ float k=(float(i)+.6)/12.; float q=a+float(i)*2.39996; vec2 w=vU+vec2(cos(q)*s,sin(q)*sy)*k; if(any(lessThan(w,vec2(0.)))||any(greaterThan(w,vec2(1.)))) continue; vec3 v=vpos(w)-p; float vv=dot(v,v); o+=max(0.,dot(v,n)-uR*.025)/(sqrt(vv)+uR*.06)*max(0.,1.-vv/(uR*uR*1.4)); }
        gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.1,0.,1.)),1.); }`}),this.uC={tC:{value:null},tD:this.uA.tD,tA:{value:null},tI:{value:null},uT:{value:new Oe},uTA:{value:new Oe},uPi:this.uA.uPi,uAO:{value:1},uDes:{value:0},uExp:{value:.84}},this.mC=new nn({uniforms:this.uC,depthTest:!1,depthWrite:!1,transparent:!0,blending:Gn,vertexShader:e,fragmentShader:`varying vec2 vU; uniform sampler2D tC,tA,tI; ${t} uniform vec2 uT,uTA; uniform float uAO,uDes,uExp;
      vec3 aces(vec3 x){ x*=uExp; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float idd(vec2 a){ vec4 c=texture2D(tI,vU+a*uT); return c.r*255.+c.g*65280.; }
      void main(){ vec4 c=texture2D(tC,vU); float ao=1.;
        if(uAO>.5){ float z=vpos(vU).z, w=0., zx=dFdx(z), zy=dFdy(z), lm=abs(z)*.02; zx=clamp(zx,-lm,lm); zy=clamp(zy,-lm,lm); ao=0.; for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){ vec2 o2=vec2(float(i),float(j))+.5, u=vU+o2*uTA; float q=1./(1.+abs(vpos(u).z-z-(zx*o2.x+zy*o2.y)*2.)*900.); ao+=texture2D(tA,u).r*q; w+=q; } ao/=w; ao=mix(1.,ao,.92); }
        vec3 o=c.a>0.?c.rgb/c.a:vec3(0.); o=aces(o*mix(vec3(ao),vec3(1.),vec3(.10,.03,.02)*(1.-ao))); o=pow(o,vec3(1./2.2));
        if(uDes>.5){ // planche : aquarelle et trait d'encre
          float k=idd(vec2(0.)), e=0., e2=0.; for(int i=0;i<8;i++){ float a=float(i)*.7854; vec2 d=vec2(cos(a),sin(a)); e+=abs(idd(d*1.6)-k)>.5?1.:0.; e2+=abs(idd(d*2.8)-k)>.5?1.:0.; }
          float z=vpos(vU).z, dz=0.; for(int i=0;i<4;i++){ float a=float(i)*1.5708; vec2 d=vec2(cos(a),sin(a))*uT*1.6; dz+=vpos(vU+d).z-z; }
          float g=dot(o,vec3(.3,.59,.11)); vec3 pl=mix(o,vec3(1.),.30); pl=mix(vec3(g*.55+.45),pl,1.12); float ink=clamp(e/3.5,0.,1.)*.8+clamp(e2/5.,0.,1.)*.2; ink=max(ink,smoothstep(.004,.012,abs(dz))*.55);
          vec3 pap=vec3(1.); o=mix(pap,pl,c.a>.02?1.:0.); o=mix(o,vec3(.13,.10,.10),ink*.86); gl_FragColor=vec4(o,1.); return; }
        gl_FragColor=vec4(o*c.a,c.a); }`})}cibles(e,t){let i=e+"x"+t;if(this.rt?.k===i)return this.rt;let s=this.rt;s&&(s.c.dispose(),s.a.dispose(),s.i?.dispose());let r=new $t(e,t,{type:Cs,samples:4});r.depthTexture=new yr(e,t,Ai);let a=new $t(Math.ceil(e/2),Math.ceil(t/2),{depthBuffer:!1});return this.rt={k:i,c:r,a,w:e,h:t}}passe(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.qs,this.qc)}rendre3(e,t,i,s,{ao:r=!0,dessin:a=!1}={}){let o=this.renderer,c=this.cibles(e,t);o.setRenderTarget(c.c),o.setClearColor(0,0),o.clear(),o.render(this.scene,i),this.uA.tD.value=c.c.depthTexture,this.uA.uPi.value.copy(i.projectionMatrixInverse),this.uA.uP.value.copy(i.projectionMatrix),this.uA.uT.value.set(1/e,1/t);let l=i.position.distanceTo(this.ctl.target);this.uA.uR.value=Math.min(.03,Math.max(.0025,l*.016)),r&&this.passe(this.mA,c.a),a&&(c.i||=new $t(e,t,{minFilter:Gt,magFilter:Gt}),o.setRenderTarget(c.i),o.setClearColor(0,0),o.clear(),o.render(this.pickScene,i),this.uC.tI.value=c.i.texture),this.uC.tC.value=c.c.texture,this.uC.tA.value=c.a.texture,this.uC.uT.value.set(1/e,1/t),this.uC.uTA.value.set(2/e,2/t),this.uC.uAO.value=r?1:0,this.uC.uDes.value=a?1:0,this.passe(this.mC,s),o.setRenderTarget(null)}charger(e){return this.attente[e]??=this._charger(e).catch(t=>{throw delete this.attente[e],t})}async lire(e,t,i){let s=await Gf(t),r=new Uint8Array(i.v*8);return da.decodeVertexBuffer(r,i.v,8,s),new Uint16Array(r.buffer)}async _charger(e){let t=this.base.chunks[e],i=await Gf(e+".bin");await da.ready;let s=new Uint8Array(t.v*12),r=new Uint32Array(t.t);da.decodeVertexBuffer(s,t.v,12,i.subarray(0,t.vb)),da.decodeIndexBuffer(new Uint8Array(r.buffer),t.t,4,i.subarray(t.vb,t.vb+t.ib));let a=e==="mus"||e==="peau"?await this.lire(e,e==="mus"?"fibres.bin":"teinte.bin",t):null,o=new Uint16Array(s.buffer),c=this.S,l=T=>c[T+1]?.m===1,h=0;for(let T=0;T<t.v;T++)l(o[T*6+3])&&h++;let u=t.v+h,d=new Uint8Array(u*12);d.set(s);let p=new Uint16Array(d.buffer),m=new Int8Array(d.buffer),v=new Uint32Array(t.v),g=new Uint32Array(h),f=t.v;for(let T=0;T<t.v;T++){let k=o[T*6+3];l(k)&&(d.copyWithin(f*12,T*12,T*12+12),p[f*6]=65535-p[T*6],p[f*6+3]=k+1,m[f*12+8]=-m[T*12+8],g[f-t.v]=T,v[T]=f++)}let w=[],S=t.t;c.forEach((T,k)=>{T.s===e&&T.q&&(w.push([k,T.q[0],T.q[1]]),l(k)&&(w.push([k+1,S,T.q[1]]),S+=T.q[1]))});let x=new Uint32Array(S);x.set(r);for(let[T,k,D]of w)if(c[T].m){let j=c[T-1].q[0];for(let q=0;q<D;q+=3)x[k+q]=v[r[j+q]],x[k+q+1]=v[r[j+q+2]],x[k+q+2]=v[r[j+q+1]]}let L=new Xi(p,6),C=new Xi(m,12),A=new Xi(d,12),y=T=>{let k=new Uint16Array(u*4);k.set(T);for(let D=0;D<h;D++){let j=g[D]*4,q=(t.v+D)*4;k[q]=65535-T[j],k[q+1]=T[j+1],k[q+2]=T[j+2];let V=T[j+3];k[q+3]=V&65280|-(V&255)&255}return k},b=this.paquets[e]={J:x,plages:w,info:t,etendre:y,H:p,posH:new Ri(L,3,0),geos:[]},_=a&&new Ri(new Xi(y(a),4),4,0);b.geo=()=>{let T=new ri;T.setAttribute("position",this.sexe==="f"&&b.posF||b.posH),T.setAttribute("aI",new Ri(L,1,3)),T.setAttribute("aN",new Ri(C,2,8,!0)),T.setAttribute("aF",new Ri(A,2,10,!0)),_&&T.setAttribute("aG",_);let k=new cn(new Uint32Array(S),1);return k.setUsage(_f),T.setIndex(k),T.setDrawRange(0,0),b.geos.push(T),T},this.sexe==="f"&&await this.positionsF(e),b.plein=b.geo(),b.pose=(T,k,D,j=0)=>{let q=new dt(T,k);return q.scale.setScalar(this.base.sc),q.position.fromArray(this.base.lo),q.frustumCulled=!1,q.renderOrder=j,D.add(q),q.updateMatrixWorld(!0),q},e==="ins"&&(b.mat=this.mk(),b.mat.polygonOffset=!0,b.mat.polygonOffsetFactor=-3,b.mat.polygonOffsetUnits=-12),b.pose(b.plein,b.mat||this.mat,this.racine),b.pick=b.pose(b.plein,this.matP,this.racineP),this.appliquer(e)}async positionsF(e){let t=this.paquets[e];if(e==="peau"||t.posF)return;let i=t.etendre(await this.lire(e,"f_"+e+".bin",t.info));t.F=i,t.posF=new Ri(new Xi(i,4),3,0);for(let s of t.geos)s.setAttribute("position",t.posF)}async changerCorps(e){if(e==="f"){let t=this.sexe;this.sexe="f";try{await Promise.all(Object.keys(this.paquets).map(i=>this.positionsF(i)))}catch(i){throw this.sexe=t,i}}else this.sexe="h";this.yeux();for(let t of Object.values(this.paquets))for(let i of t.geos)i.setAttribute("position",e==="f"&&t.posF||t.posH);this.sale()}positions(e){let t=this.paquets[e];return this.sexe==="f"&&t.F?[t.F,4]:[t.H,6]}peauEntiere(){if(this.u.uCoupeOn.value)return!1;let e=this.paquets.peau;if(!e)return!1;let t=0;for(let[i]of e.plages){let s=this.S[i];if(!(s.sx&&s.sx!==this.sexe)){if(this.etat[i]!==2)return!1;t++}}return t>0}appliquer(e){let t=this.peauEntiere();e&&t!==this._pl&&(e=null),this._pl=t;for(let i of e?[e]:Object.keys(this.paquets)){let s=this.paquets[i],r=0,a=0;if(!s.plein)continue;!s.fantome&&s.plages.some(h=>this.etat[h[0]]===1)&&(s.fantome=s.geo(),s.pose(s.fantome,this.matF,this.racine,5));let o=s.plein.index.array,c=s.fantome?.index.array;for(let[h,u,d]of s.plages){let p=t&&i!=="peau"?0:this.etat[h];p===2?(o.set(s.J.subarray(u,u+d),r),r+=d):p===1&&(c.set(s.J.subarray(u,u+d),a),a+=d)}let l=(h,u)=>{h.index.clearUpdateRanges(),u&&(h.index.addUpdateRange(0,u),h.index.needsUpdate=!0),h.setDrawRange(0,u)};l(s.plein,r),s.fantome&&l(s.fantome,a)}this.sale()}surligner(e){let t=this.tHi.image.data;t.fill(0);for(let[i,s]of e)t.set(s,i*4);this.tHi.needsUpdate=!0,this.sale()}pointer(e,t){let i=this.L,s=this.H,r=this.renderer,a=this.cam,o=15,c=a.view?{...a.view}:null,l=c?.enabled?c.offsetX:0,h=c?.enabled?c.offsetY:0;a.setViewOffset(i,s,l+e-o/2,h+t-o/2,o,o),r.setRenderTarget(this.cible),r.setClearColor(0,0),r.clear(),r.render(this.pickScene,a);let u=new Uint8Array(o*o*4);r.readRenderTargetPixels(this.cible,0,0,o,o,u),r.setRenderTarget(null),this.cadre();let d=-1,p=1e9;for(let m=0;m<o;m++)for(let v=0;v<o;v++){let g=(m*o+v)*4,f=u[g]+u[g+1]*256;if(!f)continue;let w=(v-7)**2+(m-7)**2;w<p&&(p=w,d=f-1)}return d}planche({etat:e,dir:t,centre:i,demiH:s,demiL:r,w:a,h:o,dessin:c=!0,reperes:l,moitie:h,teintes:u=[]}){let d=this.etat,p=this.tHi.image.data.slice(),m=this.u.uCoupeOn.value;this.etat=e,this.tHi.image.data.fill(0);for(let[de,I]of u)this.tHi.image.data.set(I,de*4);this.tHi.needsUpdate=!0;let v=this.u.uCoupe.value.clone();this.u.uCoupeOn.value=h?1:0,h&&this.u.uCoupe.value.set(...h),this.plan&&(this.plan.visible=!1),this.appliquer();let g=this.camP||=new jt(12,1,.05,30);g.aspect=a/o;let f=Math.tan(g.fov*Math.PI/360),w=Math.max(s/f,r/(f*g.aspect)),S=this.monde(i),x=new N(...t).normalize();g.position.copy(S).addScaledVector(x,w),g.up.set(0,Math.abs(x.y)>.95?0:1,Math.abs(x.y)>.95?-Math.sign(x.y):0),g.lookAt(S),g.near=Math.max(.02,w-1),g.far=w+1,g.updateProjectionMatrix(),g.updateMatrixWorld(!0);let L=this.cam.position.clone(),C=this.cam.quaternion.clone(),A=this.ctl.target.clone();this.cam.position.copy(g.position),this.cam.quaternion.copy(g.quaternion),this.cam.updateMatrixWorld(!0),this.ctl.target.copy(S);let y=new $t(a,o,{depthBuffer:!1}),b=this.renderer,_=new Uint8Array(a*o*4),T=new Uint8Array(a*o*4),k=this.rt;if(this.rt=null,this.rendre3(a,o,g,y,{ao:!0,dessin:c}),!c){let de=this.rt;de.i=new $t(a,o,{minFilter:Gt,magFilter:Gt}),b.setRenderTarget(de.i),b.setClearColor(0,0),b.clear(),b.render(this.pickScene,g)}b.readRenderTargetPixels(y,0,0,a,o,_),b.readRenderTargetPixels(this.rt.i,0,0,a,o,T);let D=l&&this.sonder(l,g,a,o);b.setRenderTarget(null),y.dispose();let j=this.rt;j.c.dispose(),j.a.dispose(),j.i.dispose(),this.rt=k,this.cam.position.copy(L),this.cam.quaternion.copy(C),this.ctl.target.copy(A),this.cam.updateMatrixWorld(!0),this.etat=d,this.tHi.image.data.set(p),this.tHi.needsUpdate=!0,this.u.uCoupe.value.copy(v),this.u.uCoupeOn.value=m,this.plan&&(this.plan.visible=!!m),this.appliquer();let q=new ImageData(a,o);for(let de=0;de<o;de++)q.data.set(_.subarray((o-1-de)*a*4,(o-de)*a*4),de*a*4);let V=3,Y=Math.floor(a/V),H=Math.floor(o/V),B=new Int32Array(Y*H),Z=new Uint16Array(Y*H);for(let de=0;de<H;de++)for(let I=0;I<Y;I++){let W=((o-1-de*V)*a+I*V)*4;B[de*Y+I]=T[W]+T[W+1]*256}for(let de=0;de<H;de++)for(let I=0;I<Y;I++){let W=de*Y+I;Z[W]=!B[W]||!I||!de||B[W-1]!==B[W]||B[W-Y]!==B[W]?1:Math.min(Z[W-1],Z[W-Y])+1}let ce=new Map,ye=new Map;for(let de=H-1;de>=0;de--)for(let I=Y-1;I>=0;I--){let W=de*Y+I,ie=B[W],le=I===Y-1||de===H-1||B[W+1]!==ie||B[W+Y]!==ie?1:Math.min(Z[W+1],Z[W+Y])+1;if(Z[W]=Math.min(Z[W],le),!ie)continue;ye.set(ie,(ye.get(ie)||0)+1);let Te=ce.get(ie);(!Te||Z[W]>Te[2])&&ce.set(ie,[I*V,de*V,Z[W]])}return{im:q,rep:D,pts:[...ce].map(([de,I])=>({i:de-1,x:I[0]/a,y:I[1]/o,r:I[2]*V/a,a:ye.get(de)/(Y*H)}))}}matZ(){this.mZ||=new nn({uniforms:{tD:{value:null}},depthTest:!1,depthWrite:!1,blending:Gn,vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 vU; uniform sampler2D tD; void main(){ float d=min(texelFetch(tD,ivec2(gl_FragCoord.xy),0).x,.9999999); vec3 e=fract(d*vec3(1.,255.,65025.)); e.xy-=e.yz/255.; gl_FragColor=vec4(e,1.); }"})}sonder(e,t,i,s){this.matZ(),this.mZ.uniforms.tD.value=this.uA.tD.value;let r=new $t(i,s,{depthBuffer:!1}),a=new Uint8Array(100),o=new N,c=t.near,l=t.far,h=d=>c*l/(l-d*(l-c));this.passe(this.mZ,r);let u=e.map(d=>{o.copy(this.monde(d));let p=-o.clone().applyMatrix4(t.matrixWorldInverse).z;o.project(t);let m=o.x*.5+.5,v=.5-o.y*.5,g=Math.round(m*i),f=Math.round((1-v)*s);if(g<3||f<3||g>i-4||f>s-4)return{x:m,y:v,dehors:!0};this.renderer.readRenderTargetPixels(r,g-2,f-2,5,5,a);let w=0;for(let S=0;S<100;S+=4)w=Math.max(w,h(a[S]/255+a[S+1]/65025+a[S+2]/16581375));return{x:m,y:v,cache:p-w>.006}});return r.dispose(),u}monde(e){return new N(e[0],e[2],-e[1])}viser(e,{dir:t,marge:i=1.25,min:s=.035}={}){let r=new ii,a=new N;for(let o of e){let c=this.monde(this.centre(o)),l=this.rayon(o);r.union(new ii(a.copy(c).subScalar(l*.6),c.clone().addScalar(l*.6)))}r.isEmpty()||this.aller(r.getCenter(new N),Math.max(s,e.length===1?this.rayon(e[0]):r.getSize(a).length()/2)*i,t)}aller(e,t,i,s=t){let r=this.insetC||this.inset,a=(this.H-r.t-r.b)/this.H,o=(this.L-r.l-r.r)/this.L,c=Math.tan(this.cam.fov*Math.PI/360),l=Math.min(6.5,Math.max(t/(c*a),s/(c*this.cam.aspect*o))),h=i?new N(...i).normalize():this.cam.position.clone().sub(this.ctl.target).normalize(),u=e.clone().addScaledVector(h,l);if(this.calme){this.cam.position.copy(u),this.ctl.target.copy(e),this.sale();return}this.anim={t0:performance.now(),p0:this.cam.position.clone().sub(this.ctl.target),c0:this.ctl.target.clone(),v:h,d:l,c:e}}coupe(e,t){this.u.uCoupeOn.value=e?1:0,e&&this.u.uCoupe.value.set(...{x:[1,0,0],y:[0,-1,0],z:[0,0,1]}[e],e==="y"?-t:t),this.plan&&(this.plan.visible=!!e),!e==!!this._cp&&(this._cp=!!e,this.appliquer()),this.sale()}poserCoupe(e,t,i,[s,r,a,o]){this.plan||(this.texC=new So(e),this.texC.colorSpace=dn,this.texC.anisotropy=4,this.plan=new dt(new ri,new qi({map:this.texC,side:Mn,alphaTest:.5,color:new je(1.22,1.22,1.22)})),this.plan.frustumCulled=!1,this.racine.add(this.plan)),(this.texC.image!==e||this.texC.w!==e.width||this.texC.h!==e.height)&&(this.texC.dispose(),this.texC.image=e,this.texC.w=e.width,this.texC.h=e.height),this.texC.needsUpdate=!0;let c=4e-4,l={z:(u,d)=>[u,d,i+c],y:(u,d)=>[u,i-c,d],x:(u,d)=>[i+c,u,d]}[t],h=this.plan.geometry;h.setAttribute("position",new Ln([...l(s,a),...l(r,a),...l(r,o),...l(s,o)],3)),h.setAttribute("uv",new Ln([0,0,1,0,1,1,0,1],2)),h.setIndex([0,1,2,0,2,3]),this.plan.updateMatrixWorld(!0),this.plan.visible=!0,this.sale()}taille(){let e=this.canvas.parentElement;this.L=e.clientWidth||1,this.H=e.clientHeight||1,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.L,this.H,!1),this.cam.aspect=this.L/this.H,this.cadre()}marges(e){this.insetC={...this.inset,...e},this.sale()}cadre(){let e=this.inset,t=(e.r-e.l)/2,i=(e.b-e.t)/2;t||i?this.cam.setViewOffset(this.L,this.H,t,i,this.L,this.H):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.sale()}ecran(e){let t=this.monde(e).project(this.cam);return[(t.x*.5+.5)*this.L,(-t.y*.5+.5)*this.H,t.z]}image(e){if(this.pause)return;let t=this.insetC;if(t){let a=!0;for(let o in t){let c=t[o]-this.inset[o];Math.abs(c)>.6&&!this.calme?(this.inset[o]+=c*.22,a=!1):this.inset[o]=t[o]}a&&(this.insetC=null),this.cadre()}let i=this.anim;if(i){let a=Math.max(0,Math.min(1,(e-i.t0)/620)),o=a<.5?4*a**3:1-(-2*a+2)**3/2,c=i.p0.clone().normalize(),l=c.angleTo(i.v),h=new Sn,u=c;l>3.1?(h.setFromAxisAngle(new N(0,1,0),Math.PI*o),u=c.applyQuaternion(h)):l>.001&&(u=c.applyAxisAngle(new N().crossVectors(c,i.v).normalize(),l*o));let d=Math.log(i.p0.length()),p=Math.exp(d+(Math.log(i.d)-d)*o);this.ctl.target.lerpVectors(i.c0,i.c,o),this.cam.position.copy(this.ctl.target).addScaledVector(u,p),this.sale(),a>=1&&(this.anim=null,this.finGeste?.())}if(this.ancre&&!i&&!this.ctl._pointers.length&&(this.ancre=0,this.ancrer()),this.ctl.update(),this.borner(),this._sale<=0){if(this.der=0,this.repos||=e,this.fige||this.fini||this.ctl._pointers.length||e-this.repos<140)return;this.fini=!0;let a=Math.min(devicePixelRatio||1,2.5,Math.sqrt(7e6/(this.L*this.H)));if(a<=this.dpr+.05)return;this.dpr=a,this.taille(),this._sale=1}else this.repos=0,this.fini&&(this.fini=!1,!this.fige&&this.dpr!==this.vif&&(this.dpr=this.vif,this.taille()));this._sale--,this.nImg=(this.nImg||0)+1,this.cam.near=Math.max(.004,this.cam.position.distanceTo(this.ctl.target)*.08),this.cam.updateProjectionMatrix();let s=this.canvas.width,r=this.canvas.height;this.rendre3(s,r,this.cam,null,{ao:!0});for(let a of this.enImage)a();this.der&&!this.fini&&!this.fige&&(this.moy=(this.moy??16)*.92+(e-this.der)*.08,this.nb=(this.nb||0)+1,this.moy>34?(this.vif=Math.max(1,this.vif-.35),this.moy=20,this.nb=0):this.moy<19&&this.nb>240&&this.vif<2&&(this.hausse||0)<3&&(this.hausse=(this.hausse||0)+1,this.vif=Math.min(2,devicePixelRatio||1,this.vif+.35),this.nb=0)),this.der=e}};var Zo={};$s(Zo,{accueil:()=>Hr,bilanCours:()=>ih,lancerCours:()=>sh,quitter:()=>rs,toucher:()=>Ca});var ya={};$s(ya,{NE:()=>Is,OU:()=>un,PM:()=>Hu,TAILLE:()=>Rr,accueil:()=>Ps,fermerCoupe:()=>ts,outils:()=>oc,ouvrirCoupe:()=>Ta,placer:()=>Cr,planche:()=>Ea,pose:()=>Pr,pourStructure:()=>xh,quitterMuscle:()=>ai,rafraichir:()=>bh,tableauNeuro:()=>qu,zoomer:()=>Yi});var Hu={};$s(Hu,{P:()=>ft,VUES:()=>ko,bascule:()=>Ho,changer:()=>Vo,choisir:()=>ku,clic:()=>Bu,court:()=>In,dessiner:()=>Rs,entree:()=>Ou,ficheM:()=>m1,liste:()=>o1,parTitre:()=>p1,pour:()=>zu,preparer:()=>jf,pret:()=>zo});var ko={av:["Ant\xE9rieure",[0,0,1]],ar:["Post\xE9rieure",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Sup\xE9rieure",[0,1,0]],ba:["Inf\xE9rieure",[0,-1,0]],al:["Ant\xE9ro-lat\xE9rale",[-.72,.12,.7]]},s1={av:"Palmaire",ar:"Dorsale"},r1=new Set(["Dos","Cou","T\xEAte","Thorax et abdomen","Bassin","Plancher pelvien"]),a1=(n,e)=>e==="me"&&r1.has(n.g)?"Plan m\xE9dian":e==="o"?"Zoom origine":e==="t"?"Zoom terminaison":n.g==="Main"&&s1[e]||ko[e][0],Nu=new Set(["Dos","Cou","T\xEAte","Thorax et abdomen","Bassin","Hanche","Plancher pelvien"]),ft={q:null,v:"av",sans:!1,muet:!1},Wt=null,pa=null,Wf=0,zo=gn("planches.json").then(n=>{Wt=n,pa=new Map(n.map(e=>[e.t,e]))}).catch(()=>{Wt=[],pa=new Map}),Bo=n=>Dn.find(e=>e.s==="mus"&&e.t===n.t),Fu=(n,e)=>ln.get(n+"|"+e+"|r")??ln.get(n+"|"+e+"|"),o1=()=>Wt||[],Ou=()=>Wt?.length?`<button class="mode grande" data-pm="liste"><div><b>Une planche par muscle</b><small>${Wt.length} muscles : vues, origine, terminaison, nerf, ligaments, action, examen</small></div>${fe("suiv")}</button>`:"";async function ku(){await zo,ai(),ft.q=null;let n=[...new Set(Wt.map(e=>e.g))];nt("grand",`<div class="tete mince"><button class="rond" data-pm="accueil" aria-label="Revenir aux planches">${fe("retour")}</button><div><h2>Une planche par muscle</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div>
   <div class="corps">${n.map(e=>{let t=Wt.filter(i=>i.g===e);return`<h3>${ee(e)} (${t.length})</h3><div class="puces">${t.map(i=>`<button class="plein" data-pm="m" data-t="${ee(i.t)}">${ee(i.t)}</button>`).join("")}</div>`}).join("")}</div>`,.86)}function zu(n){let e=$[n],t=e.s==="mus"&&Dn.find(s=>s.s==="mus"&&s.k.includes(e.k)),i=t&&pa?.get(t.t);return i?(qf(i),!0):!1}var qf=n=>{ft.q=n,ft.v=n.vu[0],ft.sans=!1,Rs()},c1=n=>`<li>${It(n)}</li>`,Xt=(n,e,t="")=>e?`<div><dt class="${t}">${n}</dt><dd>${e}</dd></div>`:"",In={on:ct.lire("court",1)},Ho=()=>`<div class="seg court" role="group" aria-label="Niveau de d\xE9tail"><button data-court="1" class="${In.on?"on":""}">Essentiel</button><button data-court="0" class="${In.on?"":"on"}">Complet</button></div>`,Vo=n=>{In.on=+n,ct.ecrire("court",In.on),G("#grand").dataset.pm=""};function l1(n){if(In.on){let[t,i,s,r,a]=n.e;return`<dl class="f fm ess">${Xt("Origine",ee(t),"o")}${Xt("Terminaison",ee(i),"e")}${Xt("Nerf",ee(s),"n")}${Xt("Action",ee(r))}${Xt("\xC0 retenir",ee(a))}</dl>`}let e=Bo(n);return`<dl class="f fm">${Xt("Origine",It(e.o),"o")}${Xt("Terminaison",It(e.i),"e")}${Xt("Innervation",It(e.n),"n")}${Xt("Actions",`<ul>${n.ac.split(" // ").map(c1).join("")}</ul>`)}${Xt("R\xF4le",It(n.ro))}${Xt("Tendons et ligaments",It(n.te),"l")}${Xt("Situation et rapports",It(n.pl))}${Xt("Vascularisation",It(n.va))}</dl>
   <h3>\xC0 l\u2019examen</h3><dl class="f fm">${Xt("Palper",It(n.pa))}${Xt("\xC9valuer",It(n.ts))}${Xt("\xC9tirer",It(n.et))}${Xt("\xC0 savoir",It(e.c))}</dl>`}async function Rs(){let n=ft.q;if(!n)return ku();ai();let e=++Wf,t=Bo(n),i=[...n.vu,"o","t"],s=Wt.indexOf(n),r=$[Fu(t.k[0],"mus")]?.l||"",a=G("#grand").dataset.pm!==n.t||!G("#pmT");a&&(nt("grand",`<div class="tete mince"><button class="rond" data-pm="liste" aria-label="Revenir \xE0 la liste des muscles">${fe("retour")}</button><div><h2>${ee(n.t)}</h2>${t.k.length<2?`<p class="la">${ee(r)}</p>`:""}</div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div>
     <div class="rang">${Ho()}</div><div class="rang"><div class="puces defile" id="pmV">${i.map(o=>`<button data-pm="v" data-vm="${o}">${a1(n,o)}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div><div id="pmT">${l1(n)}</div>
      <div class="suite"><button class="btn" data-pm="m" data-t="${ee(Wt[(s+Wt.length-1)%Wt.length].t)}">${fe("retour")}${ee(Wt[(s+Wt.length-1)%Wt.length].t)}</button><button class="btn" data-pm="m" data-t="${ee(Wt[(s+1)%Wt.length].t)}">${ee(Wt[(s+1)%Wt.length].t)}${fe("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-pm="muet"></button><button class="btn" data-pm="sans"></button><button class="btn pr" data-pm="3d">Voir en 3D</button></div>`,.9),G("#grand").dataset.pm=n.t),document.querySelectorAll("#pmV button").forEach(o=>{let c=o.dataset.vm===ft.v;o.classList.toggle("on",c),c&&!a&&o.scrollIntoView({block:"nearest",inline:"center"})}),G("#grand [data-pm=muet]").textContent=ft.muet?"Montrer les noms":"Cacher les noms",G("#grand [data-pm=sans]").textContent=ft.sans?"Montrer le muscle":"Os seuls",await Dt(["mus","os","lig","ins","ner",...n.L.some(o=>$[o].s==="fas")?["fas"]:[]]).catch(()=>{}),await new Promise(o=>setTimeout(o,30)),!(e!==Wf||!G("#pmT"))&&f1(n,t)}var u1=n=>n!=="me",h1=()=>te.sexe==="f"?1:0;function jf(n,e,t,i,s){let r=h1(),a=new Uint8Array($.length),o=e.k.map(I=>Fu(I,"mus")).filter(I=>I!=null&&!($[I].sx&&$[I].sx!==te.sexe)),c=I=>{I!=null&&!$[I].nul&&!($[I].sx&&$[I].sx!==te.sexe)&&(a[I]=2)};for(let I of n.os)c(I),Nu.has(n.g)&&$[I].d==="r"&&c(ln.get($[I].k+"|"+$[I].s+"|l"));n.L.forEach(c),n.N.forEach(c),i||o.forEach(c),!i&&n.g==="Plancher pelvien"&&u1(t)&&o.forEach(I=>c(ln.get($[I].k+"|mus|l"))),o.forEach(I=>(jn.get(I)||[]).forEach(c));let l=n.O.map(([I,W])=>({c:"o",n:I,p:W.map(ie=>ie[r])})),h=n.T.map(([I,W])=>({c:"e",n:I,p:W.map(ie=>ie[r])})),u=t==="o"?l:t==="t"?h:null,d=u?t==="o"?n.zo:n.zt:t,p=ko[d][1],m=[];for(let I of u||[...l,...h])m.push(...I.p);if(!u){let I=n.bb[r];for(let W=0;W<8;W++)m.push([I[W&1?3:0],I[W&2?4:1],I[W&4?5:2]])}let v=[p[0],-p[2],p[1]],g=Math.hypot(...v),f=v.map(I=>I/g),w=Math.abs(f[2])>.95?[0,f[2]>0?-1:1,0]:[0,0,1],S=[w[1]*f[2]-w[2]*f[1],w[2]*f[0]-w[0]*f[2],w[0]*f[1]-w[1]*f[0]],x=Math.hypot(...S),L=S.map(I=>I/x),C=[f[1]*L[2]-f[2]*L[1],f[2]*L[0]-f[0]*L[2],f[0]*L[1]-f[1]*L[0]],A=(I,W)=>I[0]*W[0]+I[1]*W[1]+I[2]*W[2],y=I=>{let W=m.map(ie=>A(ie,I));return[Math.min(...W),Math.max(...W)]},b=y(L),_=y(C),T=y(f),k=u?.028:.012,D=(b[1]-b[0])/2*1.12+k,j=(_[1]-_[0])/2*1.08+k,q=[0,1,2].map(I=>(b[0]+b[1])/2*L[I]+(_[0]+_[1])/2*C[I]+(T[0]+T[1])/2*f[I]),V=s||ft.w||(innerWidth<700?900:1100),Y=Math.round(V*Math.min(1.3,Math.max(.72,j/D))),H=[...l,...h],B=H.flatMap(I=>I.p),Z,ce=!1;te.pause=!0;let ye={dir:p,centre:q,demiL:D,demiH:j,w:V,h:Y,moitie:n.cp?.[d]||(d==="me"&&Nu.has(n.g)?[1,0,0,-5e-4]:null)};try{Z=te.planche({...ye,etat:a,reperes:B}),t==="me"&&!i&&(ce=d1(Z,ye,o))}finally{te.pause=!1}let de=0;for(let I of H){I.r=I.p.map(()=>Z.rep[de++]);let W=I.r.filter(le=>!le.dehors&&!le.cache),ie=W.length?W:I.r.filter(le=>!le.dehors);if(I.etat=W.length?"":ie.length?"cache":"dehors",ie.length){let le=[ie.reduce((Te,Ie)=>Te+Ie.x,0)/ie.length,ie.reduce((Te,Ie)=>Te+Ie.y,0)/ie.length];I.m=ie.slice().sort((Te,Ie)=>Math.hypot(Te.x-le[0],Te.y-le[1])-Math.hypot(Ie.x-le[0],Ie.y-le[1]))[0]}}return{res:Z,W:V,H:Y,O:l,T:h,mus:o,os:new Set(n.os),trans:ce}}function d1(n,e,t){let i=new Uint8Array($.length),s=new Set(t),r=u=>u.pts.reduce((d,p)=>d+(s.has(p.i)?p.a:0),0);for(let u of t)i[u]=2;let a=te.planche({...e,etat:i}),o=r(a);if(!o||r(n)>.8*o)return!1;let c=n.im.data,l=a.im.data;for(let u=0;u<c.length;u+=4){let d=l[u+3]/255*(Math.min(l[u],l[u+1],l[u+2])>247?.45:.7);if(d){for(let p=0;p<3;p++)c[u+p]+=(l[u+p]-c[u+p])*d;c[u+3]=Math.max(c[u+3],l[u+3])}}let h=new Set(n.pts.map(u=>u.i));for(let u of a.pts)h.has(u.i)||n.pts.push(u);return!0}function f1(n,e){let{res:t,W:i,H:s,O:r,T:a,mus:o,os:c,trans:l}=jf(n,e,ft.v,ft.sans),h=new Map(t.pts.map(y=>[y.i,y])),u=document.createElement("canvas");u.width=i,u.height=s,u.getContext("2d").putImageData(t.im,0,0);let d=[],p=y=>y&&y.x>.015&&y.x<.985&&y.y>.015&&y.y<.985,m=(y,b,_)=>{let T=h.get(b);p(T)&&T.a>_&&d.push({c:y,n:$[b].f,x:T.x,y:T.y,pose:1})};o.length>1&&!In.on&&o.forEach(y=>m("m",y,4e-4));for(let y of[...r,...a])d.push(y.m?{...y,x:y.m.x,y:y.m.y}:y);n.N.forEach(y=>m("n",y,3e-5)),In.on||n.L.forEach(y=>m("l",y,1e-4));let v=new Set;In.on||[...c].filter(y=>$[y].s==="os"&&h.has(y)).sort((y,b)=>h.get(b).a-h.get(y).a).filter(y=>!/Vertebra|rib$/.test($[y].k)&&!v.has($[y].f)&&v.add($[y].f)).slice(0,5).forEach(y=>m("b",y,.003)),d.forEach((y,b)=>{y.no=b+1});let g=G("#toile").clientWidth||360,f=Rr*i/Math.min(g,640);for(let y of d)if(y.r&&y.m){let b=y.x-.5,_=y.y-.5,T=Math.hypot(b,_)||1;y.px=y.x+b/T*f*2.7/i,y.py=y.y+_/T*f*2.7/s}let w=Cr(d.filter(y=>y.x!=null&&y.etat!=="dehors"),i,s,f),S=G("#toile"),x=document.createElement("div");S.innerHTML="",x.className="zoomable pms",x.append(u),x.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${i} ${s}">${w.map(y=>(y.r||[]).filter(b=>!b.dehors).map(b=>`<circle class="pp ${y.c}${b.cache?" cache":""}" cx="${b.x*i}" cy="${b.y*s}" r="${f*.42}" stroke-width="${f*.16}"/>`).join("")).join("")}${w.map(y=>`<g data-n="${y.no}" class="${y.c}${y.etat==="cache"?" cache":""}">${Math.hypot(y.X-y.bx,y.Y-y.by)>f?`<path d="M${y.X} ${y.Y}L${y.bx} ${y.by}" stroke-width="${f*.15}"/>`:""}<g class="pin" ${Pr(y)}><circle class="tch" cx="${y.X}" cy="${y.Y}" r="${f*1.6}"/><circle class="pn" cx="${y.X}" cy="${y.Y}" r="${f}" stroke-width="${f*.16}"/><text x="${y.X}" y="${y.Y}" font-size="${f*1.12}" dy=".36em">${y.no}</text></g></g>`).join("")}</svg>`),S.append(x),Yi(S,x);let L=[["m","Parties du muscle"],["o","Origine"],["e","Terminaison"],["n","Nerf"],["l","Ligaments et fascias"],["b","Os"]],C={cache:"non visible ici",dehors:"hors du cadre"};G("#leg").innerHTML=`<div class="lpm ${ft.muet?"muette":""}">${L.map(([y,b])=>{let _=d.filter(T=>T.c===y);return _.length?`<div class="gr ${y}"><h4>${b}</h4>${_.map(T=>`<button data-n="${T.no}"><b>${T.no}</b><span>${ee(T.n)}</span>${T.etat?`<small>${C[T.etat]}</small>`:""}</button>`).join("")}</div>`:""}).join("")}${l?'<p class="gd petit">Muscle vu par transparence \xE0 travers les os.</p>':""}${n.N.length?"":'<p class="gd petit">Nerf trop fin pour \xEAtre dessin\xE9 dans le mod\xE8le : voir Innervation.</p>'}</div>`;let A=y=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(b=>b.classList.remove("on")),G(`#toile g[data-n="${y}"]`)?.classList.add("on"),G(`#leg button[data-n="${y}"]`)?.classList.add("on","vu")};G("#leg").onclick=y=>{let b=y.target.closest("button[data-n]");b&&A(b.dataset.n)},x.querySelector("svg").onclick=y=>{let b=y.target.closest("g[data-n]");if(b){A(b.dataset.n);let _=d[b.dataset.n-1];ft.muet||Tt(_.n)}}}function Bu(n,e){if(e.court)return Vo(e.court),Rs(),!0;switch(e.pm){case"liste":return ku(),!0;case"accueil":return ft.q=null,Ps(),!0;case"m":return qf(pa.get(e.t)),!0;case"v":return ft.v=e.vm,Rs(),!0;case"sans":return ft.sans=!ft.sans,Rs(),!0;case"muet":return ft.muet=!ft.muet,n.textContent=ft.muet?"Montrer les noms":"Cacher les noms",G(".lpm")?.classList.toggle("muette",ft.muet),document.querySelectorAll("#leg .vu").forEach(t=>t.classList.remove("vu")),!0;case"3d":{let t=Bo(ft.q),i=t.k.map(r=>Fu(r,"mus")).filter(r=>r!=null),s=ft.v==="o"?ft.q.zo:ft.v==="t"?ft.q.zt:ft.v;_t("grand"),window.__KA.acte();for(let r of["musS","musP","os","lig"])P.couches[r]=2;return P.region=0,P.cote=s==="me"&&Nu.has(ft.q.g)?"r":"",P.isole=null,G("#regionT").textContent="Tout le corps",ze(),Yt(i,{viser:!0,dir:ko[s][1]}),!0}}return!1}var p1=n=>pa.get(n),m1=Bo;var Is={};$s(Is,{TB:()=>$o,accueil:()=>Dr,clic:()=>ga,dessiner:()=>Ir,liste:()=>$u,ouvrirPage:()=>Wo,preparer:()=>Zf,pret:()=>Go,reglage:()=>v1});var sn={bleu:"#2f6fc4",vert:"#2e8b57",jaune:"#c99700",rouge:"#c23b2a",violet:"#7a4fb0",orange:"#dd7a1f",rose:"#c2498a"},Jf={bleu:[47,111,196],vert:[46,139,87],jaune:[226,178,30],rouge:[205,58,40],violet:[122,79,176],orange:[228,126,34],rose:[200,74,142]},Gu={ld:["Lat\xE9rale droite",[-1,0,0]],lg:["Lat\xE9rale gauche",[1,0,0]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale (h\xE9misph\xE8re droit)",[1,0,0],"r"],mg:["M\xE9diale (h\xE9misph\xE8re gauche)",[-1,0,0],"l"],av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]],ld45:["Trois quarts",[-.75,.25,.62]]},g1=[["aire","Cerveau : zones et r\xF4les"],["voie","Voies nerveuses"],["maladie","Maladies et syndromes"]],kt={q:null,v:"",muet:!1},Lr=null,Xf=0,Go=gn("neuro.json").then(n=>{Lr=n}).catch(()=>{Lr=[]}),v1=kt,$u=()=>Lr||[],b1=/gyrus|gyri|cuneus|lobule|pole|sulc|Lat_Fis|insula|plane|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil/i,x1=/lobule|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil|cerebellar ped|Lingula/i,Xn=/^(Midbrain|Pons|Medulla|Olive|Pyramid of|Base of ped|Superior coll|Inferior coll)/,ma=/^(Caudate|Putamen|Globus|Thalamus|Lateral gen|Medial gen|Red nucleus|Hypothal)/,_1=/parietal lobule|Paracentral/,En=n=>$.flatMap((e,t)=>e.s==="enc"&&n(e.k)?[t]:[]),Ls=(n,e)=>$.flatMap((t,i)=>t.s===e&&n.test(t.k)?[i]:[]),Ki=n=>x1.test(n)&&!_1.test(n),Yf=n=>b1.test(n)&&!Ki(n)&&!/nerve|nucleus/.test(n),Wu={cortex:()=>En(n=>Yf(n)||Ki(n)||Xn.test(n)),medial:()=>En(n=>Yf(n)||Ki(n)||Xn.test(n)||/Corpus callosum|Fornix|Thalamus/.test(n)),limbique:()=>En(n=>/Corpus callosum|Thalamus/.test(n)||Xn.test(n)),profond:()=>En(n=>ma.test(n)||Xn.test(n)||Ki(n)),cervelet:()=>En(n=>Ki(n)||Xn.test(n)),cervelet2:()=>[...En(n=>Ki(n)||Xn.test(n)||ma.test(n)),...En(n=>/Spinal dura/.test(n))],tronc:()=>En(n=>Xn.test(n)||ma.test(n)||/nucle|Vestibular/i.test(n)&&!/Septal|Lentiform/.test(n)),sep:()=>En(n=>Xn.test(n)||Ki(n)||ma.test(n)),vaisseaux:()=>En(n=>/Corpus callosum/.test(n)||Ki(n)||Xn.test(n)),visuel:()=>En(n=>/Retina|Sclera|Optic|Lateral gen|Thalamus|Calcarine|Lingual|Cuneus|Occipital pole/.test(n)||Xn.test(n)).concat(Ls(/^Optic nerve/,"ner")),moelle:()=>[...En(n=>ma.test(n)||Xn.test(n)||/Spinal dura/.test(n)),...Ls(/^(Atlas|Axis|Vertebra (C|T[1-3]$))/,"os")],racines:()=>[...En(n=>/Spinal dura/.test(n)),...Ls(/^(Atlas|Axis|Vertebra|Sacrum|Hip bone)/,"os")],lombaire:()=>Ls(/^(Vertebra (L|T12)|Sacrum|Hip bone|Coccyx)/,"os"),nerfs:()=>Ls(/^(Humerus|Radius|Ulna|Scapula|Clavicle|.*(phalanx|metacarpal).*(finger|metacarpal).*|.*(Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate) bone)/,"os").filter(n=>$[n].d==="r"),visage:()=>Ls(/Mandible|Maxilla|Zygom|Frontal bone|Parietal|Temporal bone|Occipital|Sphenoid|Nasal bone|incisor|molar|canine/,"os"),muscles:()=>Ls(/^(Vertebra|Sacrum|Hip bone|Femur|Humerus|Scapula|Clavicle|Sternum|.*rib$|Patella)/,"os")},$o=[["centralperi","Central ou p\xE9riph\xE9rique ?"],["moelle-synd","Syndromes de la moelle"],["avc-territoires","AVC : signes par art\xE8re"],["craniens","Nerfs cr\xE2niens"],["tonus","Spasticit\xE9 ou rigidit\xE9 ?"],["ataxies","Trois ataxies \xE0 distinguer"],["echelles-neuro","\xC9chelles et bilans"],["avc-reeduc","AVC chronique : ce que recommande la HAS"],["racines","Racines : muscle cl\xE9 et sensibilit\xE9 cl\xE9"],["reflexes","R\xE9flexes ost\xE9otendineux"]];async function Dr(){await Go,ai("neuro"),kt.q=null,nt("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${fe("retour")}</button><div><h2>Neuro</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la partie neuro">${fe("x")}</button></div><div class="corps">
   ${g1.map(([n,e])=>{let t=Lr.filter(s=>s.ty===n),i=[...new Set(t.map(s=>s.g))];return`<h3>${e}</h3>${i.map(s=>`${i.length>1?`<p class="gd petit sg">${ee(s)}</p>`:""}<div class="puces">${t.filter(r=>r.g===s).map(r=>`<button class="plein" data-nq="${r.id}">${ee(r.t)}</button>`).join("")}</div>`).join("")}`}).join("")}
   <h3>Tableaux et examen</h3><div class="puces">${$o.map(([n,e])=>`<button class="plein" data-ntb="${n}">${e}</button>`).join("")}</div>
   <p class="gd petit">Rep\xE8res de cours pour r\xE9viser. Ne remplace pas un avis m\xE9dical. En cas de signe d\u2019alerte r\xE9el : le 15 ou le 112.</p></div>`,.86)}function Wo(n){let e=Lr.find(t=>t.id===n);e&&(kt.q=e,kt.v=e.vu[0],Ir())}function Zf(n,e,t){let i=new Uint8Array($.length),s=B=>!$[B].nul&&!($[B].sx&&$[B].sx!==te.sexe),[,r,a]=Gu[e],o=te.sexe==="f"?1:0,c=[];for(let B of Wu[n.mo]())s(B)&&!(a&&$[B].d&&$[B].d!==a)&&(i[B]=2);for(let[B,,Z]of n.C)for(let ce of Z)s(ce)&&!(a&&$[ce].d&&$[ce].d!==a)&&(i[ce]=2,c.push([ce,[...Jf[B],215]]));n.mo==="nerfs"&&$.forEach((B,Z)=>{B.d==="l"&&(i[Z]=0)});let l=new Set(c.map(B=>B[0]));$.forEach((B,Z)=>{i[Z]&&B.s==="enc"&&!l.has(Z)&&c.push([Z,[226,212,198,235]])}),a&&$.forEach((B,Z)=>{i[Z]&&!B.d&&/Falx|Tentorium/.test(B.k)&&(i[Z]=0)});let h=[],u=n.V.map(([B,Z])=>({c:B,p:Z.map(ce=>ce[o])})),d=n.V.length&&n.mo!=="moelle"&&n.mo!=="profond"?[]:n.C.flatMap(B=>B[2]).filter(B=>i[B]),p=["cortex","medial","vaisseaux","sep","cervelet","cervelet2","profond","tronc","limbique"].includes(n.mo)?$.map((B,Z)=>Z).filter(B=>i[B]&&(Z=>Z.s==="enc")($[B])&&!/Spinal dura|Central canal/.test($[B].k)):d.length?d:[];n.mo==="vaisseaux"&&p.push(...d);for(let B of p){let Z=te.centre(B),ce=te.rayon(B)*(n.mo==="nerfs"?1:.7);for(let ye=0;ye<6;ye++)h.push(Z.map((de,I)=>de+(I===ye>>1?ye&1?ce:-ce:0)))}u.forEach(B=>h.push(...B.p));let m=[r[0],-r[2],r[1]],v=Math.hypot(...m);m.forEach((B,Z)=>{m[Z]=B/v});let g=Math.abs(m[2])>.95?[0,m[2]>0?-1:1,0]:[0,0,1],f=(B,Z)=>[B[1]*Z[2]-B[2]*Z[1],B[2]*Z[0]-B[0]*Z[2],B[0]*Z[1]-B[1]*Z[0]],w=f(g,m),S=Math.hypot(...w),x=w.map(B=>B/S),L=f(m,x),C=(B,Z)=>B[0]*Z[0]+B[1]*Z[1]+B[2]*Z[2],A=B=>{let Z=h.map(ce=>C(ce,B));return[Math.min(...Z),Math.max(...Z)]},y=A(x),b=A(L),_=A(m),T=u.length?.016:.01,k=(y[1]-y[0])/2*1.06+T,D=(b[1]-b[0])/2*1.06+T,j=[0,1,2].map(B=>(y[0]+y[1])/2*x[B]+(b[0]+b[1])/2*L[B]+(_[0]+_[1])/2*m[B]),q=t||kt.w||(innerWidth<700?900:1100),V=Math.round(q*Math.min(1.35,Math.max(.7,D/k))),Y;te.pause=!0;try{Y=te.planche({etat:i,dir:r,centre:j,demiL:k,demiH:D,w:q,h:V,teintes:c,reperes:u.flatMap(B=>B.p)})}finally{te.pause=!1}let H=0;return u.forEach(B=>{B.r=B.p.map(()=>Y.rep[H++])}),{res:Y,W:q,H:V,voies:u}}var y1=n=>n.length<3?`M${n.map(e=>e.join(" ")).join("L")}`:n.slice(0,-1).map((e,t)=>{let i=n[Math.max(0,t-1)],s=n[t+1],r=n[Math.min(n.length-1,t+2)],a=.16;return`${t?"":`M${e[0]} ${e[1]}`}C${e[0]+(s[0]-i[0])*a} ${e[1]+(s[1]-i[1])*a} ${s[0]-(r[0]-e[0])*a} ${s[1]-(r[1]-e[1])*a} ${s[0]} ${s[1]}`}).join("");async function Ir(){let n=kt.q;if(!n)return Dr();ai("neuro");let e=++Xf,t=Lr.filter(c=>c.ty===n.ty),i=t.indexOf(n),s=G("#grand").dataset.pm!=="n-"+n.id||!G("#nT"),[r,a]=[t[(i+t.length-1)%t.length],t[(i+1)%t.length]];s&&(nt("grand",`<div class="tete mince"><button class="rond" data-n="accueil" aria-label="Revenir \xE0 la partie neuro">${fe("retour")}</button><div><h2>${ee(n.t)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div>
     <div class="rang">${Ho()}</div><div class="rang"><div class="puces defile" id="pmV">${n.vu.map(c=>`<button data-nv="${c}">${Gu[c][0]}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div>${!In.on&&n.N.length?`<h3>Sch\xE9ma du trajet</h3>${Kf(n)}`:""}${n.M.length?`<h3>Coupe de la moelle</h3>${S1(n.M)}`:""}</div>
      <div id="nT">${n.al?`<div class="alerte"><b>Alerte</b><p>${ee(n.al)}</p></div>`:""}${In.on?`<h3>\xC0 retenir</h3><ul class="ret">${n.e.map(c=>`<li>${ee(c)}</li>`).join("")}</ul>${n.N.length?`<h3>Sch\xE9ma du trajet</h3>${Kf(n)}`:""}`:`<dl class="f fm">${n.x.map(([c,l])=>`<div><dt>${ee(c)}</dt><dd>${It(l[0].toUpperCase()+l.slice(1))}</dd></div>`).join("")}</dl>`}</div>
      <div class="suite"><button class="btn" data-nq="${r.id}">${fe("retour")}${ee(r.t)}</button><button class="btn" data-nq="${a.id}">${ee(a.t)}${fe("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-n="muet">${kt.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn pr" data-n="3d">Voir en 3D</button></div>`,.9),G("#grand").dataset.pm="n-"+n.id),document.querySelectorAll("#pmV button").forEach(c=>c.classList.toggle("on",c.dataset.nv===kt.v));let o=new Set(["enc",...n.C.flatMap(c=>c[2]).map(c=>$[c].s),...Wu[n.mo]().map(c=>$[c].s)]);await Dt([...o]).catch(()=>{}),await new Promise(c=>setTimeout(c,30)),!(e!==Xf||!G("#nT"))&&M1(n)}function M1(n){let{res:e,W:t,H:i,voies:s}=Zf(n,kt.v),r=new Map(e.pts.map(m=>[m.i,m])),a=document.createElement("canvas");a.width=t,a.height=i,a.getContext("2d").putImageData(e.im,0,0);let o=n.C.map(([m,v,g],f)=>{let w=g.map(S=>r.get(S)).filter(S=>S&&S.a>2e-4).sort((S,x)=>x.r-S.r)[0];return{c:m,n:v,no:f+1,...w?{x:w.x,y:w.y}:{cache:1}}}),c=Rr*t/Math.min(G("#toile").clientWidth||360,640),l=Cr(o.filter(m=>m.x!=null),t,i,c),h=G("#toile"),u=document.createElement("div");h.innerHTML="",u.className="zoomable pms",u.append(a),u.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}">${s.map((m,v)=>{let g=(v-(s.length-1)/2)*c*.55,f=m.r.map(y=>[+(y.x*t+g).toFixed(1),+(y.y*i).toFixed(1)]),w=y1(f),[S,x]=[f[f.length-2],f[f.length-1]],L=Math.atan2(x[1]-S[1],x[0]-S[0]),C=c*.95,A=[0,2.5,-2.5].map(y=>`${x[0]+Math.cos(L+y)*C} ${x[1]+Math.sin(L+y)*C}`).join("L");return`<path d="${w}" stroke="#fff" stroke-width="${c*.62}" stroke-linecap="round" opacity=".85"/><path d="${w}" stroke="${sn[m.c]}" stroke-width="${c*.34}" stroke-linecap="round"/><path d="M${A}Z" fill="${sn[m.c]}" stroke="#fff" stroke-width="${c*.1}"/><circle cx="${f[0][0]}" cy="${f[0][1]}" r="${c*.42}" fill="${sn[m.c]}" stroke="#fff" stroke-width="${c*.14}"/>`}).join("")}
   ${l.map(m=>`<g data-n="${m.no}" style="--k:${sn[m.c]}">${Math.hypot(m.X-m.bx,m.Y-m.by)>c?`<path d="M${m.X} ${m.Y}L${m.bx} ${m.by}" stroke-width="${c*.15}"/>`:""}<g class="pin" ${Pr(m)}><circle class="tch" cx="${m.X}" cy="${m.Y}" r="${c*1.6}"/><circle class="pn" cx="${m.X}" cy="${m.Y}" r="${c}" stroke-width="${c*.16}"/><text x="${m.X}" y="${m.Y}" font-size="${c*1.12}" dy=".36em">${m.no}</text></g></g>`).join("")}</svg>`),h.append(u),Yi(h,u);let d={av:"Droite du sujet \xE0 gauche de l\u2019image.",ar:"Droite du sujet \xE0 droite de l\u2019image.",ha:"Vue de dessus.",ba:"Vue de dessous."}[kt.v];G("#leg").innerHTML=`<div class="lpm ${kt.muet?"muette":""}"><div class="gr">${o.map(m=>`<button data-n="${m.no}"><b style="color:${sn[m.c]}">${m.no}</b><span>${ee(m.n)}</span>${m.cache?"<small>non visible ici</small>":""}</button>`).join("")}</div>${s.length?`<p class="gd petit">Trait de couleur : trajet simplifi\xE9, du point vers la fl\xE8che.${d?" "+d:""}</p>`:d?`<p class="gd petit">${d}</p>`:""}</div>`;let p=m=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(v=>v.classList.remove("on")),G(`#toile g[data-n="${m}"]`)?.classList.add("on"),G(`#leg button[data-n="${m}"]`)?.classList.add("on","vu")};G("#leg").onclick=m=>{let v=m.target.closest("button[data-n]");v&&(m.stopPropagation(),p(v.dataset.n))},u.querySelector("svg").onclick=m=>{let v=m.target.closest("g[data-n]");v&&(p(v.dataset.n),kt.muet||Tt(o[v.dataset.n-1].n))}}function Kf(n){let t=n.N.length*58+34,i=a=>62+a*-38,s=sn[n.V[0]?.[0]||"bleu"],r=n.N.map((a,o)=>[i(a[1]),44+o*58]);return`<div class="schema"><svg viewBox="0 0 124 ${t}" width="124" height="${t}" style="width:124px;height:${t}px" role="img" aria-label="Sch\xE9ma du trajet, \xE9tape par \xE9tape"><text x="24" y="14" class="t">Droite</text><text x="100" y="14" class="t">Gauche</text><path d="M62 22V${t-6}" class="md"/><path d="M${r.map(a=>a.join(" ")).join("L")}" stroke="${s}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
  ${n.N.map((a,o)=>`<circle cx="${r[o][0]}" cy="${r[o][1]}" r="${a[3]?8:4.5}" fill="${a[3]?s:"var(--pap)"}" stroke="${a[3]?"var(--pap)":s}" stroke-width="2.500"/>`).join("")}</svg><ol>${n.N.map(a=>`<li class="${a[1]?"":"x"}"><b>${ee(a[0])}</b>${a[2]?`<span>${ee(a[2])}</span>`:""}</li>`).join("")}</ol></div><p class="gd petit">Gros point : corps d\u2019un neurone. Exemple dessin\xE9 pour un seul c\xF4t\xE9.</p>`}var Vu={gra:["Faisceau gracile (jambe) : toucher fin, position","M150 34C146 60 144 92 146 112L134 98C126 74 128 50 134 36C140 34 146 33 150 34Z"],cun:["Faisceau cun\xE9iforme (bras) : toucher fin, position","M133 36C126 50 124 76 132 97L122 92C108 76 98 62 100 48C110 41 122 37 133 36Z"],csl:["Corticospinal lat\xE9ral : mouvement volontaire","M66 88C80 82 100 90 108 104C108 120 98 134 82 136C66 134 58 122 58 108C58 100 61 92 66 88Z"],csa:["Corticospinal ant\xE9rieur : tronc","M148 164V216C142 217 136 216 132 214C132 196 136 178 142 164Z"],spt:["Spinothalamique : douleur, temp\xE9rature","M56 158C68 154 82 162 90 176C88 192 80 204 72 206C60 194 50 176 48 164C50 160 53 159 56 158Z"],scp:["Spinoc\xE9r\xE9belleux post\xE9rieur","M62 82C54 92 48 106 46 122L37 122C38 104 46 86 56 76Z"],sca:["Spinoc\xE9r\xE9belleux ant\xE9rieur","M46 126C46 138 48 148 52 156L42 160C38 148 36 138 36 126Z"],vsp:["Vestibulospinal : posture, extenseurs","M94 198C104 194 116 200 126 210C122 214 112 214 104 212C98 209 94 204 94 198Z"],rsp:["R\xE9ticulospinal : tonus, marche","M108 176C116 172 126 178 132 190C130 200 122 200 116 194C110 188 107 182 108 176Z"],rub:["Rubrospinal","M62 140C72 136 86 140 92 148C86 156 72 156 62 152C59 148 59 143 62 140Z"],cpo:["Corne post\xE9rieure : entr\xE9e sensitive","M94 62C100 60 106 66 110 76C118 92 128 104 136 114C128 122 118 122 114 114C108 98 98 80 94 62Z"],can:["Corne ant\xE9rieure : motoneurones","M114 130C124 126 134 130 138 138C138 156 130 174 116 178C102 176 98 162 104 148C107 140 110 134 114 130Z"]};function S1(n){let e=n.find(h=>h.startsWith("X:"))?.slice(2),t=n.filter(h=>!h.startsWith("X:")).map(h=>h.split(" ")),i=h=>`<g transform="translate(300 0) scale(-1 1)">${h}</g>`,s="M94 62C104 60 116 92 138 116C146 120 154 120 162 116C184 92 196 60 206 62C202 84 190 108 184 122C190 134 200 146 198 164C194 180 180 180 170 168C164 156 162 142 158 134H142C138 142 136 156 130 168C120 180 106 180 102 164C100 146 110 134 116 122C110 108 98 84 94 62Z",r="M150 30C196 26 262 58 266 122C268 182 212 220 156 220L150 170L144 220C88 220 32 182 34 122C38 58 104 26 150 30Z",a=(h,u,d=.85)=>{let p=`<path d="${Vu[h][1]}" fill="${u}" fill-opacity="${d}"/>`;return p+i(p)},o=e?Object.keys(Vu).filter(h=>!["cpo","can"].includes(h)).map(h=>a(h,{gra:sn.bleu,cun:sn.bleu,csl:sn.rouge,csa:sn.rouge,spt:sn.jaune}[h]||"#9aa8a6",.55)).join(""):t.map(([h,u])=>a(h,sn[u])).join(""),c=e==="tout"?`<path d="${r}" fill="url(#hac)"/>`:e==="brown"?`<clipPath id="dm"><path d="M150 0H300V240H150Z"/></clipPath><path d="${r}" fill="url(#hac)" clip-path="url(#dm)"/>`:"",l=e?[["Toucher fin et position",sn.bleu,"m\xEAme c\xF4t\xE9, croise au bulbe"],["Mouvement volontaire",sn.rouge,"m\xEAme c\xF4t\xE9, d\xE9j\xE0 crois\xE9"],["Douleur et temp\xE9rature",sn.jaune,"c\xF4t\xE9 oppos\xE9, croise dans la moelle"]]:t.map(([h,u])=>[Vu[h][0],sn[u],""]);return`<svg class="moelle" viewBox="20 8 260 226" role="img" aria-label="Coupe transversale de la moelle"><defs><pattern id="hac" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#17262b" stroke-width="3" opacity=".6"/></pattern></defs><path d="${r}" fill="#f6f1e4" stroke="#6a6256" stroke-width="1.500"/><path d="${s}" fill="#d9cfc0" stroke="#6a6256" stroke-width="1"/>${o}${c}<circle cx="150" cy="126" r="3" fill="#fff" stroke="#6a6256"/><text x="150" y="21">Arri\xE8re</text><text x="150" y="231">Avant</text></svg><ul class="lm">${l.map(([h,u,d])=>`<li><i style="background:${u}"></i><span>${ee(h)}${d?` <small>${d}</small>`:""}</span></li>`).join("")}${e?`<li><i class="hh"></i><span>Zone l\xE9s\xE9e${e==="brown"?" : une moiti\xE9 de la moelle":" : toute la coupe"}</span></li>`:""}</ul>`}function ga(n,e){if(e.court)return Vo(e.court),Ir(),!0;if(e.nq)return Wo(e.nq),!0;if(e.nv)return kt.v=e.nv,Ir(),!0;if(e.ntb)return qu(e.ntb),!0;if(e.n==="accueil")return Dr(),!0;if(e.n==="muet")return kt.muet=!kt.muet,n.textContent=kt.muet?"Montrer les noms":"Cacher les noms",G(".lpm")?.classList.toggle("muette",kt.muet),!0;if(e.n==="3d"){let t=kt.q,i=window.__KA,s=t.C.flatMap(c=>c[2]).filter(c=>!$[c].nul&&!($[c].sx&&$[c].sx!==te.sexe)),r=Wu[t.mo](),a=[...new Set([...r,...s])],o=s.length?s:r;_t("grand"),i.acte(),P.isole=a,P.region=0,P.cote="";for(let c of new Set(a.map(l=>$[l].s==="mus"?"musS":$[l].s)))P.couches[c]=2;return G("#regionT").textContent="Tout le corps",Dt([...new Set(a.map(c=>$[c].s))]).then(()=>{i.rendre(),te.surligner(t.C.flatMap(([c,,l])=>l.map(h=>[h,[...Jf[c],200]]))),te.viser(o.slice(0,60),{dir:Gu[kt.v][1],marge:1.3})}),Tt("Bouton \xAB \xC0 z\xE9ro \xBB pour tout remontrer."),!0}return!1}var un={};$s(un,{TUILES:()=>ch,accueil:()=>lh,agrandir:()=>up,barre:()=>tc,clic:()=>hh,etat:()=>$1,imagesRadio:()=>O1,ouvrirPage:()=>Qo,pret:()=>Sa,pretRecherche:()=>V1,quizRadio:()=>rh,trouver:()=>G1});var vn='<defs><marker id="fbl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pbl"/></marker><marker id="fro" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pro"/></marker><marker id="fgris2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" style="fill:#17262b;stroke:none"/></marker></defs>',Kt=(n,e,t,i)=>`<svg class="des" viewBox="0 0 ${n} ${e}" role="img" aria-label="${t}">${i}</svg>`,Me=(n,e,t,i="")=>`<text x="${n}" y="${e}" class="${i}">${t}</text>`,Rt=(n,e)=>`<path class="${n}" marker-end="url(#f${n})" d="${e}"/>`,Ur=(n,e,t,i)=>`<path class="fin" d="M${n} ${t}H${e}M${n} ${t-4}v8M${e} ${t-4}v8"/>${Me((n+e)/2,t-6,i,"gr")}`,w1=(n,e)=>`<path class="os" d="M${n} ${e}l-9 15h18z"/>`,ju=(n,e,t,i,s)=>`${Me(12,n-(n<100?48:30),e,"deb gr")}<path class="ba" d="M30 ${n}H290"/>${w1(t,n+3)}${Rt("bl",`M${i} ${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-26:28)}V${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-4:5)}`)}`,Ds=(n,e)=>{let t=(e%100+100)%100;for(let i=1;i<n.length;i++)if(t<=n[i][0]){let[s,r]=[n[i-1],n[i]],a=(t-s[0])/(r[0]-s[0]),o=a*a*(3-2*a);return s[1]+(r[1]-s[1])*o}return n[0][1]},Xu=[[0,30],[10,28],[30,2],[50,-20],[60,-6],[73,18],[87,28],[100,30]],Qf=[[0,4],[12,18],[30,8],[40,5],[50,18],[60,38],[72,61],[87,24],[100,4]],ep=[[0,0],[7,-7],[30,5],[46,10],[60,-18],[73,-5],[85,0],[100,0]],E1=[[0,"Contact initial"],[2,"Mise en charge"],[10,"Milieu d\u2019appui"],[30,"Fin d\u2019appui"],[50,"Pr\xE9-oscillation"],[60,"D\xE9but d\u2019oscillation"],[73,"Milieu d\u2019oscillation"],[87,"Fin d\u2019oscillation"]],Yu=(n,e,t)=>{let i=Math.round(n);return Math.abs(i)<1?"0\xB0":`${Math.abs(i)}\xB0 ${i>0?e:t}`};function tp(n){let e=d=>{let p=Ds(Xu,d)*Math.PI/180,m=Ds(Qf,d)*Math.PI/180,v=Ds(ep,d)*Math.PI/180,g=[Math.sin(p)*62,Math.cos(p)*62],f=p-m,w=[g[0]+Math.sin(f)*60,g[1]+Math.cos(f)*60],S=f+v,x=[Math.cos(S),-Math.sin(S)],L=[Math.sin(S),Math.cos(S)],C=[w[0]-x[0]*7+L[0]*9,w[1]-x[1]*7+L[1]*9],A=[w[0]+x[0]*21+L[0]*9,w[1]+x[1]*21+L[1]*9];return{K:g,A:w,ta:C,po:A,bas:Math.max(C[1],A[1])}},t=e(n),i=e(n+50),s=226-Math.max(t.bas,i.bas),r=150,a=d=>`${(r+d[0]).toFixed(1)} ${(s+d[1]).toFixed(1)}`,o=(d,p)=>`<path class="${p}" d="M${r} ${s.toFixed(1)}L${a(d.K)}L${a(d.A)}L${a(d.ta)}L${a(d.po)}L${a(d.A)}"/>`,c=(d,p)=>{let m=d*Ds(Xu,n)*.7*Math.PI/180,v=[Math.sin(m)*34,-74+Math.cos(m)*34],g=[v[0]+Math.sin(m+.35)*30,v[1]+Math.cos(m+.35)*30];return`<path class="${p}" d="M${a([0,-74])}L${a(v)}L${a(g)}"/>`},l=E1.filter(d=>d[0]<=n).pop()[1],h=n<60,u=n<10||n>=50&&n<60;return{svg:`${c(1,"mb")}${o(i,"mb")}<path class="ma" d="M${a([0,0])}L${a([0,-80])}"/><circle class="mt" cx="${r}" cy="${(s-101).toFixed(1)}" r="13"/>${o(t,"ma")}${c(-1,"ma")}<path class="fin" d="M40 227H260"/>`,txt:`<b>${l}</b> \xB7 ${h?"appui":"oscillation"}${u?", double appui":""}<br>Hanche ${Yu(Ds(Xu,n),"de flexion","d\u2019extension")} \xB7 Genou ${Yu(Ds(Qf,n),"de flexion","")} \xB7 Cheville ${Yu(Ds(ep,n),"de flexion dorsale","de flexion plantaire")}`}}var np={leviers:()=>Kt(320,330,"Les trois types de leviers",`${vn}
   ${ju(62,"1. Inter-appui",130,60,270)}${Rt("ro","M270 66V94")}${Me(60,30,"Muscle","cbl")}${Me(270,110,"R\xE9sistance","cro")}${Me(130,98,"Appui","gr")}
   ${ju(172,"2. Inter-r\xE9sistant",50,270,150)}${Rt("ro","M150 176V204")}${Me(270,216,"Muscle","cbl")}${Me(150,220,"R\xE9sistance","cro")}${Me(50,208,"Appui","gr")}<path class="bl" marker-end="url(#fbl)" d="M270 200V177"/>
   ${ju(282,"3. Inter-moteur",50,95,270)}${Rt("ro","M270 286V312")}${Me(112,326,"Muscle","cbl")}${Me(270,327,"R\xE9sistance","cro")}${Me(50,318,"Appui","gr")}`),hauteurs:()=>Kt(320,300,"Hauteurs des rep\xE8res du corps en pourcentage de la taille",`<path class="ma" style="fill:none" d="M150 226V282H172M150 148V226M150 148V72M150 72L132 126V176"/><circle class="mt" cx="150" cy="42" r="17"/><path class="fin" d="M60 286H290"/>${[[1,"Taille",100],[.818,"\xC9paule",81.8],[.63,"Coude",63],[.53,"Hanche",53],[.285,"Genou",28.5],[.039,"Cheville",3.9]].map(([n,e,t])=>{let i=286-n*261;return`<path class="fin tir" d="M118 ${i.toFixed(1)}H206"/>${Me(212,i+4,`${e} ${String(t).replace(".",",")} %`,"deb")}`}).join("")}<path class="bl" d="M84 286V25M76 286h16M76 25h16"/>${Me(48,160,"Taille","cbl")}${Me(48,176,"100 %","cbl")}`),cinematique:()=>Kt(320,232,"Position, vitesse et acc\xE9l\xE9ration au cours du temps",`${[["Position","M44 58C90 58 130 50 170 38C200 28 240 14 296 14","cbl"],["Vitesse","M44 136C90 134 130 94 170 90C210 94 250 134 296 136",""],["Acc\xE9l\xE9ration","M44 186C80 156 110 160 170 186C230 212 260 216 296 186","cro"]].map(([n,e,t],i)=>{let s=[62,138,186][i];return`<path class="fin" d="M44 ${s}H300M44 ${s-50+(i===2?20:0)}V${i===2?214:s}"/><path class="${["bl","gris","ro"][i]}" style="fill:none" d="${e}"/>${Me(50,[18,88,158][i],n,"deb "+t)}`}).join("")}<path class="fin tir" d="M170 10V214"/>${Me(170,225,"Vitesse maximale : acc\xE9l\xE9ration nulle","gr pt")}`),pfd:()=>Kt(320,206,"Forces sur une personne : immobile, elle pousse, elle descend",`${vn}${[[60,44,44,"Immobile","a = 0"],[160,74,44,"Elle remonte","a vers le haut"],[260,24,44,"Elle descend","a vers le bas"]].map(([n,e,t,i,s],r)=>`<path class="ma" style="fill:none" d="M${n} ${r?72:62}V${r?108:104}L${n+(r?14:0)} 128L${n} 154H${n+14}"/><circle class="mt" cx="${n}" cy="${r?54:44}" r="11"/><path class="fin" d="M${n-40} 158H${n+40}"/>${Rt("ro",`M${n-20} 94V${94+t}`)}${Rt("bl",`M${n+28} 154V${154-e}`)}${Me(n,176,i,"gr")}${Me(n,192,s,"gr pt")}`).join("")}${Me(26,88,"P","cro")}${Me(102,108,"R","cbl")}${Me(8,14,"Rouge : poids. Bleu : force du sol.","deb gr pt")}`),pente:()=>Kt(320,176,"Forces sur un plan inclin\xE9",`${vn}<path class="os" d="M30 156H296L296 74z"/><g transform="translate(176 111) rotate(-17.100)"><rect class="po" x="-22" y="-34" width="44" height="34" rx="4"/></g>${Rt("ro","M170 94V152")}${Rt("bl","M166 78L150 26")}${Rt("gris2","M150 100L104 114")}<path class="fin" d="M82 156A52 52 0 0 0 79.700 140.700"/>${Me(182,146,"Poids","cro deb")}${Me(134,22,"Force de la pente","cbl")}${Me(74,104,"P \xD7 sin(angle)","")}${Me(102,151,"angle","gr pt")}`),equilibre:()=>Kt(320,190,"Centre de gravit\xE9 et polygone de sustentation",`${vn}${[[70,0,"Stable",26],[160,24,"Limite",26],[255,40,"Chute",26]].map(([n,e,t,i])=>`<g><path class="ma" d="M${n} 150L${n+e*.5} 92L${n+e} 44"/><circle class="mt" cx="${n+e*1.16}" cy="29" r="11"/><path class="ma" d="M${n-8} 152H${n+18}"/><path class="po" d="M${n-i/2-3} 158h${i+12}v7h-${i+12}z"/><circle class="cg" cx="${n+e*.55}" cy="86" r="5"/>${Rt("ro",`M${n+e*.55} 92V156`)}${Me(n+5,184,t,"gr")}</g>`).join("")}${Me(8,14,"Point : centre de gravit\xE9. Barre : base d\u2019appui.","deb gr pt")}`),contrainte:()=>Kt(320,210,"Courbe contrainte et d\xE9formation d\u2019un tendon",`${vn}<path class="fin" d="M40 12V172H306"/><path class="z1" d="M40 172V12H96V172z"/><path class="z2" d="M96 172V12H190V172z"/><path class="z3" d="M190 172V12H268V172z"/><path class="ma" style="fill:none" d="M40 172C70 168 84 160 96 142L190 52C214 32 240 26 262 34L268 74"/>${Me(68,190,"Tension","gr")}${Me(143,190,"\xC9lastique","gr")}${Me(229,190,"Plastique","gr")}${Me(290,70,"Rupture","cro")}${Me(170,207,"D\xE9formation \u2192","gr")}<text class="gr" transform="translate(28 96) rotate(-90)">Contrainte \u2192</text>`),muscle:()=>Kt(320,200,"Relations force-longueur et force-vitesse",`${vn}<path class="fin" d="M20 20V150H145M180 20V150H310"/><path class="ma" style="fill:none" d="M26 148C44 120 58 44 82 40C106 44 122 120 140 148"/><path class="ma" style="fill:none" d="M184 40C208 42 226 48 238 74C250 110 276 132 306 138"/><path class="tir fin" d="M238 20V150"/>${Me(82,34,"Longueur moyenne","gr pt")}${Me(82,168,"Force selon la longueur","gr pt")}${Me(245,168,"Force selon la vitesse","gr pt")}${Me(208,34,"Excentrique","cbl pt")}${Me(278,100,"Concentrique","cro pt")}${Me(238,184,"Isom\xE9trique au milieu","gr pt")}`),glisse:()=>Kt(320,190,"R\xE8gle convexe et concave",`${vn}<g><path class="os" d="M30 128C44 150 96 150 110 128L116 146C92 172 48 172 24 146z"/><circle class="os" cx="70" cy="98" r="38"/><path class="os" d="M62 62L70 12L86 14L82 62z"/>${Rt("bl","M96 26C112 34 120 44 124 58")}${Rt("ro","M96 152H50")}</g><g transform="translate(160 0)"><path class="os" d="M36 172V130C44 108 110 108 118 130V172z"/><path class="os" d="M38 98C60 84 98 84 118 98L112 80L88 70L86 14H68L66 70L42 80z"/>${Rt("bl","M96 22C112 28 122 40 126 54")}${Rt("ro","M50 106C70 96 92 96 110 104")}</g>${Me(70,186,"Convexe mobile : oppos\xE9","gr pt")}${Me(238,186,"Concave mobile : m\xEAme sens","gr pt")}${Me(150,24,"Mouvement","cbl pt")}${Me(150,40,"Glissement","cro pt")}`),coude:()=>Kt(320,210,"Forces au coude, avant-bras horizontal",`${vn}<path class="os" d="M44 16H64L66 116H42z"/><path class="os" d="M46 116H250V134H46z"/><circle class="os" cx="54" cy="124" r="15"/><path class="os" d="M250 114h24c10 0 12 22 0 22h-24z"/><path class="mu" d="M60 20C92 46 98 78 86 116L80 116C82 80 74 50 58 30z"/>${Rt("bl","M84 114V52")}${Rt("ro","M154 128V172")}${Rt("ro","M262 130V184")}<circle class="cg" cx="54" cy="124" r="3.500"/>${Ur(54,84,158,"b")}${Ur(54,154,186,"d1")}${Ur(54,262,206,"d2")}${Me(122,62,"Muscle","cbl")}${Me(172,160,"Avant-bras","cro deb")}${Me(292,176,"Charge","cro")}`),pauwels:()=>Kt(320,240,"Balance de Pauwels, appui sur le pied droit",`${vn}<path class="os" d="M92 70C76 40 116 26 134 44C150 58 160 60 176 58C192 60 200 58 218 44C236 26 276 40 260 70C250 92 236 92 224 104H128C116 92 102 92 92 70z"/><circle class="os" cx="116" cy="108" r="17"/><path class="os" d="M106 100L82 96L70 112L78 134L84 226H106L104 146L122 122z"/>${Rt("bl","M74 102L90 52")}${Rt("ro","M190 62V150")}<circle class="cg" cx="116" cy="108" r="4"/>${Ur(78,116,172,"a")}${Ur(116,190,190,"b")}<path class="fin tir" d="M116 112V196M78 112V176M190 152V196"/>${Me(40,70,"Abducteurs","cbl")}${Me(216,140,"Poids","cro deb")}${Me(116,236,"Pied au sol","gr")}${Me(258,112,"C\xF4t\xE9 lev\xE9","gr")}`),dos:()=>Kt(320,220,"Charge loin ou pr\xE8s du corps",`${vn}${[[0,66,"Loin : forte charge"],[166,34,"Pr\xE8s : charge r\xE9duite"]].map(([n,e,t])=>`<g transform="translate(${n} 0)"><path class="ma" style="fill:none" d="M36 196L44 146L30 100L78 62"/><circle class="mt" cx="92" cy="47" r="11"/><path class="ma" d="M30 196H54"/><path class="ma" style="fill:none" d="M72 68L${30+e} 108"/><rect class="po" x="${20+e}" y="108" width="22" height="20" rx="3"/><circle class="cg" cx="30" cy="100" r="4.500"/>${Rt("ro",`M${31+e} 130V160`)}${Rt("bl","M24 92L52 66")}${Ur(30,31+e,178,"d2")}${Me(76,216,t,"gr pt")}</g>`).join("")}`),marche:()=>'<div class="marche"><svg class="des" viewBox="0 -26 300 258" role="img" aria-label="Silhouette qui marche"></svg><p class="mtx"></p><div class="frise"><i style="width:60%">Appui 60 %</i><i style="width:40%">Oscillation 40 %</i></div><div class="glisse"><input type="range" min="0" max="100" step="1" value="0" aria-label="Moment du cycle de marche"></div><button type="button" class="btn" data-mar="1">Lancer la marche</button></div>',tug:()=>Kt(320,110,"Timed Up and Go : se lever, marcher trois m\xE8tres, tourner, revenir s\u2019asseoir",`${vn}<path class="os" d="M24 40H32V66H56V92H50V74H32V92H24z"/><path class="fin tir" d="M70 78H266"/>${Rt("bl","M70 58H262")}${Rt("ro","M266 92H72")}<path class="ma" d="M280 40V96"/>${Me(168,48,"3 m\xE8tres","gr")}${Me(168,108,"demi-tour, retour, assis","gr")}`),rcp:()=>Kt(320,150,"Massage cardiaque : bras tendus, \xE9paules au-dessus des mains",`${vn}<path class="fin" d="M20 128H300"/><path class="po" d="M70 104C110 96 190 98 236 108L286 116V126H70z"/><circle class="po" cx="54" cy="112" r="14"/><circle class="mt" cx="112" cy="22" r="11"/><path class="ma" style="fill:none" d="M118 38L126 98M118 38L168 74L176 126L206 126"/>${Rt("ro","M96 60V96")}${Me(60,58,"5 \xE0 6 cm","cro")}${Me(240,60,"100 \xE0 120","gr")}${Me(240,76,"par minute","gr")}`),salter:()=>Kt(320,150,"Fractures du cartilage de croissance, types un \xE0 cinq",[["I","M4 62H52"],["II","M52 62H24L4 34"],["III","M4 62H28V96"],["IV","M36 20L24 96"],["V",""]].map(([n,e],t)=>`<g transform="translate(${5+t*63} 14)"><path class="os" d="M12 4H44V30L54 50V58H2V50L12 30z"/><path class="z1" d="M2 58H54V${t===4?61:66}H2z"/><path class="os" d="M2 ${t===4?61:66}H54V78C54 98 38 92 28 90C18 92 2 98 2 78z"/>${e?`<path class="ro" d="${e}"/>`:'<path class="ro" d="M18 34V54M38 34V54M18 112V96M38 112V96"/>'}${Me(28,128,n,"cro")}</g>`).join("")),garden:()=>Kt(320,190,"Fractures du col du f\xE9mur, stades un \xE0 quatre de Garden",[["I","Engren\xE9e",-14,0,2],["II","Non d\xE9plac\xE9e",0,0,0],["III","En varus",30,2,4],["IV","D\xE9plac\xE9e",0,2,-9]].map(([n,e,t,i,s],r)=>`<g transform="translate(${1+r*79} 10)"><path class="os" d="M12 52C10 40 24 34 30 44L48 34L56 50L40 66C44 74 40 80 36 84L34 140H16L14 84C10 74 10 62 12 52z"/><g transform="translate(${i} ${s}) rotate(${t} 56 32)"><path class="os" d="M44 38L52 52C66 52 74 40 72 28C68 12 46 12 42 26C41 31 42 35 44 38z"/></g><path class="ro" d="M46 30L58 54"/>${Me(36,160,n,"cro")}${Me(36,175,e,"gr")}</g>`).join("")),weber:()=>Kt(320,206,"Hauteur du trait de la fibula : Weber A, B et C",`<path class="os" d="M120 4H190V96C196 112 204 124 200 146L186 144C184 134 180 128 176 124H116V96z"/><path class="os" d="M86 4H104V96C108 112 108 140 100 158C92 160 84 154 82 140C80 120 84 108 86 96z"/><path class="os" d="M112 132H172C178 146 178 158 172 166H116C108 158 106 144 112 132z"/><path class="bl" style="stroke-dasharray:4 4" d="M104 108H116M104 116H116"/><path class="ro" d="M78 146L106 138M78 122L108 100M82 66L108 54"/>${Me(54,150,"A","cro")}${Me(54,120,"B","cro")}${Me(54,66,"C","cro")}${Me(236,60,"Tibia","gr")}${Me(212,162,"Talus","gr")}${Me(95,188,"Fibula","gr")}<path class="bl" d="M112 112C140 84 200 90 226 96"/>${Me(264,101,"Syndesmose","cbl")}`)};var zt=(n,e)=>n.toLocaleString("fr-FR",{maximumFractionDigits:e}),gt=9.81,rn=n=>n*Math.PI/180,oe=(n,e=0)=>isFinite(n)?n.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}):"\u2013",ip=[["Bras",.028,.436],["Avant-bras",.016,.43],["Main",.006,.506],["Avant-bras et main",.022,.682],["Membre sup\xE9rieur",.05,.53],["Cuisse",.1,.433],["Jambe",.0465,.433],["Pied",.0145,.5],["Jambe et pied",.061,.606],["Membre inf\xE9rieur",.161,.447]],qo=[["Bras",.186,.028,.436,.542],["Avant-bras",.146,.016,.43,.526],["Main",.108,.006,.506,.587],["Cuisse",.245,.1,.433,.54],["Jambe",.246,.0465,.433,.528],["Pied",.152,.0145,.5,.69]],Ku=[["Sommet de la t\xEAte",1],["Yeux",.936],["Menton",.87],["\xC9paule",.818],["Coude, bras le long du corps",.63],["Hanche (grand trochanter)",.53],["Poignet",.485],["Bout des doigts",.377],["Genou",.285],["Cheville",.039]],Ju=["h","Taille","cm",172,80,230,1],jo=(n,e=1)=>oe(n*100,e).replace(/,0+$/,""),oi=(n=70)=>["m","Masse du corps","kg",n,20,250,1],Nr={poids:{t:"Masse et poids",c:[["m","Masse","kg",70,0,500,1]],f:n=>[["Poids",oe(n.m*gt),"N",`${zt(n.m,0)} \xD7 9,81`]]},pourcent:{t:"Pourcentage : trois questions",c:[["a","Valeur (partie)","",7,0,1e6,.1],["b","Total","",70,.001,1e6,.1],["p","Pourcentage \xE0 appliquer","%",10,0,1e3,.5]],f:n=>[["La partie repr\xE9sente",zt(n.a/n.b*100,2),"%",`${zt(n.a,1)} \xF7 ${zt(n.b,1)} \xD7 100`],[`${zt(n.p,1)} % du total`,zt(n.b*n.p/100,2),"",`${zt(n.b,1)} \xD7 ${zt(n.p,1)} \xF7 100`],[`Total si la partie vaut ${zt(n.p,1)} %`,n.p?zt(n.a/(n.p/100),2):"\u2013","",`${zt(n.a,1)} \xF7 ${zt(n.p/100,3)}`]]},anthropo:{t:"Masse et longueur d\u2019un segment",c:[oi(),Ju,["s","Segment",qo.map((n,e)=>[e,n[0]]),3]],f:n=>{let[,e,t,i]=qo[n.s];return[["Masse",oe(n.m*t,2),"kg",`${jo(t,2)} % de ${zt(n.m,1)} kg`],["Longueur",oe(n.h*e,1),"cm",`${jo(e)} % de ${zt(n.h)} cm`],["Centre de masse",oe(n.h*e*i,1),"cm depuis le haut",`${jo(i)} % de la longueur`],["Poids",oe(n.m*t*gt,1),"N"]]}},hauteurs:{t:"Hauteur d\u2019un rep\xE8re au-dessus du sol",c:[Ju,["s","Rep\xE8re",Ku.map((n,e)=>[e,n[0]]),5]],f:n=>[["Hauteur",oe(n.h*Ku[n.s][1],1),"cm",`${jo(Ku[n.s][1])} % de la taille`]]},cdm:{t:"Centre de masse de trois segments",c:[["a","Masse 1","kg",7,0,300,.1],["x","Position 1","cm",18,-500,500,1],["b","Masse 2","kg",3.3,0,300,.1],["y","Position 2","cm",60,-500,500,1],["c","Masse 3","kg",1,0,300,.1],["z","Position 3","cm",90,-500,500,1]],f:n=>{let e=n.a+n.b+n.c;return[["Masse totale",oe(e,1),"kg"],["Position du centre",oe((n.a*n.x+n.b*n.y+n.c*n.z)/e,1),"cm","moyenne pond\xE9r\xE9e par les masses"]]}},vitesse:{t:"Vitesse moyenne",c:[["d","Distance","m",100,0,1e6,1],["t","Temps","s",12,.01,1e6,.1]],f:n=>[["Vitesse",oe(n.d/n.t,2),"m/s",`${zt(n.d,1)} \xF7 ${zt(n.t,2)}`],["Soit",oe(n.d/n.t*3.6,1),"km/h","\xD7 3,6"]]},accel:{t:"Acc\xE9l\xE9ration",c:[["u","Vitesse de d\xE9part","m/s",0,-100,100,.1],["w","Vitesse d\u2019arriv\xE9e","m/s",6,-100,100,.1],["t","Dur\xE9e","s",2,.001,1e5,.1]],f:n=>{let e=(n.w-n.u)/n.t;return[["Acc\xE9l\xE9ration",oe(e,2),"m/s\xB2",e<0?"signe n\xE9gatif : vers l\u2019arri\xE8re":`${oe(e/gt,2)} \xD7 la pesanteur`],["Distance parcourue",oe((n.u+n.w)/2*n.t,2),"m","si l\u2019acc\xE9l\xE9ration est constante"]]}},trois:{t:"\xC0 partir de trois images d\u2019une vid\xE9o",c:[["x","Position 1","cm",10,-1e4,1e4,.1],["y","Position 2","cm",14,-1e4,1e4,.1],["z","Position 3","cm",20,-1e4,1e4,.1],["f","Images par seconde","",50,1,2e3,1]],f:n=>[["Vitesse \xE0 l\u2019image 2",oe((n.z-n.x)/100*n.f/2,2),"m/s","(position 3 \u2212 position 1) \xF7 (2 \xD7 dur\xE9e)"],["Acc\xE9l\xE9ration \xE0 l\u2019image 2",oe((n.z-2*n.y+n.x)/100*n.f**2,1),"m/s\xB2","(P3 \u2212 2 \xD7 P2 + P1) \xF7 dur\xE9e\xB2"]],n:"Une petite erreur de position donne une grosse erreur d\u2019acc\xE9l\xE9ration : en pratique, on lisse les donn\xE9es."},angulaire:{t:"Vitesse d\u2019une articulation",c:[["a","Angle parcouru","\xB0",60,-3600,3600,1],["t","Temps","s",.4,.001,1e4,.05],["r","Rayon (axe \u2192 point)","cm",42,0,300,1]],f:n=>{let e=n.a/n.t,t=rn(e),i=n.r/100;return[["Vitesse angulaire",oe(e),"\xB0/s",`${oe(t,2)} rad/s`],["Vitesse du point",oe(Math.abs(t)*i,2),"m/s","\u03C9 \xD7 rayon"],["Acc\xE9l\xE9ration vers l\u2019axe",oe(t*t*i,1),"m/s\xB2","\u03C9\xB2 \xD7 rayon"]]}},chute:{t:"Chute libre",c:[["h","Hauteur","m",.4,0,1e3,.05]],f:n=>[["Dur\xE9e",oe(Math.sqrt(2*n.h/gt),2),"s","\u221A(2h \xF7 g)"],["Vitesse \xE0 l\u2019arriv\xE9e",oe(Math.sqrt(2*gt*n.h),2),"m/s","\u221A(2gh)"]],n:"Sans les frottements de l\u2019air. La masse ne change rien."},pfd:{t:"Force du sol sur les pieds",c:[oi(),["a","Acc\xE9l\xE9ration (+ vers le haut)","m/s\xB2",4,-9.81,100,.5]],f:n=>{let e=n.m*gt,t=n.m*(gt+n.a);return[["Poids",oe(e),"N"],["Force du sol",oe(t),"N",`${zt(n.m,1)} \xD7 (9,81 ${n.a<0?"\u2212":"+"} ${zt(Math.abs(n.a),2)})`],["En multiple du poids",e?oe(t/e,2):"\u2013","\xD7 le poids"]]},n:"Une balance affiche cette force, pas le poids : elle varie quand on descend ou remonte d\u2019un squat."},pousser:{t:"Pousser une charge \xE0 l\u2019horizontale",c:[["k","Masse d\xE9plac\xE9e","kg",90,.1,5e3,1],["F","Force de pouss\xE9e","N",60,0,1e4,5],["f","Frottements","N",25,0,1e4,5]],f:n=>{let e=n.F-n.f;return e<=0?[["Acc\xE9l\xE9ration","0","m/s\xB2","la pouss\xE9e ne d\xE9passe pas les frottements : d\xE9part impossible"]]:[["Force r\xE9sultante",oe(e),"N","pouss\xE9e \u2212 frottements"],["Acc\xE9l\xE9ration",oe(e/n.k,2),"m/s\xB2","force r\xE9sultante \xF7 masse"],["Vitesse apr\xE8s 2 s",oe(e/n.k*2,2),"m/s","d\xE9part arr\xEAt\xE9"]]}},pente:{t:"Sur un plan inclin\xE9",c:[["k","Masse","kg",95,.1,5e3,1],["a","Angle de la pente","\xB0",5,0,60,1],["u","Coefficient de frottement","",.02,0,2,.01]],f:n=>{let e=n.k*gt,t=e*Math.sin(rn(n.a)),i=e*Math.cos(rn(n.a)),s=n.u*i;return[["Force qui tire vers le bas",oe(t),"N","P \xD7 sin(angle)"],["Force contre la pente",oe(i),"N","P \xD7 cos(angle)"],["Pente",oe(Math.tan(rn(n.a))*100,1),"%"],["Pour monter \xE0 vitesse constante",oe(t+s),"N"],["Acc\xE9l\xE9ration si on l\xE2che",oe(Math.max(0,(t-s)/n.k),2),"m/s\xB2"]]}},rotation:{t:"Moment pour acc\xE9l\xE9rer un segment",c:[oi(),Ju,["s","Segment",qo.map((n,e)=>[e,n[0]]),4],["q","Acc\xE9l\xE9ration angulaire","rad/s\xB2",40,-1e3,1e3,5],["a","Angle avec la verticale","\xB0",0,0,180,5]],f:n=>{let[,e,t,i,s]=qo[n.s],r=n.m*t,a=n.h*e/100,o=r*(s*a)**2,c=r*gt*i*a*Math.sin(rn(n.a));return[["Moment d\u2019inertie",oe(o,3),"kg\xB7m\xB2",`masse \xD7 (${oe(s,3)} \xD7 longueur)\xB2`],["Pour l\u2019acc\xE9l\xE9ration",oe(o*n.q,1),"N\xB7m","I \xD7 \u03B1"],["Pour porter le poids",oe(c,1),"N\xB7m"],["Moment total des muscles",oe(o*n.q+c,1),"N\xB7m"]]},n:"Segment seul, tournant autour de l\u2019articulation du haut, mouvement contre la pesanteur."},saut:{t:"Hauteur d\u2019un saut",c:[["t","Temps de vol","s",.5,.05,2,.01]],f:n=>[["Hauteur",oe(gt*n.t**2/8*100,1),"cm","g \xD7 t\xB2 \xF7 8"],["Vitesse au d\xE9collage",oe(gt*n.t/2,2),"m/s","g \xD7 t \xF7 2"]],n:"Valable si l\u2019on retombe dans la m\xEAme position qu\u2019au d\xE9collage."},reception:{t:"Amortir une r\xE9ception",c:[oi(),["h","Hauteur de chute","cm",30,0,500,5],["d","Distance d\u2019amortissement","cm",20,1,100,1]],f:n=>{let e=n.m*gt*(1+n.h/n.d);return[["Force moyenne du sol",oe(e),"N",`${oe(1+n.h/n.d,1)} \xD7 le poids`],["\xC9nergie \xE0 absorber",oe(n.m*gt*(n.h+n.d)/100),"J"],["Vitesse au contact",oe(Math.sqrt(2*gt*n.h/100),2),"m/s"]]},n:"Force moyenne : le pic r\xE9el est plus \xE9lev\xE9. Fl\xE9chir deux fois plus r\xE9duit nettement la force."},elan:{t:"Quantit\xE9 de mouvement et impulsion",c:[["k","Masse","kg",70,.01,1e4,1],["u","Vitesse avant","m/s",0,-100,100,.1],["w","Vitesse apr\xE8s","m/s",2.5,-100,100,.1],["t","Dur\xE9e de la pouss\xE9e","s",.3,.001,100,.05]],f:n=>{let e=n.k*(n.w-n.u);return[["Impulsion",oe(e),"N\xB7s","masse \xD7 changement de vitesse"],["Force moyenne r\xE9sultante",oe(e/n.t),"N","impulsion \xF7 dur\xE9e"],["\xC9nergie cin\xE9tique finale",oe(n.k*n.w**2/2),"J","\xBD \xD7 m \xD7 v\xB2"]]}},moment:{t:"Calculer un moment",c:[["F","Force","N",50,0,5e3,5],["L","Distance \xE0 l\u2019axe","cm",30,0,200,1],["a","Angle force\u2013segment","\xB0",90,0,180,5]],f:n=>[["Bras de levier",oe(n.L*Math.sin(rn(n.a)),1),"cm"],["Moment",oe(n.F*n.L/100*Math.sin(rn(n.a)),1),"N\xB7m"]]},vecteurs:{t:"Additionner deux forces",c:[["A","Force 1","N",300,0,5e3,10],["B","Force 2","N",300,0,5e3,10],["a","Angle entre elles","\xB0",60,0,180,5]],f:n=>{let e=n.A+n.B*Math.cos(rn(n.a)),t=n.B*Math.sin(rn(n.a));return[["R\xE9sultante",oe(Math.hypot(e,t)),"N"],["Direction",oe(Math.atan2(t,e)*180/Math.PI),"\xB0 depuis la force 1"]]},d:n=>{let e=n.A,t=n.B*Math.cos(rn(n.a)),i=n.B*Math.sin(rn(n.a)),s=[0,e,t,e+t],r=Math.max(...s)-Math.min(...s)||1,a=Math.min(210/r,100/(i||1)),o=30-Math.min(...s)*a,c=122,l=(h,u)=>`${(o+h*a).toFixed(1)} ${(c-u*a).toFixed(1)}`;return`<svg viewBox="0 0 270 135" role="img" aria-label="Addition des deux forces">${vn}<path class="fin tir" d="M${l(e,0)}L${l(e+t,i)}L${l(t,i)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(e,0)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(t,i)}"/><path class="ro" marker-end="url(#fro)" d="M${l(0,0)}L${l(e+t,i)}"/></svg>`}},segment:{t:"Poids d\u2019un segment",c:[oi(),["s","Segment",ip.map((n,e)=>[e,n[0]]),4],["L","Longueur du segment","cm",60,5,130,1],["a","Angle avec la verticale","\xB0",90,0,180,5]],f:n=>{let e=ip[n.s],t=n.m*e[1],i=n.L*e[2];return[["Masse",oe(t,1),"kg",`${oe(e[1]*100,2).replace(/,?0+$/,"")} % du corps`],["Centre de masse",oe(i,1),"cm depuis le haut"],["Moment \xE0 l\u2019articulation",oe(t*gt*i/100*Math.sin(rn(n.a)),1),"N\xB7m"]]},n:"Longueur \xE0 mesurer jusqu\u2019au poignet pour le membre sup\xE9rieur, jusqu\u2019\xE0 la cheville pour le membre inf\xE9rieur."},coude:{t:"Force du biceps",c:[oi(),["c","Charge dans la main","kg",5,0,80,.5],["L","Coude \u2192 main","cm",35,15,50,1],["b","Bras de levier du muscle","cm",4,1,8,.5]],f:n=>{let e=n.m*.022*gt,t=n.L*.49,i=n.c*gt,s=(e*t+i*n.L)/n.b;return[["Force du muscle",oe(s),"N",`comme soulever ${oe(s/gt)} kg`],["Force dans le coude",oe(s-e-i),"N"],["Rapport muscle / charge",n.c?oe(s/i,1):"\u2013","fois la charge"]]}},hanche:{t:"Force sur la hanche, un pied au sol",c:[oi(),["a","Bras de levier des abducteurs","cm",4,2,8,.5],["b","Hanche \u2192 verticale du poids","cm",11,0,20,.5],["c","Appui sur la canne, c\xF4t\xE9 oppos\xE9","kg",0,0,40,1]],f:n=>{let e=n.m*gt,t=e*.839,i=Math.min(n.c*gt,t*n.b/40),s=Math.max(0,(t*n.b-i*40)/n.a),r=rn(21),a=Math.hypot(t-i+s*Math.cos(r),s*Math.sin(r));return[["Force des abducteurs",oe(s),"N",`${oe(s/e,1)} \xD7 le poids`],["Force sur la hanche",oe(a),"N",`${oe(a/e,1)} \xD7 le poids`]]},n:"Canne suppos\xE9e \xE0 40 cm de la hanche d\u2019appui. Muscles inclin\xE9s de 21\xB0. Personne immobile : en marchant, la force est plus \xE9lev\xE9e."},dos:{t:"Charge sur le bas du dos",c:[oi(),["i","Inclinaison du tronc","\xB0",45,0,90,5],["c","Charge port\xE9e","kg",10,0,60,1],["d","Charge \u2192 bas du dos (horizontal)","cm",45,5,90,5]],f:n=>{let e=n.m*.536*gt,t=28*Math.sin(rn(n.i)),i=n.c*gt,s=(e*t+i*n.d)/5,r=s+(e+i)*Math.cos(rn(n.i));return[["Force des muscles du dos",oe(s),"N"],["Compression du disque, environ",oe(r),"N",`${oe(r/(n.m*gt),1)} \xD7 le poids`],["M\xEAme charge \xE0 20 cm",oe((e*t+i*20)/5+(e+i)*Math.cos(rn(n.i))),"N"]]},n:"Hypoth\xE8ses : haut du corps = 53,6 % du poids, son centre \xE0 28 cm de L5-S1, muscles \xE0 5 cm du disque. La pression abdominale et l\u2019\xE9lan ne sont pas compt\xE9s."},marche:{t:"Analyser une marche",c:[["d","Distance","m",10,1,1e3,1],["t","Temps","s",8,.5,3600,.5],["p","Nombre de pas","",15,1,5e3,1]],f:n=>{let e=n.d/n.t;return[["Vitesse",oe(e,2),"m/s",`${zt(e*3.6,1)} km/h`],["Cadence",oe(n.p/n.t*60),"pas/min"],["Longueur du pas",oe(n.d/n.p*100),"cm"],["Enjamb\xE9e",oe(n.d/n.p*200),"cm"]]},n:"Mesurer apr\xE8s quelques pas de lancement, sans compter le d\xE9marrage ni le freinage."},escalier:{t:"Monter un escalier",c:[oi(),["h","Hauteur mont\xE9e","m",3,.1,500,.1],["t","Temps","s",12,1,7200,1]],f:n=>[["Travail",oe(n.m*gt*n.h),"J"],["Puissance",oe(n.m*gt*n.h/n.t),"W",`${oe(n.m*gt*n.h/n.t/n.m,1)} W/kg`]]},pression:{t:"Pression sous un appui",c:[["F","Poids support\xE9","kg",35,0,300,1],["S","Surface d\u2019appui","cm\xB2",100,1,3e3,5]],f:n=>{let e=n.F*gt/(n.S/1e4);return[["Pression",oe(e/1e3,1),"kPa"],["Soit",oe(e/133.322),"mmHg"]]},n:"M\xEAme poids, surface deux fois plus grande : pression divis\xE9e par deux. C\u2019est le principe des semelles et des matelas anti-escarres."},imc:{t:"Indice de masse corporelle",c:[oi(),["h","Taille","cm",172,100,230,1]],f:n=>{let e=n.m/(n.h/100)**2;return[["IMC",oe(e,1),"kg/m\xB2",e<18.5?"sous 18,5 : insuffisance pond\xE9rale":e<25?"18,5 \xE0 24,9 : intervalle de r\xE9f\xE9rence":e<30?"25 \xE0 29,9 : surpoids":"30 ou plus : ob\xE9sit\xE9"]]},n:"Adultes de 18 \xE0 65 ans. L\u2019IMC ne distingue pas muscle et graisse, et ne dit rien \xE0 lui seul de la sant\xE9 d\u2019une personne."},fc:{t:"Fr\xE9quence cardiaque d\u2019entra\xEEnement",c:[["a","\xC2ge","ans",40,18,100,1],["r","FC de repos","/min",65,35,120,1],["i","Intensit\xE9 (r\xE9serve)","%",60,20,95,5]],f:n=>{let e=208-.7*n.a;return[["FC maximale estim\xE9e",oe(e),"/min"],["FC cible (Karvonen)",oe(n.r+(e-n.r)*n.i/100),"/min",n.i<40?"effort l\xE9ger":n.i<60?"effort mod\xE9r\xE9":n.i<90?"effort intense":"effort proche du maximum"]]},n:"Karvonen : FC repos + intensit\xE9 \xD7 (FC max \u2212 FC repos). Chez un patient cardiaque, la cible vient de l\u2019\xE9preuve d\u2019effort."},borg:{t:"\xC9chelle de Borg CR10",c:[["b","Ressenti",[[0,"0"],[.5,"0,5"],...[1,2,3,4,5,6,7,8,9,10].map(n=>[n,String(n)])],3]],f:n=>[[{0:"Rien",.5:"\xC0 peine perceptible",1:"Tr\xE8s l\xE9ger",2:"L\xE9ger",3:"Mod\xE9r\xE9",4:"Assez fort",5:"Fort",6:"Fort",7:"Tr\xE8s fort",8:"Tr\xE8s fort",9:"Presque maximal",10:"Maximal"}[n.b],String(n.b).replace(".",","),"sur 10",n.b>=3&&n.b<=5?"zone souvent vis\xE9e en endurance":""]]},tm6:{t:"Test de marche de 6 minutes",c:[["s","Sexe",[[0,"Femme"],[1,"Homme"]],0],["a","\xC2ge","ans",65,18,100,1],["h","Taille","cm",165,120,220,1],["m","Poids","kg",68,30,200,1],["d","Distance mesur\xE9e","m",420,0,1e3,5]],f:n=>{let e=n.s?7.57*n.h-5.02*n.a-1.76*n.m-309:2.11*n.h-2.29*n.m-5.78*n.a+667,t=218+5.14*n.h-5.32*n.a-1.8*n.m+51.31*n.s;return[["Enright 1998",oe(e),"m",`mesur\xE9 : ${oe(n.d/e*100)} %`],["Troosters 1999",oe(t),"m",`mesur\xE9 : ${oe(n.d/t*100)} %`]]},n:"Les deux \xE9quations donnent des valeurs diff\xE9rentes : garder toujours la m\xEAme pour suivre un patient."},rm:{t:"Charge maximale estim\xE9e (Epley)",c:[["c","Charge soulev\xE9e","kg",40,1,400,1],["r","R\xE9p\xE9titions","",8,1,15,1],["p","Travailler \xE0","%",70,20,100,5]],f:n=>{let e=n.r<=1?n.c:n.c*(1+n.r/30);return[["1 RM estim\xE9e",oe(e,1),"kg"],[`Charge \xE0 ${oe(n.p)} %`,oe(e*n.p/100,1),"kg"]]}},glasgow:{t:"Score de Glasgow",c:[["y","Ouverture des yeux",[[4,"4 \xB7 spontan\xE9e"],[3,"3 \xB7 \xE0 la voix"],[2,"2 \xB7 \xE0 la douleur"],[1,"1 \xB7 aucune"]],4],["v","R\xE9ponse verbale",[[5,"5 \xB7 orient\xE9e"],[4,"4 \xB7 confuse"],[3,"3 \xB7 mots inadapt\xE9s"],[2,"2 \xB7 sons"],[1,"1 \xB7 aucune"]],5],["m","R\xE9ponse motrice",[[6,"6 \xB7 ob\xE9it"],[5,"5 \xB7 localise la douleur"],[4,"4 \xB7 retrait"],[3,"3 \xB7 flexion anormale"],[2,"2 \xB7 extension"],[1,"1 \xB7 aucune"]],6]],f:n=>{let e=n.y+n.v+n.m;return[["Score",String(e),"sur 15",e<=8?"8 ou moins : coma, urgence vitale":e<15?"conscience alt\xE9r\xE9e : alerter":"conscience normale"]]}},test:{t:"Valeur d\u2019un test",c:[["a","Malades, test positif","",80,0,1e5,1],["b","Non malades, test positif","",30,0,1e5,1],["c","Malades, test n\xE9gatif","",20,0,1e5,1],["d","Non malades, test n\xE9gatif","",170,0,1e5,1]],f:n=>{let{a:e,b:t,c:i,d:s}=n,r=e/(e+i),a=s/(t+s),o=c=>oe(c*100,1);return[["Sensibilit\xE9",o(r),"%","malades bien d\xE9tect\xE9s"],["Sp\xE9cificit\xE9",o(a),"%","non malades bien \xE9cart\xE9s"],["Valeur pr\xE9dictive positive",o(e/(e+t)),"%","malade si le test est positif"],["Valeur pr\xE9dictive n\xE9gative",o(s/(i+s)),"%","non malade si le test est n\xE9gatif"],["Rapport de vraisemblance +",oe(r/(1-a),1),"","utile au-dessus de 5, tr\xE8s utile au-dessus de 10"],["Pr\xE9valence",o((e+i)/(e+t+i+s)),"%"]]}},risque:{t:"Comparer deux groupes",c:[["a","\xC9v\xE9nements, groupe trait\xE9","",12,0,1e6,1],["A","Personnes, groupe trait\xE9","",100,1,1e6,1],["b","\xC9v\xE9nements, groupe t\xE9moin","",24,0,1e6,1],["B","Personnes, groupe t\xE9moin","",100,1,1e6,1]],f:n=>{if(n.a>n.A||n.b>n.B)return[["\xC0 corriger","\u2013","","il y a plus d\u2019\xE9v\xE9nements que de personnes"]];let e=n.a/n.A,t=n.b/n.B,i=t-e;return[["Risque trait\xE9 / t\xE9moin",`${oe(e*100,1)} / ${oe(t*100,1)}`,"%"],["Risque relatif",oe(e/t,2),""],["Odds ratio",oe(n.a*(n.B-n.b)/(n.b*(n.A-n.a)),2),""],["Diff\xE9rence de risque",oe(Math.abs(i)*100,1),"points",i>0?"en faveur du traitement":i<0?"en d\xE9faveur du traitement":"aucune diff\xE9rence"],...i?[[i>0?"Personnes \xE0 traiter pour \xE9viter 1 cas":"Personnes trait\xE9es pour 1 cas de plus",oe(Math.ceil(+(1/Math.abs(i)).toFixed(6))),""]]:[]]}}};function sp(n){let e=Nr[n];return!e||n==="metronome"?"":`<form class="calc" data-calc="${n}" novalidate><b class="ct">${e.t}</b><div class="chs">${e.c.map(([t,i,s,r,a,o,c])=>Array.isArray(s)?`<label class="ch"><span>${i}</span><select name="${t}">${s.map(([l,h])=>`<option value="${l}"${l===r?" selected":""}>${ee(h)}</option>`).join("")}</select></label>`:`<label class="ch"><span>${i}</span><span class="nb"><input name="${t}" type="text" inputmode="${a<0?"text":"decimal"}" autocomplete="off" value="${String(r).replace(".",",")}" data-min="${a}" data-max="${o}" aria-label="${i}${s?", en "+s:""}">${s?`<i>${s}</i>`:""}</span></label>`).join("")}</div><div class="rs" aria-live="polite"></div>${e.n?`<p class="gd petit">${e.n}</p>`:""}</form>`}function Zu(n){let e=Nr[n.dataset.calc],t={},i=null;for(let[s,r,a,,o,c]of e.c){let l=n.elements[s];if(Array.isArray(a)){t[s]=+l.value;continue}let h=l.value.trim().replace(/\s/g,"").replace(",",".").replace("\u2212","-"),u=h===""?NaN:+h,d=isFinite(u)&&u>=o&&u<=c;l.toggleAttribute("aria-invalid",!d),d||(i||=`${r} : entre ${oe(o,o%1?2:0)} et ${oe(c)}${a?" "+a:""}`),t[s]=u}n.querySelector(".rs").innerHTML=i?`<p class="av">${i}</p>`:`<dl>${e.f(t).map(([s,r,a,o])=>`<div><dt>${s}</dt><dd><b>${r}</b> ${a||""}${o?`<small>${o}</small>`:""}</dd></div>`).join("")}</dl>${e.d?e.d(t):""}`}var Fr={};$s(Fr,{MATIERES:()=>Qi,accueil:()=>li,actif:()=>bn,appliquer:()=>Us,demarrer:()=>nh,epingle:()=>_a,epingler:()=>th,matieres:()=>ba,ouvrirPage:()=>Jo,pages:()=>Ko,region:()=>Zi,zones:()=>xa});var Qi=[["mus","Muscles","Anatomie"],["os","Os","Anatomie"],["lig","Ligaments","Anatomie"],["ner","Nerfs","Anatomie"],["vas","Vaisseaux","Anatomie"],["vis","Organes","Anatomie"],["trau","Traumatologie","Cours"],["neuro","Neurologie","Cours"],["bio","Biom\xE9canique","Cours"],["sp","Sant\xE9 publique","Cours"],["urg","Urgences","Cours"],["calc","Calculs et \xE9chelles","Cours"]],T1=["trau","neuro","bio","sp","urg","calc"],A1=["mus","os","lig","ner","vas","vis"],rp=[["Traumato du membre inf\xE9rieur",["os","lig","trau"],["bassin","cuisse","jambe","pied"]],["Traumato du membre sup\xE9rieur",["os","lig","trau"],["epaule","bras","avantbras","main"]],["Anatomie de l\u2019\xE9paule",["mus","os","lig","ner"],["epaule"]],["Anatomie du genou et de la jambe",["mus","os","lig","ner"],["cuisse","jambe"]],["Rachis",["mus","os","lig","trau"],["cou","tronc","bassin"]],["Neurologie",["ner","neuro"],[]]],C1={mus:["musS","musP"],os:["os"],lig:["lig"],ner:["ner"],vas:["art","vei","coe"],vis:["vis","coe"],trau:["os","lig"],neuro:["enc","ner"]},R1={l:[],a:null,epi:[],tx:0,dem:"3d",off:[],rap:[]},Xe={...R1,...ct.lire("perso",{})},Pt=null,Ji=()=>ct.ecrire("perso",Xe),bn=()=>Xe.l.find(n=>n.id===Xe.a)||null,ba=()=>bn()?.m||[],xa=()=>bn()?.z||[],_a=n=>Xe.epi.includes(n);function th(n){let e=!_a(n);return Xe.epi=e?[...Xe.epi,n]:Xe.epi.filter(t=>t!==n),Ji(),Tt(e?"Page gard\xE9e dans Mon cours":"Page retir\xE9e de Mon cours"),e}function Zi(){yt.length=12;let n=bn();n?.z.length?yt[12]=[n.n,[...n.z]]:P.region>11&&(P.region=0);let e=G("#regionT");e&&(e.textContent=yt[P.region]?.[0]||yt[0][0])}function Ko(n=bn()){if(!n)return[];let e=(un.etat().liste||[]).filter(t=>n.m.includes(t.o)&&(!n.z.length||!t.z||t.z.some(i=>n.z.includes(i)))).map(t=>({id:t.id,t:t.t,g:t.g,o:t.o,e:t.e,z:t.z,rx:t.b.find(i=>i[0]==="r")?.slice(1)}));return n.m.includes("neuro")?[...e,...Is.liste().filter(t=>t.e?.length).map(t=>({id:"n:"+t.id,t:t.t,g:t.g,o:"neuro",e:t.e}))]:e}var Jo=n=>{_t("panneau"),document.dispatchEvent(new CustomEvent("ka:outils")),n.startsWith("n:")?Is.ouvrirPage(n.slice(2)):un.ouvrirPage(n)},P1=n=>Math.round((new Date(n+"T12:00")-new Date().setHours(12,0,0,0))/864e5),Xo=n=>yt.find((e,t)=>t&&t<12&&e[1][0]===n)?.[0]||n,L1=n=>[n.m.map(e=>Qi.find(t=>t[0]===e)?.[1]).filter(Boolean).join(", "),n.z.length?n.z.map(Xo).join(", "):"tout le corps"].join(" \xB7 "),Yo=(n,e,t="")=>`<div class="tete">${e?`<button class="rond" data-k="${e}" aria-label="Revenir">${fe("retour")}</button>`:""}<div><h2>${n}</h2></div>${t}<button class="rond" data-a="ferme" aria-label="Fermer">${fe("x")}</button></div>`,ci=(n,e,t,i)=>`<button class="mode" ${n}>${e?`<span class="pic">${fe(e)}</span>`:""}<div><b>${ee(t)}</b>${i?`<small>${ee(i)}</small>`:""}</div>${fe("suiv")}</button>`;async function li(){Pt=null,await un.pretRecherche();let n=bn(),e=`<h3>Affichage</h3><div class="modes">${ci('data-k="reglages"',"regler","R\xE9gler l\u2019affichage","Onglets, boutons, taille du texte, th\xE8me, d\xE9marrage")}</div>`,t=Xe.epi.map(l=>un.etat().liste?.find(h=>h.id===l)).filter(Boolean),i=t.length?`<h3>Pages gard\xE9es</h3><div class="modes">${t.map(l=>ci(`data-pg="${l.id}"`,l.o,l.t)).join("")}</div>`:"";if(!n)return nt("panneau",`${Yo("Mon cours")}<div class="corps"><p>Choisis ce que tu r\xE9vises en ce moment. L\u2019appli met en avant ces mati\xE8res et ces parties du corps.</p><div class="modes" style="margin-top:12px"><button class="btn pr large" data-k="nouveau">Cr\xE9er mon cours</button></div>${Xe.l.length?`<h3>Mes cours</h3><div class="modes">${Xe.l.map(l=>ci(`data-cc="${l.id}"`,"",l.n,L1(l))).join("")}</div>`:""}<h3>Exemples</h3><div class="modes">${rp.map(([l,h,u],d)=>ci(`data-mo="${d}"`,"",l,[h.map(p=>Qi.find(m=>m[0]===p)[1]).join(", "),u.map(Xo).join(", ")].filter(Boolean).join(" \xB7 "))).join("")}</div>${i}${e}</div>`,.82);let s=ih(),r=Ko(n),a=n.d?P1(n.d):null,o=n.m.filter(l=>A1.includes(l)),c=T1.filter(l=>n.m.includes(l));nt("panneau",`${Yo(ee(n.n),"",`<button class="rond" data-k="modifier" aria-label="Modifier ce cours">${fe("regler")}</button>`)}<div class="corps">
   ${Xe.l.length?`<div class="puces defile">${Xe.l.map(l=>`<button data-cc="${l.id}" class="${l.id===n.id?"on":""}">${ee(l.n)}</button>`).join("")}<button data-k="nouveau">${fe("plus")} Nouveau</button></div>`:""}
   ${a!=null&&a>=0?`<p class="exam">${fe("date")}${a===0?"Examen aujourd\u2019hui":a===1?"Examen demain":`Examen dans ${a} jours`}</p>`:""}
   <div class="bilan"><div><b>${s.rev}</b><span>\xE0 revoir aujourd\u2019hui</span></div><div><b>${s.neuf}</b><span>nouvelles</span></div><div><b>${s.su}<small style="font-size:15px;font-weight:500"> / ${s.tot}</small></b><span>acquises</span></div></div>
   <div class="modes" style="margin-top:14px">${s.tot?ci('data-k="reviser"',"fiches","R\xE9viser ce cours",`${s.tot} fiche${s.tot>1?"s":""}, les plus urgentes d\u2019abord`):""}${ci('data-k="3d"',"vue","Voir en 3D",n.z.length?n.z.map(Xo).join(", "):"Tout le corps")}${o.length?ci('data-k="planches"',"planche","Planches et tableaux",n.z.length?Xo(n.z[0]):"Toutes les parties"):""}${n.m.includes("trau")?ci('data-k="radio"',"trau","Reconna\xEEtre la radio","Une image, quatre r\xE9ponses"):""}</div>
   ${c.map(l=>{let h=r.filter(p=>p.o===l),u=[...new Set(h.map(p=>p.g))];if(!h.length)return"";let d=n.z.length&&l==="trau"?[...h.filter(p=>p.z),...h.filter(p=>!p.z)]:h;return`<details class="bl" ${c.length<3?"open":""}><summary>${fe(l)}<b>${Qi.find(p=>p[0]===l)[1]}</b><span>${h.length} page${h.length>1?"s":""}</span></summary>${l==="trau"?`<div class="modes">${d.map(p=>ci(`data-pg="${p.id}"`,"",p.t)).join("")}</div>`:u.map(p=>`<p class="gd petit sg">${ee(p)}</p><div class="modes">${h.filter(m=>m.g===p).map(m=>ci(`data-pg="${m.id}"`,"",m.t)).join("")}</div>`).join("")}</details>`}).join("")}
   ${i}${e}</div>`,.82)}function Qu(){let n=(e,t,i)=>e.map(([s,r])=>`<button type="button" data-${t}="${s}" class="${i.includes(s)?"on":""}" aria-pressed="${i.includes(s)}">${r}</button>`).join("");nt("panneau",`${Yo(Pt.id?"Modifier ce cours":"Nouveau cours","accueil")}<div class="corps"><label class="ch"><span>Nom du cours</span><input id="cN" maxlength="40" placeholder="Ex. : partiel de traumato" value="${ee(Pt.n)}"></label>
   <h3>Mati\xE8res de cours</h3><div class="puces">${n(Qi.filter(e=>e[2]==="Cours"),"mt",Pt.m)}</div>
   <h3>Anatomie</h3><div class="puces">${n(Qi.filter(e=>e[2]==="Anatomie"),"mt",Pt.m)}</div>
   <h3>Parties du corps</h3><p class="gd petit" style="margin:-4px 0 8px">Aucune choisie : tout le corps.</p><div class="puces">${n(yt.slice(1,12).map(e=>[e[1][0],e[0]]),"zo",Pt.z)}</div>
   <label class="ch"><span>Date de l\u2019examen (facultatif)</span><input id="cD" type="date" value="${ee(Pt.d||"")}"></label>${Pt.id?'<button class="btn large suppr" data-k="supprimer">Supprimer ce cours</button>':""}</div><div class="pied"><button class="btn" data-k="accueil">Annuler</button><button class="btn pr" data-k="garder">Enregistrer</button></div>`,.86)}var I1=()=>{Pt&&G("#cN")&&(Pt.n=G("#cN").value,Pt.d=G("#cD").value)},D1=[["couches","Couches"],["planches","Planches"],["reviser","R\xE9viser"],["outils","Outils"]];function eh(){let n=(i,s,r,a)=>`<label class="bascule"><span>${r}</span><input type="checkbox" data-rg="${i}" value="${s}" ${a?"checked":""}></label>`,e=(i,s,r)=>`<div class="seg">${s.map(([a,o])=>`<button data-sg="${i}" data-sv="${a}" class="${String(r)===String(a)?"on":""}">${o}</button>`).join("")}</div>`,t=[...document.querySelectorAll("#rapide button")].map(i=>i.textContent.trim());nt("panneau",`${Yo("Affichage","accueil")}<div class="corps"><h3>Taille du texte</h3>${e("tx",[[0,"Normal"],[1,"Grand"],[2,"Tr\xE8s grand"]],Xe.tx)}<h3>Th\xE8me</h3>${e("th",[["auto","Appareil"],["clair","Clair"],["sombre","Sombre"]],ct.lire("theme",null)||"auto")}<h3>Au lancement</h3>${e("dem",[["3d","Mod\xE8le 3D"],["cours","Mon cours"]],Xe.dem)}
   <h3>Onglets affich\xE9s</h3>${D1.map(([i,s])=>n("off",i,s,!Xe.off.includes(i))).join("")}<h3>Boutons rapides sur le mod\xE8le</h3>${t.map(i=>n("rap",ee(i),ee(i),!Xe.rap.includes(i))).join("")}<button class="btn large" data-k="defaut" style="margin-top:16px">Remettre l\u2019affichage d\u2019origine</button></div>`,.82)}function Us(){document.documentElement.dataset.tx=Xe.tx,document.querySelectorAll("#onglets button").forEach(n=>n.hidden=Xe.off.includes(n.dataset.v)),document.querySelectorAll("#rapide button").forEach(n=>n.hidden=Xe.rap.includes(n.textContent.trim())),Zi()}var nh=()=>{Us(),Xe.dem==="cours"&&Li("cours")};function U1(){let n=bn();if(!n)return;Bt();let e=new Set(["os",...n.m.flatMap(t=>C1[t]||[])]);for(let t in P.couches)P.couches[t]=e.has(t)?2:0;(!n.z.length||n.z.includes("tete"))&&(P.couches.enc=2),P.isole=null,P.retire.clear(),Zi(),_t("panneau"),Dt(Ns()).then(ze).catch(()=>{}),Fs(n.z.length?12:0)}G("#panneau").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset;if(e){if(t.cc)return Xe.a=t.cc,Ji(),Zi(),ze(),li();if(t.pg)return Jo(t.pg);if(t.mo){let[i,s,r]=rp[+t.mo];return Pt={id:null,n:i,m:[...s],z:[...r],d:""},Qu()}if(t.mt||t.zo){let i=t.mt?Pt.m:Pt.z,s=t.mt||t.zo,r=i.indexOf(s);r<0?i.push(s):i.splice(r,1),e.classList.toggle("on",r<0),e.setAttribute("aria-pressed",r<0);return}if(t.sg){t.sg==="th"?t.sv==="auto"?(va(matchMedia("(prefers-color-scheme: dark)").matches?"sombre":"clair"),ct.ecrire("theme",null)):va(t.sv):(Xe[t.sg]=t.sg==="tx"?+t.sv:t.sv,Ji(),Us());let i=G("#panneau .corps").scrollTop;eh(),G("#panneau .corps").scrollTop=i;return}switch(t.k){case"accueil":return li();case"nouveau":return Pt={id:null,n:"",m:[],z:[],d:""},Qu();case"modifier":return Pt=structuredClone(bn()),Qu();case"garder":{if(I1(),!Pt.m.length)return Tt("Choisis au moins une mati\xE8re.");let i={id:Pt.id||"c"+Date.now().toString(36),n:Pt.n.trim()||Qi.filter(r=>Pt.m.includes(r[0])).slice(0,2).map(r=>r[1]).join(" et "),m:Qi.map(r=>r[0]).filter(r=>Pt.m.includes(r)),z:yt.slice(1,12).map(r=>r[1][0]).filter(r=>Pt.z.includes(r)),d:Pt.d||""},s=Xe.l.findIndex(r=>r.id===i.id);return s<0?Xe.l.push(i):Xe.l[s]=i,Xe.a=i.id,Ji(),Zi(),ze(),li()}case"supprimer":{let i=Xe.l.find(a=>a.id===Pt.id),s=Xe.l.indexOf(i),r=Xe.a;return Xe.l=Xe.l.filter(a=>a!==i),Xe.a=Xe.l[0]?.id||null,Ji(),Zi(),ze(),li(),Tt("Cours supprim\xE9",["Annuler",()=>{Xe.l.splice(s,0,i),Xe.a=r,Ji(),Zi(),ze(),li()}])}case"reviser":return sh();case"3d":return U1();case"planches":return Zi(),bn().z.length?P.region=12:P.region=0,ze(),_t("panneau"),Li("planches");case"radio":return _t("panneau"),document.dispatchEvent(new CustomEvent("ka:outils")),un.quizRadio();case"reglages":return eh();case"defaut":return Object.assign(Xe,{tx:0,dem:"3d",off:[],rap:[]}),Ji(),Us(),eh()}}});G("#panneau").addEventListener("change",n=>{let e=n.target.dataset.rg;e&&(Xe[e]=n.target.checked?Xe[e].filter(t=>t!==n.target.value):[...Xe[e],n.target.value],Ji(),Us())});var ec={trau:["Traumatologie","Fractures, radios, op\xE9rations, r\xE9\xE9ducation"],bio:["Biom\xE9canique","Forces, leviers, marche : comprendre et calculer"],sp:["Sant\xE9 publique","Vaccins, hygi\xE8ne, maladies, pr\xE9vention"],urg:["Urgences et signes d\u2019alerte","Quoi faire, quand adresser"],calc:["Calculs et \xE9chelles","Effort, force, conscience, suivi"]},Ii=null,ah=()=>Ii?Promise.resolve(Ii):gn("radios.json").then(n=>Ii=n).catch(()=>Ii={}),ui=null,oh=null,es=0,Or=null,Sa=()=>ui?Promise.resolve(ui):gn("outils.json").then(n=>ui=n),ch=Object.entries(ec).map(([n,[e,t]])=>[n,n,e,t,()=>lh(n)]),kr=()=>{cancelAnimationFrame(es),es=0,Or&&(clearInterval(Or.i),Or.c.close().catch(()=>{}),Or=null)};async function lh(n){kr(),oh=null,await Sa();let e=ui.filter(t=>t.o===n);nt("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${fe("retour")}</button><div><h2>${ec[n][0]}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div>
   <div class="corps"><div class="outil">${tc()}${n==="trau"?`<div class="modes"><button class="mode" data-rxq="1"><span class="pic">${fe("trau")}</span><div><b>Reconna\xEEtre la radio</b><small>Une image, quatre r\xE9ponses</small></div>${fe("suiv")}</button></div>`:""}${[...new Set(e.map(t=>t.g))].map(t=>`<h3>${ee(t)}</h3><div class="modes grille">${e.filter(i=>i.g===t).map(i=>`<button class="mode" data-oq="${i.id}"><div><b>${ee(i.t)}</b></div>${i.b.some(s=>s[0]==="c")?`<span class="pc" title="Avec calcul">${fe("calc")}</span>`:""}${fe("suiv")}</button>`).join("")}</div>`).join("")}
   <p class="gd petit pied-o">Rep\xE8res de cours pour r\xE9viser. Ne remplace ni un enseignant, ni un avis m\xE9dical.${n==="urg"?" Urgence r\xE9elle : 15 ou 112.":""}</p></div></div>`,.86)}var N1=n=>{let[e,...t]=n;return`<div class="tcv"><table class="tc c${e.length}"><thead><tr>${e.map(i=>`<th scope="col">${ee(i)}</th>`).join("")}</tr></thead><tbody>${t.map(i=>`<tr>${i.map((s,r)=>r?`<td${s?"":' class="vide"'} data-l="${ee(e[r])}">${ee(s)||"\u2013"}</td>`:`<th scope="row">${ee(s)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`},uh=([n,e,,t,i,s])=>`<button type="button" class="rx1" data-rx="1" aria-label="Agrandir : ${ee(n)}, ${ee(e)}"><img src="data:image/webp;base64,${s}" width="${t}" height="${i}" alt="${ee(n)}, ${ee(e)}" draggable="false"><span>${ee(e)}</span></button>`,F1=(n,e)=>{let t=new Map;for(let i of Ii?.[n]||[])if(!e||ap(i[0]).includes(ap(e))){let s=i[2]+i[0];t.has(s)||t.set(s,[]),t.get(s).push(i)}return`<div class="rxs">${[...t.values()].map(i=>`<figure class="rx ${i[0][2]}"><figcaption><i>${i[0][2]==="avant"?"Fracture":"Apr\xE8s l\u2019op\xE9ration"}</i><b>${ee(i[0][0])}</b></figcaption><div class="rxi">${i.map(uh).join("")}</div><p>${ee(i[0][6])}</p></figure>`).join("")}</div><p class="gd petit rxn">Images simul\xE9es \xE0 partir des os du mod\xE8le 3D, c\xF4t\xE9 droit. Ce ne sont pas des clich\xE9s de patients.</p>`},O1=async n=>(await ah(),`<div class="rxs"><div class="rx avant"><div class="rxi">${(Ii[n]||[]).filter(e=>e[2]==="avant").slice(0,2).map(uh).join("")}</div></div></div>`),ap=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),k1=([n,e,t,i])=>n==="r"?F1(e,t):n==="x"?`<details class="exo"><summary><b>${ee(e)}</b><span>${ee(t)}</span></summary><ol>${i.map(s=>`<li>${ee(s)}</li>`).join("")}</ol></details>`:n==="h"?`<h3>${ee(e)}</h3>`:n==="l"?`<ul class="pts">${e.map(s=>`<li>${ee(s)}</li>`).join("")}</ul>`:n==="t"?N1(e):n==="f"?`<div class="formule"><b>${ee(e)}</b>${t?`<span>${ee(t)}</span>`:""}</div>`:n==="d"?`<div class="dess">${np[e]()}</div>`:e==="metronome"?`<button type="button" class="btn large" data-met="1">${fe("coeur")}<span>Donner le rythme, 110 par minute</span></button>`:sp(e);async function Qo(n,e){kr(),await Sa();let t=ui.find(l=>l.id===n);if(!t)return;t.b.some(l=>l[0]==="r")&&await ah(),oh=t;let i=ui.filter(l=>l.o===t.o),s=i.indexOf(t),r=i[s-1],a=i[s+1];nt("grand",`<div class="tete mince"><button class="rond" data-ot="${t.o}" aria-label="Revenir \xE0 ${ee(ec[t.o][0])}">${fe("retour")}</button><div><h2>${ee(t.t)}</h2></div><button class="rond etoile ${_a(t.id)?"on":""}" data-epi="${t.id}" aria-pressed="${_a(t.id)}" aria-label="Garder dans Mon cours">${fe("etoile")}</button><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div>
   <div class="corps"><article class="outil">${t.al?`<div class="alerte"><b>\xC0 faire</b><p>${ee(t.al)}</p></div>`:""}<ul class="cle">${t.e.map(l=>`<li>${ee(l)}</li>`).join("")}</ul>${t.b.map(k1).join("")}
   ${t.s.length?`<h3>Sources</h3><ul class="src">${t.s.map(([l,h])=>`<li><a href="${ee(h)}" target="_blank" rel="noopener noreferrer">${ee(l)}</a></li>`).join("")}</ul><p class="gd petit">Consult\xE9es en d\xE9cembre 2026.</p>`:'<p class="gd petit">Notions classiques de cours, sans source en ligne associ\xE9e. \xC0 comparer avec tes cours.</p>'}
   <div class="suite">${r?`<button class="btn" data-oq="${r.id}">${fe("retour")}${ee(r.t)}</button>`:""}${a?`<button class="btn" data-oq="${a.id}">${ee(a.t)}${fe("suiv")}</button>`:""}</div></article></div>`,.9);let o=G("#grand .corps");o&&(o.scrollTop=0),document.querySelectorAll("#grand form.calc").forEach(l=>{Zu(l),l.oninput=()=>Zu(l),l.onsubmit=h=>h.preventDefault()}),e&&G(`#grand form[data-calc="${e}"]`)?.scrollIntoView({block:"start"});let c=G("#grand .marche");if(c){let l=c.querySelector("input"),h=u=>{let d=tp(u);c.querySelector("svg").innerHTML=d.svg,c.querySelector(".mtx").innerHTML=d.txt,l.style.setProperty("--p",u)};l.oninput=()=>{cp(c),h(+l.value)},c._pas=h,h(0)}}var cp=n=>{cancelAnimationFrame(es),es=0,n.querySelector("[data-mar]").textContent="Lancer la marche"};function z1(n){if(es)return cp(n);n.querySelector("[data-mar]").textContent="Arr\xEAter";let e=n.querySelector("input"),t=+e.value%100,i=performance.now(),s=r=>{if(!n.isConnected||!n.offsetParent){es=0;return}t=(t+Math.max(0,r-i)/26)%100,i=r,e.value=t,n._pas(t),es=requestAnimationFrame(s)};es=requestAnimationFrame(s)}function B1(n){let e=n.querySelector("span");if(Or){kr(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let i=new t,s=()=>{if(!n.isConnected||!n.offsetParent||document.hidden){kr(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let r=i.createOscillator(),a=i.createGain();r.frequency.value=880,a.gain.setValueAtTime(.25,i.currentTime),a.gain.exponentialRampToValueAtTime(.001,i.currentTime+.09),r.connect(a).connect(i.destination),r.start(),r.stop(i.currentTime+.1)};i.resume?.(),Or={c:i,i:setInterval(s,6e4/110)},s(),n.classList.add("bat"),e.textContent="Arr\xEAter le rythme"}var Ht=null,Ma=n=>ui.find(e=>e.o==="trau"&&e.b.some(t=>t[0]==="r"&&t[1]===n&&!t[2]));async function rh(n){kr(),await Sa(),await ah();let e=Object.keys(Ii).filter(o=>Ma(o)),t=o=>o.map(c=>[Math.random(),c]).sort((c,l)=>c[0]-l[0]).map(c=>c[1]);(!n||!Ht||Ht.n>=Ht.l.length)&&(Ht={l:t(e).slice(0,10),n:0,ok:0});let i=Ht.l[Ht.n],s=Ma(i),r=s.z?.[0],a=t(e.filter(o=>o!==i)).sort((o,c)=>(Ma(c).z?.includes(r)?1:0)-(Ma(o).z?.includes(r)?1:0)).slice(0,3);Ht.o=t([i,...a]),Ht.k=i,Ht.f=0,lp()}function lp(){let{k:n,o:e,n:t,l:i,f:s,r,ok:a}=Ht,o=Ii[n].filter(l=>l[2]==="avant"),c=l=>Ii[l][0][0];nt("grand",`<div class="tete mince"><button class="rond" data-ot="trau" aria-label="Revenir \xE0 la traumatologie">${fe("retour")}</button><div><p class="gd">Radio ${t+1} sur ${i.length} \xB7 ${a} juste${a>1?"s":""}</p></div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div>
   <div class="corps"><div class="outil"><div class="rxs"><div class="rx avant"><div class="rxi">${o.map(uh).join("")}</div></div></div><p class="quest">Quelle est cette fracture ?</p><div class="choix">${e.map(l=>`<button data-rxr="${l}" ${s?"disabled":""} class="${s?l===n?"ok":l===r?"ko":"":""}">${ee(c(l))}</button>`).join("")}</div>${s?`<p class="rxe">${ee(o[0][6])}</p>`:""}</div></div>${s?`<div class="pied"><button class="btn" data-oq="${Ma(n).id}">Lire la page</button><button class="btn pr" data-rxs="1">${t+1<i.length?"Suivante":"Voir mon score"}</button></div>`:""}`,.9)}function up(n){let e=n.querySelector("img"),t=document.createElement("div");t.className="rxp",t.innerHTML=`<button type="button" class="rond" aria-label="Fermer l\u2019image">${fe("x")}</button><div class="rxz"><div class="zoomable"><img src="${e.src}" alt="${ee(e.alt)}" draggable="false"></div></div><p>${ee(e.alt)}</p>`,document.body.append(t);let i=t.querySelector(".rxz"),s=t.querySelector(".zoomable"),r=()=>{t.remove(),removeEventListener("keydown",a,!0)},a=l=>{l.key==="Escape"&&(l.stopPropagation(),r())},o=innerHeight-130,c=Math.min(innerWidth-16,o*e.naturalWidth/e.naturalHeight);i.style.width=c+"px",Yi(i,s),t.querySelector(".rond").onclick=r,t.onclick=l=>{l.target===t&&r()},addEventListener("keydown",a,!0),t.querySelector(".rond").focus()}function hh(n,e){if(e.rx)return up(n),!0;if(e.rxq)return rh(),!0;if(e.rxr)return Ht.f=1,Ht.r=e.rxr,e.rxr===Ht.k&&Ht.ok++,lp(),!0;if(e.rxs){if(Ht.n++,Ht.n<Ht.l.length)rh(!0);else{let{ok:t,l:i}=Ht;Ht=null,nt("grand",`<div class="tete mince"><button class="rond" data-ot="trau" aria-label="Revenir \xE0 la traumatologie">${fe("retour")}</button><div><h2>${t} sur ${i.length}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div><div class="corps"><div class="outil"><p>${t===i.length?"Tout est juste.":"Relis les pages des fractures rat\xE9es, puis recommence."}</p></div></div><div class="pied"><button class="btn" data-ot="trau">Terminer</button><button class="btn pr" data-rxq="1">Recommencer</button></div>`,.5)}return!0}if(e.epi){let t=th(e.epi);return n.classList.toggle("on",t),n.setAttribute("aria-pressed",t),!0}return e.cho?(document.dispatchEvent(new CustomEvent("ka:chercher",{detail:"outils"})),!0):e.ot?(lh(e.ot),!0):e.oq?(Qo(e.oq),!0):e.mar?(z1(n.closest(".marche")),!0):e.met?(B1(n),!0):((e.p==="ferme"||e.p==="outils")&&kr(),!1)}var op=null,H1=[["indice de masse corporelle","imc bmi poids"],["calendrier vaccinal","vaccin vaccination rappel"],["arret cardiaque","rcp massage cardiaque defibrillateur dae"],["etouffement","heimlich"],["sang","aes piqure"],["pauwels","canne"],["frequence cardiaque","fc karvonen"],["marche de 6 minutes","tm6 6mwt"],["chutes","tug timed up and go equilibre"],["charge maximale","rm 1rm epley"],["vitesse et acceleration","cinematique mru mrua"],["moment","bras de levier"],["lombalgie","mal de dos drapeaux rouges"],["radius distal","pouteau colles poignet goyrand"],["humerus proximal","col humeral epaule fracture"],["col du femur","hanche garden fracture prothese"],["massif trochanterien","clou gamma fracture hanche"],["cheville malleoles","bimalleolaire fracture maisonneuve"],["metacarpiens","boxeur bennett doigt phalange"],["plateau tibial","schatzker genou fracture"],["fractures de l enfant","motte de beurre bois vert"],["complications a reperer","syndrome des loges embolie algodystrophie sdrc"],["faut il une radio","ottawa nexus"]],V1=()=>Promise.all([Sa(),Go]).catch(()=>{});function G1(n,e){if(!ui)return[];op||=(()=>{let s=[],r=(a,o,c,l,h)=>{let u=e(a);for(let[d,p]of H1)u.includes(d)&&(u+=" "+p);s.push({t:a,s:o,g:c,ic:l,p:u,x:e(h||"")})};for(let a of ui){r(a.t,`${ec[a.o][0]} \xB7 ${a.g}`,()=>Qo(a.id),a.o,[a.al,...a.e,...a.b.flatMap(o=>o.slice(1).flat(3))].join(" "));for(let o of a.b)o[0]==="c"&&Nr[o[1]]&&e(Nr[o[1]].t)!==e(a.t)&&r(Nr[o[1]].t,`Calcul \xB7 ${a.t}`,()=>Qo(a.id,o[1]),"calc")}for(let a of $u())r(a.t,`Neuro \xB7 ${a.g}`,()=>Wo(a.id),"neuro",[a.al,...a.e||[]].join(" "));for(let[a,o]of $o)r(o,"Neuro \xB7 Tableau",()=>ga(null,{ntb:a}),"neuro");return s})();let t=e(n).split(/\s+/).filter(Boolean);if(!t.length)return[];let i=new Set;return op.flatMap(s=>{let r=" "+s.p,a=t.every(o=>r.includes(o));return!a&&!t.every(o=>r.includes(o)||(" "+s.x).includes(" "+o))?[]:[{...s,n:a?r.startsWith(" "+t[0])?0:r.includes(" "+t[0])?1:2:5,fort:a&&r.includes(" "+t[0])}]}).sort((s,r)=>s.n-r.n||s.t.length-r.t.length).filter(s=>!i.has(s.t)&&i.add(s.t))}var tc=()=>`<button type="button" class="cherO" data-cho="1">${fe("loupe")}<span>Chercher un cours, un calcul, une maladie</span></button>`,$1=()=>({page:oh,liste:ui});var pp={x:[0,1,2],y:[1,0,2],z:[2,0,1]},ic={x:[-.36,.36],y:[-.15,.155],z:[.002,1.72]},W1={fas:{trait:[226,220,200],fil:1.1},mus:{fond:1,trait:[104,34,30],fil:1},lig:{fond:[214,219,212],trait:[150,158,150],fil:.8},vis:{fond:1,trait:[96,50,44],fil:1},coe:{fond:[160,58,52],trait:[84,24,22],fil:1},enc:{fond:1,trait:[150,116,104],fil:.7},os:{fond:[226,203,164],trait:[250,244,226],fil:3.2,bord:[128,104,72]},vei:{fond:[70,104,172],trait:[28,46,92],fil:.9},art:{fond:[206,48,40],trait:[104,14,12],fil:.9},ner:{fond:[240,200,70],trait:[130,96,16],fil:.9},lym:{fond:[120,164,92],trait:[60,90,44],fil:.7}},fh=["fas","mus","vis","coe","enc","lig","os","vei","art","ner","lym"],hp={"Mammary gland":[[226,164,150],[206,138,126],.8],Spleen:[[122,58,78],[70,30,44],1],Thymus:[[214,176,156],[150,110,94],.8]},q1=/jejun|ileum|bronch|trachea|ureter/i,j1=n=>{for(let e=0;e<2;e++){let t=[];n.forEach((i,s)=>{let r=n[(s+1)%n.length];t.push([i[0]*.75+r[0]*.25,i[1]*.75+r[1]*.25],[i[0]*.25+r[0]*.75,i[1]*.25+r[1]*.75])}),n=t}return n},X1=/colon|rectum|duoden|jejun|ileum|stomach|bladder|uterus|vagina|sophag|appendix/i,Y1=/trachea|bronch|pharynx|nasal cavity/i,dh=/^(Left|Right) (atrium|ventricle)$/,hi=n=>`rgb(${n[0]|0},${n[1]|0},${n[2]|0})`;function nc(n,e,t,i,s){let[r,a,o]=pp[i],c=n.paquets[e];if(!c)return[];let[l,h]=n.positions(e),u=n.base.lo,d=n.base.sc,p=(s-u[r])/d+.137,m=c.J,v=new Map,g=[],f=(C,A)=>{let y=C*h,b=A*h;if(l[y]>l[b]||l[y]===l[b]&&(l[y+1]>l[b+1]||l[y+1]===l[b+1]&&l[y+2]>l[b+2])){let T=y;y=b,b=T}let _=(p-l[y+r])/(l[b+r]-l[y+r]);return[l[y+a]+(l[b+a]-l[y+a])*_,l[y+o]+(l[b+o]-l[y+o])*_]},w=C=>Math.round(C[0]*64)*8388608+Math.round(C[1]*64);for(let[C,A]of t)for(let y=C;y<C+A;y+=3){let b=m[y],_=m[y+1],T=m[y+2],k=l[b*h+r]>p,D=l[_*h+r]>p,j=l[T*h+r]>p;if(k===D&&D===j)continue;let q,V;k!==D&&D!==j?(q=f(b,_),V=f(_,T),D&&([q,V]=[V,q])):D!==j?(q=f(_,T),V=f(T,b),j&&([q,V]=[V,q])):(q=f(T,b),V=f(b,_),k&&([q,V]=[V,q]));let Y=w(q),H=w(V);if(Y===H)continue;let B=v.get(Y);B?B.push([V,H,q]):v.set(Y,[[V,H,q]])}for(;v.size;){let C=v.keys().next().value,A=[],y=C,b=v.get(y);for(;b;){let[_,T,k]=b.pop();if(b.length||v.delete(y),A.length||A.push(k),A.push(_),y=T,y===C)break;b=v.get(y)}y===C&&A.pop(),g.push({p:A.map(_=>[_[0]*d+u[a],_[1]*d+u[o]]),ouvert:y!==C})}let S=g.filter(C=>C.ouvert),x=g.filter(C=>!C.ouvert),L=(C,A)=>{let y=C.p[C.p.length-1],b=A.p[0];return Math.hypot(y[0]-b[0],y[1]-b[1])};for(;S.length;){let C=0,A=0,y=1e9,b=S.length;if(b<160)for(let k=0;k<b;k++)for(let D=0;D<b;D++){let j=L(S[k],S[D]);j<y&&(y=j,C=k,A=D)}else y=L(S[0],S[0]);let _=S[C],T=S[A];if(C===A){_.ecart=y,_.ouvert=!(y<.012||e!=="peau"&&y<.7*mp(_.p)),y>.004&&(_.p[0]=[..._.p[0].slice(0,2),1]),x.push(_),S.splice(C,1);continue}if(y>(e==="peau"?.006:.06)){S.forEach(k=>{k.ouvert=!0,x.push(k)});break}y>.004?T.p[0]=[...T.p[0].slice(0,2),1]:y<1e-6&&T.p.shift(),_.p=_.p.concat(T.p),S.splice(A,1)}return x.filter(C=>C.p.length>2).map(C=>({p:C.p,ferme:!C.ouvert}))}var mp=n=>{let e=0;for(let t=1;t<n.length;t++)e+=Math.hypot(n[t][0]-n[t-1][0],n[t][1]-n[t-1][1]);return e},Os=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return e/2};function sc(n,e,t,i,s,{L:r=1024,filtre:a=()=>!0,fond:o=null,ancres:c=!1,syst:l=fh}={}){let[h,u,d,p]=s,m=r/(u-h),v=Math.round(r),g=Math.round((p-d)*m);(e.width!==v||e.height!==g)&&(e.width=v,e.height=g);let f=e.getContext("2d",{willReadFrequently:!1});f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,v,g),o&&(f.fillStyle=o,f.fillRect(0,0,v,g));let w=T=>(T-h)*m,S=T=>(p-T)*m,x=n.S,L=pp[t][0],C=Math.max(.7,Math.min(2.4,m/1900))*(r/1024),A=[],y=(T,k)=>{let D=new Path2D;for(let j of T)k&&!j.ferme||(j.p.forEach((q,V)=>V&&(k||!q[2])?D.lineTo(w(q[0]),S(q[1])):D.moveTo(w(q[0]),S(q[1]))),j.ferme&&(k||!j.p[0][2])&&D.closePath());return D};f.lineJoin="round";let b=n.paquets.peau,_=null;if(b){let T=b.plages.filter(([D])=>x[D].sx===n.sexe).map(([,D,j])=>[D,j]),k=nc(n,"peau",T,t,i).filter(D=>mp(D.p)>.015);k.length&&(_=y(k),f.fillStyle="rgb(240,216,150)",f.fill(_,"nonzero"),f.save(),f.clip(_,"nonzero"),f.strokeStyle="rgb(214,160,132)",f.lineWidth=5.5*C,f.stroke(_),f.restore(),f.strokeStyle="rgb(120,74,58)",f.lineWidth=1.1*C,f.stroke(_))}for(let T of l.includes("vis")?["sein",...l]:l){let k=T==="sein",D=k?"vis":T,j=n.paquets[D],q=W1[D];if(!j)continue;let V=[];for(let[Y,H,B]of j.plages){let Z=x[Y];if(D==="vis"&&Z.k==="Mammary gland"!==k||Z.sx&&Z.sx!==n.sexe||Z.nul||!a(Z,Y))continue;let ce=n.centre(Y),ye=n.rayon(Y);if(Math.abs(ce[L]-i)>ye+.003)continue;let de=nc(n,D,[[H,B]],t,i);if(!de.length)continue;if(/art|vei|ner|lym/.test(D)||q1.test(Z.k))for(let W of de)W.ferme&&W.p.length<26&&(W.p=j1(W.p));let I=0;for(let W of de)W.ferme&&(I+=Os(W.p));dh.test(Z.k)&&(I=1),V.push({i:Y,l:de,A:Math.abs(I)})}if(V.sort((Y,H)=>H.A-Y.A),k){let Y=hp["Mammary gland"],H=V.flatMap(ce=>ce.l),B=y(H),Z=y(H.map(ce=>({p:ce.p.map(ye=>[ye[0],ye[1]]),ferme:!0})),!0);if(f.lineCap="round",f.strokeStyle=hi(Y[1]),f.lineWidth=.0064*m,f.stroke(B),f.strokeStyle=f.fillStyle=hi(Y[0]),f.lineWidth=.0054*m,f.stroke(B),f.fill(Z,"nonzero"),c)for(let ce of V){let ye=[...ce.l].sort((W,ie)=>Math.abs(Os(ie.p))-Math.abs(Os(W.p)))[0],de=ye&&fp(ye.p),I=y(ce.l.map(W=>({p:W.p.map(ie=>[ie[0],ie[1]]),ferme:!0})),!0);de&&A.push({i:ce.i,sys:D,A:Math.max(ce.A,4e-4),u:de[0],v:de[1],x:w(de[0])/v,y:S(de[1])/g,q:I})}continue}if(D==="coe")for(let[Y,H]of[["R",[128,146,200]],["L",[222,104,92]]]){let B=dp(V.filter(Z=>dh.test(x[Z.i].k)&&x[Z.i].k[0]===Y).flatMap(Z=>Z.l.flatMap(ce=>ce.p)));B.length>5&&(f.fillStyle=hi(H),f.fill(y([{p:B,ferme:!0}],!0)))}if(D==="enc"){let Y=dp(V.filter(H=>H.i!=null&&/cerebr|cerebel|gyrus|lobul|pons|medulla|thalam|cort/i.test(x[H.i].k)&&!/spinal|artery|vein/i.test(x[H.i].k)).flatMap(H=>H.l.flatMap(B=>B.p)));Y.length>6&&(f.fillStyle="rgb(214,228,235)",f.fill(y([{p:Y,ferme:!0}],!0)))}for(let Y of V){let H=y(Y.l),B=y(Y.l,!0),Z=hp[x[Y.i].k],ce=Z?Z[0]:q.fond===1?n.coul[Y.i]:q.fond,ye=x[Y.i].k,de=dh.test(ye)?ye[0]==="L"?[222,104,92]:[128,146,200]:D!=="vis"?null:Y1.test(ye)?[236,239,241]:X1.test(ye)?[247,229,218]:null,I=t==="y"?-1:1;if(de){f.fillStyle=hi(de);for(let W of Y.l){let ie=K1(W.p);ie&&f.fill(y([{p:ie,ferme:!0}],!0))}}if(ce&&(f.fillStyle=hi(D==="mus"?ce.map((W,ie)=>W*[1.02,.98,.98][ie]):ce),f.fill(B,"nonzero")),de){let W=Y.l.filter(ie=>ie.ferme&&Os(ie.p)*I<0);W.length&&(W.length<Y.l.length&&(f.fillStyle=hi(ce),f.fill(y(Y.l.filter(ie=>ie.ferme&&!W.includes(ie)),!0))),f.fillStyle=hi(de),f.fill(y(W,!0)))}if(q.bord?(f.save(),f.clip(B,"nonzero"),f.strokeStyle=hi(q.trait),f.lineWidth=q.fil*2*C,f.stroke(H),f.restore(),f.strokeStyle=hi(q.bord),f.lineWidth=.9*C,f.stroke(H)):(f.strokeStyle=hi(Z?Z[1]:q.trait),f.lineWidth=(Z?Z[2]:q.fil)*C,f.stroke(H)),c&&ce){let W=Y.l.filter(ie=>ie.ferme).sort((ie,le)=>Math.abs(Os(le.p))-Math.abs(Os(ie.p)))[0];if(W){let ie=fp(W.p);ie&&A.push({i:Y.i,sys:D,A:Y.A,u:ie[0],v:ie[1],x:w(ie[0])/v,y:S(ie[1])/g,q:B})}}}}return{pts:A,W:v,H:g,vide:!_}}function K1(n){let e=n.length;if(e<8)return null;let t=Math.abs(Os(n)),i=[0];for(let o=1;o<e;o++)i.push(i[o-1]+(n[o-1][0]*n[o][1]-n[o][0]*n[o-1][1])/2);let s=0,r=0,a=0;for(let o=0;o<e;o++)for(let c=o+3;c<e;c++){let l=Math.abs(i[c]-i[o]+(n[c][0]*n[o][1]-n[o][0]*n[c][1])/2);l>s&&(s=l,r=o,a=c)}return s>1.8*t?n.slice(r,a+1):null}function dp(n){n=n.map(t=>[t[0],t[1]]).sort((t,i)=>t[0]-i[0]||t[1]-i[1]);let e=t=>{let i=[];for(let s of t){for(;i.length>1&&(i[i.length-1][0]-i[i.length-2][0])*(s[1]-i[i.length-2][1])-(i[i.length-1][1]-i[i.length-2][1])*(s[0]-i[i.length-2][0])<=0;)i.pop();i.push(s)}return i.pop(),i};return n.length<3?[]:[...e(n),...e(n.reverse())]}function fp(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let h of n)e=Math.min(e,h[0]),t=Math.max(t,h[0]),i=Math.min(i,h[1]),s=Math.max(s,h[1]);let r=null,a=-1,o=9,c=Math.max(1,n.length/60|0),l=(h,u)=>{let d=!1;for(let p=0,m=n.length-1;p<n.length;m=p++)n[p][1]>u!=n[m][1]>u&&h<(n[m][0]-n[p][0])*(u-n[p][1])/(n[m][1]-n[p][1])+n[p][0]&&(d=!d);return d};for(let h=1;h<o;h++)for(let u=1;u<o;u++){let d=e+(t-e)*h/o,p=i+(s-i)*u/o;if(!l(d,p))continue;let m=1e9;for(let v=0;v<n.length;v+=c)m=Math.min(m,(n[v][0]-d)**2+(n[v][1]-p)**2);m>a&&(a=m,r=[d,p])}return r}var gp=(n,e,t,i)=>{let s=n.getContext("2d");for(let r=e.length-1;r>=0;r--)if(s.isPointInPath(e[r].q,t,i,"nonzero"))return e[r];return null};var Br=!1,ks=["epaule","bras","avantbras","main","cuisse","jambe","pied"],J1=[["epaule","\xC9paule"],["bras","Bras"],["avantbras","Avant-bras"],["main","Main"],["cuisse","Cuisse"],["jambe","Jambe"],["pied","Pied"]],Mp={epaule:[["Acromion",.86],["T\xEAte hum\xE9rale",.68],["Col chirurgical",.5],["Aisselle",.3]],bras:[["Tiers sup\xE9rieur",.72],["Mi-bras",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du coude",.12]],avantbras:[["Sous le coude",.88],["Tiers sup\xE9rieur",.7],["Mi-avant-bras",.5],["Tiers inf\xE9rieur",.3],["Poignet",.08]],main:[["Carpe",.86],["Base des m\xE9tacarpiens",.72],["M\xE9tacarpiens",.58],["T\xEAtes m\xE9tacarpiennes",.44],["Phalanges proximales",.3],["Doigts",.14]],cuisse:[["Petit trochanter",.88],["Tiers sup\xE9rieur",.72],["Mi-cuisse",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du genou",.1]],jambe:[["Tub\xE9rosit\xE9 tibiale",.88],["Tiers sup\xE9rieur",.72],["Mi-jambe",.5],["Tiers inf\xE9rieur",.3],["Au-dessus des mall\xE9oles",.1]],pied:[["Mall\xE9oles",.9],["Talus",.72],["Calcan\xE9us",.5],["Mi-pied",.3]]},Z1={y:[["Avant",-.55],["Milieu",0],["Arri\xE8re",.55]],x:[["Dedans",-.45],["Milieu",0],["Dehors",.45]]},vh=[["mus","Muscles",["mus","os","lig"]],["musP","Muscles profonds",["mus","os","lig"]],["os","Os",["os"]],["lig","Ligaments",["os","lig"]],["ins","Insertions",["os","ins"]],["ner","Nerfs",["os","ner"]],["vas","Vaisseaux",["os","art","vei","coe"]],["vis","Organes",["os","vis","coe"]],["enc","Cerveau",["os","enc"]],["pp","Plancher pelvien",["mus","os","lig"]]],Q1=new Set(["Pubococcygeus muscle","Pubo-analis muscle","Iliococcygeus muscle","Coccygeus muscle","External anal sphincter","Obturator internus","Piriformis muscle","Sacrospinous ligament","Sacrotuberous ligament","Tendinous arch of levator ani","Obturator membrane","Pubic symphysis","Sacrococcygeal symphysis"]),Sp={av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]]},ey=(n,e)=>e==="pp"?[["ha","Dessus"],["ba","Dessous"],["la","Profil"],["me","Plan m\xE9dian"],["ar","Arri\xE8re"]]:n==="main"?[["av","Palmaire"],["ar","Dorsale"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:n==="pied"?[["ha","Dorsale"],["ba","Plantaire"],["la","Lat\xE9rale"],["me","M\xE9diale"],["ar","Arri\xE8re"]]:ks.includes(n)?[["av","Avant"],["ar","Arri\xE8re"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:[["av","Avant"],["ar","Arri\xE8re"],["la","Profil"],["me","Plan m\xE9dian"]],Ke={z:4,su:"mus",v:"av",muet:!1},zr=null,De=null,Jt=null,wa=()=>yt[Ke.z][1][0];async function Ps(){Jt="accueil",Br=!1,await zo,zr||=await gn("tableaux.json"),P.region&&(Ke.z=P.region<12?P.region:Math.max(1,yt.findIndex(i=>i[1]?.[0]===yt[P.region]?.[1]?.[0])));let n=wa(),e=zr.filter(i=>i.z.includes(n)),t=zr.filter(i=>i.z.includes("tout"));nt("grand",`<div class="tete"><div><h2>Planches et tableaux</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les planches">${fe("x")}</button></div><div class="corps">
   <div class="puces">${yt.slice(1,12).map((i,s)=>`<button data-z="${s+1}" class="${Ke.z===s+1?"on":""}">${i[0]}</button>`).join("")}</div>
   ${Ou()}<h3>Planches par r\xE9gion</h3><div class="puces">${ty(n).map(([i,s])=>`<button class="plein" data-su="${i}">${s}</button>`).join("")}</div>
   <h3>Coupes</h3><div class="puces"><button class="plein" data-cp="z">Coupe axiale</button><button class="plein" data-cp="y">Coupe frontale</button><button class="plein" data-cp="x">Coupe sagittale</button></div>
   <h3>Coupes des membres</h3><div class="puces">${J1.map(([i,s])=>`<button class="plein" data-cpm="${i}">${s}</button>`).join("")}</div>
   <h3>Tableaux : ${yt[Ke.z][0].toLowerCase()}</h3><div class="modes"><button class="mode" data-tm="mus"><div><b>Muscles</b><small>Origine, terminaison, innervation, action</small></div>${fe("suiv")}</button>${e.map(i=>vp(i)).join("")}</div>
   <h3>Tableaux g\xE9n\xE9raux</h3><div class="modes"><button class="mode" data-tm="ner"><div><b>Nerfs p\xE9riph\xE9riques</b><small>Racines, territoires, atteintes</small></div>${fe("suiv")}</button>${t.map(i=>vp(i)).join("")}</div></div>`,.86)}var vp=n=>`<button class="mode" data-tb="${n.id}"><div><b>${ee(n.t)}</b><small>${ee(n.h.slice(1).join(", "))}</small></div>${fe("suiv")}</button>`,ty=n=>vh.filter(([e])=>(e!=="vis"||["tronc","bassin","cou","tete"].includes(n))&&(e!=="pp"||n==="bassin")&&(e!=="enc"||n==="tete")),Aa=n=>1<<ns[n];function zs(n,e){if(Ke.su==="pp"&&Jt==="planche")return{c:[0,.025,te.sexe==="f"?.855:.865],dl:e==="la"||e==="me"?.1:.095,dh:e==="ha"||e==="ba"?.085:.075};let t=Aa(n),i=ks.includes(n),s=[9,9,9],r=[-9,-9,-9],a=$.filter(u=>u.s==="os"&&u.r===t&&(!i||u.d!=="l"));a.length<2&&(a=$.filter(u=>u.s==="os"&&u.r&t&&(!i||u.d!=="l")));for(let u of a){let d=te.centre(u.i),p=te.rayon(u.i),m=[0,1,2].map(v=>a.length<4&&v<2?.055:p*.62);a.length<4&&(m[2]=p*.98);for(let v=0;v<3;v++)s[v]=Math.min(s[v],d[v]-m[v]),r[v]=Math.max(r[v],d[v]+m[v])}let o=s.map((u,d)=>(u+r[d])/2),c=s.map((u,d)=>(r[d]-u)/2),l=e==="la"||e==="me"?c[1]:c[0],h=e==="ha"||e==="ba"?c[1]:c[2];return{c:o,dl:l*1.12+.012,dh:h*1.06+.008}}function ny(n,e){let t=Aa(n),i=ks.includes(n),s=new Uint8Array($.length),r=vh.find(a=>a[0]===e)[2];return $.forEach((a,o)=>{if(e==="pp"){(a.s==="os"&&/Hip bone|Sacrum|Coccyx|Vertebra L5/.test(a.k)||Q1.has(a.k))&&!a.nul&&!(a.sx&&a.sx!==te.sexe)&&(s[o]=2);return}!r.includes(a.s)||!(a.r&t)||a.sx&&a.sx!==te.sexe||a.nul||i&&a.d==="l"||e==="musP"&&a.s==="mus"&&a.sup||(s[o]=2)}),s}async function Ea(){Jt="planche";let n=wa(),e=ey(n,Ke.su);e.some(d=>d[0]===Ke.v)||(Ke.v=e[0][0]);let t=vh.find(d=>d[0]===Ke.su);if(nt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${fe("retour")}</button><div><h2>${yt[Ke.z][0]} : ${t[1].toLowerCase()}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div>
   <div class="rang"><div class="seg">${e.map(([d,p])=>`<button data-v="${d}" class="${Ke.v===d?"on":""}">${p}</button>`).join("")}</div></div>
   <div class="corps deux"><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muet">${Ke.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn" data-p="tt">Tableau</button><button class="btn pr" data-p="3d">Voir en 3D</button></div>`,.9),await Dt(t[2]),await new Promise(d=>setTimeout(d,30)),Jt!=="planche")return;let i=zs(n,Ke.v),s=innerWidth<700?900:1200,r=Math.round(s*Math.min(1.45,Math.max(.8,i.dh/i.dl))),a;te.pause=!0;try{a=te.planche({etat:ny(n,Ke.su),dir:Sp[Ke.v][1],centre:i.c,demiL:i.dl,demiH:i.dh,w:s,h:r,moitie:Ke.v==="me"&&!ks.includes(n)?[1,0,0,-5e-4]:null})}finally{te.pause=!1}let o=document.createElement("canvas");o.width=s,o.height=r,o.getContext("2d").putImageData(a.im,0,0);let c={pp:["mus","lig"],mus:["mus"],musP:["mus"],os:["os"],lig:["lig"],ins:["ins"],ner:["ner"],vas:["art","vei","coe"],vis:["vis","coe"],enc:["enc"]}[Ke.su],l={ner:4e-5,vas:4e-5,ins:2e-4,lig:2e-4}[Ke.su]||5e-4,h=a.pts.filter(d=>c.includes($[d.i].s)&&d.a>l&&d.x>.02&&d.x<.98&&d.y>.02&&d.y<.98&&(Ke.su!=="ins"||$[d.i].mu.length)),u=new Set;h=h.sort((d,p)=>bp(p)-bp(d)).filter(d=>{let p=wp(d.i);return u.has(p)?!1:(u.add(p),!0)}).slice(0,24),Ep(o,h,s,r)}var ai=(n="muscle")=>{Jt=n,Br=n==="neuro"},gh=[["neuro","neuro","Neuro","Cerveau, voies nerveuses, maladies et examen",()=>Dr()],...ch];function oc(){let n=ba(),e=s=>`<div class="modes">${s.map(([r,a,o,c])=>`<button class="mode outil" data-outil="${r}"><span class="pic">${fe(a)}</span><div><b>${o}</b><small>${c}</small></div>${fe("suiv")}</button>`).join("")}</div>`,t=gh.filter(s=>n.includes(s[0])),i=gh.filter(s=>!t.includes(s));Jt="outils",Br=!1,nt("grand",`<div class="tete"><div><h2>Outils</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les outils">${fe("x")}</button></div><div class="corps">${tc()}${t.length?`<h3>${ee(bn().n)}</h3>${e(t)}<h3>Autres outils</h3>${e(i)}`:e(i)}</div>`,.86)}var qu=async n=>{zr||=await gn("tableaux.json");let e=zr.find(t=>t.id===n);e&&(ac(e.t,e.h,e.l,e.n),Br=!0)},bp=n=>Math.sqrt(n.a)*(Kn.get($[n.i].k+"|"+$[n.i].s)?1.7:1),wp=n=>{let e=$[n];return e.s==="ins"?`${$[e.mu[0]].f}${e.mu.length>1&&Kn.get($[e.mu[0]].k+"|mus"),""} (${e.ty==="o"?"origine":"terminaison"})`:e.f};function Cr(n,e,t,i){let s=n.map(r=>({...r,X:(r.px??r.x)*e,Y:(r.py??r.y)*t,bx:r.x*e,by:r.y*t}));for(let r=0;r<160;r++){let a=!1;for(let o=0;o<s.length;o++){for(let c=o+1;c<s.length;c++){let l=s[c].X-s[o].X,h=s[c].Y-s[o].Y,u=Math.hypot(l,h);if(u<.5&&(l=1,h=.3,u=1.044),u<i*2.25){let d=(i*2.25-u)/u/2;s[o].X-=l*d,s[o].Y-=h*d,s[c].X+=l*d,s[c].Y+=h*d,a=!0}}s[o].X=Math.max(i+2,Math.min(e-i-2,s[o].X)),s[o].Y=Math.max(i+2,Math.min(t-i-2,s[o].Y))}if(!a)break}return s.sort((r,a)=>Math.round(r.Y/(i*3))-Math.round(a.Y/(i*3))||r.X-a.X)}function iy(n,e,t,i){let s=n.map(o=>({...o,bx:o.x*e,by:o.y*t})).sort((o,c)=>o.bx-c.bx),r=Math.ceil(s.length/2),a=(o,c)=>{o.sort((h,u)=>h.by-u.by);let l=Math.min(i*2.5,(t-i*2.4)/Math.max(1,o.length-1));o.forEach((h,u)=>{h.X=c,h.Y=Math.max(h.by,u?o[u-1].Y+l:i*1.2)});for(let h=o.length-1;h>=0;h--)o[h].Y=Math.min(o[h].Y,h===o.length-1?t-i*1.2:o[h+1].Y-l);return o};return[...a(s.slice(0,r),i*1.5),...a(s.slice(r),e-i*1.5)]}var Rr=7.6,Pr=n=>`style="transform-origin:${n.X.toFixed(1)}px ${n.Y.toFixed(1)}px"`;function Ep(n,e,t,i,s){let r=G("#toile").clientWidth||360,a=Rr*t/Math.min(r,640),o=s?iy(e,t,i,a):Cr(e,t,i,a),c=G("#toile");c.innerHTML="";let l=document.createElement("div");l.className="zoomable",l.append(n),l.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}" style="stroke-width:0">${o.map((u,d)=>`<g data-n="${d}">${Math.hypot(u.X-u.bx,u.Y-u.by)>a*.8?`<path d="M${u.X} ${u.Y}L${u.bx} ${u.by}" stroke="#17262b" stroke-width="${a*.13}"/><circle cx="${u.bx}" cy="${u.by}" r="${a*.24}" fill="#17262b" stroke="#fff" stroke-width="${a*.08}"/>`:""}<g class="pin" ${Pr(u)}><circle class="tch" cx="${u.X}" cy="${u.Y}" r="${a*1.6}"/><circle class="pn" cx="${u.X}" cy="${u.Y}" r="${a}" stroke-width="${a*.14}"/><text x="${u.X}" y="${u.Y}" font-size="${a*1.15}" dy=".36em">${d+1}</text></g></g>`).join("")}</svg>`),c.append(l),Yi(c,l),G("#leg").innerHTML=`<ol class="legende ${Ke.muet?"muette":""}">${o.map((u,d)=>`<li><button data-n="${d}" data-i="${u.i}"><b>${d+1}</b><span>${ee(wp(u.i))}</span></button></li>`).join("")}</ol>${e.length?"":'<p class="gd">Aucune structure visible pour ce choix. Change de vue ou de sujet.</p>'}`;let h=u=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(p=>p.classList.remove("on")),G(`#toile g[data-n="${u}"]`)?.classList.add("on");let d=G(`#leg button[data-n="${u}"]`);d?.classList.add("on","vu"),d?.scrollIntoView({block:"nearest"})};G("#leg").onclick=u=>{let d=u.target.closest("button[data-n]");d&&h(d.dataset.n)},l.querySelector("svg").onclick=u=>{let d=u.target.closest("g[data-n]");d?h(d.dataset.n):s?.(u,l)}}var ph=5;function Yi(n,e){n._fin?.abort();let t=n._fin=new AbortController,i={signal:t.signal},s={signal:t.signal,passive:!1},r=1,a=0,o=0,c=null,l=0,h=null,u=0,d=document.createElement("button");d.className="reduire",d.type="button",d.textContent="Revenir",d.hidden=!0,n.querySelector(".reduire")?.remove(),n.append(d);let p=()=>{l=0,r=Math.max(1,Math.min(ph,r));let A=n.clientWidth,y=e.offsetHeight;a=Math.min(0,Math.max(A-A*r,a)),o=Math.min(0,Math.max(y-y*r,o)),e.style.transform=r>1.001?`translate3d(${a.toFixed(1)}px,${o.toFixed(1)}px,0) scale(${r.toFixed(4)})`:""},m=()=>{l||=requestAnimationFrame(p)},v=()=>{c=null,l&&(cancelAnimationFrame(l),p()),r<1.03&&(r=1,a=o=0,p()),e.classList.remove("geste"),e.style.setProperty("--iz",(r**-.75).toFixed(3)),n.style.touchAction=r>1?"none":"pan-y",d.hidden=r===1},g=A=>{let y=n.getBoundingClientRect();return[A.clientX-y.left,A.clientY-y.top]},f=(A,y,b)=>{b=Math.max(1,Math.min(ph,b)),a=A-(A-a)*b/r,o=y-(y-o)*b/r,r=b,m()},w=A=>{if(e.classList.add("geste"),A.length>1){let[y,b]=A;c={n:2,d:Math.max(20,Math.hypot(y[0]-b[0],y[1]-b[1])),k:r,u:((y[0]+b[0])/2-a)/r,v:((y[1]+b[1])/2-o)/r}}else c={n:1,x:a-A[0][0],y:o-A[0][1]}},S=A=>{if(A.length>1){if(c?.n!==2)return w(A);let[y,b]=A;r=Math.max(1,Math.min(ph,c.k*Math.hypot(y[0]-b[0],y[1]-b[1])/c.d)),a=(y[0]+b[0])/2-c.u*r,o=(y[1]+b[1])/2-c.v*r}else{if(c?.n!==1)return w(A);a=c.x+A[0][0],o=c.y+A[0][1]}u=1,m()},x=A=>[...A.touches].slice(0,2).map(g);n.addEventListener("touchstart",A=>{let y=x(A);y.length===1&&(u=0),(y.length>1||r>1)&&(y.length>1&&A.cancelable&&A.preventDefault(),w(y))},s),n.addEventListener("touchmove",A=>{let y=x(A);if(y.length<2&&r===1){u=1;return}A.cancelable&&A.preventDefault(),S(y)},s);let L=A=>{if(A.touches.length){c&&w(x(A));return}let y=A.changedTouches[0],b=performance.now();if(c&&v(),!u&&y&&A.type==="touchend"){let _=g(y);h&&b-h.t<320&&Math.hypot(_[0]-h.q[0],_[1]-h.q[1])<30?(h=null,A.cancelable&&A.preventDefault(),r>1.05?r=1:f(..._,2.6),v()):h={t:b,q:_}}else h=null};n.addEventListener("touchend",L,s),n.addEventListener("touchcancel",L,s);let C;n.addEventListener("wheel",A=>{A.preventDefault(),f(...g(A),r*Math.exp(-A.deltaY*(A.ctrlKey?.01:.0016))),clearTimeout(C),C=setTimeout(v,140)},s),n.addEventListener("mousedown",A=>{u=0,r>1&&!A.target.closest(".reduire")&&(w([g(A)]),A.preventDefault())},i),addEventListener("mousemove",A=>{c&&A.buttons?S([g(A)]):c&&!A.buttons&&v()},i),addEventListener("mouseup",()=>{c&&v()},i),n.addEventListener("dblclick",A=>{A.target.closest(".reduire")||(r>1.05?r=1:f(...g(A),2.6),v())},i),n.addEventListener("click",A=>{A.target===d?(r=1,v()):u&&(A.stopPropagation(),A.preventDefault(),u=0)},{signal:t.signal,capture:!0})}var Tp={z:["Axiale","Vue de dessous, droite du sujet \xE0 gauche de l\u2019image"],y:["Frontale","Vue de face, droite du sujet \xE0 gauche de l\u2019image"],x:["Sagittale","Vue du c\xF4t\xE9 gauche, avant du sujet \xE0 gauche de l\u2019image"]},sy={z:[["Cerveau",.957],["Bouche",.893],["Cou",.845],["\xC9paules",.8],["C\u0153ur",.735],["Foie",.675],["Reins",.635],["Bassin",.56],["Hanches",.515],["Mi-cuisse",.4],["Genoux",.275],["Mi-jambe",.19],["Chevilles",.055]],y:[["Visage",.24],["C\u0153ur",.36],["Milieu",.52],["Rachis",.66],["Dos",.78]],x:[["Main droite",.06],["Bras droit",.17],["Jambe droite",.33],["M\xE9dian",.5065],["Jambe gauche",.67]]},mh,rc;async function Ta(n,e){if(De||={axe:"z",k:{z:1.262,y:.01,x:0},muet:!1},n&&(De.axe=n),e!=null){let t=zs(e,"av");De.k={z:t.c[2],y:t.c[1],x:t.c[0]},["tete","cou","tronc","bassin"].includes(e)&&(De.k.x=0),De.z=e}else n==null&&(De.z=null);Jt="coupe",De.actif=!0,P.sel.length&&Yt([],{montrer:!1}),nt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${fe("retour")}</button><div><h2>Coupe</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la coupe">${fe("x")}</button></div>
   <div class="rang"><div class="seg">${Object.entries(Tp).map(([t,i])=>`<button data-axe="${t}" class="${De.axe===t?"on":""}">${i[0]}</button>`).join("")}</div></div>
   <div class="rang glisse"><button class="rond" data-pas="-1" aria-label="Coupe pr\xE9c\xE9dente">${fe("moins")}</button><input type="range" id="kC" min="0" max="1" step=".001" aria-label="Position de la coupe"><button class="rond" data-pas="1" aria-label="Coupe suivante">${fe("plus")}</button></div>
   <div class="rang" id="niv"></div><div class="corps deux"><div class="toile" id="toile"></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muetC">${Ke.muet?"Montrer les noms":"Cacher les noms"}</button></div>`,.7),P.force=t=>t.s==="peau"?null:0,De.av||={...P.couches},Object.keys(P.couches).forEach(t=>P.couches[t]=t==="peau"?2:0),ze(),await Dt(["peau",...fh.map(t=>t==="mus"?"musS":t)]).catch(()=>{}),Jt==="coupe"&&(ze(),G("#kC").oninput=t=>{let[i,s]=ic[De.axe];De.k[De.axe]=i+(s-i)*t.target.value,Yn(!0)},G("#kC").onchange=()=>Yn(!1),Ap())}function ry(n){let e=De.z,t=zs(e,"av"),i={x:0,y:1,z:2}[n];if(n==="z")return Mp[e].map(([a,o])=>[a,t.c[2]-t.dh+2*t.dh*o]);let s=n==="y"?zs(e,"la").dl:t.dl,r=n==="x"&&t.c[0]<0?-1:1;return Z1[n].map(([a,o])=>[a,t.c[i]+o*s*(n==="x"?-r:1)])}function Ap(){let n=De.axe;document.querySelectorAll("[data-axe]").forEach(s=>s.classList.toggle("on",s.dataset.axe===n)),G("#niv").innerHTML=De.z&&Mp[De.z]?`<div class="puces defile">${ry(n).map(([s,r])=>`<button data-nivm="${r.toFixed(4)}">${s}</button>`).join("")}</div>`:`<div class="puces defile">${sy[n].map(([s,r])=>`<button data-niv="${r}">${s}</button>`).join("")}</div>`;let e={z:[0,.95,1],y:[.45,.2,1],x:[1,.15,.45]}[n];Yn(!1);let t=[0,0,.865],i=De.z?zs(De.z,"av"):null;te.aller(te.monde(i?i.c:t),i?Math.max(i.dh,i.dl)*1.5:.92,e,i?void 0:.45)}function ay(){let n=De.axe,e={x:[-.37,.37],y:[-.19,.2],z:[-.01,1.73]},[t,i]={z:["x","y"],y:["x","z"],x:["y","z"]}[n];if(!De.z)return[...e[t],...e[i]];if(n==="z"&&ks.includes(De.z)){let u=De.k.z,d=Aa(De.z),p=$.filter(v=>v.s==="os"&&v.r&d&&v.d!=="l"&&!v.nul&&!(v.sx&&v.sx!==te.sexe)),m=p.filter(v=>Math.abs(te.centre(v.i)[2]-u)<te.rayon(v.i)*.9);if(m.length||(m=p.sort((v,g)=>Math.abs(te.centre(v.i)[2]-u)-Math.abs(te.centre(g.i)[2]-u)).slice(0,2)),m.length){let v=0,g=0;m.forEach(w=>{let S=te.centre(w.i);v+=S[0],g+=S[1]}),v/=m.length,g/=m.length;let f={cuisse:.115,epaule:.13,pied:.1,jambe:.085,main:.075}[De.z]||.08;return[v-f,v+f,g-f,g+f]}}let s=zs(De.z,"av"),r={x:s.dl,y:zs(De.z,"la").dl,z:s.dh},a={x:0,y:1,z:2},o=.03,c=u=>{let d=r[u]+o;return u!=="z"&&ks.includes(De.z)&&(d=Math.max(d,De.z==="cuisse"?.1:.075)),[s.c[a[u]]-d,s.c[a[u]]+d]},l=c(t),h=c(i);return[...l,...h]}function xp(){let n=De.axe,e=ay();if(!De.z){let c=te.paquets.peau,l=c?nc(te,"peau",c.plages.filter(([h])=>$[h].sx===te.sexe).map(([,h,u])=>[h,u]),n,De.k[n]).flatMap(h=>h.p):[];if(l.length>8){let[h,u,d,p]=[9,-9,9,-9];for(let[v,g]of l)h=Math.min(h,v),u=Math.max(u,v),d=Math.min(d,g),p=Math.max(p,g);let m=.006;e=[h-m,u+m,d-m,p+m]}}let t=e[1]-e[0],i=e[3]-e[2],s=Math.max(t/.76,i/1.9),r=Math.max(i*1.03,s*.6),a=(e[0]+e[1])/2,o=(e[2]+e[3])/2;return{D:e,F:[a-s/2,a+s/2,o-r/2,o+r/2]}}function Yn(n){if(!De?.actif)return;let e=De.axe,t=De.k[e],[i,s]=ic[e];G("#kC").value=(t-i)/(s-i),te.coupe(e,t),mh||=document.createElement("canvas");let r={z:[-.37,.37,-.19,.2],y:[-.37,.37,0,1.73],x:[-.19,.2,0,1.73]}[e],a=()=>{if(n?te.plan&&(te.plan.visible=!1):(sc(te,mh,e,t,r,{L:e==="z"?1400:e==="y"?900:480}),te.poserCoupe(mh,e,t,r)),n){let x=G("#toile");x.querySelector("canvas.viv")||(x.innerHTML='<div class="zoomable"><canvas class="viv"></canvas></div>');let{D:L,F:C}=xp(),A=x.querySelector("canvas"),y=sc(te,A,e,t,C,{L:520,fond:"#fff"});_p(A.getContext("2d"),L,C,y.W,y.H),oy(x.querySelector("canvas"),e)}};if(n){Yn.p||(Yn.p=!0,requestAnimationFrame(()=>{Yn.p=!1,a()})),clearTimeout(rc),rc=setTimeout(()=>Yn(!1),260);return}clearTimeout(rc),a();let{D:o,F:c}=xp(),l=document.createElement("canvas"),h=Math.min(2e3,Math.round(1600*Math.max(1,(c[1]-c[0])/(c[3]-c[2])))),u=sc(te,l,e,t,c,{L:e==="z"||De.z?h:e==="y"?1200:640,fond:"#fff",ancres:!0});_p(l.getContext("2d"),o,c,u.W,u.H);let d=x=>x.u>o[0]&&x.u<o[1]&&x.v>o[2]&&x.v<o[3],p=document.createElement("canvas");p.width=u.W,p.height=u.H;let m=p.getContext("2d"),v=e==="z";v&&(m.translate(0,u.H),m.scale(1,-1)),m.drawImage(l,0,0);let g=(o[1]-o[0])*(o[3]-o[2])*1.3,f=new Set,w={os:2.2,mus:1.6,vis:1.6,coe:1.4,enc:.9,art:3,vei:2.2,ner:3.4,lig:.8},S=u.pts.filter(x=>w[x.sys]&&$[x.i].f&&d(x)).map(x=>({...x,y:v?1-x.y:x.y,a:x.A/g,w:Math.sqrt(x.A/g)*w[x.sys]*(Kn.get($[x.i].k+"|"+$[x.i].s)?1.6:1)})).sort((x,L)=>L.w-x.w).filter(x=>{let L=$[x.i].f+(De.z,"");return f.has(L)?!1:(f.add(L),x.w>.012)}).slice(0,26);Ep(p,S,u.W,u.H,(x,L)=>{let C=L.getBoundingClientRect(),A=(x.clientX-C.left)/C.width*u.W,y=(x.clientY-C.top)/C.height*u.H,b=gp(l,u.pts,A,v?u.H-y:y);b&&Tt($[b.i].f+($[b.i].d?$[b.i].d==="r"?" (droit)":" (gauche)":""))}),G("#leg").insertAdjacentHTML("afterbegin",`<p class="gd petit">${Tp[e][1]}. Touche une partie pour son nom, \xE9carte deux doigts pour agrandir.</p>`)}var _p=(n,e,t,i,s)=>{let r=i/(t[1]-t[0]),a=(e[0]-t[0])*r,o=(t[3]-e[3])*r,c=(e[1]-e[0])*r,l=(e[3]-e[2])*r;n.fillStyle="#fff",n.fillRect(0,0,a,s),n.fillRect(a+c,0,i,s),n.fillRect(0,0,i,o),n.fillRect(0,o+l,i,s)},oy=(n,e)=>{n.style.transform=e==="z"?"scaleY(-1)":""};function ts(){De?.actif&&(De.actif=!1,Jt=null,clearTimeout(rc),te.coupe(null),P.force=null,De.av&&(P.couches=De.av,De.av=null),ze())}function bh(){Jt==="coupe"?(P.force=n=>n.s==="peau"?null:0,Yn(!1)):Jt==="planche"?Ea():Jt==="muscle"?Rs():Jt==="neuro"&&Ir()}function ac(n,e,t,i,s){Jt="tableau",nt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${fe("retour")}</button><div><h2>${ee(n)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${fe("x")}</button></div><p class="gd petit" style="padding:0 18px 8px">${i?ee(i)+" ":""}Touche un titre de colonne pour la cacher, puis chaque case pour v\xE9rifier.</p>
   <div class="corps tab"><table><thead><tr>${e.map((r,a)=>`<th scope="col">${a?`<button data-col="${a}">${ee(r)}${fe("oeil")}</button>`:ee(r)}</th>`).join("")}</tr></thead><tbody>${t.map(r=>`<tr>${r.map((a,o)=>o?`<td data-c="${o}"><span>${It(a)}</span></td>`:`<th scope="row">${ee(a)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`,.9)}function yp(n){if(n==="ner")return ac("Nerfs p\xE9riph\xE9riques",["Nerf","Racines","Moteur","Sensitif","Atteinte"],Dn.filter(i=>i.s==="ner").map(i=>[i.t,i.r,i.mo,i.se,i.c]));let e=Aa(wa()),t=Dn.filter(i=>i.s==="mus"&&$.some(s=>s.s==="mus"&&s.r&e&&i.k.includes(s.k)));ac(`Muscles : ${yt[Ke.z][0].toLowerCase()}`,["Muscle","Origine","Terminaison","Innervation","Action"],t.map(i=>[i.t,i.o,i.i,i.n,i.a]),`${t.length} muscles.`)}G("#grand").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset,i=n.target.closest("td");if(i?.classList.contains("masque"))return i.classList.toggle("montre");if(e&&!hh(e,t)){if(t.outil)return gh.find(s=>s[0]===t.outil)[4]();if(t.p==="outils")return oc();if(Jt==="neuro"||Br&&!t.col){if(ga(e,t))return;if(t.p==="retour")return Dr()}if(!((Jt==="muscle"||"pm"in t)&&Bu(e,t))){if(t.z)return Ke.z=+t.z,Ps();if(t.su)return Ke.su=t.su,Ea();if(t.v)return Ke.v=t.v,Ea();if(t.cp)return Ta(t.cp,wa());if(t.tm)return yp(t.tm);if(t.tb){let s=zr.find(r=>r.id===t.tb);return ac(s.t,s.h,s.l,s.n)}if(t.axe)return De.axe=t.axe,Ap();if(t.niv){let[s,r]=ic[De.axe];return De.z=null,De.k[De.axe]=De.axe==="z"?t.niv*(te.sexe==="f"?1.667:1.71):s+(r-s)*t.niv,Yn(!1)}if(t.nivm)return De.k[De.axe]=+t.nivm,Yn(!1);if(t.cpm){let s=yt.findIndex(r=>r[1]?.[0]===t.cpm);return s>0&&(Ke.z=s),Ta("z",t.cpm)}if(t.pas)return De.k[De.axe]+=t.pas*.004,Yn(!1);if(t.col){let s=e.classList.toggle("cache");document.querySelectorAll(`#grand td[data-c="${t.col}"]`).forEach(r=>{r.classList.toggle("masque",s),r.classList.remove("montre")});return}switch(t.p){case"ferme":return Jt=null,Br=!1,ts(),_t("grand");case"retour":return ts(),Ps();case"tt":return yp("mus");case"muet":case"muetC":Ke.muet=!Ke.muet,e.textContent=Ke.muet?"Montrer les noms":"Cacher les noms",G("#leg ol")?.classList.toggle("muette",Ke.muet),document.querySelectorAll("#leg .vu").forEach(s=>s.classList.remove("vu"));return;case"3d":{_t("grand");let s=wa(),r=Ke.su;return window.__KA.acte(),Object.keys(P.couches).forEach(o=>P.couches[o]=0),{pp:["musP","os","lig"],mus:["musS","musP","os","lig"],musP:["musP","os","lig"],os:["os"],lig:["os","lig"],ins:["os","ins"],ner:["os","ner"],vas:["os","art","vei","coe"],vis:["os","vis","coe"],enc:["os","enc"]}[r].forEach(o=>P.couches[o]=2),P.cote=Ke.v==="me"&&!ks.includes(s)?"r":"",window.__KA.choisirRegion(Ke.z,!0,Sp[Ke.v][1]),Dt(Ns()).then(ze)}}}}});function xh(n,e){let t=$[n];if(!e&&zu(n))return;let i=yt.findIndex((s,r)=>r&&t.r&Aa(s[1][0]));Ke.z=i>0?i:1,Ke.su=t.s==="mus"?t.sup?"mus":"musP":{os:"os",lig:"lig",ner:"ner",art:"vas",vei:"vas",coe:"vas",vis:"vis"}[t.s]||"mus",Ea()}var cy=864e5,ly=[0,1,3,7,16,35,70],Rp=[["Tout",null],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]],["Tronc",["tronc"]],["Cou et t\xEAte",["cou","tete"]]],uy=[["mus","Muscles"],["os","Os"],["ner","Nerfs"]],Jn=ct.lire("suivi",{}),it=ct.lire("reglages",{z:0,t:"mus"}),_e=null,Bs=null,is=n=>{n=[...n];for(let e=n.length;e>1;){let t=Math.random()*e--|0;[n[e],n[t]]=[n[t],n[e]]}return n},Di=n=>n.s+":"+n.k[0],uc=(n,e="r")=>n.k.map(t=>ln.get(t+"|"+n.s+"|"+e)??ln.get(t+"|"+n.s+"|")).filter(t=>t!=null),Pp=n=>n<0?xa().length?xa():null:Rp[n][1],Hs=n=>Pp(n)?.reduce((e,t)=>e|1<<ns[t],0),Lp=()=>[...Dn.filter(n=>ba().includes(n.s)&&(!Hs(-1)||uc(n).some(e=>$[e].r&Hs(-1)))),...Ko().map(n=>({s:"crs",k:[n.id],t:n.t,e:n.e,rx:n.rx}))],ih=()=>{let n=Lp(),e=n.filter(t=>Jn[Di(t)]);return{tot:n.length,neuf:n.length-e.length,rev:e.filter(cc).length,su:e.filter(t=>Jn[Di(t)].b>=3).length}},sh=()=>{it={z:-1,t:"tout"},ct.ecrire("reglages",it),wh="cours",yh("cartes")},wh="",_h=()=>it.t==="tout"?Lp():Dn.filter(n=>n.s===it.t&&(!Hs(it.z)||uc(n).some(e=>$[e].r&Hs(it.z)))),Cp=()=>$.flatMap((n,e)=>n.s==="os"&&n.d!=="l"&&(!Hs(it.z)||n.r&Hs(it.z))&&!/cartilage|cells|sinus|concha/i.test(n.k)?[{s:"os",k:[n.k],t:n.f,_i:e}]:[]),cc=n=>{let e=Jn[Di(n)];return!e||e.d<=Date.now()};function Hr(){_e=null,P.jeu=null,wh="",!bn()&&(it.z<0||it.t==="tout")&&(it={z:0,t:"mus"});let n=_h(),e=n.filter(s=>Jn[Di(s)]),t=e.filter(s=>Jn[Di(s)].b>=3).length,i=e.filter(cc).length;nt("panneau",`<div class="tete"><div><h2>R\xE9viser</h2></div><button class="rond" data-a="ferme" aria-label="Fermer la r\xE9vision">${fe("x")}</button></div><div class="corps">
   <div class="bilan"><div><b>${i}</b><span>\xE0 revoir aujourd\u2019hui</span></div><div><b>${n.length-e.length}</b><span>nouvelles</span></div><div><b>${t}<small style="font-size:15px;font-weight:500"> / ${n.length}</small></b><span>acquises</span></div></div>
   <h3>Quoi</h3><div class="puces">${bn()?`<button data-t="tout" class="${it.t==="tout"?"on":""}">Mon cours</button>`:""}${uy.map(([s,r])=>`<button data-t="${s}" class="${it.t===s?"on":""}">${r}</button>`).join("")}</div>
   ${it.t==="tout"?"":`<h3>O\xF9</h3><div class="puces">${xa().length?`<button data-z="-1" class="${it.z<0?"on":""}">Mon cours</button>`:""}${Rp.map((s,r)=>`<button data-z="${r}" class="${it.z===r?"on":""}">${s[0]}</button>`).join("")}</div>`}
   <h3>Comment</h3><div class="modes">${[["cartes","Fiches","R\xE9ponds de t\xEAte, retourne la carte, note-toi"],...it.t==="tout"?[]:[["nommer","Nommer","Une structure est color\xE9e : trouve son nom"],["trouver","Trouver","On te donne le nom : touche-la sur le mod\xE8le"]],...["os","tout"].includes(it.t)?[]:[["qcm","Questions",it.t==="mus"?"Origine, terminaison, innervation, action":"Racines, territoires, clinique"]]].map(([s,r,a])=>`<button class="mode" data-m="${s}"><div><b>${r}</b><small>${a}</small></div>${fe("suiv")}</button>`).join("")}</div></div>`,.7)}G("#panneau").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset;if(e){if(t.rx)return un.agrandir(e);if(t.t&&(t.t==="tout"&&(it.z=-1),it.t=t.t,ct.ecrire("reglages",it),Hr()),t.z&&(it.z=+t.z,ct.ecrire("reglages",it),Hr()),t.m&&yh(t.m),t.j==="fin"){let i=wh;rs(),i?li():Hr()}if(t.j==="page"){let i=as().k[0];rs(),Jo(i)}t.j==="retourne"&&(_e.dos=1,Dp()),t.n&&py(+t.n),t.j==="suite"&&Fp(),t.j==="refaire"&&yh(_e?.mode||Ip),t.r!=null&&my(+t.r),t.j==="passe"&&Ca(-2)}});var Ip="cartes";async function yh(n){Ip=n,n!=="cartes"&&it.t==="tout"&&(n="cartes");let e=n==="cartes"||n==="qcm"||it.t!=="os"?_h():Cp();if(e.length<4&&n!=="cartes")return Tt("Pas assez de structures ici. Choisis une zone plus large.");if(!e.length)return Tt("Aucune fiche pour ce choix.");if(n==="cartes"){let t=is(e.filter(r=>Jn[Di(r)]&&cc(r))),i=is(e.filter(r=>!Jn[Di(r)])),s=is(e.filter(r=>Jn[Di(r)]&&!cc(r)));e=[...t,...i,...s].slice(0,12)}else e=is(e).slice(0,10);Bs||={c:{...P.couches},z:P.region,cote:P.cote,f:P.fantome},P.isole=null,P.region=0,P.retire.clear(),P.cote="",P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),it.t==="tout"&&e.some(t=>t.s==="ner")&&await Dt(["ner"]),it.t==="ner"&&(P.couches.ner=2,P.couches.musS=P.couches.musP=0,await Dt(["ner"])),(it.t==="os"||n==="trouver"&&it.t==="ner")&&(P.couches.musS=P.couches.musP=0),P.jeu=n,_e={mode:n,l:e,n:0,ok:0,tout:n==="cartes"||n==="qcm"||it.t!=="os"?_h():Cp(),rate:[]},Th()}function rs(){P.jeu=null,P.force=null,_e=null,G("#consigne").hidden=!0,Bs&&(P.couches=Bs.c,P.region=Bs.z,P.cote=Bs.cote,P.fantome=Bs.f,Bs=null),P.sel=[],te.surligner([]),di([]),ze(),_t("panneau")}var as=()=>_e.l[_e.n],ss=n=>n._i!=null?[n._i]:uc(n),hy=()=>`<div class="prog"><i style="width:${100*_e.n/_e.l.length}%"></i></div>`,Eh=n=>`<div class="tete mince"><div><p class="gd">${n} \xB7 ${_e.n+1} sur ${_e.l.length}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${fe("x")}</button></div>${hy()}`;function Mh(n,e){if(n.s==="crs")return P.sel=[],P.force=(i,s,r)=>r===2?1:r,te.surligner([]),ze(),di([]);let t=new Set(ss(n));P.sel=[...t],P.force=e?null:(i,s,r)=>t.has(s)?2:i.s==="ins"?0:r===2?1:r,te.surligner([...t].map(i=>[i,$[i].s==="mus"?[16,142,156,215]:[22,146,158,235]])),ze(),di(e?null:[])}function Th(){if(G("#consigne").hidden=!0,_e.n>=_e.l.length)return gy();let n=as();if(_e.dos=0,_e.fait=0,_e.mode==="trouver"){P.sel=[],P.force=null,te.surligner([]),di([]),ze(),_t("panneau");let e=Pp(it.z),t=_e.tout.flatMap(ss);_e.n||te.viser(e?t.filter(s=>$[s].r&Hs(it.z)):[0],e?{marge:.8,dir:[0,0,1]}:{marge:1,min:.92,dir:[0,0,1]}),!e&&!_e.n&&te.aller(te.monde([0,0,.865]),.92,[0,0,1],.45);let i=G("#consigne");i.innerHTML=`Touche sur le mod\xE8le (${_e.n+1}/${_e.l.length})<b>${ee(n.t)}</b><button data-p class="btn" style="margin-top:8px;color:var(--encre)">Montrer la r\xE9ponse</button>`,i.hidden=!1,i.querySelector("[data-p]").onclick=()=>Ca(-2);return}if(_e.mode,Mh(n),n.s!=="crs"&&te.viser(ss(n),{marge:1.7,dir:dy(n)}),_e.mode==="cartes")return Dp();if(_e.mode==="nommer"){let e=ss(n)[0];_e.q="Quelle est cette structure ?",_e.opt=is([n,...is(_e.tout.filter(t=>t!==n&&t.t!==n.t)).sort((t,i)=>Sh(e,t)-Sh(e,i)).slice(0,6).sort(()=>Math.random()-.5).slice(0,3)]).map(t=>[t.t,t===n])}else{let e=n.s==="mus"?[["o","Quelle est l\u2019origine"],["i","Quelle est la terminaison"],["n","Quelle est l\u2019innervation"],["a","Quelle est l\u2019action principale"]]:[["r","Quelles sont les racines"],["mo","Quel est le territoire moteur"],["c","Quelle atteinte ou quel signe clinique est typique"]],[t,i]=e[Math.random()*e.length|0],s=new Set([n[t]]);_e.q=`${n.t}\xA0: ${i[0].toLowerCase()+i.slice(1)}\xA0?`;let r=[];for(let a of is(_e.tout.length>8?_e.tout:Dn.filter(o=>o.s===n.s)))if(a[t]&&!s.has(a[t])&&(s.add(a[t]),r.push(a),r.length===3))break;_e.opt=is([n,...r]).map(a=>[a[t],a===n])}Np()}var Sh=(n,e)=>{let t=ss(e)[0];if(t==null)return 9;let i=te.centre(n),s=te.centre(t);return Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2])},dy=n=>{let e=ss(n)[0],t=te.centre(e),i={mus:1,os:1,ner:1}[n.s],s=t[1];return[t[0]<-.12?-.35:0,.05,s>.012&&i?-1:1]};function Dp(){let n=as();if(n.s==="crs")return fy(n);if(_e.dos){Mh(n,!0),Dt(["ins"]).then(()=>_e&&ze());let e=new Set(ss(n));P.force=(t,i,s)=>e.has(i)?2:t.s!=="ins"&&s===2?1:null,ze()}nt("panneau",Eh("Fiche")+(_e.dos?`<div class="corps"><h2 style="font-size:20px">${ee(n.t)}</h2>${hc(lc(n))}</div><div class="pied"><button class="btn" data-n="0">\xC0 revoir</button><button class="btn" data-n="1">H\xE9sitant</button><button class="btn pr" data-n="2">Je savais</button></div>`:`<div class="corps"><h2 style="font-size:22px;margin-bottom:4px">${ee(n.t)}</h2><p class="gd">${lc(n).slice(0,4).map(e=>e[0]).join(", ")} : essaie de tout dire avant de retourner la carte.</p></div><div class="pied"><button class="btn pr" data-j="retourne">Retourner la carte</button></div>`),_e.dos?.56:"peu"),_e.dos||G("#panneau").style.setProperty("--h","266px")}async function fy(n){let e=n.rx?await un.imagesRadio(n.rx[0]):"";!_e||as()!==n||nt("panneau",Eh("Cours")+(_e.dos?`<div class="corps"><h2 style="font-size:20px">${ee(n.t)}</h2><ul class="cle" style="margin-top:10px">${n.e.map(t=>`<li>${ee(t)}</li>`).join("")}</ul><button class="btn large" data-j="page">Lire la page compl\xE8te</button></div><div class="pied"><button class="btn" data-n="0">\xC0 revoir</button><button class="btn" data-n="1">H\xE9sitant</button><button class="btn pr" data-n="2">Je savais</button></div>`:`<div class="corps"><h2 style="font-size:22px;margin-bottom:4px">${ee(n.t)}</h2><p class="gd">Dis de t\xEAte ${n.e.length>1?`les ${n.e.length} points \xE0 retenir`:"le point \xE0 retenir"}, puis retourne la carte.</p>${e}</div><div class="pied"><button class="btn pr" data-j="retourne">Retourner la carte</button></div>`),.62)}function Up(n,e){let t=Di(n),i=Jn[t]||{b:0};i.b=e===0?0:e===1?Math.max(1,i.b):Math.min(6,i.b+1),i.d=Date.now()+ly[i.b]*cy-(i.b?4*36e5:0),Jn[t]=i,ct.ecrire("suivi",Jn)}function py(n){let e=as();Up(e,n),n===2?_e.ok++:n===0&&_e.rate.push(e),_e.n++,Th()}function Np(){nt("panneau",Eh(_e.mode==="nommer"?"Nommer":"Question")+`<div class="corps"><p class="quest">${ee(_e.q)}</p><div class="choix">${_e.opt.map(([n,e],t)=>`<button data-r="${t}" ${_e.fait?"disabled":""} class="${_e.fait?e?"ok":t===_e.rep?"ko":"":""}">${It(n)}</button>`).join("")}</div></div>${_e.fait?'<div class="pied"><button class="btn pr" data-j="suite">Continuer</button></div>':""}`,_e.mode==="nommer"?.5:.56)}function my(n){if(!_e||_e.fait)return;_e.fait=1,_e.rep=n;let e=_e.opt[n][1];e?_e.ok++:_e.rate.push(as()),_e.mode==="qcm"&&!e&&Up(as(),0),Np()}function Fp(){_e.n++,Th()}function Ca(n){if(!_e||_e.mode!=="trouver"||_e.fait||n===-1)return;let e=as(),t=ss(e),i=e._i!=null?[n,n-1]:[n],s=n>=0&&(e.k.includes($[n].k)&&$[n].s===e.s||$[n].s==="ins"&&$[n].mu.some(l=>t.includes(l)));_e.fait=1,s?_e.ok++:_e.rate.push(e);let r=n>=0?$[n].d:"r",a=e._i!=null?[ln.get(e.k[0]+"|os|"+r)??e._i]:uc(e,r||"r"),o=new Set(a);P.force=(l,h,u)=>o.has(h)?2:u===2&&!s?1:null,te.surligner([...a.map(l=>[l,[40,160,96,220]]),...s||n<0?[]:[[n,[220,70,40,220]]]]),!s&&n>=0&&(P.force=(l,h,u)=>o.has(h)||h===n?2:u===2?1:null),ze(),di([[te.centre(a[0]),"n",e.t],...s||n<0?[]:[[te.centre(n),"o",$[n].f]]]),s||te.viser(n>=0&&Sh(n,e)<.35?[...a,n]:a,{marge:2});let c=G("#consigne");c.innerHTML=`${s?"Exact":n<0?"Voici la r\xE9ponse":"Ce n\u2019est pas \xE7a. Tu as touch\xE9 : "+ee($[n].f)}<b>${ee(e.t)}</b><button class="btn" style="margin-top:8px;color:var(--encre)">Continuer</button>`,c.querySelector("button").onclick=Fp}function gy(){G("#consigne").hidden=!0,P.force=null,P.sel=[],te.surligner([]),di([]),ze(),te.aller(te.monde([0,0,.865]),.92,[0,0,1],.45);let n=[...new Set(_e.rate)];nt("panneau",`<div class="tete"><div><h2>${_e.ok} sur ${_e.l.length}</h2><p class="gd">${n.length?"\xC0 retravailler :":"Tout est juste. Tu peux \xE9largir la zone."}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${fe("x")}</button></div><div class="corps">${n.length?`<ul style="list-style:none">${n.map(e=>`<li style="padding:9px 0;border-top:1px solid var(--trait)"><b>${ee(e.t)}</b>${e.i?`<div class="gd">${ee(e.n||"")}</div>`:""}</li>`).join("")}</ul>`:""}</div><div class="pied"><button class="btn" data-j="fin">Terminer</button><button class="btn pr" data-j="refaire">Nouvelle session</button></div>`,.5)}var Vs=ct.lire("retours",[]),Ra=null;async function kp(){try{Ra=await window.claude?.use?.("db")||null}catch{Ra=null}if(Ra)for(let n of Vs)n.envoye||await zp(n)}async function zp(n){if(Ra)try{await Ra.doc("retours/"+n.id).set({texte:n.texte,structure:n.structure||"",piece:n.piece||"",vue:n.vue||"",date:n.date}),n.envoye=1,ct.ecrire("retours",Vs)}catch(e){console.warn("retour gard\xE9 localement",e)}}var Op=()=>`Retours Kin\xE9Atlas
`+Vs.map((n,e)=>`${e+1}. [${n.structure||"g\xE9n\xE9ral"}${n.piece?" \xB7 "+n.piece:""}] ${n.texte}`).join(`
`);function Ah(){let n=$[P.sel[0]];nt("panneau",`<div class="tete"><div><h2>Retours</h2></div>${Vs.length?'<button class="btn" id="fCopie">Copier tout</button>':""}<button class="rond" data-a="ferme" aria-label="Fermer les retours">${fe("x")}</button></div>
  <div class="corps" id="fl"><div class="msgs"><p class="msg">Dis ce qui va et ce qui ne va pas : forme, position, texte, bouton g\xEAnant. Si une structure est s\xE9lectionn\xE9e, la remarque lui est rattach\xE9e.</p>${Vs.map(e=>`<p class="msg moi">${ee(e.texte)}<small>${e.structure?ee(e.structure)+" \xB7 ":""}${new Date(e.date).toLocaleDateString("fr-FR")}${e.envoye?" \xB7 transmis":""}</small></p>`).join("")}</div></div>
  <div class="ecrire"><label for="ft">${n?"\xC0 propos de : "+ee(n.f):"Remarque g\xE9n\xE9rale"}</label><div class="l"><textarea id="ft" placeholder="Ex. : le tendon est trop court"></textarea><button class="btn pr" id="fe">Envoyer</button></div></div>`,.55),G("#fl").scrollTop=1e6,G("#fe").onclick=async()=>{let e=G("#ft").value.trim();if(!e)return G("#ft").focus();let t={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),texte:e,structure:n?.f,piece:n?n.k+(n.d?"."+n.d:""):"",vue:te.cam.position.toArray().map(i=>i.toFixed(2)).join(","),date:new Date().toISOString()};Vs.push(t),ct.ecrire("retours",Vs),await zp(t),Ah(),Tt(t.envoye?"Retour transmis":"Retour enregistr\xE9 sur cet appareil")},G("#fCopie")&&(G("#fCopie").onclick=async()=>{try{await navigator.clipboard.writeText(Op()),Tt("Retours copi\xE9s")}catch{G("#ft").value=Op(),G("#ft").select(),Tt("S\xE9lectionne et copie le texte")}})}var Hp=matchMedia("(min-width:700px),(min-width:560px) and (max-height:480px)"),Wr=()=>!Hp.matches,vc=()=>innerWidth<1100,Lh=[["peau","Peau","#d6a488"],["fas","Fascias, gaines et bourses","#d9cdb6"],["musS","Muscles superficiels","#a9463b"],["musP","Muscles profonds","#8a352c"],["lig","Ligaments et disques","#b9c4ae"],["os","Os et cartilages","#d8c59c"],["ins","Zones d\u2019insertion","#1e5fb4"],["ner","Nerfs","#e3b437"],["art","Art\xE8res","#c42c26"],["vei","Veines","#4262a0"],["coe","C\u0153ur","#ac423a"],["vis","Organes","#c98a7c"],["enc","Enc\xE9phale et \u0153il","#d3a99a"],["lym","Syst\xE8me lymphatique","#709854"]],Ch=[["Peau",["peau"],"#d6a488"],["Muscles",["musS","musP"],"#a9463b"],["Muscles profonds",["musP"],"#8a352c",1],["Os",["os"],"#d8c59c"],["Ligaments",["lig"],"#b9c4ae"],["Nerfs",["ner"],"#e3b437"],["Vaisseaux",["art","vei","coe"],"#c42c26"],["Organes",["vis","coe"],"#c98a7c"],["Insertions",["ins"],"#1e5fb4"]],yt=[["Tout le corps",null],["T\xEAte",["tete"]],["Cou",["cou"]],["Thorax et dos",["tronc"]],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Bassin et hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]]],by={r:"droit",l:"gauche","":""},P={couches:{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0},retire:new Set,passe:[],futur:[],toucheCache:!1,isole:null,sel:[],fantome:!1,region:0,vue:0,cote:"",force:null,jeu:null},te,$,Dn,ln=new Map,Kn=new Map,jn=new Map,ns,Vp=()=>({c:{...P.couches},r:[...P.retire],iso:P.isole,reg:P.region,cote:P.cote,f:P.fantome});function Bt(){P.passe.push(Vp()),P.passe.length>60&&P.passe.shift(),P.futur=[],Gp()}function Gp(){let[n,e]=document.querySelectorAll("#histo button");n.disabled=!P.passe.length,e.disabled=!P.futur.length,G("#histo").classList.toggle("vu",!!(P.passe.length||P.futur.length))}function $p(n){let[e,t]=n<0?[P.passe,P.futur]:[P.futur,P.passe],i=e.pop();i&&(t.push(Vp()),P.couches={...P.couches,...i.c},P.retire=new Set(i.r),P.isole=i.iso,P.region=i.reg,P.cote=i.cote,P.fantome=i.f,G("#regionT").textContent=yt[P.region][0],Gp(),Dt(Ns()).then(ze).catch(()=>{}),ze(),Tn==="couches"&&An("panneau")&&mc(),P.sel.length&&(P.retire.has(P.sel[0])?Yt([]):pc()))}var Ns=()=>Object.keys(P.couches).filter(n=>P.couches[n]),xy=/^(Anterior|Posterior) segment of eyeball$|^(Anterior|Posterior) chamber of eyeball$/,bc=n=>n.s==="mus"?n.sup?"musS":"musP":n.s,_y=n=>n.startsWith("mus")?"mus":n;async function Dt(n){let e=[...new Set(n.map(_y))].filter(t=>!te.paquets[t]);if(e.length)try{await Promise.all(e.map(t=>te.charger(t)))}catch(t){throw Tt("Impossible de charger cette couche. V\xE9rifie la connexion puis r\xE9essaie."),t}}function ze(){let n=new Set(P.sel),e=new Set(P.sel.flatMap(s=>jn.get(s)||[])),t=yt[P.region][1]?.reduce((s,r)=>s|1<<ns[r],0),i=P.isole&&new Set(P.isole);for(let s=0;s<$.length;s++){let r=$[s],a=P.couches[bc(r)];if(r.s==="ins"&&(e.has(s)?a=2:P.jeu&&(a=0)),P.retire.has(s)||r.nul||r.sx&&r.sx!==te.sexe){te.etat[s]=0;continue}if(t&&!(r.r&t)&&!n.has(s)&&!e.has(s)&&(a=0),P.cote&&r.d&&r.d!==P.cote&&(a=0),i?a=i.has(s)||e.has(s)?2:r.s==="os"&&a?1:0:P.fantome&&P.sel.length&&a===2&&!n.has(s)&&!e.has(s)&&(a=1),P.force){let o=P.force(r,s,a);o!=null&&(a=o)}a&&!i&&!n.has(s)&&xy.test(r.k)&&["Sclera","Cornea"].some(o=>!P.retire.has(ln.get(o+"|enc|"+r.d)))&&(a=0),n.has(s)&&!P.retire.has(s)&&!P.jeu&&(a=i&&P.insMode?1:2),te.etat[s]=a}te.appliquer(),Cy()}var Wp=[22,146,158,215];function Yt(n,{viser:e=!1,dir:t,montrer:i=!0}={}){P.sel=n,P.insMode=!1;let s=$[n[0]];te.surligner(n.map(a=>[a,s?.s==="mus"?[16,142,156,215]:s?.s==="ins"?[20,205,215,255]:Wp]));let r=[...new Set(n.map(a=>$[a].s))];if(n.some(a=>jn.has(a))&&r.push("ins"),n.length)for(let a of n)P.retire.delete(a);ze(),di(),i&&(n.length?pc():_t("info")),Dt(r).then(()=>{ze()}).catch(()=>{}),e&&n.length&&te.viser(n,{dir:t,marge:1.5})}var qp=[],jp={};function Xp(n){let e=$[P.sel[0]],t=e?.s==="mus"&&Kn.get(e.k+"|mus"),i=t&&jp[t.t]?.[n]||[];return e?.d==="l"?i.map(s=>[s[0],s[1]].map(r=>[-r[0],r[1],r[2]]).concat(ln.get($[s[2]].k+"|"+$[s[2]].s+"|l")??s[2])):i}function di(n){let e=n||[];if(!n){let t={};for(let s of P.sel)$[s].s==="ins"&&(t[$[s].ty]=[s]);for(let s of P.sel)for(let r of jn.get(s)||[]){let a=$[r].ty;(t[a]||=[]).push(r)}let i=te.sexe==="f"?1:0;for(let s of["o","e"]){let r=s==="o"?"Origine":"Terminaison";if(t[s]){let a=t[s].sort((o,c)=>te.rayon(c)-te.rayon(o))[0];e.push([te.centre(a),s,r])}else{let a=Xp(s);if(a.length&&e.push([a[a.length>>1][i],s,r]),P.insMode)for(let o of a)e.push([o[i],s+" pt3",""])}}}G("#etiq").innerHTML=e.map(t=>`<span class="${t[1]}">${ee(t[2])}</span>`).join(""),qp=e.map((t,i)=>[t[0],G("#etiq").children[i]]),te.sale()}function yy(){for(let[n,e]of qp){let[t,i,s]=te.ecran(n);e.style.opacity=s<1?1:0,e.style.transform=e.classList.contains("pt3")?`translate(${t-6}px,${i-6}px)`:`translate(${Math.max(4,Math.min(te.L-96,t+8))}px,${i-26}px)`}}var dc={peu:186,mi:.46,plein:.86};function nt(n,e,t="mi"){let i=G("#"+n);i.innerHTML='<div class="poignee"></div>'+e,i.classList.add("ouvre");for(let s of["info","panneau","grand"])s!==n&&(Wr()||vc()||n==="grand"||s==="grand")&&G("#"+s).classList.remove("ouvre");n!=="grand"&&ts(),i.style.setProperty("--h",typeof dc[t]=="number"&&dc[t]>1?dc[t]+"px":(dc[t]??t)*100+"dvh"),My(i,n),Ih(),Ui()}function _t(n){G("#"+n).classList.remove("ouvre"),n==="grand"&&ts(),Ih(),Ui()}var An=n=>G("#"+n).classList.contains("ouvre");function Ui(){if(!te)return;let n=document.body,e=An("grand"),t=An("panneau"),i=An("info");if(Wr()){let o=e?G("#grand"):i?G("#info"):t?G("#panneau"):null,c=o?Math.min(o.offsetHeight,te.H*.62):0;te.marges({l:0,r:0,t:56,b:c?56+c:112}),n.classList.toggle("feuilleO",!!o),n.classList.toggle("feuilleH",!!o&&o.offsetHeight>innerHeight*.62),n.style.removeProperty("--g"),n.style.removeProperty("--d");return}let s=G("#onglets").getBoundingClientRect().right+12,r=e?vc()?s:G("#grand").offsetWidth+s+12:t?G("#panneau").offsetWidth+s+12:s,a=i?G("#info").offsetWidth+24:12;n.classList.remove("feuilleO","feuilleH"),n.style.setProperty("--g",r+"px"),n.style.setProperty("--d",a+"px"),te.marges({l:r,r:a+60,t:64,b:innerHeight<480?50:64})}Hp.addEventListener("change",()=>{let n=["grand","info","panneau"].filter(An);(Wr()||vc())&&n.slice(1).forEach(e=>G("#"+e).classList.remove("ouvre")),Ui()});addEventListener("resize",()=>{clearTimeout(Ui.t),Ui.t=setTimeout(()=>{vc()&&An("info")&&G("#panneau").classList.remove("ouvre"),Ui()},120)});function My(n,e){let t=n.querySelector(".poignee"),i,s,r,a,o=0;t.onpointerdown=c=>{t.setPointerCapture(c.pointerId),i=c.clientY,s=n.offsetHeight,r=0,o=0,a=[c.timeStamp,c.clientY],n.classList.add("tire")},t.onpointermove=c=>{i!=null&&(r=i-c.clientY,c.timeStamp-a[0]>30&&(o=(c.clientY-a[1])/(c.timeStamp-a[0]),a=[c.timeStamp,c.clientY]),n.style.setProperty("--h",Math.max(80,s+r)+"px"))},t.onpointerup=t.onpointercancel=()=>{n.classList.remove("tire");let c=n.offsetHeight,l=innerHeight;i=null,Math.abs(r)<5?n.style.setProperty("--h",c<l*.6?"86dvh":"46dvh"):c<130||o>.7&&r<-30?e==="info"&&!P.jeu?Yt([]):P.jeu?n.style.setProperty("--h","186px"):_t(e):n.style.setProperty("--h",c<l*.33?"186px":c<l*.66?"46dvh":"86dvh"),setTimeout(Ui,230)}}var Tn=null;function Ih(){document.querySelectorAll("#onglets button").forEach(n=>n.classList.toggle("on",(An("panneau")||An("grand"))&&n.dataset.v===Tn))}function Tt(n,e){let t=G("#note");if(t.textContent=n,e){let i=document.createElement("button");i.textContent=e[0],i.onclick=()=>{t.classList.remove("vu"),e[1]()},t.append(i)}t.classList.add("vu"),clearTimeout(Tt.t),Tt.t=setTimeout(()=>t.classList.remove("vu"),e?4200:2600)}var lc=n=>n.s==="mus"?[["Origine",n.o,"o"],["Terminaison",n.i,"e"],["Innervation",n.n],["Action",n.a],["\xC0 savoir",n.c]]:n.s==="ner"?[["Racines",n.r],["Trajet",n.tj],["Territoire moteur",n.mo],["Territoire sensitif",n.se],["Clinique",n.c]]:[["Description",n.de],["Rep\xE8res palpables",n.rp],["Clinique",n.c]],hc=n=>`<dl class="f">${n.filter(e=>e[1]).map(([e,t,i])=>`<div><dt class="${i||""}">${e}</dt><dd>${It(t)}</dd></div>`).join("")}</dl>`,Sy=n=>Lh.find(e=>e[0]===bc(n))[1],Dh=n=>n.d?` (${by[n.d]})`:"";function Yp(n){let e=Kn.get($[n].k+"|"+$[n].s);if(!e)return[n];let t=e.k.map(i=>ln.get(i+"|"+e.s+"|"+$[n].d)).filter(i=>i!=null);return t.length?t:[n]}var wy=n=>n.match(/\(?([CTL]\d+)\)?$/)?.[1];function Pa(n){let e=$[n],t=e?.s==="mus"&&Kn.get(e.k+"|mus"),i=o=>(o||[]).map(c=>ln.get(c+"|os|"+e.d)??ln.get(c+"|os|")).filter(c=>c!=null),s=P.sel.length<2&&t?.vp?.[e.k],r=o=>Xp(o).map(c=>c[2]).filter(c=>$[c].s==="os"),a=(o,c)=>[...new Set([...o,...r(c)])];return t?{o:a(i(s?s[0]:t.vo),"o"),e:a(i(s?s[1]:t.ve),"e")}:{o:[],e:[]}}function Kp(){let n=new Map(P.sel.map(e=>[e,$[e].s==="ins"?[20,205,215,255]:Wp]));if(P.insMode&&P.sel.length){let e=Pa(P.sel[0]);for(let t of e.o)n.set(t,[208,60,40,205]);for(let t of e.e)n.set(t,n.has(t)?[132,60,168,205]:[36,96,205,205])}te.surligner([...n])}var fi=(n,e,t,i,s)=>`<button class="tuile${i?" on":""}" data-a="${n}"${i==null?"":` aria-pressed="${!!i}"`}${s?` aria-label="${s}"`:""}>${fe(e)}<span>${t}</span></button>`;function Ey(n,e){let t=$[n],i=t.mu[0],s=i!=null&&Kn.get($[i].k+"|mus"),r=t.ty==="o",a=i!=null?$[i].f:t.f.replace(/^\(|\)$/g,""),o=new Set([t.ty+t.b]),c=t.mu.flatMap(l=>jn.get(l)||[]).filter(l=>l!==n&&!$[l].nul&&!P.retire.has(l)&&!o.has($[l].ty+$[l].b)&&o.add($[l].ty+$[l].b)).sort((l,h)=>($[l].ty==="e")-($[h].ty==="e"));nt("info",`<div class="tete"><div><h2>${ee(a)}${t.d?`<span class="gd" style="font-weight:400;font-size:15px">${Dh(t)}</span>`:""}</h2><p class="gd"><i class="pt ${t.ty}"></i> ${r?"Origine":"Terminaison"} sur : ${ee($[t.b].f)}</p></div><button class="rond" data-a="ferme" aria-label="Fermer la fiche">${fe("x")}</button></div>
   <div class="tuiles">${fi("retire","oeilx","Cacher")}${fi("isole","isoler",P.isole?"Revenir":"Isoler",!!P.isole)}${fi("autour","fantome","Estomper",P.fantome,"Rendre le reste transparent")}${fi("zoom","zoom","Zoomer")}</div><div class="corps">${s?hc([[r?"Origine compl\xE8te":"Terminaison compl\xE8te",r?s.o:s.i,t.ty],["Action du muscle",s.a],["Innervation",s.n]]):""}
   <div class="liens zone">${i!=null?`<button class="btn pr" data-va="${i}">Voir le muscle</button>`:""}<button class="btn" data-va="${t.b}">Voir l\u2019os</button></div>
   ${c.length?`<h3>Autres insertions de ce muscle</h3><div class="liens">${c.map(l=>`<button class="lien" data-va="${l}"><i class="pt ${$[l].ty}"></i>${ee($[$[l].b].f)}</button>`).join("")}</div>`:""}<div class="bas"><button class="btn" data-a="signale">${fe("bulle")}Signaler une erreur</button></div></div>`,e||(Wr()?.46:"mi"))}function pc(n){if($[P.sel[0]].s==="ins")return Ey(P.sel[0],n);let e=P.sel[0],t=$[e],i=Kn.get(t.k+"|"+t.s),s=i?Yp(e):[e],r=P.sel.length>1,a=r?i.t:t.f,o="";i&&(o+=(!r&&s.length>1?`<p class="gd">Fait partie de l\u2019ensemble : ${ee(i.t)}.</p>`:"")+hc(lc(i)));let c=[...new Set(P.sel.flatMap(h=>jn.get(h)||[]))];if(t.s==="mus"){let h={};for(let m of c){let v=$[m].ty+$[m].b;h[v]||=m}let u=Object.values(h).sort((m,v)=>($[m].ty==="e")-($[v].ty==="e"));u.length&&(o+=`<h3>Insertions sur le mod\xE8le</h3><div class="liens">${u.map(m=>`<button class="lien" data-ins="${m}"><i class="pt ${$[m].ty}"></i>${ee($[$[m].b].f)}</button>`).join("")}</div>`);let d=Pa(e),p=(m,v)=>m.map(g=>`<button class="lien niv" data-niv="${g}"><i class="pt ${v}"></i>${wy($[g].k)||ee($[g].f)}</button>`).join("");d.o.length+d.e.length&&(o+=`<h3>Niveaux sur le mod\xE8le</h3>${d.o.length?`<p class="gd">Origine</p><div class="liens">${p(d.o,"o")}</div>`:""}${d.e.length?`<p class="gd">Terminaison</p><div class="liens">${p(d.e,"e")}</div>`:""}`),t.nv!=null&&(o+=`<h3>Nerf sur le mod\xE8le</h3><div class="liens"><button class="lien" data-va="${t.nv}">${ee($[t.nv].f)}</button></div>`)}if(t.s==="os"){let h={};$.forEach((d,p)=>{if(d.s==="ins"&&d.b===e&&!d.nul)for(let m of d.mu)h[d.ty+$[m].f]||=[d.ty,m]});let u=Object.values(h).sort((d,p)=>d[0]===p[0]?$[d[1]].f.localeCompare($[p[1]].f,"fr"):d[0]==="o"?-1:1);u.length&&(o+=`<h3>Muscles qui s\u2019y attachent (${u.length})</h3><p class="gd">Rouge : origine. Bleu : terminaison.</p><div class="liens">${u.map(([d,p])=>`<button class="lien" data-va="${p}"><i class="pt ${d}"></i>${ee($[p].f)}</button>`).join("")}</div>`)}if(t.s==="ner"){let h=$.flatMap((u,d)=>u.nv===e?[d]:[]);h.length&&(o+=`<h3>Muscles innerv\xE9s sur le mod\xE8le</h3><div class="liens">${h.map(u=>`<button class="lien" data-va="${u}">${ee($[u].f)}</button>`).join("")}</div>`)}t.aj&&(o+='<p class="gd">Pi\xE8ce ajout\xE9e au mod\xE8le d\u2019origine : trac\xE9 simplifi\xE9, cal\xE9 sur les rep\xE8res osseux.</p>'),o||(o=`<dl class="f"><div><dt>Syst\xE8me</dt><dd>${ee(Sy(t))}</dd></div>${t.g&&t.g!==t.f?`<div><dt>Groupe</dt><dd>${ee(t.g)}</dd></div>`:""}</dl><p class="gd">Pas encore de fiche d\xE9taill\xE9e pour cette structure.</p>`);let l=!!P.isole;nt("info",`<div class="tete"><div><h2>${ee(a)}${t.d?`<span class="gd" style="font-weight:400;font-size:15px">${Dh(t)}</span>`:""}</h2><p class="la">${ee(r?t.l.replace(/^Caput \w+ |^Pars \w+ /,""):t.l)}</p></div><button class="rond" data-a="ferme" aria-label="Fermer la fiche">${fe("x")}</button></div>
   <div class="tuiles">${fi("retire","oeilx","Cacher")}${fi("isole","isoler",l?"Revenir":"Isoler",l)}${fi("autour","fantome","Estomper",P.fantome,"Rendre le reste transparent")}${c.length||Pa(e).o.length+Pa(e).e.length?fi("insertions","insert","Insertions",P.insMode):fi("zoom","zoom","Zoomer")}${["mus","os","lig","ner","art","vei","vis"].includes(t.s)?fi("planche","planche","Planche"):""}</div><div class="corps">${o}<div class="bas">${s.length>1&&!r?`<button class="btn" data-a="entier">Voir ${t.s==="mus"?"le muscle entier":"l\u2019ensemble"}</button>`:""}<button class="btn" data-a="zoom">${fe("zoom")}Zoomer</button><button class="btn" data-a="signale">${fe("bulle")}Signaler une erreur</button></div></div>`,n||(Wr()?.46:"mi"))}G("#info").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=P.sel[0];if(e.dataset.va){let i=+e.dataset.va;return Bt(),P.isole=null,Jp(i),Yt([i],{viser:!0})}if(e.dataset.niv)return Rh(),te.viser([+e.dataset.niv],{marge:3.4});if(e.dataset.ins){let i=$[e.dataset.ins];return Rh(),te.viser([+e.dataset.ins],{marge:3.2,min:.03,dir:Ty(i)})}switch(e.dataset.a){case"ferme":return P.isole=null,Yt([]);case"autour":return Bt(),P.fantome=!P.fantome,ze(),pc();case"zoom":return te.viser(P.sel,{marge:1.25});case"isole":return Bt(),P.insMode=!1,Kp(),P.isole=P.isole?null:[...P.sel],ze(),pc(),te.viser(P.sel,{marge:1.4});case"retire":return Uh(P.sel);case"entier":return Yt(Yp(t),{viser:!0});case"insertions":return Bt(),Rh(),te.viser(P.sel,{marge:1.25});case"planche":return Tn="planches",xh(t);case"signale":return Li("retours")}});var Ty=n=>{let e=$[n.b],t=te.monde(te.centre(n.i)),i=te.monde(te.centre(e.i)),s=t.sub(i);return s.y*=.15,s.z+=Math.sign(s.z||1)*.01,s.lengthSq()>1e-6?s.toArray():void 0};function Rh(){let n=Pa(P.sel[0]);P.isole=[...new Set([...P.sel.flatMap(t=>jn.get(t)||[]).map(t=>$[t].b),...n.o,...n.e])],P.insMode=!0,Kp(),Dt(["ins"]).then(ze).catch(()=>{}),ze(),di();let e=G("#info [data-a=isole]");e&&(e.querySelector("span").textContent="Revenir",e.classList.add("on")),G("#info [data-a=insertions]")?.classList.add("on")}function Jp(n){let e=bc($[n]);P.couches[e]!==2&&!["ins"].includes(e)&&(P.couches[e]=2);let t=yt[P.region][1]?.reduce((i,s)=>i|1<<ns[s],0);t&&!($[n].r&t)&&Fs(0,!1)}function Uh(n){n=[...n],P.sel=[],te.surligner([]),Bt(),n.forEach(e=>P.retire.add(e)),ze(),di(),_t("info"),Tt(n.length>1?`${n.length} parties cach\xE9es`:`${$[n[0]].f} : cach\xE9`,["Annuler",()=>$p(-1)])}function Li(n){if(Tn===n&&An("panneau")&&!P.jeu)return _t("panneau");if(P.jeu&&n!=="reviser"&&rs(),(n==="planches"||n==="outils")&&Tn===n&&An("grand"))return Tn=null,_t("grand");Tn=n,n==="planches"&&Ps(),n==="outils"&&oc(),n==="couches"&&mc(),n==="reviser"&&Hr(),n==="cours"&&li(),n==="retours"&&Ah(),Ih()}var Vr=[["Peau",["peau"]],["Fascias",["fas"]],["Muscles superficiels",["musS"]],["Muscles profonds",["musP"]],["Ligaments",["lig"]],["Squelette",["os"]]];function Ay(){for(let n=0;n<Vr.length;n++)if(P.couches[Vr[n][1][0]]===2)return n;return Vr.length-1}function mc(){let n=Ay(),e=[...P.retire];nt("panneau",`<div class="tete"><div><h2>Couches</h2></div><button class="btn" data-tout>Tout r\xE9afficher</button><button class="rond" data-a="ferme" aria-label="Fermer les couches">${fe("x")}</button></div><div class="corps">
   <div class="peau"><label for="diss">Dissection : <b id="dissT">${Vr[n][0]}</b></label><input id="diss" type="range" min="0" max="5" step="1" value="${n}"><div class="ech"><span>Surface</span><span>Squelette</span></div></div>
   ${e.length?`<h3>Parties cach\xE9es (${e.length})</h3><div class="liens" style="padding-bottom:14px">${e.slice(-24).reverse().map(i=>`<button class="lien" data-rendre="${i}">${fe("oeil")}${ee($[i].f)}${$[i].d?Dh($[i]):""}</button>`).join("")}</div>`:""}
   ${Lh.map(([i,s,r])=>`<div class="couche" data-l="${i}"><label class="inter"><input type="checkbox" data-c="${i}" ${P.couches[i]?"checked":""}><i style="--c:${r}"></i><span>${s}</span></label><button class="btn ${P.couches[i]===1?"on":""}" data-transp="${i}" aria-pressed="${P.couches[i]===1}" aria-label="Transparent : ${s}" title="Transparent" ${P.couches[i]?"":"hidden"}>${fe("fantome")}</button><button class="btn" data-seul="${i}" aria-label="Afficher seulement : ${s}">Seul</button></div>`).join("")}
   <h3>C\xF4t\xE9 affich\xE9</h3><div class="seg">${[["","Les deux"],["r","Droit"],["l","Gauche"]].map(([i,s])=>`<button data-cote="${i}" class="${P.cote===i?"on":""}">${s}</button>`).join("")}</div></div>`),G("#diss").onchange=()=>{};let t=!1;G("#diss").oninput=i=>{t||(Bt(),t=!0);let s=+i.target.value;G("#dissT").textContent=Vr[s][0],Vr.forEach(([,r],a)=>r.forEach(o=>P.couches[o]=a>=s?2:0)),s<=1&&(P.couches.fas=s<=1?2:0),P.isole=null,La()}}function La(){document.querySelectorAll("[data-l]").forEach(n=>{let e=P.couches[n.dataset.l];n.querySelector("input").checked=!!e;let t=n.querySelector("[data-transp]");t.hidden=!e,t.classList.toggle("on",e===1),t.setAttribute("aria-pressed",e===1)}),ze(),Dt(Ns()).then(ze).catch(()=>{})}document.querySelectorAll("#onglets button").forEach(n=>n.onclick=()=>Li(n.dataset.v));G("#panneau").addEventListener("change",n=>{let e=n.target.dataset.c;e&&(Bt(),P.couches[e]=n.target.checked?2:0,P.isole=null,La())});G("#panneau").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=e.dataset;if(t.a==="ferme")return _t("panneau");if(t.transp)return Bt(),P.couches[t.transp]=P.couches[t.transp]===1?2:1,La();if(t.seul){Bt();for(let i in P.couches)P.couches[i]=i===t.seul?2:0;return P.isole=null,La()}if(t.rendre)return Bt(),P.retire.delete(+t.rendre),ze(),mc();if("tout"in t)return Bt(),P.retire.clear(),P.isole=null,P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),ze(),mc();if(t.cote!=null)return Bt(),P.cote=t.cote,document.querySelectorAll("[data-cote]").forEach(i=>i.classList.toggle("on",i===e)),ze()});function Cy(){let n=G("#rapide");n.children.length||(n.innerHTML=Ch.map(([e,,t],i)=>`<button data-q="${i}" style="--c:${t}"><i></i>${e}</button>`).join(""),n.onclick=e=>{let t=e.target.closest("button");if(!t)return;Bt();let[,i,,s]=Ch[t.dataset.q],r=t.classList.contains("on");if(s){let a=!P.couches.musS&&P.couches.musP;P.couches.musP=2,P.couches.musS=a?2:0}else for(let a of i)P.couches[a]=r?0:2;P.isole=null,ze(),Dt(Ns()).then(ze).catch(()=>{}),Tn==="couches"&&An("panneau")&&La()}),Ch.forEach(([,e,,t],i)=>{let s=n.children[i],r=t?!!P.couches.musP&&!P.couches.musS:e.some(a=>P.couches[a]);s.classList.toggle("on",r),s.setAttribute("aria-pressed",r)})}function Fs(n,e=!0,t){if(P.region=n,P.isole=null,G("#regionT").textContent=yt[n][0],ze(),!e)return;if(!n)return Ia(P.vue);let i=yt[n][1].reduce((r,a)=>r|1<<ns[a],0),s=$.flatMap((r,a)=>r.s==="os"&&(r.r===i||n>11&&!(r.r&~i))&&(!r.d||r.d===(P.cote||"r")||yt[n][1].some(o=>["tete","cou","tronc","bassin"].includes(o)))?[a]:[]);te.viser(s.length?s:$.flatMap((r,a)=>r.s==="os"&&r.r&i&&r.d!=="l"?[a]:[]),{marge:.82,dir:t||Nh[P.vue][1]})}var Nh=[["Face",[0,0,1]],["Dos",[0,0,-1]],["C\xF4t\xE9 droit",[-1,0,.02]],["C\xF4t\xE9 gauche",[1,0,.02]],["Dessus",[0,1,.02]],["Dessous",[0,-1,.02]]];function Ia(n){P.vue=n;let e=Nh[n][1];if(P.sel.length)return te.viser(P.sel,{dir:e,marge:1.6});if(P.region)return Fs(P.region);te.aller(te.monde([0,0,.865]),.92,e,.45)}function Fh(n,e){let t=G("#menu");t.innerHTML=e.map((r,a)=>r?`<button role="menuitem" data-i="${a}" class="${r[2]?"on":""}">${ee(r[0])}${r[2]?fe("ok"):""}</button>`:"<hr>").join(""),t.hidden=!1;let i=n.getBoundingClientRect(),s=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-s-8,i.left<innerWidth/2?i.left:i.right-s))+"px",t.style.top=Math.min(i.bottom+6,innerHeight-t.offsetHeight-8)+"px",t.onclick=r=>{let a=r.target.closest("button");a&&(t.hidden=!0,e[a.dataset.i][1]())},setTimeout(()=>addEventListener("pointerdown",function r(a){t.contains(a.target)||(t.hidden=!0),removeEventListener("pointerdown",r,!0)},!0))}G("#region").onclick=n=>Fh(n.currentTarget,[...yt.map((e,t)=>[e[0],()=>{Bt(),Fs(t)},t===P.region])]);var fc=matchMedia("(pointer:fine)").matches,Oh=n=>{let e=G("#aide");return e.innerHTML=n,e.open||e.showModal(),e.onclick=t=>{(t.target===e||t.target.closest("[data-f]"))&&e.close()},e};Qh(Oh,Tt);var Ry=ed();function Zp(n){let e=[["tourner",fc?"Glisser":"Un doigt","Tourner autour du corps"],["zoom",fc?"Molette":"Deux doigts",fc?"Zoomer. Clic droit pour d\xE9placer":"Zoomer et d\xE9placer"],["doigt",fc?"Cliquer":"Toucher","Ouvrir la fiche de cette partie"],["couches","Couches","De la peau au squelette, afficher ou cacher"],["cours","Mon cours","Choisir les mati\xE8res et les parties du corps \xE0 r\xE9viser"]],t=Oh(`<div class="logo">${G("#marque").innerHTML}</div><h2 id="aideT">${n?"Bienvenue dans Kin\xE9Atlas 3D":"Comment \xE7a marche"}</h2><ul>${e.map(([i,s,r])=>`<li>${fe(i)}<div><b>${s}</b><span>${r}</span></div></li>`).join("")}</ul><div class="pied"><button class="btn" data-f data-rev>Cr\xE9er mon cours</button><button class="btn pr" data-f autofocus>Explorer le mod\xE8le</button></div>`);t.querySelector("[data-rev]").onclick=()=>{Tn==="cours"&&An("panneau")||Li("cours")}}var Py="Mod\xE8les : Z-Anatomy (CC BY-SA 4.0), d\u2019apr\xE8s BodyParts3D, \xA9 The Database Center for Life Science. Peau : BodyParts3D. Corps f\xE9minin : peau et visage Human Base Meshes de Blender Studio (CC0, issus de scans), mains de BodyParts3D adapt\xE9es ; bassin, os des jambes, ut\xE9rus, ovaires, trompes et glandes mammaires du Visible Human (HuBMAP, CC BY 4.0) ; muscles, vaisseaux et nerfs adapt\xE9s de l\u2019homme ; vagin sch\xE9matique. Maillages all\xE9g\xE9s et modifi\xE9s pour Kin\xE9Atlas. Fiches \xE0 v\xE9rifier avec tes cours.",Ly=()=>Oh(`<div class="logo">${G("#marque").innerHTML}</div><h2 id="aideT">Kin\xE9Atlas 3D</h2><p>Atlas d\u2019anatomie et r\xE9visions pour \xE9tudiants en kin\xE9sith\xE9rapie. Les fiches sont \xE0 v\xE9rifier avec tes cours.</p><p class="credit">${Py}</p><div class="pied"><button class="btn pr" data-f autofocus>Fermer</button></div>`);G("#marque").onclick=n=>{let e=document.documentElement.dataset.theme==="sombre";Fh(n.currentTarget,[["Comment \xE7a marche",()=>Zp()],["R\xE9gler l\u2019affichage",()=>{Li("cours"),setTimeout(()=>G("#panneau [data-k=reglages]")?.click(),60)}],["Donner un retour",()=>Li("retours")],[e?"Passer en fond clair":"Passer en fond sombre",()=>va(e?"clair":"sombre")],...wc()?[[/Android|iPhone|iPad/.test(navigator.userAgent)||navigator.maxTouchPoints>1?"Ajouter \xE0 l\u2019\xE9cran d\u2019accueil":"Installer l\u2019appli",()=>Fa()]]:[],["\xC0 propos et cr\xE9dits",Ly]])};function Qp(){let n=G("meta[name=theme-color]");n&&(n.content=document.documentElement.dataset.theme==="sombre"?"#1a2529":"#e6eae8")}Qp();function va(n){document.documentElement.dataset.theme=n,Qp(),ct.ecrire("theme",n),te?.sale()}G("#outils").onclick=n=>{let e=n.target.closest("button");if(e)switch(e.dataset.o){case"vue":return Fh(e,Nh.map((t,i)=>[t[0],()=>Ia(i),i===P.vue]));case"cacher":return P.toucheCache=!P.toucheCache,e.setAttribute("aria-pressed",P.toucheCache),Tt(P.toucheCache?"Touche chaque partie \xE0 cacher. Retouche l\u2019\u0153il pour arr\xEAter.":"Le toucher s\xE9lectionne \xE0 nouveau");case"coupe":return P.jeu&&rs(),Tn="planches",Ta();case"raz":return Bt(),P.retire.clear(),P.isole=null,P.fantome=!1,P.toucheCache=!1,G("[data-o=cacher]").setAttribute("aria-pressed",!1),P.jeu||(Yt([]),P.region=0,G("#regionT").textContent=yt[0][0]),ts(),_t("grand"),Ia(0),ze()}};G("#histo").onclick=n=>{let e=n.target.closest("button");e&&$p(+e.dataset.h)};G("#corps").onclick=async n=>{let e=n.target.closest("button");if(!e||e.dataset.x===te.sexe)return;let t=i=>document.querySelectorAll("#corps button").forEach(s=>{s.classList.toggle("on",s.dataset.x===i),s.setAttribute("aria-pressed",s.dataset.x===i)});t(e.dataset.x);try{await te.changerCorps(e.dataset.x),ct.ecrire("corps",e.dataset.x)}catch{return t(te.sexe),Tt("Impossible de charger ce corps. V\xE9rifie la connexion puis r\xE9essaie.")}P.sel.some(i=>$[i].sx&&$[i].sx!==te.sexe)&&Yt([]),ze(),bh(),P.sel.length?te.viser(P.sel,{marge:1.5}):P.jeu||(P.region?Fs(P.region):Ia(P.vue))};var Gr=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’\-()]/g," "),Iy=[["ulnaire","cubital"],["ulna","cubitus"],["fibula","perone"],["fibulaire","peronier sciatique poplite externe"],["scapula","omoplate"],["patella","rotule"],["axillaire","circonflexe"],["supra epineux","sus epineux"],["infra epineux","sous epineux"],["subscapulaire","sous scapulaire"],["brachioradial","long supinateur"],["supinateur","court supinateur"],["tibial anterieur","jambier anterieur"],["tibial posterieur","jambier posterieur"],["nerf tibial","sciatique poplite interne"],["gastrocnemien","jumeau jumeaux mollet triceps sural"],["soleaire","triceps sural mollet"],["piriforme","pyramidal du bassin"],["gracile","droit interne"],["sartorius","couturier"],["sterno cleido","scom sternocleidomastoidien"],["quadriceps","droit anterieur vaste crural"],["talus","astragale"],["naviculaire","scaphoide tarsien"],["fessier","gluteal"],["dentele anterieur","grand dentele"],["carpe","palmaire radial cubital"],["elevateur de la scapula","angulaire de l omoplate"],["ischio","ischiojambier"],["biceps femoral","ischio jambier"],["semi tendineux","demi tendineux ischio jambier"],["semi membraneux","demi membraneux ischio jambier"],["calcaneen","achille"],["calcaneus","calcaneum"],["glutealis","fessier"],["coxal","iliaque bassin"],["tenseur du fascia","tfl"],["croise","lca lcp"]],Bp;function Dy(n){Bp||=(()=>{let i=new Map;return $.forEach((s,r)=>{if(s.s==="ins"||s.d==="l"||s.s==="peau"&&s.sx==="f"&&!/areola/.test(s.k))return;let a=Kn.get(s.k+"|"+s.s),o=Gr(`${s.f} ${s.l} ${a?a.t:""}`).replace(/\s+/g," ");for(let[c,l]of Iy)o.includes(c)&&(o+=" "+l);i.set(r,o)}),i})();let e=Gr(n).split(/\s+/).filter(Boolean);if(!e.length)return[];let t=[];for(let[i,s]of Bp){if(!e.every(a=>s.includes(a)))continue;let r=Gr($[i].f);t.push([(r.startsWith(e[0])?0:(" "+r).includes(" "+e[0])?1:3)+({mus:0,os:.1,ner:.3}[$[i].s]??.8)+r.length/200,i])}return t.sort((i,s)=>i[0]-s[0]).slice(0,40).map(i=>i[1])}var os="",em=[],kh=n=>{os=n==="outils"?n:"",G("#recherche").hidden=!1;let e=G("#q");e.value="",e.placeholder=os?"Ex. : PFD, vaccin, IMC, AVC":"Ex. : delto\xEFde, radius, vaccin, PFD",Ph(),e.focus(),un.pretRecherche().then(Ph)},xc=()=>G("#recherche").hidden=!0;G("#cherche").onclick=()=>kh(Tn==="outils"&&An("grand")?"outils":"");document.addEventListener("ka:outils",()=>{Tn="outils",ai("outils")});document.addEventListener("ka:chercher",n=>kh(n.detail));G("#rFerme").onclick=xc;G("#recherche").onclick=n=>{n.target.id==="recherche"&&xc()};function Ph(){let n=G("#q").value,e=Dy(n),t=un.trouver(n,Gr),i=m=>`<p class="rt">${m}</p>`,s=t.filter(m=>m.fort),r=os?t.slice(0,30):s.slice(0,5),a=os?[]:t.filter(m=>!r.includes(m)).slice(0,e.length?5:15);em=[...r,...a];let o=(m,v)=>`<button data-o="${v}"><span class="ro-i">${fe(m.ic)}</span><div>${ee(m.t)}<div class="so">${ee(m.s)}</div></div></button>`,c=m=>{let v=$[m],g=Lh.find(f=>f[0]===bc(v));return`<button data-i="${m}"><i class="pt" style="background:${g[2]}"></i><div>${ee(v.f)}<div class="la">${ee(v.l)}</div></div><small>${g[1].split(",")[0]}</small></button>`},l=e.slice(0,os?8:40),h=!os&&l.length&&Gr($[l[0]].f).startsWith(Gr(n).trim()),u=l.length?i("Anatomie")+l.map(c).join(""):"",d=r.length?i("Cours et calculs")+r.map((m,v)=>o(m,v)).join(""):"",p=a.length?i(r.length?"Aussi dans les cours":"Dans les cours")+a.map((m,v)=>o(m,v+r.length)).join(""):"";G("#res").innerHTML=n.trim()?!e.length&&!t.length?`<p class="gd" style="padding:12px 8px">Rien ne correspond \xE0 \xAB ${ee(n)} \xBB. Essaie un seul mot, ou le nom latin pour l\u2019anatomie.</p>`:h?u+d+p:d+u+p:`<p class="gd" style="padding:12px 8px">${os?"Cherche un cours, un calcul, une \xE9chelle ou une maladie.":"Cherche un muscle, un os, un nerf, un cours ou un calcul."}</p>`}G("#q").oninput=Ph;G("#q").onkeydown=n=>{n.key==="Escape"&&xc(),n.key==="Enter"&&G("#res button")?.click()};G("#res").onclick=n=>{let e=n.target.closest("button");if(!e)return;if(xc(),P.jeu&&rs(),e.dataset.o){let i=em[+e.dataset.o];_t("info"),_t("panneau"),ts(),ai("outils"),Tn="outils",i.g();return}os&&_t("grand");let t=+e.dataset.i;Bt(),P.isole=null,$[t].sx&&$[t].sx!==te.sexe&&G(`#corps [data-x=${$[t].sx}]`).click(),Jp(t),P.fantome=$[t].s!=="peau",Yt([t],{viser:!0})};addEventListener("keydown",n=>{n.target.matches("input,textarea")||(n.key==="/"&&(n.preventDefault(),kh()),n.key==="Escape"&&(P.jeu?rs():(P.isole=null,Yt([]))),(n.key==="Delete"||n.key==="Backspace")&&P.sel.length&&!P.jeu&&Uh(P.sel))});Yh({fermer:_t,jeu:()=>!!P.jeu,deselectionner:()=>{P.isole=null,Yt([])},grandir:n=>{Wr()&&(G("#"+n).style.setProperty("--h","86dvh"),setTimeout(Ui,230))}});{let n=ct.lire("theme",null);va(n||(matchMedia("(prefers-color-scheme: dark)").matches?"sombre":"clair")),n||ct.ecrire("theme",null)}(async()=>{let n=(e,t)=>{G("#chargeT").textContent=e,G("#chargeB").style.width=t+"%"};try{let[e,t,i]=await Promise.all([gn("structures.json"),gn("fiches.json"),gn("reperes.json").catch(()=>({}))]);jp=i,n("Chargement du squelette\u2026",25),$=e.S,Dn=t,ns=Object.fromEntries(e.regions.map((s,r)=>[s,r])),$.forEach((s,r)=>{if(ln.set(s.k+"|"+s.s+"|"+s.d,r),s.s==="ins")for(let a of s.mu)jn.has(a)||jn.set(a,[]),jn.get(a).push(r)}),Dn.forEach(s=>s.k.forEach(r=>Kn.set(r+"|"+s.s,s))),te=new Oo(G("#c"),e),te.enImage.push(yy);for(let s of["selectstart","contextmenu","dragstart"])G("#scene").addEventListener(s,r=>r.preventDefault());window.__KA={M:te,E:P,S:$,R:Zo,P:ya,CO:Fr,acte:Bt,selectionner:Yt,rendre:ze,assurer:Dt,montrer:Li,choisirRegion:Fs,vue:Ia},ze(),Ui(),te.aller(te.monde([0,0,.865]),.92,[0,0,1],.45),Us(),await te.charger("os"),n("Chargement des muscles\u2026",60),await Promise.all(["mus","lig","enc"].map(s=>te.charger(s))),ze(),G("#charge").remove(),G("#charge")?.remove(),Ry.then(()=>{ct.lire("vu",0)?nh():(ct.ecrire("vu",1),Zp(!0))}),kp(),ct.lire("corps","h")==="f"&&G("#corps [data-x=f]").click();for(let s of["peau","ins","ner","art","vei","fas","vis","coe","lym"])await te.charger(s).catch(()=>{})}catch(e){console.error(e),n("Le mod\xE8le n\u2019a pas pu se charger. V\xE9rifie la connexion, puis recharge la page.",0)}})();var $r=null,gc=G("#c");gc.addEventListener("pointerdown",n=>{$r=$r?{n:9}:{x:n.clientX,y:n.clientY,t:performance.now(),n:1}});gc.addEventListener("pointerup",n=>{let e=$r;if($r=null,!e||e.n>1||!te||Math.hypot(n.clientX-e.x,n.clientY-e.y)>7||performance.now()-e.t>600)return;let t=gc.getBoundingClientRect(),i=te.pointer(n.clientX-t.left,n.clientY-t.top);if(P.jeu)return Ca(i);if(P.toucheCache){i>=0&&Uh([i]);return}if(i<0){P.sel.length&&(P.isole=null,Yt([]));return}Yt([i])});gc.addEventListener("pointercancel",()=>$r=null);addEventListener("pointerdown",n=>{n.isPrimary&&($r=null)},!0);for(let n of["gesturestart","gesturechange"])document.addEventListener(n,e=>e.preventDefault(),{passive:!1});if("serviceWorker"in navigator&&window.__KA_PWA){let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(e=>e.update()).catch(()=>{}),navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&location.reload()})}export{Lh as COUCHES,P as E,Dn as FI,te as M,yt as REGIONS,$ as S,Bt as acte,Ns as actives,Zp as aide,Dt as assurer,lc as champs,Fs as choisirRegion,hc as dl,di as etiqueter,_t as fermer,Kn as ficheDe,Yp as freres,jn as insDe,Ui as marges,Li as montrer,Pa as niveaux,Tt as noter,nt as ouvrir,ln as parCle,ns as regBit,ze as rendre,Uh as retirer,Yt as selectionner,va as theme};
