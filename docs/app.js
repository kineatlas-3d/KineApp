var Mp=Object.defineProperty;var Cr=(n,e)=>{for(var t in e)Mp(n,t,{get:e[t],enumerable:!0})};var W=n=>document.querySelector(n),oe=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),_e=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`,wt={lire(n,e){try{return JSON.parse(localStorage.getItem("ka."+n))??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("ka."+n,JSON.stringify(e))}catch{}}},Tt=n=>{let e=String(n??"").split(" // ");return e.length===1?oe(n):e.map(t=>{let i=t.match(/^([^:]{2,60}) : (.*)$/);return`<span class="pz">${i?`<b>${oe(i[1])}</b> ${oe(i[2])}`:oe(t)}</span>`}).join("")};var fu=(n,e,t)=>{for(let i=n;i&&i!==e.parentElement;i=i.parentElement){let[s,r,a]=t==="y"?[i.scrollHeight,i.clientHeight,i.scrollTop]:[i.scrollWidth,i.clientWidth,i.scrollLeft];if(s>r+2&&a>1&&/auto|scroll/.test(getComputedStyle(i)[t==="y"?"overflowY":"overflowX"]))return!0}return!1},Sp=n=>{let e=n.closest(".zoomable");return e&&/scale\((?!1\))/.test(e.style.transform)},pu=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function ws(n,e){let t=null,i=()=>n.querySelector(".corps")||n,s=(c,l)=>{c.style.transform=l},r=()=>{n.classList.remove("tire"),s(n,""),i()!==n&&(i().style.transition="",s(i(),"")),n.style.opacity=""};n.addEventListener("touchstart",c=>{t&&(r(),t=null);let l=c.target;if(c.touches.length!==1||e.libre?.()===!1||l.closest("input,select,textarea,.poignee")||Sp(l))return;let u=c.touches[0];t={x:u.clientX,y:u.clientY,c:l,h:"",p:[[c.timeStamp,u.clientX,u.clientY]]}},{passive:!0}),n.addEventListener("touchmove",c=>{if(!t)return;if(c.touches.length>1){r(),t=null;return}let l=c.touches[0],u=l.clientX-t.x,h=l.clientY-t.y;if(t.p.push([c.timeStamp,l.clientX,l.clientY]),t.p.length>6&&t.p.shift(),!t.h){if(Math.max(Math.abs(u),Math.abs(h))<4)return;let d=!!t.c.closest(".tete");if(Math.abs(h)>Math.abs(u)?t.h=h>0&&e.ferme&&(d||!fu(t.c,n,"y"))?"bas":h<0&&d&&e.monte?"haut":"non":t.h=u>0&&e.recule&&u>Math.abs(h)*1.4&&!fu(t.c,n,"x")?"droite":"non",t.h==="non"||!c.cancelable){t=null;return}t.h==="bas"&&(n.classList.add("tire"),document.activeElement?.blur?.()),t.h==="droite"&&(i().style.transition="none")}c.cancelable&&c.preventDefault(),t.h==="bas"?s(n,`translateY(${Math.max(0,h)}px)`):t.h==="droite"&&s(i(),`translateX(${Math.max(0,u*.6).toFixed(1)}px)`)},{passive:!1});let a=c=>{if(!t)return;let l=t,u=c.changedTouches[0],h=u.clientX-l.x,d=u.clientY-l.y,[p,g,v]=l.p[0],m=Math.max(16,c.timeStamp-p),f=(u.clientX-g)/m,w=(u.clientY-v)/m,M=c.type==="touchend";if(t=null,!!l.h){if(l.h==="bas"&&M&&(d>Math.min(170,n.offsetHeight*.3)&&w>-.1||d>28&&w>.45))return o(d);if(r(),l.h==="haut"&&M&&d<-24&&e.monte(),l.h==="droite"&&M&&(h>innerWidth*.38&&f>-.1||h>45&&f>.3)){e.recule();let b=i();b!==n&&n.classList.contains("ouvre")&&(b.classList.remove("revient"),b.offsetWidth,b.classList.add("revient"))}}},o=c=>{if(n.classList.remove("tire"),e.feuille&&/transform/.test(getComputedStyle(n).transitionProperty)){n.offsetWidth,e.ferme(),s(n,"");return}n.style.transition=pu()?"none":"transform .18s ease-in, opacity .18s",s(n,`translateY(${c+90}px)`),n.style.opacity=0,setTimeout(()=>{e.ferme(),n.style.transition=n.style.opacity="",s(n,"")},pu()?0:180)};n.addEventListener("touchend",a,{passive:!0}),n.addEventListener("touchcancel",a,{passive:!0})}var wp=()=>[...document.querySelectorAll("#grand .tete button")].find(n=>/^Revenir/.test(n.getAttribute("aria-label")||""));function mu({fermer:n,deselectionner:e,jeu:t,grandir:i}){let s=()=>(wp()||W("#grand .tete [data-p=ferme]"))?.click(),r=h=>W(h).classList.contains("ouvre"),a=()=>!t();ws(W("#grand"),{feuille:1,libre:a,recule:s,monte:()=>i("grand"),ferme:()=>W("#grand .tete [data-p=ferme]")?W("#grand .tete [data-p=ferme]").click():n("grand")}),ws(W("#panneau"),{feuille:1,libre:a,monte:()=>i("panneau"),ferme:()=>n("panneau")}),ws(W("#info"),{feuille:1,libre:a,monte:()=>i("info"),ferme:e}),ws(W("#menu"),{ferme:()=>{W("#menu").hidden=!0}}),ws(W("#recherche .rech"),{ferme:()=>{W("#recherche").hidden=!0}}),ws(W("#aide"),{ferme:()=>W("#aide").close()});let o=()=>W("#aide").open||!W("#recherche").hidden||!W("#menu").hidden||["#grand","#info","#panneau"].some(r),c=!1,l=()=>{if(!(c||!o()))try{history.pushState({ka:1},""),c=!0}catch{}};addEventListener("popstate",()=>{c=!1,W("#aide").open?W("#aide").close():W("#recherche").hidden?W("#menu").hidden?t()||(r("#grand")?s():r("#info")?e():r("#panneau")&&n("panneau")):W("#menu").hidden=!0:W("#recherche").hidden=!0,setTimeout(l,0)});let u=new MutationObserver(l);for(let h of["#grand","#info","#panneau","#menu","#recherche","#aide"])u.observe(W(h),{attributes:!0,attributeFilter:["class","hidden","open"]});addEventListener("click",()=>setTimeout(l,0),!0)}var ji=navigator.userAgent,Ep=/iPad/.test(ji)||/Macintosh/.test(ji)&&navigator.maxTouchPoints>1,Ai=Ep||/iPhone|iPod/.test(ji),Jo=/Android/.test(ji),Tp=()=>!!window.__KA_PWA,Ap=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,Ko=/FBAN|FBAV|Instagram|Snapchat|musical_ly|TikTok|Bytedance|LinkedInApp|Pinterest|\bLine\/|GSA\/|; wv\)/.test(ji)||Ai&&!/Safari\//.test(ji),Cp='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M8 7l4-3.8L16 7M8 10H6.5A1.5 1.5 0 0 0 5 11.500v7A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.500v-7a1.5 1.5 0 0 0-1.5-1.500H16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',vu=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${n.map(([e,t])=>`<circle cx="${e}" cy="${t}" r="1.9"/>`).join("")}</svg>`,Rp=vu([[5,12],[12,12],[19,12]]),gu=vu([[12,5],[12,12],[12,19]]),Pp='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',Ip='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/></svg>',ma='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 8.500v7M8.5 12h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';function Lp(){return Ko?[[Ai?Rp:gu,"Ouvre le menu de cette page","Souvent trois points, en haut ou en bas"],[Ip,Ai?"Choisis d\u2019ouvrir dans Safari":"Choisis d\u2019ouvrir dans le navigateur","Sinon, copie le lien et colle-le dans "+(Ai?"Safari":"Chrome")],[ma,"Suis les \xE9tapes qui s\u2019afficheront","Elles seront adapt\xE9es \xE0 ton navigateur"]]:Ai?[[Cp,"Touche Partager","Comme pour envoyer la page \xE0 un ami. Bouton en haut ou en bas, parfois rang\xE9 derri\xE8re les trois points"],[ma,"Choisis \xAB Sur l\u2019\xE9cran d\u2019accueil \xBB","Le petit logo plus, sous Messages et WhatsApp. Fais d\xE9filer vers le bas si besoin"],[_e("ok"),"Touche \xAB Ajouter \xBB","En haut \xE0 droite"]]:/SamsungBrowser/.test(ji)?[[Pp,"Ouvre le menu","Les trois traits, en bas \xE0 droite"],[ma,"Choisis \xAB Ajouter la page \xE0 \xBB","Puis \xAB \xC9cran d\u2019accueil \xBB"],[_e("ok"),"Touche \xAB Ajouter \xBB","L\u2019ic\xF4ne appara\xEEt avec tes applis"]]:[[gu,"Ouvre le menu du navigateur","Les trois points, en haut ou en bas \xE0 droite"],[ma,"Choisis \xAB Ajouter \xE0 l\u2019\xE9cran d\u2019accueil \xBB","Ou \xAB Installer l\u2019application \xBB"],[_e("ok"),"Confirme l\u2019ajout","L\u2019ic\xF4ne appara\xEEt avec tes applis"]]}var Es=null,Pn=null,Zo=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Es=n,Pn?.open&&Pn.querySelector(".poser")&&ga()});addEventListener("appinstalled",()=>{Es=null,Pn?.open&&Pn.querySelector(".poser")&&Pn.close(),Zo?.("Kin\xE9Atlas est sur ton \xE9cran d\u2019accueil")});var bu=null,xu=(n,e)=>{bu=n,Zo=e},Qo=()=>Tp()&&!Ap()&&(Ai||Jo||!!Es);function ga(){let n=!!Es&&!Ko,e=Ai||Jo;Pn=bu(`<div class="poser"><div class="apercu"><img src="icone-192.png" width="64" height="64" alt=""><div><h2 id="aideT" tabindex="-1" autofocus>${e?"Mets Kin\xE9Atlas sur ton \xE9cran d\u2019accueil":"Installe Kin\xE9Atlas"}</h2></div></div>
<p>Il s\u2019ouvre comme une appli, en plein \xE9cran, m\xEAme sans connexion apr\xE8s la premi\xE8re ouverture.${e?" Commence par l\xE0 : tes r\xE9visions seront gard\xE9es dans l\u2019appli.":""}</p>
${n?"":`<ol>${Lp().map(([s,r,a])=>`<li>${s}<div><b>${r}</b><span>${a}</span></div></li>`).join("")}</ol>`}
<p class="plus">Tu retrouveras cette aide en touchant le logo.</p>
<div class="pied">${n?`<button class="btn" data-f>Plus tard</button><button class="btn pr" data-poser>${e?"Ajouter":"Installer"}</button>`:Ko?'<button class="btn" data-f>Continuer ici</button><button class="btn pr" data-lien>Copier le lien</button>':'<button class="btn" data-f>Continuer dans le navigateur</button>'}</div></div>`);let t=Pn.querySelector("[data-poser]"),i=Pn.querySelector("[data-lien]");t&&(t.onclick=async()=>{let s=Es;if(!s)return;Es=null,s.prompt();let r=await s.userChoice.catch(()=>null);Pn.open&&Pn.close(),r?.outcome==="accepted"&&Zo("L\u2019ic\xF4ne arrive sur ton \xE9cran d\u2019accueil")}),i&&(i.onclick=async()=>{let s=location.origin+location.pathname;try{await navigator.clipboard.writeText(s),i.textContent="Lien copi\xE9"}catch{let r=document.createElement("input");r.value=s,r.readOnly=!0,r.className="lienCopie",r.setAttribute("aria-label","Lien \xE0 copier"),i.replaceWith(r),r.focus(),r.select()}})}function _u(){return!Qo()||!(Ai||Jo)||wt.lire("pose",0)?Promise.resolve():(wt.ecrire("pose",1),ga(),new Promise(n=>Pn.addEventListener("close",()=>n(),{once:!0})))}var hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Up=0,yu=1,Np=2;var wd=1,Fp=2,hi=3,Kn=0,Kt=1,gn=2,On=0,Hs=1,Mu=2,Su=3,wu=4,Op=5,ts=100,kp=101,zp=102,Bp=103,Hp=104,Vp=200,Gp=201,$p=202,Wp=203,Pc=204,Ic=205,qp=206,jp=207,Xp=208,Yp=209,Kp=210,Jp=211,Zp=212,Qp=213,em=214,Lc=0,Dc=1,Uc=2,Ws=3,Nc=4,Fc=5,Oc=6,kc=7,Ed=0,tm=1,nm=2,Yn=0,im=1,sm=2,rm=3,am=4,om=5,cm=6,lm=7;var Td=300,qs=301,js=302,zc=303,Bc=304,ho=306,Hc=1e3,ss=1001,Vc=1002,Ot=1003,hm=1004;var va=1005;var Xn=1006,ec=1007;var rs=1008;var mi=1009,Ad=1010,Cd=1011,zr=1012,Wl=1013,gi=1014,ui=1015,ds=1016,ql=1017,jl=1018,Xs=1020,Rd=35902,Pd=1021,Id=1022,Fn=1023,Ld=1024,Dd=1025,Vs=1026,Ys=1027,Ud=1028,Xl=1029,Nd=1030,Yl=1031;var Kl=1033,za=33776,Ba=33777,Ha=33778,Va=33779,Gc=35840,$c=35841,Wc=35842,qc=35843,jc=36196,Xc=37492,Yc=37496,Kc=37808,Jc=37809,Zc=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,cl=37820,ll=37821,Ga=36492,hl=36494,ul=36495,Fd=36283,dl=36284,fl=36285,pl=36286;var $a=2300,ml=2301,tc=2302,Eu=2400,Tu=2401,Au=2402;var um=3200,dm=3201;var Od=0,fm=1,Ui="",on="srgb",ir="srgb-linear",uo="linear",lt="srgb";var Ts=7680;var Cu=519,pm=512,mm=513,gm=514,kd=515,vm=516,bm=517,xm=518,_m=519,gl=35044,zd=35048;var Ru="300 es",di=2e3,Wa=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Fr=Math.PI/180,Br=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function Jl(n,e){return(n%e+e)%e}function ym(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Mm(n,e,t){return n!==e?(t-n)/(e-n):0}function Or(n,e,t){return(1-t)*n+t*e}function Sm(n,e,t,i){return Or(n,e,1-Math.exp(-t*i))}function wm(n,e=1){return e-Math.abs(Jl(n,e*2)-e)}function Em(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Tm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Am(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cm(n,e){return n+Math.random()*(e-n)}function Rm(n){return n*(.5-Math.random())}function Pm(n){n!==void 0&&(Pu=n);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Im(n){return n*Fr}function Lm(n){return n*Br}function Dm(n){return(n&n-1)===0&&n!==0}function Um(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bd={DEG2RAD:Fr,RAD2DEG:Br,generateUUID:fi,clamp:Ht,euclideanModulo:Jl,mapLinear:ym,inverseLerp:Mm,lerp:Or,damp:Sm,pingpong:wm,smoothstep:Em,smootherstep:Tm,randInt:Am,randFloat:Cm,randFloatSpread:Rm,seededRandom:Pm,degToRad:Im,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Um,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Fm,normalize:ot,denormalize:Nn},Fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],w=s[1],M=s[4],b=s[7],I=s[2],C=s[5],y=s[8];return r[0]=a*v+o*w+c*I,r[3]=a*m+o*M+c*C,r[6]=a*f+o*b+c*y,r[1]=l*v+u*w+h*I,r[4]=l*m+u*M+h*C,r[7]=l*f+u*b+h*y,r[2]=d*v+p*w+g*I,r[5]=d*m+p*M+g*C,r[8]=d*f+p*b+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nc.makeScale(e,t)),this}rotate(e){return this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nc=new Ve;function Hd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Om(){let n=qa("canvas");return n.style.display="block",n}var Iu={};function Ur(n){n in Iu||(Iu[n]=!0,console.warn(n))}function km(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function zm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(n.r=pi(n.r),n.g=pi(n.g),n.b=pi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?uo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lu=[.64,.33,.3,.6,.15,.06],Du=[.2126,.7152,.0722],Uu=[.3127,.329],Nu=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[ir]:{primaries:Lu,whitePoint:Uu,transfer:uo,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:Du,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:Lu,whitePoint:Uu,transfer:lt,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:Du,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var As,vl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=qa("canvas")),As.width=e.width,As.height=e.height;let i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pi(t[i]/255)*255):t[i]=pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,ja=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vm=0,cn=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ss,s=ss,r=Xn,a=rs,o=Fn,c=mi,l=n.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=fi(),this.name="",this.source=new ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hc:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hc:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Td;cn.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,b=(p+1)/2,I=(f+1)/2,C=(u+d)/4,y=(h+v)/4,T=(g+m)/4;return M>b&&M>I?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=C/i,r=y/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=C/s,r=T/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=y/r,s=T/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-v)/w,this.z=(d-u)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ja(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||l!==p||u!==g){let m=1-o,f=c*d+l*p+u*g+h*v,w=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let I=Math.sqrt(M),C=Math.atan2(I,f*w);m=Math.sin(m*C)/I,o=Math.sin(o*C)/I}let b=o*w;if(c=c*m+d*b,l=l*m+p*b,u=u*m+g*b,h=h*m+v*b,m===1-o){let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-o*p,e[t+2]=l*g+u*p+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new U,Ou=new vn,Jn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),xa.subVectors(this.max,Rr),Cs.subVectors(e.a,Rr),Rs.subVectors(e.b,Rr),Ps.subVectors(e.c,Rr),Ci.subVectors(Rs,Cs),Ri.subVectors(Ps,Rs),Xi.subVectors(Cs,Ps);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Xi.z,Xi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Xi.z,0,-Xi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Xi.y,Xi.x,0];return!rc(t,Cs,Rs,Ps,xa)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,Cs,Rs,Ps,xa))?!1:(_a.crossVectors(Ci,Ri),t=[_a.x,_a.y,_a.z],rc(t,Cs,Rs,Ps,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ri=[new U,new U,new U,new U,new U,new U,new U,new U],In=new U,ba=new Jn,Cs=new U,Rs=new U,Ps=new U,Ci=new U,Ri=new U,Xi=new U,Rr=new U,xa=new U,_a=new U,Yi=new U;function rc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yi.fromArray(n,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),u=i.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Gm=new Jn,Pr=new U,ac=new U,Hr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(ac)),this.expandByPoint(Pr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new U,oc=new U,ya=new U,Pi=new U,cc=new U,Ma=new U,lc=new U,Vr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){oc.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Pi.dot(this.direction),c=-Pi.dot(ya),l=Pi.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oc).addScaledVector(ya,d),p}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,s,r){cc.subVectors(t,e),Ma.subVectors(i,e),lc.crossVectors(cc,Ma);let a=this.direction.dot(lc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,e);let c=o*this.direction.dot(Ma.crossVectors(Pi,Ma));if(c<0)return null;let l=o*this.direction.dot(cc.cross(Pi));if(l<0||c+l>a)return null;let u=-o*Pi.dot(lc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class n{constructor(e,t,i,s,r,a,o,c,l,u,h,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,p,g,v,m)}set(e,t,i,s,r,a,o,c,l,u,h,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d-v*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,Wm)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ii.crossVectors(i,pn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ii.crossVectors(i,pn)),Ii.normalize(),Sa.crossVectors(pn,Ii),s[0]=Ii.x,s[4]=Sa.x,s[8]=pn.x,s[1]=Ii.y,s[5]=Sa.y,s[9]=pn.y,s[2]=Ii.z,s[6]=Sa.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],w=i[3],M=i[7],b=i[11],I=i[15],C=s[0],y=s[4],T=s[8],x=s[12],_=s[1],A=s[5],O=s[9],L=s[13],q=s[2],$=s[6],H=s[10],Y=s[14],B=s[3],z=s[7],Z=s[11],he=s[15];return r[0]=a*C+o*_+c*q+l*B,r[4]=a*y+o*A+c*$+l*z,r[8]=a*T+o*O+c*H+l*Z,r[12]=a*x+o*L+c*Y+l*he,r[1]=u*C+h*_+d*q+p*B,r[5]=u*y+h*A+d*$+p*z,r[9]=u*T+h*O+d*H+p*Z,r[13]=u*x+h*L+d*Y+p*he,r[2]=g*C+v*_+m*q+f*B,r[6]=g*y+v*A+m*$+f*z,r[10]=g*T+v*O+m*H+f*Z,r[14]=g*x+v*L+m*Y+f*he,r[3]=w*C+M*_+b*q+I*B,r[7]=w*y+M*A+b*$+I*z,r[11]=w*T+M*O+b*H+I*Z,r[15]=w*x+M*L+b*Y+I*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*o*d+i*l*d+s*o*p-i*c*p)+v*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+i*a*p+r*o*u-i*l*u)+f*(-s*o*u-t*c*h+t*o*d+s*a*h-i*a*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],w=h*m*l-v*d*l+v*c*p-o*m*p-h*c*f+o*d*f,M=g*d*l-u*m*l-g*c*p+a*m*p+u*c*f-a*d*f,b=u*v*l-g*h*l+g*o*p-a*v*p-u*o*f+a*h*f,I=g*h*c-u*v*c-g*o*d+a*v*d+u*o*m-a*h*m,C=t*w+i*M+s*b+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/C;return e[0]=w*y,e[1]=(v*d*r-h*m*r-v*s*p+i*m*p+h*s*f-i*d*f)*y,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*f+i*c*f)*y,e[3]=(h*c*r-o*d*r-h*s*l+i*d*l+o*s*p-i*c*p)*y,e[4]=M*y,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*y,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*y,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*p+t*c*p)*y,e[8]=b*y,e[9]=(g*h*r-u*v*r-g*i*p+t*v*p+u*i*f-t*h*f)*y,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*f+t*o*f)*y,e[11]=(u*o*r-a*h*r-u*i*l+t*h*l+a*i*p-t*o*p)*y,e[12]=I*y,e[13]=(u*v*s-g*h*s+g*i*d-t*v*d-u*i*m+t*h*m)*y,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*y,e[15]=(a*h*s-u*o*s+u*i*c-t*h*c-a*i*d+t*o*d)*y,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,g=r*h,v=a*u,m=a*h,f=o*h,w=c*l,M=c*u,b=c*h,I=i.x,C=i.y,y=i.z;return s[0]=(1-(v+f))*I,s[1]=(p+b)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(p-b)*C,s[5]=(1-(d+f))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+M)*y,s[9]=(m-w)*y,s[10]=(1-(d+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ln.copy(this);let l=1/r,u=1/a,h=1/o;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,t.setFromRotationMatrix(Ln),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=di){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===di)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Wa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=di){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*l,p=(i+s)*u,g,v;if(o===di)g=(a+r)*h,v=-2*h;else if(o===Wa)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Is=new U,Ln=new xt,$m=new U(0,0,0),Wm=new U(1,1,1),Ii=new U,Sa=new U,pn=new U,ku=new xt,zu=new vn,Zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,Bu=new U,Ls=new vn,oi=new xt,wa=new U,Ir=new U,jm=new U,Xm=new vn,Hu=new U(1,0,0),Vu=new U(0,1,0),Gu=new U(0,0,1),$u={type:"added"},Ym={type:"removed"},Ds={type:"childadded",child:null},hc={type:"childremoved",child:null},ln=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Zn,i=new vn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ve}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wa.copy(e):wa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Ir,wa,this.up):oi.lookAt(wa,Ir,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(oi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($u),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($u),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new U(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new U,ci=new U,uc=new U,li=new U,Us=new U,Ns=new U,Wu=new U,dc=new U,fc=new U,pc=new U,mc=new rt,gc=new rt,vc=new rt,ns=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Dn.subVectors(s,t),ci.subVectors(i,t),uc.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(ci),c=Dn.dot(uc),l=ci.dot(ci),u=ci.dot(uc),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return mc.setScalar(0),gc.setScalar(0),vc.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,i),vc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),ci.subVectors(e,t),Dn.cross(ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Dn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,i),Ns.subVectors(r,i),dc.subVectors(e,i);let c=Us.dot(dc),l=Ns.dot(dc);if(c<=0&&l<=0)return t.copy(i);fc.subVectors(e,s);let u=Us.dot(fc),h=Ns.dot(fc);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Us,a);pc.subVectors(e,r);let p=Us.dot(pc),g=Ns.dot(pc);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Ns,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Wu.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Wu,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(i).addScaledVector(Us,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Jl(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=bc(a,r,e+1/3),this.g=bc(a,r,e),this.b=bc(a,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Vd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return et.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Ht(Yt.r*255,0,255))*65536+Math.round(Ht(Yt.g*255,0,255))*256+Math.round(Ht(Yt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Yt.copy(this),t);let i=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=on){et.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,s=Yt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Ea);let i=Or(Li.h,Ea.h,t),s=Or(Li.s,Ea.s,t),r=Or(Li.l,Ea.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new qe;qe.NAMES=Vd;var Km=0,as=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=fi(),this.name="",this.blending=Hs,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fi=class extends as{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new U,Ta=new Fe,sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gl,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gl&&(e.usage=this.usage),e}};var Ka=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ja=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var En=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jm=0,wn=new xt,xc=new ln,Fs=new U,mn=new Jn,Lr=new Jn,Ft=new U,Qn=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?Ja:Ka)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return xc.lookAt(e),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new En(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(mn.min,Lr.min),mn.expandByPoint(Ft),Ft.addVectors(mn.max,Lr.max),mn.expandByPoint(Ft)):(mn.expandByPoint(Lr.min),mn.expandByPoint(Lr.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ft.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(e,l),Ft.add(Fs)),s=Math.max(s,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new U,c[T]=new U;let l=new U,u=new U,h=new U,d=new Fe,p=new Fe,g=new Fe,v=new U,m=new U;function f(T,x,_){l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,x),h.fromBufferAttribute(i,_),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(A),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(A),o[T].add(v),o[x].add(v),o[_].add(v),c[T].add(m),c[x].add(m),c[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,x=w.length;T<x;++T){let _=w[T],A=_.start,O=_.count;for(let L=A,q=A+O;L<q;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new U,b=new U,I=new U,C=new U;function y(T){I.fromBufferAttribute(s,T),C.copy(I);let x=o[T];M.copy(x),M.sub(I.multiplyScalar(I.dot(x))).normalize(),b.crossVectors(C,x);let A=b.dot(c[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,A)}for(let T=0,x=w.length;T<x;++T){let _=w[T],A=_.start,O=_.count;for(let L=A,q=A+O;L<q;L+=3)y(e.getX(L+0)),y(e.getX(L+1)),y(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new sn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new xt,Ki=new Vr,Aa=new Hr,ju=new U,Ca=new U,Ra=new U,Pa=new U,_c=new U,Ia=new U,Xu=new U,La=new U,ct=class extends ln{constructor(e=new Qn,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(_c.fromBufferAttribute(h,e),a?Ia.addScaledVector(_c,u):Ia.addScaledVector(_c.sub(t),u))}t.add(Ia)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(Aa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Aa,ju)===null||Ki.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(qu.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(qu),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,I=M;b<I;b+=3){let C=o.getX(b),y=o.getX(b+1),T=o.getX(b+2);s=Da(this,f,e,i,l,u,h,C,y,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=Da(this,a,e,i,l,u,h,w,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,I=M;b<I;b+=3){let C=b,y=b+1,T=b+2;s=Da(this,f,e,i,l,u,h,C,y,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=m,M=m+1,b=m+2;s=Da(this,a,e,i,l,u,h,w,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Zm(n,e,t,i,s,r,a,o){let c;if(e.side===Kt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Kn,o),c===null)return null;La.copy(o),La.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(La);return l<t.near||l>t.far?null:{distance:l,point:La.clone(),object:n}}function Da(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ca),n.getVertexPosition(c,Ra),n.getVertexPosition(l,Pa);let u=Zm(n,e,t,i,Ca,Ra,Pa,Xu);if(u){let h=new U;ns.getBarycoord(Xu,Ca,Ra,Pa,h),s&&(u.uv=ns.getInterpolatedAttribute(s,o,c,l,h,new Fe)),r&&(u.uv1=ns.getInterpolatedAttribute(r,o,c,l,h,new Fe)),a&&(u.normal=ns.getInterpolatedAttribute(a,o,c,l,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};ns.getNormal(Ca,Ra,Pa,d.normal),u.face=d,u.barycoord=h}return u}var os=class n extends Qn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new En(l,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(h,2));function g(v,m,f,w,M,b,I,C,y,T,x){let _=b/y,A=I/T,O=b/2,L=I/2,q=C/2,$=y+1,H=T+1,Y=0,B=0,z=new U;for(let Z=0;Z<H;Z++){let he=Z*A-L;for(let te=0;te<$;te++){let re=te*_-O;z[v]=re*w,z[m]=he*M,z[f]=q,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[f]=C>0?1:-1,u.push(z.x,z.y,z.z),h.push(te/y),h.push(1-Z/T),Y+=1}}for(let Z=0;Z<T;Z++)for(let he=0;he<y;he++){let te=d+he+$*Z,re=d+he+$*(Z+1),V=d+(he+1)+$*(Z+1),X=d+(he+1)+$*Z;c.push(te,re,X),c.push(re,V,X),B+=6}o.addGroup(p,B,x),p+=B,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Ks(n[t]);for(let s in i)e[s]=i[s]}return e}function Qm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var eg={clone:Ks,merge:nn},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends as{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Za=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new U,Yu=new Fe,Ku=new Fe,Vt=class extends Za{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Ku),t.subVectors(Ku,Yu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,ks=1,_l=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Os,ks,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Os,ks,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Os,ks,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Os,ks,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Os,ks,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Os,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qa=class extends cn{constructor(e,t,i,s,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:qs,super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:On});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=Xn),new _l(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},yc=new U,ig=new U,sg=new Ve,Un=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yc.subVectors(i,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sg.getNormalMatrix(e),s=this.coplanarPoint(yc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Hr,Ua=new U,Gr=class{constructor(e=new Un,t=new Un,i=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],w=s[13],M=s[14],b=s[15];if(i[0].setComponents(c-r,d-l,m-p,b-f).normalize(),i[1].setComponents(c+r,d+l,m+p,b+f).normalize(),i[2].setComponents(c+a,d+u,m+g,b+w).normalize(),i[3].setComponents(c-a,d-u,m-g,b-w).normalize(),i[4].setComponents(c-o,d-h,m-v,b-M).normalize(),t===di)i[5].setComponents(c+o,d+h,m+v,b+M).normalize();else if(t===Wa)i[5].setComponents(o,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $d(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rg(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Js=class n extends Qn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let w=f*d-a;for(let M=0;M<l;M++){let b=M*h-r;g.push(b,-w,0),v.push(0,0,1),m.push(M/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let M=w+l*f,b=w+l*(f+1),I=w+1+l*(f+1),C=w+1+l*f;p.push(M,b,C),p.push(b,I,C)}this.setIndex(p),this.setAttribute("position",new En(g,3)),this.setAttribute("normal",new En(v,3)),this.setAttribute("uv",new En(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rg=`#define PI 3.141592653589793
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
} // validated`,Pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`struct PhysicalMaterial {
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
}`,r0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,av=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,bv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Rv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Fv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,kv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:cg,alphamap_pars_fragment:lg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:vg,bsdfs:bg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:yg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:wg,color_fragment:Eg,color_pars_fragment:Tg,color_pars_vertex:Ag,color_vertex:Cg,common:Rg,cube_uv_reflection_fragment:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ug,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:kg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Bg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Zg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:$g,fog_fragment:Wg,fog_pars_fragment:qg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Xg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Kg,lights_pars_begin:Jg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:a0,lights_fragment_end:o0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:v0,morphinstance_vertex:b0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:y0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:w0,normal_pars_fragment:E0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:U0,premultiplied_alpha_fragment:N0,project_vertex:F0,dithering_fragment:O0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:V0,shadowmap_vertex:G0,shadowmask_pars_fragment:$0,skinbase_vertex:W0,skinning_pars_vertex:q0,skinning_vertex:j0,skinnormal_vertex:X0,specularmap_fragment:Y0,specularmap_pars_fragment:K0,tonemapping_fragment:J0,tonemapping_pars_fragment:Z0,transmission_fragment:Q0,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:av,backgroundCube_vert:ov,backgroundCube_frag:cv,cube_vert:lv,cube_frag:hv,depth_vert:uv,depth_frag:dv,distanceRGBA_vert:fv,distanceRGBA_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:vv,linedashed_frag:bv,meshbasic_vert:xv,meshbasic_frag:_v,meshlambert_vert:yv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:wv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Cv,meshphysical_vert:Rv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Uv,shadow_vert:Nv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:kv},pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},jn={basic:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:nn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:nn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:nn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:nn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:nn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:nn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:nn([pe.common,pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:nn([pe.lights,pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};jn.physical={uniforms:nn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Na={r:0,b:0,g:0},Zi=new Zn,zv=new xt;function Bv(n,e,t,i,s,r,a){let o=new qe(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1,b=g(w);b===null?f(o,c):b&&b.isColor&&(f(b,1),M=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){let b=g(M);b&&(b.isCubeTexture||b.mapping===ho)?(u===void 0&&(u=new ct(new os(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Ks(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zi.copy(M.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Zi)),u.material.toneMapped=et.getTransfer(b.colorSpace)!==lt,(h!==b||d!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ct(new Js(2,2),new Jt({name:"BackgroundMaterial",uniforms:Ks(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=et.getTransfer(b.colorSpace)!==lt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,M){w.getRGB(Na,Gd(n)),i.buffers.color.setClear(Na.r,Na.g,Na.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),c=M,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:v,addToRenderList:m}}function Hv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(_,A,O,L,q){let $=!1,H=h(L,O,A);r!==H&&(r=H,l(r.object)),$=p(_,L,O,q),$&&g(_,L,O,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(_,A,O,L),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,A,O){let L=O.wireframe===!0,q=i[_.id];q===void 0&&(q={},i[_.id]=q);let $=q[A.id];$===void 0&&($={},q[A.id]=$);let H=$[L];return H===void 0&&(H=d(c()),$[L]=H),H}function d(_){let A=[],O=[],L=[];for(let q=0;q<t;q++)A[q]=0,O[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:O,attributeDivisors:L,object:_,attributes:{},index:null}}function p(_,A,O,L){let q=r.attributes,$=A.attributes,H=0,Y=O.getAttributes();for(let B in Y)if(Y[B].location>=0){let Z=q[B],he=$[B];if(he===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(he=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(he=_.instanceColor)),Z===void 0||Z.attribute!==he||he&&Z.data!==he.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(_,A,O,L){let q={},$=A.attributes,H=0,Y=O.getAttributes();for(let B in Y)if(Y[B].location>=0){let Z=$[B];Z===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));let he={};he.attribute=Z,Z&&Z.data&&(he.data=Z.data),q[B]=he,H++}r.attributes=q,r.attributesNum=H,r.index=L}function v(){let _=r.newAttributes;for(let A=0,O=_.length;A<O;A++)_[A]=0}function m(_){f(_,0)}function f(_,A){let O=r.newAttributes,L=r.enabledAttributes,q=r.attributeDivisors;O[_]=1,L[_]===0&&(n.enableVertexAttribArray(_),L[_]=1),q[_]!==A&&(n.vertexAttribDivisor(_,A),q[_]=A)}function w(){let _=r.newAttributes,A=r.enabledAttributes;for(let O=0,L=A.length;O<L;O++)A[O]!==_[O]&&(n.disableVertexAttribArray(O),A[O]=0)}function M(_,A,O,L,q,$,H){H===!0?n.vertexAttribIPointer(_,A,O,q,$):n.vertexAttribPointer(_,A,O,L,q,$)}function b(_,A,O,L){v();let q=L.attributes,$=O.getAttributes(),H=A.defaultAttributeValues;for(let Y in $){let B=$[Y];if(B.location>=0){let z=q[Y];if(z===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let Z=z.normalized,he=z.itemSize,te=e.get(z);if(te===void 0)continue;let re=te.buffer,V=te.type,X=te.bytesPerElement,ae=V===n.INT||V===n.UNSIGNED_INT||z.gpuType===Wl;if(z.isInterleavedBufferAttribute){let ue=z.data,Ie=ue.stride,Oe=z.offset;if(ue.isInstancedInterleavedBuffer){for(let We=0;We<B.locationSize;We++)f(B.location+We,ue.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let We=0;We<B.locationSize;We++)m(B.location+We);n.bindBuffer(n.ARRAY_BUFFER,re);for(let We=0;We<B.locationSize;We++)M(B.location+We,he/B.locationSize,V,Z,Ie*X,(Oe+he/B.locationSize*We)*X,ae)}else{if(z.isInstancedBufferAttribute){for(let ue=0;ue<B.locationSize;ue++)f(B.location+ue,z.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ue=0;ue<B.locationSize;ue++)M(B.location+ue,he/B.locationSize,V,Z,he*X,he/B.locationSize*ue*X,ae)}}else if(H!==void 0){let Z=H[Y];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}w()}function I(){T();for(let _ in i){let A=i[_];for(let O in A){let L=A[O];for(let q in L)u(L[q].object),delete L[q];delete A[O]}delete i[_]}}function C(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let O in A){let L=A[O];for(let q in L)u(L[q].object),delete L[q];delete A[O]}delete i[_.id]}function y(_){for(let A in i){let O=i[A];if(O[_.id]===void 0)continue;let L=O[_.id];for(let q in L)u(L[q].object),delete L[q];delete O[_.id]}}function T(){x(),a=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Vv(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Gv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Fn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==mi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==ui&&!T)}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:I,maxSamples:C}}function $v(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Un,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let w=r?0:i,M=w*4,b=f.clippingState||null;c.value=b,b=u(g,d,M,p);for(let I=0;I!==M;++I)b[I]=t[I];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,b=p;M!==v;++M,b+=4)a.copy(h[M]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Wv(n){let e=new WeakMap;function t(a,o){return o===zc?a.mapping=qs:o===Bc&&(a.mapping=js),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===zc||o===Bc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new yl(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zs=class extends Za{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bs=4,Ju=[.125,.215,.35,.446,.526,.582],is=20,Mc=new Zs,Zu=new qe,Sc=null,wc=0,Ec=0,Tc=!1,es=(1+Math.sqrt(5))/2,zs=1/es,Qu=[new U(-es,zs,0),new U(es,zs,0),new U(-zs,0,es),new U(zs,0,es),new U(0,es,-zs),new U(0,es,zs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,wc,Ec),this._renderer.xr.enabled=Tc,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:ds,format:Fn,colorSpace:ir,depthBuffer:!1},s=ed(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qv(r)),this._blurMaterial=jv(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Mc)}_sceneToCubeUV(e,t,i,s){let o=new Vt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Zu),u.toneMapping=Yn,u.autoClear=!1;let p=new Fi({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new ct(new os,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Zu),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):w===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let M=this._cubeSize;Fa(s,w*M,f>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===qs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=td());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Fa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Mc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qu[(s-r-1)%Qu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*is-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let f=[],w=0;for(let y=0;y<is;++y){let T=y/v,x=Math.exp(-T*T/2);f.push(x),y===0?w+=x:y<m&&(w+=2*x)}for(let y=0;y<f.length;y++)f[y]=f[y]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let b=this._sizeLods[s],I=3*b*(s>M-Bs?s-M+Bs:0),C=4*(this._cubeSize-b);Fa(t,I,C,3*b,2*b),c.setRenderTarget(t),c.render(h,Mc)}};function qv(n){let e=[],t=[],i=[],s=n,r=n-Bs+1+Ju.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Bs?c=Ju[a-n+Bs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,f=1,w=new Float32Array(v*g*p),M=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let C=0;C<p;C++){let y=C%3*2/3-1,T=C>2?0:-1,x=[y,T,0,y+2/3,T,0,y+2/3,T+1,0,y,T,0,y+2/3,T+1,0,y,T+1,0];w.set(x,v*g*C),M.set(d,m*g*C);let _=[C,C,C,C,C,C];b.set(_,f*g*C)}let I=new Qn;I.setAttribute("position",new sn(w,v)),I.setAttribute("uv",new sn(M,m)),I.setAttribute("faceIndex",new sn(b,f)),e.push(I),s>Bs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ed(n,e,t){let i=new kt(n,e,t);return i.texture.mapping=ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function jv(n,e,t){let i=new Float32Array(is),s=new U(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function td(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function nd(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function Xv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===zc||c===Bc,u=c===qs||c===js;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Qs(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Qs(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Yv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ur("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Kv(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(h){let d=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let M=0,b=w.length;M<b;M+=3){let I=w[M+0],C=w[M+1],y=w[M+2];d.push(I,C,C,y,y,I)}}else if(g!==void 0){let w=g.array;v=g.version;for(let M=0,b=w.length/3-1;M<b;M+=3){let I=M+0,C=M+1,y=M+2;d.push(I,C,C,y,y,I)}}else return;let m=new(Hd(d)?Ja:Ka)(d,1);m.version=v;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Jv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*v[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Zv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Qv(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let x=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*I*4*h),y=new Xa(C,b,I,h);y.type=ui,y.needsUpdate=!0;let T=M*4;for(let _=0;_<h;_++){let A=m[_],O=f[_],L=w[_],q=b*I*4*_;for(let $=0;$<A.count;$++){let H=$*T;p===!0&&(s.fromBufferAttribute(A,$),C[q+H+0]=s.x,C[q+H+1]=s.y,C[q+H+2]=s.z,C[q+H+3]=0),g===!0&&(s.fromBufferAttribute(O,$),C[q+H+4]=s.x,C[q+H+5]=s.y,C[q+H+6]=s.z,C[q+H+7]=0),v===!0&&(s.fromBufferAttribute(L,$),C[q+H+8]=s.x,C[q+H+9]=s.y,C[q+H+10]=s.z,C[q+H+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new Fe(b,I)},i.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function eb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var er=class extends cn{constructor(e,t,i,s,r,a,o,c,l,u=Vs){if(u!==Vs&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Vs&&(i=gi),i===void 0&&u===Ys&&(i=Xs),super(null,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ot,this.minFilter=c!==void 0?c:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wd=new cn,id=new er(1,1),qd=new Xa,jd=new xl,Xd=new Qa,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),cd=new Float32Array(4);function sr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fo(n,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function rb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),Lt(t,i)}}function ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),Lt(t,i)}}function ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;ad.set(i),n.uniformMatrix4fv(this.addr,!1,ad),Lt(t,i)}}function cb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function gb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(id.compareFunction=kd,r=id):r=Wd,t.setTexture2D(e||r,s)}function vb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jd,s)}function bb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xd,s)}function xb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qd,s)}function _b(n){switch(n){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return cb;case 35667:case 35671:return lb;case 35668:case 35672:return hb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return fb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return xb}}function yb(n,e){n.uniform1fv(this.addr,e)}function Mb(n,e){let t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function Sb(n,e){let t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function wb(n,e){let t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function Eb(n,e){let t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tb(n,e){let t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ab(n,e){let t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cb(n,e){n.uniform1iv(this.addr,e)}function Rb(n,e){n.uniform2iv(this.addr,e)}function Pb(n,e){n.uniform3iv(this.addr,e)}function Ib(n,e){n.uniform4iv(this.addr,e)}function Lb(n,e){n.uniform1uiv(this.addr,e)}function Db(n,e){n.uniform2uiv(this.addr,e)}function Ub(n,e){n.uniform3uiv(this.addr,e)}function Nb(n,e){n.uniform4uiv(this.addr,e)}function Fb(n,e,t){let i=this.cache,s=e.length,r=fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Wd,r[a])}function Ob(n,e,t){let i=this.cache,s=e.length,r=fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jd,r[a])}function kb(n,e,t){let i=this.cache,s=e.length,r=fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xd,r[a])}function zb(n,e,t){let i=this.cache,s=e.length,r=fo(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qd,r[a])}function Bb(n){switch(n){case 5126:return yb;case 35664:return Mb;case 35665:return Sb;case 35666:return wb;case 35674:return Eb;case 35675:return Tb;case 35676:return Ab;case 5124:case 35670:return Cb;case 35667:case 35671:return Rb;case 35668:case 35672:return Pb;case 35669:case 35673:return Ib;case 5125:return Lb;case 36294:return Db;case 36295:return Ub;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return Ob;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return zb}}var Ml=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_b(t.type)}},Sl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bb(t.type)}},wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function ld(n,e){n.seq.push(e),n.map[e.id]=e}function Hb(n,e,t){let i=n.name,s=i.length;for(Ac.lastIndex=0;;){let r=Ac.exec(i),a=Ac.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ld(t,l===void 0?new Ml(o,n,e):new Sl(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new wl(o),ld(t,h)),t=h}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Hb(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function hd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vb=37297,Gb=0;function $b(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ud=new Ve;function Wb(n){et._getMatrix(ud,et.workingColorSpace,n);let e=`mat3( ${ud.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case uo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+$b(n.getShaderSource(e),a)}else return s}function qb(n,e){let t=Wb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jb(n,e){let t;switch(e){case im:t="Linear";break;case sm:t="Reinhard";break;case rm:t="Cineon";break;case am:t="ACESFilmic";break;case cm:t="AgX";break;case lm:t="Neutral";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oa=new U;function Xb(){et.getLuminanceCoefficients(Oa);let n=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Kb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Jb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Nr(n){return n!==""}function fd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(n){return n.replace(Zb,ex)}var Qb=new Map;function ex(n,e){let t=$e[e];if(t===void 0){let i=Qb.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return El(t)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(tx,nx)}function nx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ix(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function sx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case js:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===js&&(e="ENVMAP_MODE_REFRACTION"),e}function ax(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ed:e="ENVMAP_BLENDING_MULTIPLY";break;case tm:e="ENVMAP_BLENDING_MIX";break;case nm:e="ENVMAP_BLENDING_ADD";break}return e}function ox(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ix(t),l=sx(t),u=rx(t),h=ax(t),d=ox(t),p=Yb(t),g=Kb(r),v=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Nr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Nr).join(`
`),f.length>0&&(f+=`
`)):(m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),f=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Yn?jb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,qb("linearToOutputTexel",t.outputColorSpace),Xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),a=El(a),a=fd(a,t),a=pd(a,t),o=El(o),o=fd(o,t),o=pd(o,t),a=md(a),o=md(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=w+m+a,b=w+f+o,I=hd(s,s.VERTEX_SHADER,M),C=hd(s,s.FRAGMENT_SHADER,b);s.attachShader(v,I),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(A){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(I).trim(),q=s.getShaderInfoLog(C).trim(),$=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,C);else{let Y=dd(s,I,"vertex"),B=dd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+Y+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(L===""||q==="")&&(H=!1);H&&(A.diagnostics={runnable:$,programLog:O,vertexShader:{log:L,prefix:m},fragmentShader:{log:q,prefix:f}})}s.deleteShader(I),s.deleteShader(C),T=new $s(s,v),x=Jb(s,v)}let T;this.getUniforms=function(){return T===void 0&&y(this),T};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Vb)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=C,this}var lx=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Al(e),t.set(e,i)),i}},Al=class{constructor(e){this.id=lx++,this.code=e,this.usedTimes=0}};function hx(n,e,t,i,s,r,a){let o=new Ya,c=new Tl,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,A,O,L){let q=O.fog,$=L.geometry,H=x.isMeshStandardMaterial?O.environment:null,Y=(x.isMeshStandardMaterial?t:e).get(x.envMap||H),B=Y&&Y.mapping===ho?Y.image.height:null,z=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let Z=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=Z!==void 0?Z.length:0,te=0;$.morphAttributes.position!==void 0&&(te=1),$.morphAttributes.normal!==void 0&&(te=2),$.morphAttributes.color!==void 0&&(te=3);let re,V,X,ae;if(z){let at=jn[z];re=at.vertexShader,V=at.fragmentShader}else re=x.vertexShader,V=x.fragmentShader,c.update(x),X=c.getVertexShaderID(x),ae=c.getFragmentShaderID(x);let ue=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,We=L.isBatchedMesh===!0,ft=!!x.map,Xe=!!x.matcap,yt=!!Y,k=!!x.aoMap,Mn=!!x.lightMap,Ye=!!x.bumpMap,Ke=!!x.normalMap,Ue=!!x.displacementMap,gt=!!x.emissiveMap,De=!!x.metalnessMap,R=!!x.roughnessMap,S=x.anisotropy>0,j=x.clearcoat>0,ie=x.dispersion>0,ce=x.iridescence>0,ne=x.sheen>0,Ce=x.transmission>0,ge=S&&!!x.anisotropyMap,Me=j&&!!x.clearcoatMap,Qe=j&&!!x.clearcoatNormalMap,de=j&&!!x.clearcoatRoughnessMap,Se=ce&&!!x.iridescenceMap,Ne=ce&&!!x.iridescenceThicknessMap,ke=ne&&!!x.sheenColorMap,we=ne&&!!x.sheenRoughnessMap,Je=!!x.specularMap,Ge=!!x.specularColorMap,pt=!!x.specularIntensityMap,D=Ce&&!!x.transmissionMap,me=Ce&&!!x.thicknessMap,Q=!!x.gradientMap,se=!!x.alphaMap,xe=x.alphaTest>0,ve=!!x.alphaHash,Be=!!x.extensions,Et=Yn;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Et=n.toneMapping);let jt={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:V,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:We,batchingColor:We&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ir,alphaToCoverage:!!x.alphaToCoverage,map:ft,matcap:Xe,envMap:yt,envMapMode:yt&&Y.mapping,envMapCubeUVHeight:B,aoMap:k,lightMap:Mn,bumpMap:Ye,normalMap:Ke,displacementMap:d&&Ue,emissiveMap:gt,normalMapObjectSpace:Ke&&x.normalMapType===fm,normalMapTangentSpace:Ke&&x.normalMapType===Od,metalnessMap:De,roughnessMap:R,anisotropy:S,anisotropyMap:ge,clearcoat:j,clearcoatMap:Me,clearcoatNormalMap:Qe,clearcoatRoughnessMap:de,dispersion:ie,iridescence:ce,iridescenceMap:Se,iridescenceThicknessMap:Ne,sheen:ne,sheenColorMap:ke,sheenRoughnessMap:we,specularMap:Je,specularColorMap:Ge,specularIntensityMap:pt,transmission:Ce,transmissionMap:D,thicknessMap:me,gradientMap:Q,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:xe,alphaHash:ve,combine:x.combine,mapUv:ft&&v(x.map.channel),aoMapUv:k&&v(x.aoMap.channel),lightMapUv:Mn&&v(x.lightMap.channel),bumpMapUv:Ye&&v(x.bumpMap.channel),normalMapUv:Ke&&v(x.normalMap.channel),displacementMapUv:Ue&&v(x.displacementMap.channel),emissiveMapUv:gt&&v(x.emissiveMap.channel),metalnessMapUv:De&&v(x.metalnessMap.channel),roughnessMapUv:R&&v(x.roughnessMap.channel),anisotropyMapUv:ge&&v(x.anisotropyMap.channel),clearcoatMapUv:Me&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(x.sheenRoughnessMap.channel),specularMapUv:Je&&v(x.specularMap.channel),specularColorMapUv:Ge&&v(x.specularColorMap.channel),specularIntensityMapUv:pt&&v(x.specularIntensityMap.channel),transmissionMapUv:D&&v(x.transmissionMap.channel),thicknessMapUv:me&&v(x.thicknessMap.channel),alphaMapUv:se&&v(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ke||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!$.attributes.uv&&(ft||se),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ie,skinning:L.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:ft&&x.map.isVideoTexture===!0&&et.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&et.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function f(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)_.push(A),_.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(w(_,x),M(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function w(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function M(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function b(x){let _=g[x.type],A;if(_){let O=jn[_];A=eg.clone(O.uniforms)}else A=x.uniforms;return A}function I(x,_){let A;for(let O=0,L=u.length;O<L;O++){let q=u[O];if(q.cacheKey===_){A=q,++A.usedTimes;break}}return A===void 0&&(A=new cx(n,_,x,r),u.push(A)),A}function C(x){if(--x.usedTimes===0){let _=u.indexOf(x);u[_]=u[u.length-1],u.pop(),x.destroy()}}function y(x){c.remove(x)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:I,releaseProgram:C,releaseShaderCache:y,programs:u,dispose:T}}function ux(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,g,v,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),e++,f}function o(h,d,p,g,v,m){let f=a(h,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,v,m){let f=a(h,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||dx),i.length>1&&i.sort(d||vd),s.length>1&&s.sort(d||vd)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function fx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new bd,n.set(i,[a])):s>=r.length?(a=new bd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function px(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function mx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gx=0;function vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bx(n){let e=new px,t=mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new xt,a=new xt;function o(l){let u=0,h=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,w=0,M=0,b=0,I=0,C=0,y=0;l.sort(vx);for(let x=0,_=l.length;x<_;x++){let A=l[x],O=A.color,L=A.intensity,q=A.distance,$=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=O.r*L,h+=O.g*L,d+=O.b*L;else if(A.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(A.sh.coefficients[H],L);y++}else if(A.isDirectionalLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Y=A.shadow,B=t.get(A);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=A.shadow.matrix,w++}i.directional[p]=H,p++}else if(A.isSpotLight){let H=e.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(O).multiplyScalar(L),H.distance=q,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,i.spot[v]=H;let Y=A.shadow;if(A.map&&(i.spotLightMap[I]=A.map,I++,Y.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[v]=Y.matrix,A.castShadow){let B=t.get(A);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=$,b++}v++}else if(A.isRectAreaLight){let H=e.get(A);H.color.copy(O).multiplyScalar(L),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=H,m++}else if(A.isPointLight){let H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let Y=A.shadow,B=t.get(A);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=A.shadow.matrix,M++}i.point[g]=H,g++}else if(A.isHemisphereLight){let H=e.get(A);H.skyColor.copy(A.color).multiplyScalar(L),H.groundColor.copy(A.groundColor).multiplyScalar(L),i.hemi[f]=H,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==b||T.numSpotMaps!==I||T.numLightProbes!==y)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=y,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=b,T.numSpotMaps=I,T.numLightProbes=y,i.version=gx++)}function c(l,u){let h=0,d=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let M=l[f];if(M.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(M.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=i.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function xd(n){let e=new bx(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function xx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xd(n),e.set(s,[o])):r>=a.length?(o=new xd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cl=class extends as{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends as{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function Mx(n,e,t){let i=new Gr,s=new Fe,r=new Fe,a=new rt,o=new Cl({depthPacking:dm}),c=new Rl,l={},u=t.maxTextureSize,h={[Kn]:Kt,[Kt]:Kn,[gn]:gn},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:_x,fragmentShader:yx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qn;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wd;let f=this.type;this.render=function(C,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let x=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),O=n.state;O.setBlending(On),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=f!==hi&&this.type===hi,q=f===hi&&this.type!==hi;for(let $=0,H=C.length;$<H;$++){let Y=C[$],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();if(s.multiply(z),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,B.mapSize.y=r.y)),B.map===null||L===!0||q===!0){let he=this.type!==hi?{minFilter:Ot,magFilter:Ot}:{};B.map!==null&&B.map.dispose(),B.map=new kt(s.x,s.y,he),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let Z=B.getViewportCount();for(let he=0;he<Z;he++){let te=B.getViewport(he);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(a),B.updateMatrices(Y,he),i=B.getFrustum(),b(y,T,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===hi&&w(B,T),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(x,_,A)};function w(C,y){let T=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new kt(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,T,d,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,T,p,v,null)}function M(C,y,T,x){let _=null,A=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)_=A;else if(_=T.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let O=_.uuid,L=y.uuid,q=l[O];q===void 0&&(q={},l[O]=q);let $=q[L];$===void 0&&($=_.clone(),q[L]=$,y.addEventListener("dispose",I)),_=$}if(_.visible=y.visible,_.wireframe=y.wireframe,x===hi?_.side=y.shadowSide!==null?y.shadowSide:y.side:_.side=y.shadowSide!==null?y.shadowSide:h[y.side],_.alphaMap=y.alphaMap,_.alphaTest=y.alphaTest,_.map=y.map,_.clipShadows=y.clipShadows,_.clippingPlanes=y.clippingPlanes,_.clipIntersection=y.clipIntersection,_.displacementMap=y.displacementMap,_.displacementScale=y.displacementScale,_.displacementBias=y.displacementBias,_.wireframeLinewidth=y.wireframeLinewidth,_.linewidth=y.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=n.properties.get(_);O.light=T}return _}function b(C,y,T,x,_){if(C.visible===!1)return;if(C.layers.test(y.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===hi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let L=e.update(C),q=C.material;if(Array.isArray(q)){let $=L.groups;for(let H=0,Y=$.length;H<Y;H++){let B=$[H],z=q[B.materialIndex];if(z&&z.visible){let Z=M(C,z,x,_);C.onBeforeShadow(n,C,y,T,L,Z,B),n.renderBufferDirect(T,null,L,Z,C,B),C.onAfterShadow(n,C,y,T,L,Z,B)}}}else if(q.visible){let $=M(C,q,x,_);C.onBeforeShadow(n,C,y,T,L,$,null),n.renderBufferDirect(T,null,L,$,C,null),C.onAfterShadow(n,C,y,T,L,$,null)}}let O=C.children;for(let L=0,q=O.length;L<q;L++)b(O[L],y,T,x,_)}function I(C){C.target.removeEventListener("dispose",I);for(let T in l){let x=l[T],_=C.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var Sx={[Lc]:Dc,[Uc]:Oc,[Nc]:kc,[Ws]:Fc,[Dc]:Lc,[Oc]:Uc,[kc]:Nc,[Fc]:Ws};function wx(n,e){function t(){let D=!1,me=new rt,Q=null,se=new rt(0,0,0,0);return{setMask:function(xe){Q!==xe&&!D&&(n.colorMask(xe,xe,xe,xe),Q=xe)},setLocked:function(xe){D=xe},setClear:function(xe,ve,Be,Et,jt){jt===!0&&(xe*=Et,ve*=Et,Be*=Et),me.set(xe,ve,Be,Et),se.equals(me)===!1&&(n.clearColor(xe,ve,Be,Et),se.copy(me))},reset:function(){D=!1,Q=null,se.set(-1,0,0,0)}}}function i(){let D=!1,me=!1,Q=null,se=null,xe=null;return{setReversed:function(ve){if(me!==ve){let Be=e.get("EXT_clip_control");me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);let Et=xe;xe=null,this.setClear(Et)}me=ve},getReversed:function(){return me},setTest:function(ve){ve?ue(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(ve){Q!==ve&&!D&&(n.depthMask(ve),Q=ve)},setFunc:function(ve){if(me&&(ve=Sx[ve]),se!==ve){switch(ve){case Lc:n.depthFunc(n.NEVER);break;case Dc:n.depthFunc(n.ALWAYS);break;case Uc:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Fc:n.depthFunc(n.GEQUAL);break;case Oc:n.depthFunc(n.GREATER);break;case kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ve}},setLocked:function(ve){D=ve},setClear:function(ve){xe!==ve&&(me&&(ve=1-ve),n.clearDepth(ve),xe=ve)},reset:function(){D=!1,Q=null,se=null,xe=null,me=!1}}}function s(){let D=!1,me=null,Q=null,se=null,xe=null,ve=null,Be=null,Et=null,jt=null;return{setTest:function(at){D||(at?ue(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(at){me!==at&&!D&&(n.stencilMask(at),me=at)},setFunc:function(at,Cn,ii){(Q!==at||se!==Cn||xe!==ii)&&(n.stencilFunc(at,Cn,ii),Q=at,se=Cn,xe=ii)},setOp:function(at,Cn,ii){(ve!==at||Be!==Cn||Et!==ii)&&(n.stencilOp(at,Cn,ii),ve=at,Be=Cn,Et=ii)},setLocked:function(at){D=at},setClear:function(at){jt!==at&&(n.clearStencil(at),jt=at)},reset:function(){D=!1,me=null,Q=null,se=null,xe=null,ve=null,Be=null,Et=null,jt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,M=null,b=null,I=null,C=null,y=new qe(0,0,0),T=0,x=!1,_=null,A=null,O=null,L=null,q=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=Y>=2);let z=null,Z={},he=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),re=new rt().fromArray(he),V=new rt().fromArray(te);function X(D,me,Q,se){let xe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(D,ve),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Q;Be++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(me+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ve}let ae={};ae[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(Ws),Ye(!1),Ke(yu),ue(n.CULL_FACE),k(On);function ue(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ie(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Oe(D,me){return h[D]!==me?(n.bindFramebuffer(D,me),h[D]=me,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=me),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=me),!0):!1}function We(D,me){let Q=p,se=!1;if(D){Q=d.get(me),Q===void 0&&(Q=[],d.set(me,Q));let xe=D.textures;if(Q.length!==xe.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,Be=xe.length;ve<Be;ve++)Q[ve]=n.COLOR_ATTACHMENT0+ve;Q.length=xe.length,se=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,se=!0);se&&n.drawBuffers(Q)}function ft(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Xe={[ts]:n.FUNC_ADD,[kp]:n.FUNC_SUBTRACT,[zp]:n.FUNC_REVERSE_SUBTRACT};Xe[Bp]=n.MIN,Xe[Hp]=n.MAX;let yt={[Vp]:n.ZERO,[Gp]:n.ONE,[$p]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[Kp]:n.SRC_ALPHA_SATURATE,[Xp]:n.DST_COLOR,[qp]:n.DST_ALPHA,[Wp]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[Yp]:n.ONE_MINUS_DST_COLOR,[jp]:n.ONE_MINUS_DST_ALPHA,[Jp]:n.CONSTANT_COLOR,[Zp]:n.ONE_MINUS_CONSTANT_COLOR,[Qp]:n.CONSTANT_ALPHA,[em]:n.ONE_MINUS_CONSTANT_ALPHA};function k(D,me,Q,se,xe,ve,Be,Et,jt,at){if(D===On){v===!0&&(Ie(n.BLEND),v=!1);return}if(v===!1&&(ue(n.BLEND),v=!0),D!==Op){if(D!==m||at!==x){if((f!==ts||b!==ts)&&(n.blendEquation(n.FUNC_ADD),f=ts,b=ts),at)switch(D){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,M=null,I=null,C=null,y.set(0,0,0),T=0,m=D,x=at}return}xe=xe||me,ve=ve||Q,Be=Be||se,(me!==f||xe!==b)&&(n.blendEquationSeparate(Xe[me],Xe[xe]),f=me,b=xe),(Q!==w||se!==M||ve!==I||Be!==C)&&(n.blendFuncSeparate(yt[Q],yt[se],yt[ve],yt[Be]),w=Q,M=se,I=ve,C=Be),(Et.equals(y)===!1||jt!==T)&&(n.blendColor(Et.r,Et.g,Et.b,jt),y.copy(Et),T=jt),m=D,x=!1}function Mn(D,me){D.side===gn?Ie(n.CULL_FACE):ue(n.CULL_FACE);let Q=D.side===Kt;me&&(Q=!Q),Ye(Q),D.blending===Hs&&D.transparent===!1?k(On):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let se=D.stencilWrite;o.setTest(se),se&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),gt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(D){_!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),_=D)}function Ke(D){D!==Up?(ue(n.CULL_FACE),D!==A&&(D===yu?n.cullFace(n.BACK):D===Np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),A=D}function Ue(D){D!==O&&(H&&n.lineWidth(D),O=D)}function gt(D,me,Q){D?(ue(n.POLYGON_OFFSET_FILL),(L!==me||q!==Q)&&(n.polygonOffset(me,Q),L=me,q=Q)):Ie(n.POLYGON_OFFSET_FILL)}function De(D){D?ue(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function R(D){D===void 0&&(D=n.TEXTURE0+$-1),z!==D&&(n.activeTexture(D),z=D)}function S(D,me,Q){Q===void 0&&(z===null?Q=n.TEXTURE0+$-1:Q=z);let se=Z[Q];se===void 0&&(se={type:void 0,texture:void 0},Z[Q]=se),(se.type!==D||se.texture!==me)&&(z!==Q&&(n.activeTexture(Q),z=Q),n.bindTexture(D,me||ae[D]),se.type=D,se.texture=me)}function j(){let D=Z[z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(D){re.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),re.copy(D))}function we(D){V.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),V.copy(D))}function Je(D,me){let Q=l.get(me);Q===void 0&&(Q=new WeakMap,l.set(me,Q));let se=Q.get(D);se===void 0&&(se=n.getUniformBlockIndex(me,D.name),Q.set(D,se))}function Ge(D,me){let se=l.get(me).get(D);c.get(me)!==se&&(n.uniformBlockBinding(me,se,D.__bindingPointIndex),c.set(me,se))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},z=null,Z={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,M=null,b=null,I=null,C=null,y=new qe(0,0,0),T=0,x=!1,_=null,A=null,O=null,L=null,q=null,re.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Ie,bindFramebuffer:Oe,drawBuffers:We,useProgram:ft,setBlending:k,setMaterial:Mn,setFlipSided:Ye,setCullFace:Ke,setLineWidth:Ue,setPolygonOffset:gt,setScissorTest:De,activeTexture:R,bindTexture:S,unbindTexture:j,compressedTexImage2D:ie,compressedTexImage3D:ce,texImage2D:Se,texImage3D:Ne,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:Qe,texStorage3D:de,texSubImage2D:ne,texSubImage3D:Ce,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:ke,viewport:we,reset:pt}}function _d(n,e,t,i){let s=Ex(i);switch(t){case Pd:return n*e;case Ld:return n*e;case Dd:return n*e*2;case Ud:return n*e/s.components*s.byteLength;case Xl:return n*e/s.components*s.byteLength;case Nd:return n*e*2/s.components*s.byteLength;case Yl:return n*e*2/s.components*s.byteLength;case Id:return n*e*3/s.components*s.byteLength;case Fn:return n*e*4/s.components*s.byteLength;case Kl:return n*e*4/s.components*s.byteLength;case za:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Gc:case Wc:return Math.max(n,8)*Math.max(e,8)/2;case jc:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ga:case hl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fd:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(n){switch(n){case mi:case Ad:return{byteLength:1,components:1};case zr:case Cd:case ds:return{byteLength:2,components:1};case ql:case jl:return{byteLength:2,components:4};case gi:case Wl:case ui:return{byteLength:4,components:1};case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Tx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):qa("canvas")}function v(R,S,j){let ie=1,ce=De(R);if((ce.width>j||ce.height>j)&&(ie=j/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ne=Math.floor(ie*ce.width),Ce=Math.floor(ie*ce.height);h===void 0&&(h=g(ne,Ce));let ge=S?g(ne,Ce):h;return ge.width=ne,ge.height=Ce,ge.getContext("2d").drawImage(R,0,0,ne,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+Ce+")."),ge}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,S,j,ie,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ne=S;if(S===n.RED&&(j===n.FLOAT&&(ne=n.R32F),j===n.HALF_FLOAT&&(ne=n.R16F),j===n.UNSIGNED_BYTE&&(ne=n.R8)),S===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.R8UI),j===n.UNSIGNED_SHORT&&(ne=n.R16UI),j===n.UNSIGNED_INT&&(ne=n.R32UI),j===n.BYTE&&(ne=n.R8I),j===n.SHORT&&(ne=n.R16I),j===n.INT&&(ne=n.R32I)),S===n.RG&&(j===n.FLOAT&&(ne=n.RG32F),j===n.HALF_FLOAT&&(ne=n.RG16F),j===n.UNSIGNED_BYTE&&(ne=n.RG8)),S===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RG8UI),j===n.UNSIGNED_SHORT&&(ne=n.RG16UI),j===n.UNSIGNED_INT&&(ne=n.RG32UI),j===n.BYTE&&(ne=n.RG8I),j===n.SHORT&&(ne=n.RG16I),j===n.INT&&(ne=n.RG32I)),S===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),j===n.UNSIGNED_INT&&(ne=n.RGB32UI),j===n.BYTE&&(ne=n.RGB8I),j===n.SHORT&&(ne=n.RGB16I),j===n.INT&&(ne=n.RGB32I)),S===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),j===n.UNSIGNED_INT&&(ne=n.RGBA32UI),j===n.BYTE&&(ne=n.RGBA8I),j===n.SHORT&&(ne=n.RGBA16I),j===n.INT&&(ne=n.RGBA32I)),S===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),S===n.RGBA){let Ce=ce?uo:et.getTransfer(ie);j===n.FLOAT&&(ne=n.RGBA32F),j===n.HALF_FLOAT&&(ne=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ne=Ce===lt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(R,S){let j;return R?S===null||S===gi||S===Xs?j=n.DEPTH24_STENCIL8:S===ui?j=n.DEPTH32F_STENCIL8:S===zr&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===Xs?j=n.DEPTH_COMPONENT24:S===ui?j=n.DEPTH_COMPONENT32F:S===zr&&(j=n.DEPTH_COMPONENT16),j}function I(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ot&&R.minFilter!==Xn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=R.target;S.removeEventListener("dispose",C),T(S),S.isVideoTexture&&u.delete(S)}function y(R){let S=R.target;S.removeEventListener("dispose",y),_(S)}function T(R){let S=i.get(R);if(S.__webglInit===void 0)return;let j=R.source,ie=d.get(j);if(ie){let ce=ie[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&x(R),Object.keys(ie).length===0&&d.delete(j)}i.remove(R)}function x(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let j=R.source,ie=d.get(j);delete ie[S.__cacheKey],a.memory.textures--}function _(R){let S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let ce=0;ce<S.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[ie]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=R.textures;for(let ie=0,ce=j.length;ie<ce;ie++){let ne=i.get(j[ie]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(j[ie])}i.remove(R)}let A=0;function O(){A=0}function L(){let R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function q(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function $(R,S){let j=i.get(R);if(R.isVideoTexture&&Ue(R),R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){let ie=R.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(j,R,S);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+S)}function H(R,S){let j=i.get(R);if(R.version>0&&j.__version!==R.version){V(j,R,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+S)}function Y(R,S){let j=i.get(R);if(R.version>0&&j.__version!==R.version){V(j,R,S);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+S)}function B(R,S){let j=i.get(R);if(R.version>0&&j.__version!==R.version){X(j,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+S)}let z={[Hc]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[Vc]:n.MIRRORED_REPEAT},Z={[Ot]:n.NEAREST,[hm]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[ec]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},he={[pm]:n.NEVER,[_m]:n.ALWAYS,[mm]:n.LESS,[kd]:n.LEQUAL,[gm]:n.EQUAL,[xm]:n.GEQUAL,[vm]:n.GREATER,[bm]:n.NOTEQUAL};function te(R,S){if(S.type===ui&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Xn||S.magFilter===ec||S.magFilter===va||S.magFilter===rs||S.minFilter===Xn||S.minFilter===ec||S.minFilter===va||S.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,z[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,z[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,z[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Z[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,he[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ot||S.minFilter!==va&&S.minFilter!==rs||S.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(R,S){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));let ie=S.source,ce=d.get(ie);ce===void 0&&(ce={},d.set(ie,ce));let ne=q(S);if(ne!==R.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ce[ne].usedTimes++;let Ce=ce[R.__cacheKey];Ce!==void 0&&(ce[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&x(S)),R.__cacheKey=ne,R.__webglTexture=ce[ne].texture}return j}function V(R,S,j){let ie=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=n.TEXTURE_3D);let ce=re(R,S),ne=S.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+j);let Ce=i.get(ne);if(ne.version!==Ce.__version||ce===!0){t.activeTexture(n.TEXTURE0+j);let ge=et.getPrimaries(et.workingColorSpace),Me=S.colorSpace===Ui?null:et.getPrimaries(S.colorSpace),Qe=S.colorSpace===Ui||ge===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let de=v(S.image,!1,s.maxTextureSize);de=gt(S,de);let Se=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type),ke=M(S.internalFormat,Se,Ne,S.colorSpace,S.isVideoTexture);te(ie,S);let we,Je=S.mipmaps,Ge=S.isVideoTexture!==!0,pt=Ce.__version===void 0||ce===!0,D=ne.dataReady,me=I(S,de);if(S.isDepthTexture)ke=b(S.format===Ys,S.type),pt&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,ke,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,ke,de.width,de.height,0,Se,Ne,null));else if(S.isDataTexture)if(Je.length>0){Ge&&pt&&t.texStorage2D(n.TEXTURE_2D,me,ke,Je[0].width,Je[0].height);for(let Q=0,se=Je.length;Q<se;Q++)we=Je[Q],Ge?D&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,we.width,we.height,Se,Ne,we.data):t.texImage2D(n.TEXTURE_2D,Q,ke,we.width,we.height,0,Se,Ne,we.data);S.generateMipmaps=!1}else Ge?(pt&&t.texStorage2D(n.TEXTURE_2D,me,ke,de.width,de.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,Se,Ne,de.data)):t.texImage2D(n.TEXTURE_2D,0,ke,de.width,de.height,0,Se,Ne,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ke,Je[0].width,Je[0].height,de.depth);for(let Q=0,se=Je.length;Q<se;Q++)if(we=Je[Q],S.format!==Fn)if(Se!==null)if(Ge){if(D)if(S.layerUpdates.size>0){let xe=_d(we.width,we.height,S.format,S.type);for(let ve of S.layerUpdates){let Be=we.data.subarray(ve*xe/we.data.BYTES_PER_ELEMENT,(ve+1)*xe/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,ve,we.width,we.height,1,Se,Be)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,we.width,we.height,de.depth,Se,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,ke,we.width,we.height,de.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,we.width,we.height,de.depth,Se,Ne,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,ke,we.width,we.height,de.depth,0,Se,Ne,we.data)}else{Ge&&pt&&t.texStorage2D(n.TEXTURE_2D,me,ke,Je[0].width,Je[0].height);for(let Q=0,se=Je.length;Q<se;Q++)we=Je[Q],S.format!==Fn?Se!==null?Ge?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?D&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,we.width,we.height,Se,Ne,we.data):t.texImage2D(n.TEXTURE_2D,Q,ke,we.width,we.height,0,Se,Ne,we.data)}else if(S.isDataArrayTexture)if(Ge){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ke,de.width,de.height,de.depth),D)if(S.layerUpdates.size>0){let Q=_d(de.width,de.height,S.format,S.type);for(let se of S.layerUpdates){let xe=de.data.subarray(se*Q/de.data.BYTES_PER_ELEMENT,(se+1)*Q/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,de.width,de.height,1,Se,Ne,xe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,Ne,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,de.width,de.height,de.depth,0,Se,Ne,de.data);else if(S.isData3DTexture)Ge?(pt&&t.texStorage3D(n.TEXTURE_3D,me,ke,de.width,de.height,de.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,Ne,de.data)):t.texImage3D(n.TEXTURE_3D,0,ke,de.width,de.height,de.depth,0,Se,Ne,de.data);else if(S.isFramebufferTexture){if(pt)if(Ge)t.texStorage2D(n.TEXTURE_2D,me,ke,de.width,de.height);else{let Q=de.width,se=de.height;for(let xe=0;xe<me;xe++)t.texImage2D(n.TEXTURE_2D,xe,ke,Q,se,0,Se,Ne,null),Q>>=1,se>>=1}}else if(Je.length>0){if(Ge&&pt){let Q=De(Je[0]);t.texStorage2D(n.TEXTURE_2D,me,ke,Q.width,Q.height)}for(let Q=0,se=Je.length;Q<se;Q++)we=Je[Q],Ge?D&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Se,Ne,we):t.texImage2D(n.TEXTURE_2D,Q,ke,Se,Ne,we);S.generateMipmaps=!1}else if(Ge){if(pt){let Q=De(de);t.texStorage2D(n.TEXTURE_2D,me,ke,Q.width,Q.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ne,de)}else t.texImage2D(n.TEXTURE_2D,0,ke,Se,Ne,de);m(S)&&f(ie),Ce.__version=ne.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function X(R,S,j){if(S.image.length!==6)return;let ie=re(R,S),ce=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+j);let ne=i.get(ce);if(ce.version!==ne.__version||ie===!0){t.activeTexture(n.TEXTURE0+j);let Ce=et.getPrimaries(et.workingColorSpace),ge=S.colorSpace===Ui?null:et.getPrimaries(S.colorSpace),Me=S.colorSpace===Ui||Ce===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Qe=S.isCompressedTexture||S.image[0].isCompressedTexture,de=S.image[0]&&S.image[0].isDataTexture,Se=[];for(let se=0;se<6;se++)!Qe&&!de?Se[se]=v(S.image[se],!0,s.maxCubemapSize):Se[se]=de?S.image[se].image:S.image[se],Se[se]=gt(S,Se[se]);let Ne=Se[0],ke=r.convert(S.format,S.colorSpace),we=r.convert(S.type),Je=M(S.internalFormat,ke,we,S.colorSpace),Ge=S.isVideoTexture!==!0,pt=ne.__version===void 0||ie===!0,D=ce.dataReady,me=I(S,Ne);te(n.TEXTURE_CUBE_MAP,S);let Q;if(Qe){Ge&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Je,Ne.width,Ne.height);for(let se=0;se<6;se++){Q=Se[se].mipmaps;for(let xe=0;xe<Q.length;xe++){let ve=Q[xe];S.format!==Fn?ke!==null?Ge?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,ve.width,ve.height,ke,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,Je,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,ve.width,ve.height,ke,we,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,Je,ve.width,ve.height,0,ke,we,ve.data)}}}else{if(Q=S.mipmaps,Ge&&pt){Q.length>0&&me++;let se=De(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Je,se.width,se.height)}for(let se=0;se<6;se++)if(de){Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se[se].width,Se[se].height,ke,we,Se[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,Se[se].width,Se[se].height,0,ke,we,Se[se].data);for(let xe=0;xe<Q.length;xe++){let Be=Q[xe].image[se].image;Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,Be.width,Be.height,ke,we,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,Je,Be.width,Be.height,0,ke,we,Be.data)}}else{Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke,we,Se[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,ke,we,Se[se]);for(let xe=0;xe<Q.length;xe++){let ve=Q[xe];Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,ke,we,ve.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,Je,ke,we,ve.image[se])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),ne.__version=ce.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ae(R,S,j,ie,ce,ne){let Ce=r.convert(j.format,j.colorSpace),ge=r.convert(j.type),Me=M(j.internalFormat,Ce,ge,j.colorSpace),Qe=i.get(S),de=i.get(j);if(de.__renderTarget=S,!Qe.__hasExternalTextures){let Se=Math.max(1,S.width>>ne),Ne=Math.max(1,S.height>>ne);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,Me,Se,Ne,S.depth,0,Ce,ge,null):t.texImage2D(ce,ne,Me,Se,Ne,0,Ce,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ke(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ce,de.__webglTexture,0,Ye(S)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ce,de.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(R,S,j){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let ie=S.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,ne=b(S.stencilBuffer,ce),Ce=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=Ye(S);Ke(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ne,S.width,S.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ne,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ne,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{let ie=S.textures;for(let ce=0;ce<ie.length;ce++){let ne=ie[ce],Ce=r.convert(ne.format,ne.colorSpace),ge=r.convert(ne.type),Me=M(ne.internalFormat,Ce,ge,ne.colorSpace),Qe=Ye(S);j&&Ke(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Me,S.width,S.height):Ke(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,Me,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Me,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(S.depthTexture);ie.__renderTarget=S,(!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let ce=ie.__webglTexture,ne=Ye(S);if(S.depthTexture.format===Vs)Ke(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(S.depthTexture.format===Ys)Ke(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Oe(R){let S=i.get(R),j=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=ie}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ie(S.__webglFramebuffer,R)}else if(j){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=n.createRenderbuffer(),ue(S.__webglDepthbuffer[ie],R,!1);else{let ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ue(S.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(R,S,j){let ie=i.get(R);S!==void 0&&ae(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Oe(R)}function ft(R){let S=R.texture,j=i.get(R),ie=i.get(S);R.addEventListener("dispose",y);let ce=R.textures,ne=R.isWebGLCubeRenderTarget===!0,Ce=ce.length>1;if(Ce||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=S.version,a.memory.textures++),ne){j.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer[ge]=[];for(let Me=0;Me<S.mipmaps.length;Me++)j.__webglFramebuffer[ge][Me]=n.createFramebuffer()}else j.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer=[];for(let ge=0;ge<S.mipmaps.length;ge++)j.__webglFramebuffer[ge]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ge=0,Me=ce.length;ge<Me;ge++){let Qe=i.get(ce[ge]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ke(R)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ge=0;ge<ce.length;ge++){let Me=ce[ge];j.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ge]);let Qe=r.convert(Me.format,Me.colorSpace),de=r.convert(Me.type),Se=M(Me.internalFormat,Qe,de,Me.colorSpace,R.isXRRenderTarget===!0),Ne=Ye(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Se,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,j.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(j.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),te(n.TEXTURE_CUBE_MAP,S);for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ae(j.__webglFramebuffer[ge][Me],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else ae(j.__webglFramebuffer[ge],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(S)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ge=0,Me=ce.length;ge<Me;ge++){let Qe=ce[ge],de=i.get(Qe);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),te(n.TEXTURE_2D,Qe),ae(j.__webglFramebuffer,R,Qe,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),m(Qe)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),te(ge,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ae(j.__webglFramebuffer[Me],R,S,n.COLOR_ATTACHMENT0,ge,Me);else ae(j.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,ge,0);m(S)&&f(ge),t.unbindTexture()}R.depthBuffer&&Oe(R)}function Xe(R){let S=R.textures;for(let j=0,ie=S.length;j<ie;j++){let ce=S[j];if(m(ce)){let ne=w(R),Ce=i.get(ce).__webglTexture;t.bindTexture(ne,Ce),f(ne),t.unbindTexture()}}}let yt=[],k=[];function Mn(R){if(R.samples>0){if(Ke(R)===!1){let S=R.textures,j=R.width,ie=R.height,ce=n.COLOR_BUFFER_BIT,ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),ge=S.length>1;if(ge)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let Qe=i.get(S[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,j,ie,0,0,j,ie,ce,n.NEAREST),c===!0&&(yt.length=0,k.length=0,yt.push(n.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.resolveDepthBuffer===!1&&(yt.push(ne),k.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let Qe=i.get(S[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ye(R){return Math.min(s.maxSamples,R.samples)}function Ke(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ue(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function gt(R,S){let j=R.colorSpace,ie=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||j!==ir&&j!==Ui&&(et.getTransfer(j)===lt?(ie!==Fn||ce!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),S}function De(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=We,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ke}function Ax(n,e){function t(i,s=Ui){let r,a=et.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return n.BYTE;if(i===Cd)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===ds)return n.HALF_FLOAT;if(i===Pd)return n.ALPHA;if(i===Id)return n.RGB;if(i===Fn)return n.RGBA;if(i===Ld)return n.LUMINANCE;if(i===Dd)return n.LUMINANCE_ALPHA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===Ud)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===Nd)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===za||i===Ba||i===Ha||i===Va)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===$c||i===Wc||i===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jc||i===Xc||i===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jc||i===Xc)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kc||i===Jc||i===Zc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===cl||i===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===hl||i===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ga)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fd||i===dl||i===fl||i===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Pl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ni=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:Rx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends vi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,v=new Il,m=t.getContextAttributes(),f=null,w=null,M=[],b=[],I=new Fe,C=null,y=new Vt;y.viewport=new rt;let T=new Vt;T.viewport=new rt;let x=[y,T],_=new Pl,A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let X=M[V];return X===void 0&&(X=new kr,M[V]=X),X.getTargetRaySpace()},this.getControllerGrip=function(V){let X=M[V];return X===void 0&&(X=new kr,M[V]=X),X.getGripSpace()},this.getHand=function(V){let X=M[V];return X===void 0&&(X=new kr,M[V]=X),X.getHandSpace()};function L(V){let X=b.indexOf(V.inputSource);if(X===-1)return;let ae=M[X];ae!==void 0&&(ae.update(V.inputSource,V.frame,l||a),ae.dispatchEvent({type:V.type,data:V.inputSource}))}function q(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",$);for(let V=0;V<M.length;V++){let X=b[V];X!==null&&(b[V]=null,M[V].disconnect(X))}A=null,O=null,v.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,w=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",q),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let X={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new kt(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let X=null,ae=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=m.stencil?Ys:Vs,ae=m.stencil?Xs:gi);let Ie={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new kt(d.textureWidth,d.textureHeight,{format:Fn,type:mi,depthTexture:new er(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(V){for(let X=0;X<V.removed.length;X++){let ae=V.removed[X],ue=b.indexOf(ae);ue>=0&&(b[ue]=null,M[ue].disconnect(ae))}for(let X=0;X<V.added.length;X++){let ae=V.added[X],ue=b.indexOf(ae);if(ue===-1){for(let Oe=0;Oe<M.length;Oe++)if(Oe>=b.length){b.push(ae),ue=Oe;break}else if(b[Oe]===null){b[Oe]=ae,ue=Oe;break}if(ue===-1)break}let Ie=M[ue];Ie&&Ie.connect(ae)}}let H=new U,Y=new U;function B(V,X,ae){H.setFromMatrixPosition(X.matrixWorld),Y.setFromMatrixPosition(ae.matrixWorld);let ue=H.distanceTo(Y),Ie=X.projectionMatrix.elements,Oe=ae.projectionMatrix.elements,We=Ie[14]/(Ie[10]-1),ft=Ie[14]/(Ie[10]+1),Xe=(Ie[9]+1)/Ie[5],yt=(Ie[9]-1)/Ie[5],k=(Ie[8]-1)/Ie[0],Mn=(Oe[8]+1)/Oe[0],Ye=We*k,Ke=We*Mn,Ue=ue/(-k+Mn),gt=Ue*-k;if(X.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(gt),V.translateZ(Ue),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ie[10]===-1)V.projectionMatrix.copy(X.projectionMatrix),V.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let De=We+Ue,R=ft+Ue,S=Ye-gt,j=Ke+(ue-gt),ie=Xe*ft/R*De,ce=yt*ft/R*De;V.projectionMatrix.makePerspective(S,j,ie,ce,De,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function z(V,X){X===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(X.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let X=V.near,ae=V.far;v.texture!==null&&(v.depthNear>0&&(X=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),_.near=T.near=y.near=X,_.far=T.far=y.far=ae,(A!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,O=_.far),y.layers.mask=V.layers.mask|2,T.layers.mask=V.layers.mask|4,_.layers.mask=y.layers.mask|T.layers.mask;let ue=V.parent,Ie=_.cameras;z(_,ue);for(let Oe=0;Oe<Ie.length;Oe++)z(Ie[Oe],ue);Ie.length===2?B(_,y,T):_.projectionMatrix.copy(y.projectionMatrix),Z(V,_,ue)};function Z(V,X,ae){ae===null?V.matrix.copy(X.matrixWorld):(V.matrix.copy(ae.matrixWorld),V.matrix.invert(),V.matrix.multiply(X.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(X.projectionMatrix),V.projectionMatrixInverse.copy(X.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Br*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let he=null;function te(V,X){if(u=X.getViewerPose(l||a),g=X,u!==null){let ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ue=!1;ae.length!==_.cameras.length&&(_.cameras.length=0,ue=!0);for(let Oe=0;Oe<ae.length;Oe++){let We=ae[Oe],ft=null;if(p!==null)ft=p.getViewport(We);else{let yt=h.getViewSubImage(d,We);ft=yt.viewport,Oe===0&&(e.setRenderTargetTextures(w,yt.colorTexture,d.ignoreDepthValues?void 0:yt.depthStencilTexture),e.setRenderTarget(w))}let Xe=x[Oe];Xe===void 0&&(Xe=new Vt,Xe.layers.enable(Oe),Xe.viewport=new rt,x[Oe]=Xe),Xe.matrix.fromArray(We.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(We.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ft.x,ft.y,ft.width,ft.height),Oe===0&&(_.matrix.copy(Xe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ue===!0&&_.cameras.push(Xe)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Oe=h.getDepthInformation(ae[0]);Oe&&Oe.isValid&&Oe.texture&&v.init(e,Oe,s.renderState)}}for(let ae=0;ae<M.length;ae++){let ue=b[ae],Ie=M[ae];ue!==null&&Ie!==void 0&&Ie.update(ue,X,l||a)}he&&he(V,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let re=new $d;re.setAnimationLoop(te),this.setAnimationLoop=function(V){he=V},this.dispose=function(){}}},Qi=new Zn,Ix=new xt;function Lx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Gd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,M,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,w,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),M=w.envMap,b=w.envMapRotation;M&&(m.envMap.value=M,Qi.copy(b),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Qi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let b=M.program;i.uniformBlockBinding(w,b)}function l(w,M){let b=s[w.id];b===void 0&&(g(w),b=u(w),s[w.id]=b,w.addEventListener("dispose",m));let I=M.program;i.updateUBOMapping(w,I);let C=e.render.frame;r[w.id]!==C&&(d(w),r[w.id]=C)}function u(w){let M=h();w.__bindingPointIndex=M;let b=n.createBuffer(),I=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=s[w.id],b=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,y=b.length;C<y;C++){let T=Array.isArray(b[C])?b[C]:[b[C]];for(let x=0,_=T.length;x<_;x++){let A=T[x];if(p(A,C,x,I)===!0){let O=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],q=0;for(let $=0;$<L.length;$++){let H=L[$],Y=v(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,O+q,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,q),q+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,M,b,I){let C=w.value,y=M+"_"+b;if(I[y]===void 0)return typeof C=="number"||typeof C=="boolean"?I[y]=C:I[y]=C.clone(),!0;{let T=I[y];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return I[y]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function g(w){let M=w.uniforms,b=0,I=16;for(let y=0,T=M.length;y<T;y++){let x=Array.isArray(M[y])?M[y]:[M[y]];for(let _=0,A=x.length;_<A;_++){let O=x[_],L=Array.isArray(O.value)?O.value:[O.value];for(let q=0,$=L.length;q<$;q++){let H=L[q],Y=v(H),B=b%I,z=B%Y.boundary,Z=B+z;b+=z,Z!==0&&I-Z<Y.storage&&(b+=I-Z),O.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=Y.storage}}}let C=b%I;return C>0&&(b+=I-C),w.__size=b,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var eo=class{constructor(e={}){let{canvas:t=Om(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=Yn,this.toneMappingExposure=1;let b=this,I=!1,C=0,y=0,T=null,x=-1,_=null,A=new rt,O=new rt,L=null,q=new qe(0),$=0,H=t.width,Y=t.height,B=1,z=null,Z=null,he=new rt(0,0,H,Y),te=new rt(0,0,H,Y),re=!1,V=new Gr,X=!1,ae=!1,ue=new xt,Ie=new xt,Oe=new U,We=new rt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function yt(){return T===null?B:1}let k=i;function Mn(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),k===null){let N="webgl2";if(k=Mn(N,E),k===null)throw Mn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ye,Ke,Ue,gt,De,R,S,j,ie,ce,ne,Ce,ge,Me,Qe,de,Se,Ne,ke,we,Je,Ge,pt,D;function me(){Ye=new Yv(k),Ye.init(),Ge=new Ax(k,Ye),Ke=new Gv(k,Ye,e,Ge),Ue=new wx(k,Ye),Ke.reverseDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),gt=new Zv(k),De=new ux,R=new Tx(k,Ye,Ue,De,Ke,Ge,gt),S=new Wv(b),j=new Xv(b),ie=new rg(k),pt=new Hv(k,ie),ce=new Kv(k,ie,gt,pt),ne=new eb(k,ce,ie,gt),ke=new Qv(k,Ke,R),de=new $v(De),Ce=new hx(b,S,j,Ye,Ke,pt,de),ge=new Lx(b,De),Me=new fx,Qe=new xx(Ye),Ne=new Bv(b,S,j,Ue,ne,p,c),Se=new Mx(b,ne,Ke),D=new Dx(k,gt,Ke,Ue),we=new Vv(k,Ye,gt),Je=new Jv(k,Ye,gt),gt.programs=Ce.programs,b.capabilities=Ke,b.extensions=Ye,b.properties=De,b.renderLists=Me,b.shadowMap=Se,b.state=Ue,b.info=gt}me();let Q=new Ll(b,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(H,Y,!1))},this.getSize=function(E){return E.set(H,Y)},this.setSize=function(E,N,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,Y=N,t.width=Math.floor(E*B),t.height=Math.floor(N*B),K===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(H*B,Y*B).floor()},this.setDrawingBufferSize=function(E,N,K){H=E,Y=N,B=K,t.width=Math.floor(E*K),t.height=Math.floor(N*K),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,N,K,J){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,N,K,J),Ue.viewport(A.copy(he).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,N,K,J){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,N,K,J),Ue.scissor(O.copy(te).multiplyScalar(B).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){Ue.setScissorTest(re=E)},this.setOpaqueSort=function(E){z=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(E=!0,N=!0,K=!0){let J=0;if(E){let F=!1;if(T!==null){let fe=T.texture.format;F=fe===Kl||fe===Yl||fe===Xl}if(F){let fe=T.texture.type,be=fe===mi||fe===gi||fe===zr||fe===Xs||fe===ql||fe===jl,Ee=Ne.getClearColor(),Te=Ne.getClearAlpha(),ze=Ee.r,He=Ee.g,Ae=Ee.b;be?(g[0]=ze,g[1]=He,g[2]=Ae,g[3]=Te,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=ze,v[1]=He,v[2]=Ae,v[3]=Te,k.clearBufferiv(k.COLOR,0,v))}else J|=k.COLOR_BUFFER_BIT}N&&(J|=k.DEPTH_BUFFER_BIT),K&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Me.dispose(),Qe.dispose(),De.dispose(),S.dispose(),j.dispose(),ne.dispose(),pt.dispose(),D.dispose(),Ce.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ru),Q.removeEventListener("sessionend",au),qi.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=gt.autoReset,N=Se.enabled,K=Se.autoUpdate,J=Se.needsUpdate,F=Se.type;me(),gt.autoReset=E,Se.enabled=N,Se.autoUpdate=K,Se.needsUpdate=J,Se.type=F}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){let N=E.target;N.removeEventListener("dispose",Be),Et(N)}function Et(E){jt(E),De.remove(E)}function jt(E){let N=De.get(E).programs;N!==void 0&&(N.forEach(function(K){Ce.releaseProgram(K)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,K,J,F,fe){N===null&&(N=ft);let be=F.isMesh&&F.matrixWorld.determinant()<0,Ee=xp(E,N,K,J,F);Ue.setMaterial(J,be);let Te=K.index,ze=1;if(J.wireframe===!0){if(Te=ce.getWireframeAttribute(K),Te===void 0)return;ze=2}let He=K.drawRange,Ae=K.attributes.position,tt=He.start*ze,mt=(He.start+He.count)*ze;fe!==null&&(tt=Math.max(tt,fe.start*ze),mt=Math.min(mt,(fe.start+fe.count)*ze)),Te!==null?(tt=Math.max(tt,0),mt=Math.min(mt,Te.count)):Ae!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,Ae.count));let vt=mt-tt;if(vt<0||vt===1/0)return;pt.setup(F,J,Ee,K,Te);let an,it=we;if(Te!==null&&(an=ie.get(Te),it=Je,it.setIndex(an)),F.isMesh)J.wireframe===!0?(Ue.setLineWidth(J.wireframeLinewidth*yt()),it.setMode(k.LINES)):it.setMode(k.TRIANGLES);else if(F.isLine){let Re=J.linewidth;Re===void 0&&(Re=1),Ue.setLineWidth(Re*yt()),F.isLineSegments?it.setMode(k.LINES):F.isLineLoop?it.setMode(k.LINE_LOOP):it.setMode(k.LINE_STRIP)}else F.isPoints?it.setMode(k.POINTS):F.isSprite&&it.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Re=F._multiDrawStarts,si=F._multiDrawCounts,st=F._multiDrawCount,Rn=Te?ie.get(Te).bytesPerElement:1,Ss=De.get(J).currentProgram.getUniforms();for(let fn=0;fn<st;fn++)Ss.setValue(k,"_gl_DrawID",fn),it.render(Re[fn]/Rn,si[fn])}else if(F.isInstancedMesh)it.renderInstances(tt,vt,F.count);else if(K.isInstancedBufferGeometry){let Re=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,si=Math.min(K.instanceCount,Re);it.renderInstances(tt,vt,si)}else it.render(tt,vt)};function at(E,N,K){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=Kt,E.needsUpdate=!0,pa(E,N,K),E.side=Kn,E.needsUpdate=!0,pa(E,N,K),E.side=gn):pa(E,N,K)}this.compile=function(E,N,K=null){K===null&&(K=E),f=Qe.get(K),f.init(N),M.push(f),K.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),E!==K&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let J=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let fe=F.material;if(fe)if(Array.isArray(fe))for(let be=0;be<fe.length;be++){let Ee=fe[be];at(Ee,K,F),J.add(Ee)}else at(fe,K,F),J.add(fe)}),M.pop(),f=null,J},this.compileAsync=function(E,N,K=null){let J=this.compile(E,N,K);return new Promise(F=>{function fe(){if(J.forEach(function(be){De.get(be).currentProgram.isReady()&&J.delete(be)}),J.size===0){F(E);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Cn=null;function ii(E){Cn&&Cn(E)}function ru(){qi.stop()}function au(){qi.start()}let qi=new $d;qi.setAnimationLoop(ii),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){Cn=E,Q.setAnimationLoop(E),E===null?qi.stop():qi.start()},Q.addEventListener("sessionstart",ru),Q.addEventListener("sessionend",au),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(N),N=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,N,T),f=Qe.get(E,M.length),f.init(N),M.push(f),Ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V.setFromProjectionMatrix(Ie),ae=this.localClippingEnabled,X=de.init(this.clippingPlanes,ae),m=Me.get(E,w.length),m.init(),w.push(m),Q.enabled===!0&&Q.isPresenting===!0){let fe=b.xr.getDepthSensingMesh();fe!==null&&Yo(fe,N,-1/0,b.sortObjects)}Yo(E,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(z,Z),Xe=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Xe&&Ne.addToRenderList(m,E),this.info.render.frame++,X===!0&&de.beginShadows();let K=f.state.shadowsArray;Se.render(K,E,N),X===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let fe=N.cameras;if(F.length>0)for(let be=0,Ee=fe.length;be<Ee;be++){let Te=fe[be];cu(J,F,E,Te)}Xe&&Ne.render(E);for(let be=0,Ee=fe.length;be<Ee;be++){let Te=fe[be];ou(m,E,Te,Te.viewport)}}else F.length>0&&cu(J,F,E,N),Xe&&Ne.render(E),ou(m,E,N);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(b,E,N),pt.resetDefaultState(),x=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],X===!0&&de.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Yo(E,N,K,J){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){J&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ie);let be=ne.update(E),Ee=E.material;Ee.visible&&m.push(E,be,Ee,K,We.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){let be=ne.update(E),Ee=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),We.copy(be.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ee)){let Te=be.groups;for(let ze=0,He=Te.length;ze<He;ze++){let Ae=Te[ze],tt=Ee[Ae.materialIndex];tt&&tt.visible&&m.push(E,be,tt,K,We.z,Ae)}}else Ee.visible&&m.push(E,be,Ee,K,We.z,null)}}let fe=E.children;for(let be=0,Ee=fe.length;be<Ee;be++)Yo(fe[be],N,K,J)}function ou(E,N,K,J){let F=E.opaque,fe=E.transmissive,be=E.transparent;f.setupLightsView(K),X===!0&&de.setGlobalState(b.clippingPlanes,K),J&&Ue.viewport(A.copy(J)),F.length>0&&fa(F,N,K),fe.length>0&&fa(fe,N,K),be.length>0&&fa(be,N,K),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function cu(E,N,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new kt(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?ds:mi,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let fe=f.state.transmissionRenderTarget[J.id],be=J.viewport||A;fe.setSize(be.z,be.w);let Ee=b.getRenderTarget();b.setRenderTarget(fe),b.getClearColor(q),$=b.getClearAlpha(),$<1&&b.setClearColor(16777215,.5),b.clear(),Xe&&Ne.render(K);let Te=b.toneMapping;b.toneMapping=Yn;let ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),X===!0&&de.setGlobalState(b.clippingPlanes,J),fa(E,K,J),R.updateMultisampleRenderTarget(fe),R.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ae=0,tt=N.length;Ae<tt;Ae++){let mt=N[Ae],vt=mt.object,an=mt.geometry,it=mt.material,Re=mt.group;if(it.side===gn&&vt.layers.test(J.layers)){let si=it.side;it.side=Kt,it.needsUpdate=!0,lu(vt,K,J,an,it,Re),it.side=si,it.needsUpdate=!0,He=!0}}He===!0&&(R.updateMultisampleRenderTarget(fe),R.updateRenderTargetMipmap(fe))}b.setRenderTarget(Ee),b.setClearColor(q,$),ze!==void 0&&(J.viewport=ze),b.toneMapping=Te}function fa(E,N,K){let J=N.isScene===!0?N.overrideMaterial:null;for(let F=0,fe=E.length;F<fe;F++){let be=E[F],Ee=be.object,Te=be.geometry,ze=J===null?be.material:J,He=be.group;Ee.layers.test(K.layers)&&lu(Ee,N,K,Te,ze,He)}}function lu(E,N,K,J,F,fe){E.onBeforeRender(b,N,K,J,F,fe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(b,N,K,J,E,fe),F.transparent===!0&&F.side===gn&&F.forceSinglePass===!1?(F.side=Kt,F.needsUpdate=!0,b.renderBufferDirect(K,N,J,F,E,fe),F.side=Kn,F.needsUpdate=!0,b.renderBufferDirect(K,N,J,F,E,fe),F.side=gn):b.renderBufferDirect(K,N,J,F,E,fe),E.onAfterRender(b,N,K,J,F,fe)}function pa(E,N,K){N.isScene!==!0&&(N=ft);let J=De.get(E),F=f.state.lights,fe=f.state.shadowsArray,be=F.state.version,Ee=Ce.getParameters(E,F.state,fe,N,K),Te=Ce.getProgramCacheKey(Ee),ze=J.programs;J.environment=E.isMeshStandardMaterial?N.environment:null,J.fog=N.fog,J.envMap=(E.isMeshStandardMaterial?j:S).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",Be),ze=new Map,J.programs=ze);let He=ze.get(Te);if(He!==void 0){if(J.currentProgram===He&&J.lightsStateVersion===be)return uu(E,Ee),He}else Ee.uniforms=Ce.getUniforms(E),E.onBeforeCompile(Ee,b),He=Ce.acquireProgram(Ee,Te),ze.set(Te,He),J.uniforms=Ee.uniforms;let Ae=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=de.uniform),uu(E,Ee),J.needsLights=yp(E),J.lightsStateVersion=be,J.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),J.currentProgram=He,J.uniformsList=null,He}function hu(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=$s.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function uu(E,N){let K=De.get(E);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function xp(E,N,K,J,F){N.isScene!==!0&&(N=ft),R.resetTextureUnits();let fe=N.fog,be=J.isMeshStandardMaterial?N.environment:null,Ee=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ir,Te=(J.isMeshStandardMaterial?j:S).get(J.envMap||be),ze=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,He=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ae=!!K.morphAttributes.position,tt=!!K.morphAttributes.normal,mt=!!K.morphAttributes.color,vt=Yn;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(vt=b.toneMapping);let an=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,it=an!==void 0?an.length:0,Re=De.get(J),si=f.state.lights;if(X===!0&&(ae===!0||E!==_)){let Sn=E===_&&J.id===x;de.setState(J,E,Sn)}let st=!1;J.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==si.state.version||Re.outputColorSpace!==Ee||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==Te||J.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==de.numPlanes||Re.numIntersection!==de.numIntersection)||Re.vertexAlphas!==ze||Re.vertexTangents!==He||Re.morphTargets!==Ae||Re.morphNormals!==tt||Re.morphColors!==mt||Re.toneMapping!==vt||Re.morphTargetsCount!==it)&&(st=!0):(st=!0,Re.__version=J.version);let Rn=Re.currentProgram;st===!0&&(Rn=pa(J,N,F));let Ss=!1,fn=!1,Tr=!1,bt=Rn.getUniforms(),qn=Re.uniforms;if(Ue.useProgram(Rn.program)&&(Ss=!0,fn=!0,Tr=!0),J.id!==x&&(x=J.id,fn=!0),Ss||_!==E){Ue.buffers.depth.getReversed()?(ue.copy(E.projectionMatrix),zm(ue),Bm(ue),bt.setValue(k,"projectionMatrix",ue)):bt.setValue(k,"projectionMatrix",E.projectionMatrix),bt.setValue(k,"viewMatrix",E.matrixWorldInverse);let Ei=bt.map.cameraPosition;Ei!==void 0&&Ei.setValue(k,Oe.setFromMatrixPosition(E.matrixWorld)),Ke.logarithmicDepthBuffer&&bt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&bt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,fn=!0,Tr=!0)}if(F.isSkinnedMesh){bt.setOptional(k,F,"bindMatrix"),bt.setOptional(k,F,"bindMatrixInverse");let Sn=F.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),bt.setValue(k,"boneTexture",Sn.boneTexture,R))}F.isBatchedMesh&&(bt.setOptional(k,F,"batchingTexture"),bt.setValue(k,"batchingTexture",F._matricesTexture,R),bt.setOptional(k,F,"batchingIdTexture"),bt.setValue(k,"batchingIdTexture",F._indirectTexture,R),bt.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&bt.setValue(k,"batchingColorTexture",F._colorsTexture,R));let Ar=K.morphAttributes;if((Ar.position!==void 0||Ar.normal!==void 0||Ar.color!==void 0)&&ke.update(F,K,Rn),(fn||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,bt.setValue(k,"receiveShadow",F.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(qn.envMap.value=Te,qn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&N.environment!==null&&(qn.envMapIntensity.value=N.environmentIntensity),fn&&(bt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Re.needsLights&&_p(qn,Tr),fe&&J.fog===!0&&ge.refreshFogUniforms(qn,fe),ge.refreshMaterialUniforms(qn,J,B,Y,f.state.transmissionRenderTarget[E.id]),$s.upload(k,hu(Re),qn,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&($s.upload(k,hu(Re),qn,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&bt.setValue(k,"center",F.center),bt.setValue(k,"modelViewMatrix",F.modelViewMatrix),bt.setValue(k,"normalMatrix",F.normalMatrix),bt.setValue(k,"modelMatrix",F.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Sn=J.uniformsGroups;for(let Ei=0,Ti=Sn.length;Ei<Ti;Ei++){let du=Sn[Ei];D.update(du,Rn),D.bind(du,Rn)}}return Rn}function _p(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function yp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,N,K){De.get(E.texture).__webglTexture=N,De.get(E.depthTexture).__webglTexture=K;let J=De.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let K=De.get(E);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,K=0){T=E,C=N,y=K;let J=!0,F=null,fe=!1,be=!1;if(E){let Te=De.get(E);if(Te.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(k.FRAMEBUFFER,null),J=!1;else if(Te.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Te.__hasExternalTextures)R.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(Te.__boundDepthTexture!==Ae){if(Ae!==null&&De.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);let He=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[N])?F=He[N][K]:F=He[N],fe=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=De.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?F=He[K]:F=He,A.copy(E.viewport),O.copy(E.scissor),L=E.scissorTest}else A.copy(he).multiplyScalar(B).floor(),O.copy(te).multiplyScalar(B).floor(),L=re;if(Ue.bindFramebuffer(k.FRAMEBUFFER,F)&&J&&Ue.drawBuffers(E,F),Ue.viewport(A),Ue.scissor(O),Ue.setScissorTest(L),fe){let Te=De.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,K)}else if(be){let Te=De.get(E.texture),ze=N||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,K||0,ze)}x=-1},this.readRenderTargetPixels=function(E,N,K,J,F,fe,be){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){Ue.bindFramebuffer(k.FRAMEBUFFER,Ee);try{let Te=E.texture,ze=Te.format,He=Te.type;if(!Ke.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-J&&K>=0&&K<=E.height-F&&k.readPixels(N,K,J,F,Ge.convert(ze),Ge.convert(He),fe)}finally{let Te=T!==null?De.get(T).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,N,K,J,F,fe,be){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){let Te=E.texture,ze=Te.format,He=Te.type;if(!Ke.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-J&&K>=0&&K<=E.height-F){Ue.bindFramebuffer(k.FRAMEBUFFER,Ee);let Ae=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ae),k.bufferData(k.PIXEL_PACK_BUFFER,fe.byteLength,k.STREAM_READ),k.readPixels(N,K,J,F,Ge.convert(ze),Ge.convert(He),0);let tt=T!==null?De.get(T).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,tt);let mt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await km(k,mt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ae),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,fe),k.deleteBuffer(Ae),k.deleteSync(mt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,K=0){E.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let J=Math.pow(2,-K),F=Math.floor(E.image.width*J),fe=Math.floor(E.image.height*J),be=N!==null?N.x:0,Ee=N!==null?N.y:0;R.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,be,Ee,F,fe),Ue.unbindTexture()},this.copyTextureToTexture=function(E,N,K=null,J=null,F=0){E.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,K=null);let fe,be,Ee,Te,ze,He,Ae,tt,mt,vt=E.isCompressedTexture?E.mipmaps[F]:E.image;K!==null?(fe=K.max.x-K.min.x,be=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,Te=K.min.x,ze=K.min.y,He=K.isBox3?K.min.z:0):(fe=vt.width,be=vt.height,Ee=vt.depth||1,Te=0,ze=0,He=0),J!==null?(Ae=J.x,tt=J.y,mt=J.z):(Ae=0,tt=0,mt=0);let an=Ge.convert(N.format),it=Ge.convert(N.type),Re;N.isData3DTexture?(R.setTexture3D(N,0),Re=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Re=k.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Re=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let si=k.getParameter(k.UNPACK_ROW_LENGTH),st=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Rn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ss=k.getParameter(k.UNPACK_SKIP_ROWS),fn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,vt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Te),k.pixelStorei(k.UNPACK_SKIP_ROWS,ze),k.pixelStorei(k.UNPACK_SKIP_IMAGES,He);let Tr=E.isDataArrayTexture||E.isData3DTexture,bt=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let qn=De.get(E),Ar=De.get(N),Sn=De.get(qn.__renderTarget),Ei=De.get(Ar.__renderTarget);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<Ee;Ti++)Tr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(E).__webglTexture,F,He+Ti),E.isDepthTexture?(bt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(N).__webglTexture,F,mt+Ti),k.blitFramebuffer(Te,ze,fe,be,Ae,tt,fe,be,k.DEPTH_BUFFER_BIT,k.NEAREST)):bt?k.copyTexSubImage3D(Re,F,Ae,tt,mt+Ti,Te,ze,fe,be):k.copyTexSubImage2D(Re,F,Ae,tt,mt+Ti,Te,ze,fe,be);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else bt?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Re,F,Ae,tt,mt,fe,be,Ee,an,it,vt.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Re,F,Ae,tt,mt,fe,be,Ee,an,vt.data):k.texSubImage3D(Re,F,Ae,tt,mt,fe,be,Ee,an,it,vt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,Ae,tt,fe,be,an,it,vt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,Ae,tt,vt.width,vt.height,an,vt.data):k.texSubImage2D(k.TEXTURE_2D,F,Ae,tt,fe,be,an,it,vt);k.pixelStorei(k.UNPACK_ROW_LENGTH,si),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Rn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ss),k.pixelStorei(k.UNPACK_SKIP_IMAGES,fn),F===0&&N.generateMipmaps&&k.generateMipmap(Re),Ue.unbindTexture()},this.copyTextureToTexture3D=function(E,N,K=null,J=null,F=0){return E.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,K,J,F)},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Ue.unbindTexture()},this.resetState=function(){C=0,y=0,T=null,Ue.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Oi=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gl,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new U,bi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var to=class extends cn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ot,u=Ot,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends cn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tr=class extends as{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},io=class extends tr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ka(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ux(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends nr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,o=2*t-i;break;case Au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tu:a=e,c=2*i-t;break;case Au:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let I=0;I!==o;++I)r[I]=f*a[u+I]+w*a[l+I]+M*a[c+I]+b*a[h+I];return r}},Ul=class extends nr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Nl=class extends nr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case ml:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ux(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=ml;var cs=class extends kn{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=$a;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends kn{};Fl.prototype.ValueTypeName="color";var Ol=class extends kn{};Ol.prototype.ValueTypeName="number";var kl=class extends nr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},so=class extends kn{InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends kn{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=$a;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends kn{};zl.prototype.ValueTypeName="vector";var Bl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Nx=new Bl,Hl=class{constructor(e){this.manager=e!==void 0?e:Nx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Cc=new xt,yd=new U,Md=new U,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sd=new xt,Dr=new U,Rc=new U,Vl=class extends ao{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Dr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Dr),Rc.copy(i.position),Rc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rc),i.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Sd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd)}},oo=class extends ro{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gl=class extends ao{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ql="\\[\\]\\.:\\/",Fx=new RegExp("["+Ql+"]","g"),eh="[^"+Ql+"]",Ox="[^"+Ql.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",eh),zx=/(WCOD+)?/.source.replace("WCOD",Ox),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),Vx=new RegExp("^"+kx+zx+Bx+Hx+"$"),Gx=["material","materials","bones","map"],$l=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=Vx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=$l;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var $r=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var lo=class extends vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Yd={type:"change"},nh={type:"start"},Jd={type:"end"},po=new Vr,Kd=new Un,Wx=Math.cos(70*Bd.DEG2RAD),Dt=new U,hn=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},th=1e-6,mo=class extends lo{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new vn,this._lastTargetPosition=new U,this._quat=new vn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $r,this._sphericalDelta=new $r,this._scale=1,this._panOffset=new U,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new U,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jx.bind(this),this._onPointerDown=qx.bind(this),this._onPointerUp=Xx.bind(this),this._onContextMenu=t_.bind(this),this._onMouseWheel=Jx.bind(this),this._onKeyDown=Zx.bind(this),this._onTouchStart=Qx.bind(this),this._onTouchMove=e_.bind(this),this._onMouseDown=Yx.bind(this),this._onMouseMove=Kx.bind(this),this._interceptControlDown=n_.bind(this),this._interceptControlUp=i_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yd),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=hn:i>Math.PI&&(i-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Dt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(po.origin.copy(this.object.position),po.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(po.direction))<Wx?this.object.lookAt(this.target):(Kd.setFromNormalAndCoplanarPoint(this.object.up,this.target),po.intersectPlane(Kd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>th||this._lastTargetPosition.distanceToSquared(this.target)>th?(this.dispatchEvent(Yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Dt.copy(s).sub(this.target);let r=Dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function qx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function jx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Xx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jd),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Yx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ht.DOLLY;break;case hs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}break;case hs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(nh)}function Kx(n){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Jx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(n.preventDefault(),this.dispatchEvent(nh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Jd))}function Zx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Qx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ht.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ht.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(nh)}function e_(n){switch(this._trackPointer(n),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ht.NONE}}function t_(n){this.enabled!==!1&&n.preventDefault()}function n_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function i_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var go=class extends Oi{constructor(){super();let e=new os;e.deleteAttribute("uv");let t=new tr({side:Kt}),i=new tr,s=new oo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ct(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ct(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new ct(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ct(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new ct(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new ct(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new ct(e,rr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ct(e,rr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ct(e,rr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new ct(e,rr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new ct(e,rr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new ct(e,rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function rr(n){let e=new Fi;return e.color.setScalar(n),e}var bn=Uint8Array,ar=Uint16Array,s_=Int32Array,Zd=new bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qd=new bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),r_=new bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ef=function(n,e){for(var t=new ar(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new s_(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},tf=ef(Zd,2),nf=tf.b,a_=tf.r;nf[28]=258,a_[258]=28;var sf=ef(Qd,0),o_=sf.b,Xy=sf.r,rh=new ar(32768);for(nt=0;nt<32768;++nt)xi=(nt&43690)>>1|(nt&21845)<<1,xi=(xi&52428)>>2|(xi&13107)<<2,xi=(xi&61680)>>4|(xi&3855)<<4,rh[nt]=((xi&65280)>>8|(xi&255)<<8)>>1;var xi,nt,Wr=(function(n,e,t){for(var i=n.length,s=0,r=new ar(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new ar(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new ar(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=a[n[s]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[rh[h]>>c]=l}else for(o=new ar(i),s=0;s<i;++s)n[s]&&(o[s]=rh[a[n[s]-1]++]>>15-n[s]);return o}),qr=new bn(288);for(nt=0;nt<144;++nt)qr[nt]=8;var nt;for(nt=144;nt<256;++nt)qr[nt]=9;var nt;for(nt=256;nt<280;++nt)qr[nt]=7;var nt;for(nt=280;nt<288;++nt)qr[nt]=8;var nt,rf=new bn(32);for(nt=0;nt<32;++nt)rf[nt]=5;var nt;var c_=Wr(qr,9,1);var l_=Wr(rf,5,1),ih=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},zn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},sh=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},h_=function(n){return(n+7)/8|0},u_=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new bn(n.subarray(e,t))};var d_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Bn=function(n,e,t){var i=new Error(e||d_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Bn),!t)throw i;return i},f_=function(n,e,t,i){var s=n.length,r=i?i.length:0;if(!s||e.f&&!e.l)return t||new bn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new bn(s*3));var l=function(ft){var Xe=t.length;if(ft>Xe){var yt=new bn(Math.max(Xe*2,ft));yt.set(t),t=yt}},u=e.f||0,h=e.p||0,d=e.b||0,p=e.l,g=e.d,v=e.m,m=e.n,f=s*8;do{if(!p){u=zn(n,h,1);var w=zn(n,h+1,3);if(h+=3,w)if(w==1)p=c_,g=l_,v=9,m=5;else if(w==2){var C=zn(n,h,31)+257,y=zn(n,h+10,15)+4,T=C+zn(n,h+5,31)+1;h+=14;for(var x=new bn(T),_=new bn(19),A=0;A<y;++A)_[r_[A]]=zn(n,h+A*3,7);h+=y*3;for(var O=ih(_),L=(1<<O)-1,q=Wr(_,O,1),A=0;A<T;){var $=q[zn(n,h,L)];h+=$&15;var M=$>>4;if(M<16)x[A++]=M;else{var H=0,Y=0;for(M==16?(Y=3+zn(n,h,3),h+=2,H=x[A-1]):M==17?(Y=3+zn(n,h,7),h+=3):M==18&&(Y=11+zn(n,h,127),h+=7);Y--;)x[A++]=H}}var B=x.subarray(0,C),z=x.subarray(C);v=ih(B),m=ih(z),p=Wr(B,v,1),g=Wr(z,m,1)}else Bn(1);else{var M=h_(h)+4,b=n[M-4]|n[M-3]<<8,I=M+b;if(I>s){c&&Bn(0);break}o&&l(d+b),t.set(n.subarray(M,I),d),e.b=d+=b,e.p=h=I*8,e.f=u;continue}if(h>f){c&&Bn(0);break}}o&&l(d+131072);for(var Z=(1<<v)-1,he=(1<<m)-1,te=h;;te=h){var H=p[sh(n,h)&Z],re=H>>4;if(h+=H&15,h>f){c&&Bn(0);break}if(H||Bn(2),re<256)t[d++]=re;else if(re==256){te=h,p=null;break}else{var V=re-254;if(re>264){var A=re-257,X=Zd[A];V=zn(n,h,(1<<X)-1)+nf[A],h+=X}var ae=g[sh(n,h)&he],ue=ae>>4;ae||Bn(3),h+=ae&15;var z=o_[ue];if(ue>3){var X=Qd[ue];z+=sh(n,h)&(1<<X)-1,h+=X}if(h>f){c&&Bn(0);break}o&&l(d+131072);var Ie=d+V;if(d<z){var Oe=r-z,We=Math.min(z,Ie);for(Oe+d<0&&Bn(3);d<We;++d)t[d]=i[Oe+d]}for(;d<Ie;++d)t[d]=t[d-z]}}e.l=p,e.p=te,e.b=d,e.f=u,p&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u);return d!=t.length&&a?u_(t,0,d):t.subarray(0,d)};var p_=new bn(0);var m_=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Bn(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},g_=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function af(n,e){var t=m_(n);return t+8>n.length&&Bn(6,"invalid gzip data"),f_(n.subarray(t,-8),{i:2},e&&e.out||new bn(g_(n)),e&&e.dictionary)}var v_=typeof TextDecoder<"u"&&new TextDecoder,b_=0;try{v_.decode(p_,{stream:!0}),b_=1}catch{}var jr=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var w=new Uint8Array(f.length),M=0;M<f.length;++M){var b=f.charCodeAt(M);w[M]=b>96?b-97:b>64?b-39:b+4}for(var I=0,M=0;M<f.length;++M)w[I++]=w[M]<60?i[w[M]]:(w[M]-60)*64+w[++M];return w.buffer.slice(0,I)}function c(f,w,M,b,I,C,y){var T=f.exports.sbrk,x=b+3&-4,_=T(x*I),A=T(C.length),O=new Uint8Array(f.exports.memory.buffer);O.set(C,A);var L=w(_,b,I,A,C.length);if(L==0&&y&&y(_,x,I),M.set(O.subarray(_,_+b*I)),T(_-T(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(f){var w={object:new Worker(f),pending:0,requests:{}};return w.object.onmessage=function(M){var b=M.data;w.pending-=b.count,w.requests[b.id][b.action](b.value),delete w.requests[b.id]},w}function g(f){for(var w="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([w],{type:"text/javascript"}),b=URL.createObjectURL(M),I=h.length;I<f;++I)h[I]=p(b);for(var I=f;I<h.length;++I)h[I].object.postMessage({});h.length=f,URL.revokeObjectURL(b)}function v(f,w,M,b,I){for(var C=h[0],y=1;y<h.length;++y)h[y].pending<C.pending&&(C=h[y]);return new Promise(function(T,x){var _=new Uint8Array(M),A=++d;C.pending+=f,C.requests[A]={resolve:T,reject:x},C.object.postMessage({id:A,count:f,size:w,source:_,mode:b,filter:I},[_.buffer])})}function m(f){var w=f.data;self.ready.then(function(M){if(!w.id)return self.close();try{var b=new Uint8Array(w.count*w.size);c(M,M.exports[w.mode],b,w.count,w.size,w.source,M.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:b},[b.buffer])}catch(I){self.postMessage({id:w.id,count:w.count,action:"reject",value:I})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,w,M,b,I){c(r,r.exports.meshopt_decodeVertexBuffer,f,w,M,b,r.exports[l[I]])},decodeIndexBuffer:function(f,w,M,b){c(r,r.exports.meshopt_decodeIndexBuffer,f,w,M,b)},decodeIndexSequence:function(f,w,M,b){c(r,r.exports.meshopt_decodeIndexSequence,f,w,M,b)},decodeGltfBuffer:function(f,w,M,b,I,C){c(r,r.exports[u[I]],f,w,M,b,r.exports[l[C]])},decodeGltfBufferAsync:function(f,w,M,b,I){return h.length>0?v(f,w,M,u[b],l[I]):a.then(function(){var C=new Uint8Array(f*w);return c(r,r.exports[u[b]],C,f,w,M,r.exports[l[I]]),C})}}})();var x_=n=>{let e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)},__=[[/mammary/i,[232,200,158]],[/uterus/i,[186,96,92]],[/ovary/i,[226,194,176]],[/uterine tube/i,[208,132,122]],[/vagina/i,[196,110,112]],[/poumon|lung|lobe/i,[206,150,146]],[/liver|foie/i,[138,66,52]],[/gallbladder|bile/i,[96,128,70]],[/kidney/i,[148,70,58]],[/suprarenal/i,[206,164,92]],[/pancrea/i,[214,172,118]],[/stomach|oesoph/i,[204,136,120]],[/duoden|jejun/i,[212,150,128]],[/colon|appendix|taenia/i,[196,140,122]],[/oment/i,[226,196,128]],[/bladder|ureter|urethra/i,[214,178,128]],[/trachea|bronch|epiglott/i,[198,206,204]],[/thyroid gland|parathy/i,[170,82,74]],[/gingiva|tongue|palate|uvula|pharyn|mucosa/i,[204,118,116]],[/gland|parotid/i,[214,176,130]]],y_={"Frontal lobe":[222,176,160],"Parietal lobe":[214,186,140],"Temporal lobe":[186,194,150],"Occipital lobe":[168,184,200],"Limbic lobe":[206,160,184],Insula:[200,150,130],Cerebellum:[196,150,142],"White matter":[232,226,212],"Interlobar sulci":[170,128,120],Eye:[240,238,232],Cornea:[210,226,232],Iris:[92,116,104],LCR:[150,186,206]};function of(n,e){let t=x_(e-(n.m?1:0)),i=(s,r=8)=>s.map(a=>Math.max(0,Math.min(255,Math.round(a+(t-.5)*2*r))));switch(n.s){case"os":return/incisor|canine|premolar|molar/i.test(n.k)?[244,240,228]:i([222,205,172],4);case"mus":return i([158,72,62],9);case"fas":return/bursa/i.test(n.k)?[150,190,206]:i([222,214,196],5);case"lig":return/disc|menisc|labrum|pulposus/i.test(n.k)?[176,200,204]:i([216,208,182],6);case"art":return/pulmonary/i.test(n.k)?[72,96,160]:i([196,44,38],8);case"vei":return/pulmonary/i.test(n.k)?[190,60,54]:i([66,98,160],8);case"coe":return/leaflet/i.test(n.k)?[232,214,190]:i([172,66,58],10);case"ner":return i([236,192,62],8);case"enc":return y_[n.mt]||i([216,180,160],12);case"vis":return __.find(s=>s[0].test(n.k))?.[1]||[206,146,126];case"lym":return i([112,152,84],8);case"ins":return n.ty==="o"?[206,58,44]:[38,104,196];default:return[214,164,136]}}var Xr=64,ah=`uniform sampler2D tBase, tHi, tAxe; ivec2 tc(float id){ int i=int(id+.5); return ivec2(i%${Xr}, i/${Xr}); }`,oh="vec3 oct(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v);} ",ch="vec3 zhaut(vec4 w){ return vec3(w.x,-w.z,w.y); }",lh="if(uCoupeOn>.5 && dot(vP,uCoupe.xyz)>uCoupe.w) discard;",cf="if(b.a<.35&&b.a>.1){ float dv=-(modelViewMatrix*vec4(position,1.)).z; transformed+=objectNormal*min(b.a>.2?.0014:.0007,dv*(b.a>.2?.00042:.0002))/length(modelMatrix[0].xyz); }";async function hf(n){let e=window.__KA_DONNEES?.[n],t=r=>{let a=atob(r),o=new Uint8Array(a.length);for(let c=0;c<a.length;c++)o[c]=a.charCodeAt(c);return o};if(e)return t(e);let i=window.__KA_TEXTE&&n.endsWith(".bin"),s=await fetch("data/"+(i?n.replace(".bin",".json"):n));if(!s.ok)throw new Error("Fichier introuvable : "+n);return i?t(await s.json()):new Uint8Array(await s.arrayBuffer())}var xn=async n=>JSON.parse(new TextDecoder().decode(await hf(n)));async function lf(n){let e=await hf(n);return e[0]!==31||e[1]!==139?e:window.DecompressionStream?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):af(e)}var vo=class{constructor(e,t){this.canvas=e,this.S=t.S,this.base=t,this.paquets={},this.attente={},this.sexe="h";let i=this.S.length,s=Math.ceil(i/Xr),r=()=>{let d=new to(new Uint8Array(Xr*s*4),Xr,s);return d.needsUpdate=!0,d};this.tBase=r(),this.tHi=r(),this.tAxe=r(),this.coul=[];let a={mus:255,peau:200,os:128,ner:70,art:35,vei:35};this.S.forEach((d,p)=>{d.i=p;let g=this.coul[p]=of(d,p);this.tBase.image.data.set([g[0],g[1],g[2],(/^Sinus of/.test(d.k)?120:a[d.s])??0],p*4),this.tAxe.image.data.set(d.a.map(v=>Math.round((v+1)*127.5)),p*4)}),this.etat=new Uint8Array(i),this.u={tBase:{value:this.tBase},tHi:{value:this.tHi},tAxe:{value:this.tAxe},uCoupe:{value:new rt},uCoupeOn:{value:0},uFantome:{value:new qe(7176076)},uOeil:{value:new U},uGlobe:{value:new U}},this.yeux();let o=this.renderer=new eo({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"});o.toneMapping=Yn,o.autoClear=!0,this.scene=new Oi,this.pickScene=new Oi;let c=new Qs(o);this.scene.environment=c.fromScene(new go,.04).texture,this.scene.environmentIntensity=.5,this.cam=new Vt(28,1,.02,30),this.scene.add(this.cam);let l=(d,p,g,v,m)=>{let f=new co(d,p);f.position.set(g,v,m),this.cam.add(f),this.cam.add(f.target),f.target.position.set(0,0,-2)};l(16773860,2.3,-1.5,1.9,1.1),l(14674687,.6,2.2,-.3,.4),l(16777215,1.1,.6,1.6,-4.5);let u=d=>{let p=new Ni;return p.rotation.x=-Math.PI/2,d.add(p),p.updateMatrixWorld(!0),p};this.racine=u(this.scene),this.racineP=u(this.pickScene),this.ctl=new mo(this.cam,e),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.1,minDistance:.085,maxDistance:7,zoomToCursor:!0,rotateSpeed:.8,screenSpacePanning:!0}),this.ctl._clampDistance=d=>d>7+1e-5?7:d<.085-1e-5?.085:d,this.ctl.addEventListener("change",()=>this.sale()),this.ctl.addEventListener("start",()=>{this.anim=null}),this.ctl.addEventListener("end",()=>{this.ancre=1,this.finGeste?.()}),this.garder(e),this.inset={l:0,r:0,t:0,b:0},this.materiaux(),this.post(),this.cible=new kt(15,15),this.enImage=[],this.calme=matchMedia("(prefers-reduced-motion: reduce)").matches,this.dpr=this.vif=Math.min(devicePixelRatio||1,2),new ResizeObserver(()=>{this.taille(),this.rt&&this.image(performance.now())}).observe(e.parentElement),this.taille(),this.cam.position.set(0,.9,4.4),this.ctl.target.set(0,.87,0),this._sale=3;let h=d=>{requestAnimationFrame(h),this.image(d)};requestAnimationFrame(h)}yeux(){let e=this.sexe==="f";this.u.uOeil.value.set(...e?[.0326,-.0925,1.5257]:[.0298,-.0682,1.5909]),this.u.uGlobe.value.set(...e?[.0324,-.0895,1.5241]:[.0312,-.0633,1.5912])}garder(e){let t=()=>{let s=this.ctl;s._pointers.length&&(s._pointers.length=0,s._pointerPositions={},s.state=-1)};addEventListener("pointerdown",s=>{s.isPrimary&&t()},!0),addEventListener("blur",t),document.addEventListener("visibilitychange",()=>{t(),document.hidden||this.sale()});let i=()=>{let s=0;try{s=+sessionStorage.getItem("ka.gl")||0,sessionStorage.setItem("ka.gl",Date.now())}catch{}Date.now()-s>2e4&&location.reload()};e.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.pause=!0,setTimeout(i,1500)})}borner(){let e=this.ctl.target,t=this._b||=new U;t.set(Math.max(-.5,Math.min(.5,e.x)),Math.max(-.02,Math.min(1.8,e.y)),Math.max(-.3,Math.min(.3,e.z))).sub(e),t.lengthSq()>1e-12&&(e.add(t),this.cam.position.add(t),this.sale())}ancrer(){let e=this.cam,t=this.ctl.target,i=e.position.distanceTo(t);if(i>.9||!this.rt?.c)return;let s=this.rt.w,r=this.rt.h,a=t.clone().project(e),o=this.lireProfondeur([[a.x*.5+.5,a.y*.5+.5]],s,r)[0];if(!(o>.02)||o>2)return;let c=Math.max(.09,o+Math.min(.03,o*.12));Math.abs(c-i)<.004||t.copy(e.position).add(e.getWorldDirection(new U).multiplyScalar(c))}lireProfondeur(e,t,i){this.matZ();let s=this.rtZ||=new kt(1,1,{depthBuffer:!1}),r=new Uint8Array(4),a=this.cam.near,o=this.cam.far;s.setSize(t,i),this.mZ.uniforms.tD.value=this.rt.c.depthTexture,this.passe(this.mZ,s);let c=e.map(([l,u])=>{let h=Math.round(l*t),d=Math.round(u*i);if(h<0||d<0||h>=t||d>=i)return NaN;this.renderer.readRenderTargetPixels(s,h,d,1,1,r);let p=r[0]/255+r[1]/65025+r[2]/16581375;return p>.99999?NaN:a*o/(o-p*(o-a))});return this.renderer.setRenderTarget(null),c}sale(){this._sale=Math.max(this._sale,2)}centre(e){let t=this.S[e];return this.sexe==="f"?t.cf:t.c}rayon(e){let t=this.S[e];return this.sexe==="f"?t.ef:t.e}materiaux(){let e=()=>{let i=new io({roughness:.5,metalness:0,side:gn,clearcoat:0});return i.onBeforeCompile=t,i},t=i=>{Object.assign(i.uniforms,this.u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec2 aN; attribute vec2 aF; attribute float aI; attribute vec4 aG; vec2 finN(float w){ vec2 l=vec2(mod(w,256.),floor(w/256.)); return (l-step(127.5,l)*256.)/32512.; } // suite des normales, 8 bits de plus
        ${ah} ${oh} ${ch}
        varying vec3 vCol; varying vec4 vHi; varying vec3 vP; varying vec3 vG; varying vec2 vF; flat varying float vT;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = oct(aN+finN(aG.w));").replace("#include <begin_vertex>",`vec3 transformed = position; ivec2 q=tc(aI); vec4 b=texelFetch(tBase,q,0);
          vCol=pow(b.rgb,vec3(2.2)); vT=b.a; vHi=texelFetch(tHi,q,0); vHi.rgb=pow(vHi.rgb,vec3(2.2)); vF=aF; vP=zhaut(modelMatrix*vec4(position,1.)); vG=zhaut(modelMatrix*vec4(aG.xyz,1.)); ${cf}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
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
          vec3 c=mix(ir,bl,smoothstep(aI_-w,aI_+w+.6,a)); return mix(vec3(.006),c,smoothstep(aP-w,aP+w,a)); }`).replace("#include <clipping_planes_fragment>",lh+` if(!gl_FrontFacing&&vT>.49&&vT<.7&&uCoupeOn<.5) discard; // os minces : la face interne ne traverse plus la face externe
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
          #include <opaque_fragment>`)};this.mk=e,this.mat=e(),this.matF=new Jt({uniforms:this.u,transparent:!0,depthWrite:!1,side:Kn,vertexShader:`attribute vec2 aN; attribute float aI; ${ah} ${oh} ${ch} varying vec3 vN,vV,vC,vP; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*oct(aN); vV=-mv.xyz; vC=pow(texelFetch(tBase,tc(aI),0).rgb,vec3(2.2)); vP=zhaut(modelMatrix*vec4(position,1.)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec3 vN,vV,vC,vP; uniform vec3 uFantome; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${lh} float nv=abs(dot(normalize(vN),normalize(vV))); float f=pow(1.-nv,2.6); gl_FragColor=vec4(mix(vC,uFantome,.4),.03+.30*f); }`}),this.matP=new Jt({uniforms:this.u,side:gn,vertexShader:`attribute vec2 aN; attribute float aI; ${ah} ${oh} ${ch} flat varying float vI; varying vec3 vP; void main(){ vI=aI; vP=zhaut(modelMatrix*vec4(position,1.)); vec3 transformed=position, objectNormal=oct(aN); vec4 b=texelFetch(tBase,tc(aI),0); ${cf} gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.); }`,fragmentShader:`flat varying float vI; varying vec3 vP; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${lh} float i=floor(vI+1.5); gl_FragColor=vec4(mod(i,256.)/255.,floor(i/256.)/255.,0.,1.); }`})}post(){this.quad=new ct(new Js(2,2)),this.qs=new Oi,this.qs.add(this.quad),this.quad.frustumCulled=!1,this.qc=new Zs(-1,1,1,-1,0,1);let e="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }";this.uA={tD:{value:null},uPi:{value:new xt},uP:{value:new xt},uR:{value:.01},uT:{value:new Fe}};let t="uniform sampler2D tD; uniform mat4 uPi; vec3 vpos(vec2 u){ ivec2 s=textureSize(tD,0), q=clamp(ivec2(floor(u*vec2(s)+.25)),ivec2(0),s-1); float d=texelFetch(tD,q,0).x; u=(vec2(q)+.5)/vec2(s); vec4 p=uPi*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }";this.mA=new Jt({uniforms:this.uA,depthTest:!1,depthWrite:!1,vertexShader:e,fragmentShader:`varying vec2 vU; ${t} uniform mat4 uP; uniform float uR; uniform vec2 uT;
      void main(){ float d=texelFetch(tD,ivec2(floor(vU*vec2(textureSize(tD,0))+.25)),0).x; if(d>=1.){ gl_FragColor=vec4(1.); return; } vec3 p=vpos(vU); vec2 e=uT;
        vec3 r=vpos(vU+vec2(e.x,0.))-p,l=p-vpos(vU-vec2(e.x,0.)),t=vpos(vU+vec2(0.,e.y))-p,b=p-vpos(vU-vec2(0.,e.y)); bool dr=vU.x+e.x*1.5>1., ga=vU.x-e.x*1.5<0., hau=vU.y+e.y*1.5>1., ba=vU.y-e.y*1.5<0.; vec3 n=normalize(cross(ga||(!dr&&abs(r.z)<abs(l.z))?r:l,ba||(!hau&&abs(t.z)<abs(b.z))?t:b)); // au bord de l'image, le voisin qui existe
        float s=uP[0][0]*uR/-p.z*.5, sy=uP[1][1]*uR/-p.z*.5, o=0.; vec2 m4=mod(floor(gl_FragCoord.xy),4.), mb=mod(m4,2.), mh=floor(m4*.5); float a=(4.*(abs(mb.x-mb.y)*2.+mb.y)+abs(mh.x-mh.y)*2.+mh.y)/16.*6.2832; // motif 4 x 4, effac\xE9 exactement par le flou 4 x 4
        for(int i=0;i<12;i++){ float k=(float(i)+.6)/12.; float q=a+float(i)*2.39996; vec2 w=vU+vec2(cos(q)*s,sin(q)*sy)*k; if(any(lessThan(w,vec2(0.)))||any(greaterThan(w,vec2(1.)))) continue; vec3 v=vpos(w)-p; float vv=dot(v,v); o+=max(0.,dot(v,n)-uR*.025)/(sqrt(vv)+uR*.06)*max(0.,1.-vv/(uR*uR*1.4)); }
        gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.1,0.,1.)),1.); }`}),this.uC={tC:{value:null},tD:this.uA.tD,tA:{value:null},tI:{value:null},uT:{value:new Fe},uTA:{value:new Fe},uPi:this.uA.uPi,uAO:{value:1},uDes:{value:0},uExp:{value:.84}},this.mC=new Jt({uniforms:this.uC,depthTest:!1,depthWrite:!1,transparent:!0,blending:On,vertexShader:e,fragmentShader:`varying vec2 vU; uniform sampler2D tC,tA,tI; ${t} uniform vec2 uT,uTA; uniform float uAO,uDes,uExp;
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
        gl_FragColor=vec4(o*c.a,c.a); }`})}cibles(e,t){let i=e+"x"+t;if(this.rt?.k===i)return this.rt;let s=this.rt;s&&(s.c.dispose(),s.a.dispose(),s.i?.dispose());let r=new kt(e,t,{type:ds,samples:4});r.depthTexture=new er(e,t,gi);let a=new kt(Math.ceil(e/2),Math.ceil(t/2),{depthBuffer:!1});return this.rt={k:i,c:r,a,w:e,h:t}}passe(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.qs,this.qc)}rendre3(e,t,i,s,{ao:r=!0,dessin:a=!1}={}){let o=this.renderer,c=this.cibles(e,t);o.setRenderTarget(c.c),o.setClearColor(0,0),o.clear(),o.render(this.scene,i),this.uA.tD.value=c.c.depthTexture,this.uA.uPi.value.copy(i.projectionMatrixInverse),this.uA.uP.value.copy(i.projectionMatrix),this.uA.uT.value.set(1/e,1/t);let l=i.position.distanceTo(this.ctl.target);this.uA.uR.value=Math.min(.03,Math.max(.0025,l*.016)),r&&this.passe(this.mA,c.a),a&&(c.i||=new kt(e,t,{minFilter:Ot,magFilter:Ot}),o.setRenderTarget(c.i),o.setClearColor(0,0),o.clear(),o.render(this.pickScene,i),this.uC.tI.value=c.i.texture),this.uC.tC.value=c.c.texture,this.uC.tA.value=c.a.texture,this.uC.uT.value.set(1/e,1/t),this.uC.uTA.value.set(2/e,2/t),this.uC.uAO.value=r?1:0,this.uC.uDes.value=a?1:0,this.passe(this.mC,s),o.setRenderTarget(null)}charger(e){return this.attente[e]??=this._charger(e).catch(t=>{throw delete this.attente[e],t})}async lire(e,t,i){let s=await lf(t),r=new Uint8Array(i.v*8);return jr.decodeVertexBuffer(r,i.v,8,s),new Uint16Array(r.buffer)}async _charger(e){let t=this.base.chunks[e],i=await lf(e+".bin");await jr.ready;let s=new Uint8Array(t.v*12),r=new Uint32Array(t.t);jr.decodeVertexBuffer(s,t.v,12,i.subarray(0,t.vb)),jr.decodeIndexBuffer(new Uint8Array(r.buffer),t.t,4,i.subarray(t.vb,t.vb+t.ib));let a=e==="mus"||e==="peau"?await this.lire(e,e==="mus"?"fibres.bin":"teinte.bin",t):null,o=new Uint16Array(s.buffer),c=this.S,l=A=>c[A+1]?.m===1,u=0;for(let A=0;A<t.v;A++)l(o[A*6+3])&&u++;let h=t.v+u,d=new Uint8Array(h*12);d.set(s);let p=new Uint16Array(d.buffer),g=new Int8Array(d.buffer),v=new Uint32Array(t.v),m=new Uint32Array(u),f=t.v;for(let A=0;A<t.v;A++){let O=o[A*6+3];l(O)&&(d.copyWithin(f*12,A*12,A*12+12),p[f*6]=65535-p[A*6],p[f*6+3]=O+1,g[f*12+8]=-g[A*12+8],m[f-t.v]=A,v[A]=f++)}let w=[],M=t.t;c.forEach((A,O)=>{A.s===e&&A.q&&(w.push([O,A.q[0],A.q[1]]),l(O)&&(w.push([O+1,M,A.q[1]]),M+=A.q[1]))});let b=new Uint32Array(M);b.set(r);for(let[A,O,L]of w)if(c[A].m){let q=c[A-1].q[0];for(let $=0;$<L;$+=3)b[O+$]=v[r[q+$]],b[O+$+1]=v[r[q+$+2]],b[O+$+2]=v[r[q+$+1]]}let I=new ki(p,6),C=new ki(g,12),y=new ki(d,12),T=A=>{let O=new Uint16Array(h*4);O.set(A);for(let L=0;L<u;L++){let q=m[L]*4,$=(t.v+L)*4;O[$]=65535-A[q],O[$+1]=A[q+1],O[$+2]=A[q+2];let H=A[q+3];O[$+3]=H&65280|-(H&255)&255}return O},x=this.paquets[e]={J:b,plages:w,info:t,etendre:T,H:p,posH:new bi(I,3,0),geos:[]},_=a&&new bi(new ki(T(a),4),4,0);x.geo=()=>{let A=new Qn;A.setAttribute("position",this.sexe==="f"&&x.posF||x.posH),A.setAttribute("aI",new bi(I,1,3)),A.setAttribute("aN",new bi(C,2,8,!0)),A.setAttribute("aF",new bi(y,2,10,!0)),_&&A.setAttribute("aG",_);let O=new sn(new Uint32Array(M),1);return O.setUsage(zd),A.setIndex(O),A.setDrawRange(0,0),x.geos.push(A),A},this.sexe==="f"&&await this.positionsF(e),x.plein=x.geo(),x.pose=(A,O,L,q=0)=>{let $=new ct(A,O);return $.scale.setScalar(this.base.sc),$.position.fromArray(this.base.lo),$.frustumCulled=!1,$.renderOrder=q,L.add($),$.updateMatrixWorld(!0),$},e==="ins"&&(x.mat=this.mk(),x.mat.polygonOffset=!0,x.mat.polygonOffsetFactor=-3,x.mat.polygonOffsetUnits=-12),x.pose(x.plein,x.mat||this.mat,this.racine),x.pick=x.pose(x.plein,this.matP,this.racineP),this.appliquer(e)}async positionsF(e){let t=this.paquets[e];if(e==="peau"||t.posF)return;let i=t.etendre(await this.lire(e,"f_"+e+".bin",t.info));t.F=i,t.posF=new bi(new ki(i,4),3,0);for(let s of t.geos)s.setAttribute("position",t.posF)}async changerCorps(e){if(e==="f"){let t=this.sexe;this.sexe="f";try{await Promise.all(Object.keys(this.paquets).map(i=>this.positionsF(i)))}catch(i){throw this.sexe=t,i}}else this.sexe="h";this.yeux();for(let t of Object.values(this.paquets))for(let i of t.geos)i.setAttribute("position",e==="f"&&t.posF||t.posH);this.sale()}positions(e){let t=this.paquets[e];return this.sexe==="f"&&t.F?[t.F,4]:[t.H,6]}peauEntiere(){if(this.u.uCoupeOn.value)return!1;let e=this.paquets.peau;if(!e)return!1;let t=0;for(let[i]of e.plages){let s=this.S[i];if(!(s.sx&&s.sx!==this.sexe)){if(this.etat[i]!==2)return!1;t++}}return t>0}appliquer(e){let t=this.peauEntiere();e&&t!==this._pl&&(e=null),this._pl=t;for(let i of e?[e]:Object.keys(this.paquets)){let s=this.paquets[i],r=0,a=0;if(!s.plein)continue;!s.fantome&&s.plages.some(u=>this.etat[u[0]]===1)&&(s.fantome=s.geo(),s.pose(s.fantome,this.matF,this.racine,5));let o=s.plein.index.array,c=s.fantome?.index.array;for(let[u,h,d]of s.plages){let p=t&&i!=="peau"?0:this.etat[u];p===2?(o.set(s.J.subarray(h,h+d),r),r+=d):p===1&&(c.set(s.J.subarray(h,h+d),a),a+=d)}let l=(u,h)=>{u.index.clearUpdateRanges(),h&&(u.index.addUpdateRange(0,h),u.index.needsUpdate=!0),u.setDrawRange(0,h)};l(s.plein,r),s.fantome&&l(s.fantome,a)}this.sale()}surligner(e){let t=this.tHi.image.data;t.fill(0);for(let[i,s]of e)t.set(s,i*4);this.tHi.needsUpdate=!0,this.sale()}pointer(e,t){let i=this.L,s=this.H,r=this.renderer,a=this.cam,o=15,c=a.view?{...a.view}:null,l=c?.enabled?c.offsetX:0,u=c?.enabled?c.offsetY:0;a.setViewOffset(i,s,l+e-o/2,u+t-o/2,o,o),r.setRenderTarget(this.cible),r.setClearColor(0,0),r.clear(),r.render(this.pickScene,a);let h=new Uint8Array(o*o*4);r.readRenderTargetPixels(this.cible,0,0,o,o,h),r.setRenderTarget(null),this.cadre();let d=-1,p=1e9;for(let g=0;g<o;g++)for(let v=0;v<o;v++){let m=(g*o+v)*4,f=h[m]+h[m+1]*256;if(!f)continue;let w=(v-7)**2+(g-7)**2;w<p&&(p=w,d=f-1)}return d}planche({etat:e,dir:t,centre:i,demiH:s,demiL:r,w:a,h:o,dessin:c=!0,reperes:l,moitie:u,teintes:h=[]}){let d=this.etat,p=this.tHi.image.data.slice(),g=this.u.uCoupeOn.value;this.etat=e,this.tHi.image.data.fill(0);for(let[re,V]of h)this.tHi.image.data.set(V,re*4);this.tHi.needsUpdate=!0;let v=this.u.uCoupe.value.clone();this.u.uCoupeOn.value=u?1:0,u&&this.u.uCoupe.value.set(...u),this.plan&&(this.plan.visible=!1),this.appliquer();let m=this.camP||=new Vt(12,1,.05,30);m.aspect=a/o;let f=Math.tan(m.fov*Math.PI/360),w=Math.max(s/f,r/(f*m.aspect)),M=this.monde(i),b=new U(...t).normalize();m.position.copy(M).addScaledVector(b,w),m.up.set(0,Math.abs(b.y)>.95?0:1,Math.abs(b.y)>.95?-Math.sign(b.y):0),m.lookAt(M),m.near=Math.max(.02,w-1),m.far=w+1,m.updateProjectionMatrix(),m.updateMatrixWorld(!0);let I=this.cam.position.clone(),C=this.cam.quaternion.clone(),y=this.ctl.target.clone();this.cam.position.copy(m.position),this.cam.quaternion.copy(m.quaternion),this.cam.updateMatrixWorld(!0),this.ctl.target.copy(M);let T=new kt(a,o,{depthBuffer:!1}),x=this.renderer,_=new Uint8Array(a*o*4),A=new Uint8Array(a*o*4),O=this.rt;if(this.rt=null,this.rendre3(a,o,m,T,{ao:!0,dessin:c}),!c){let re=this.rt;re.i=new kt(a,o,{minFilter:Ot,magFilter:Ot}),x.setRenderTarget(re.i),x.setClearColor(0,0),x.clear(),x.render(this.pickScene,m)}x.readRenderTargetPixels(T,0,0,a,o,_),x.readRenderTargetPixels(this.rt.i,0,0,a,o,A);let L=l&&this.sonder(l,m,a,o);x.setRenderTarget(null),T.dispose();let q=this.rt;q.c.dispose(),q.a.dispose(),q.i.dispose(),this.rt=O,this.cam.position.copy(I),this.cam.quaternion.copy(C),this.ctl.target.copy(y),this.cam.updateMatrixWorld(!0),this.etat=d,this.tHi.image.data.set(p),this.tHi.needsUpdate=!0,this.u.uCoupe.value.copy(v),this.u.uCoupeOn.value=g,this.plan&&(this.plan.visible=!!g),this.appliquer();let $=new ImageData(a,o);for(let re=0;re<o;re++)$.data.set(_.subarray((o-1-re)*a*4,(o-re)*a*4),re*a*4);let H=3,Y=Math.floor(a/H),B=Math.floor(o/H),z=new Int32Array(Y*B),Z=new Uint16Array(Y*B);for(let re=0;re<B;re++)for(let V=0;V<Y;V++){let X=((o-1-re*H)*a+V*H)*4;z[re*Y+V]=A[X]+A[X+1]*256}for(let re=0;re<B;re++)for(let V=0;V<Y;V++){let X=re*Y+V;Z[X]=!z[X]||!V||!re||z[X-1]!==z[X]||z[X-Y]!==z[X]?1:Math.min(Z[X-1],Z[X-Y])+1}let he=new Map,te=new Map;for(let re=B-1;re>=0;re--)for(let V=Y-1;V>=0;V--){let X=re*Y+V,ae=z[X],ue=V===Y-1||re===B-1||z[X+1]!==ae||z[X+Y]!==ae?1:Math.min(Z[X+1],Z[X+Y])+1;if(Z[X]=Math.min(Z[X],ue),!ae)continue;te.set(ae,(te.get(ae)||0)+1);let Ie=he.get(ae);(!Ie||Z[X]>Ie[2])&&he.set(ae,[V*H,re*H,Z[X]])}return{im:$,rep:L,pts:[...he].map(([re,V])=>({i:re-1,x:V[0]/a,y:V[1]/o,r:V[2]*H/a,a:te.get(re)/(Y*B)}))}}matZ(){this.mZ||=new Jt({uniforms:{tD:{value:null}},depthTest:!1,depthWrite:!1,blending:On,vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 vU; uniform sampler2D tD; void main(){ float d=min(texelFetch(tD,ivec2(gl_FragCoord.xy),0).x,.9999999); vec3 e=fract(d*vec3(1.,255.,65025.)); e.xy-=e.yz/255.; gl_FragColor=vec4(e,1.); }"})}sonder(e,t,i,s){this.matZ(),this.mZ.uniforms.tD.value=this.uA.tD.value;let r=new kt(i,s,{depthBuffer:!1}),a=new Uint8Array(100),o=new U,c=t.near,l=t.far,u=d=>c*l/(l-d*(l-c));this.passe(this.mZ,r);let h=e.map(d=>{o.copy(this.monde(d));let p=-o.clone().applyMatrix4(t.matrixWorldInverse).z;o.project(t);let g=o.x*.5+.5,v=.5-o.y*.5,m=Math.round(g*i),f=Math.round((1-v)*s);if(m<3||f<3||m>i-4||f>s-4)return{x:g,y:v,dehors:!0};this.renderer.readRenderTargetPixels(r,m-2,f-2,5,5,a);let w=0;for(let M=0;M<100;M+=4)w=Math.max(w,u(a[M]/255+a[M+1]/65025+a[M+2]/16581375));return{x:g,y:v,cache:p-w>.006}});return r.dispose(),h}monde(e){return new U(e[0],e[2],-e[1])}viser(e,{dir:t,marge:i=1.25,min:s=.035}={}){let r=new Jn,a=new U;for(let o of e){let c=this.monde(this.centre(o)),l=this.rayon(o);r.union(new Jn(a.copy(c).subScalar(l*.6),c.clone().addScalar(l*.6)))}r.isEmpty()||this.aller(r.getCenter(new U),Math.max(s,e.length===1?this.rayon(e[0]):r.getSize(a).length()/2)*i,t)}aller(e,t,i,s=t){let r=this.insetC||this.inset,a=(this.H-r.t-r.b)/this.H,o=(this.L-r.l-r.r)/this.L,c=Math.tan(this.cam.fov*Math.PI/360),l=Math.min(6.5,Math.max(t/(c*a),s/(c*this.cam.aspect*o))),u=i?new U(...i).normalize():this.cam.position.clone().sub(this.ctl.target).normalize(),h=e.clone().addScaledVector(u,l);if(this.calme){this.cam.position.copy(h),this.ctl.target.copy(e),this.sale();return}this.anim={t0:performance.now(),p0:this.cam.position.clone().sub(this.ctl.target),c0:this.ctl.target.clone(),v:u,d:l,c:e}}coupe(e,t){this.u.uCoupeOn.value=e?1:0,e&&this.u.uCoupe.value.set(...{x:[1,0,0],y:[0,-1,0],z:[0,0,1]}[e],e==="y"?-t:t),this.plan&&(this.plan.visible=!!e),!e==!!this._cp&&(this._cp=!!e,this.appliquer()),this.sale()}poserCoupe(e,t,i,[s,r,a,o]){this.plan||(this.texC=new no(e),this.texC.colorSpace=on,this.texC.anisotropy=4,this.plan=new ct(new Qn,new Fi({map:this.texC,side:gn,alphaTest:.5,color:new qe(1.22,1.22,1.22)})),this.plan.frustumCulled=!1,this.racine.add(this.plan)),(this.texC.image!==e||this.texC.w!==e.width||this.texC.h!==e.height)&&(this.texC.dispose(),this.texC.image=e,this.texC.w=e.width,this.texC.h=e.height),this.texC.needsUpdate=!0;let c=4e-4,l={z:(h,d)=>[h,d,i+c],y:(h,d)=>[h,i-c,d],x:(h,d)=>[i+c,h,d]}[t],u=this.plan.geometry;u.setAttribute("position",new En([...l(s,a),...l(r,a),...l(r,o),...l(s,o)],3)),u.setAttribute("uv",new En([0,0,1,0,1,1,0,1],2)),u.setIndex([0,1,2,0,2,3]),this.plan.updateMatrixWorld(!0),this.plan.visible=!0,this.sale()}taille(){let e=this.canvas.parentElement;this.L=e.clientWidth||1,this.H=e.clientHeight||1,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.L,this.H,!1),this.cam.aspect=this.L/this.H,this.cadre()}marges(e){this.insetC={...this.inset,...e},this.sale()}cadre(){let e=this.inset,t=(e.r-e.l)/2,i=(e.b-e.t)/2;t||i?this.cam.setViewOffset(this.L,this.H,t,i,this.L,this.H):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.sale()}ecran(e){let t=this.monde(e).project(this.cam);return[(t.x*.5+.5)*this.L,(-t.y*.5+.5)*this.H,t.z]}image(e){if(this.pause)return;let t=this.insetC;if(t){let a=!0;for(let o in t){let c=t[o]-this.inset[o];Math.abs(c)>.6&&!this.calme?(this.inset[o]+=c*.22,a=!1):this.inset[o]=t[o]}a&&(this.insetC=null),this.cadre()}let i=this.anim;if(i){let a=Math.max(0,Math.min(1,(e-i.t0)/620)),o=a<.5?4*a**3:1-(-2*a+2)**3/2,c=i.p0.clone().normalize(),l=c.angleTo(i.v),u=new vn,h=c;l>3.1?(u.setFromAxisAngle(new U(0,1,0),Math.PI*o),h=c.applyQuaternion(u)):l>.001&&(h=c.applyAxisAngle(new U().crossVectors(c,i.v).normalize(),l*o));let d=Math.log(i.p0.length()),p=Math.exp(d+(Math.log(i.d)-d)*o);this.ctl.target.lerpVectors(i.c0,i.c,o),this.cam.position.copy(this.ctl.target).addScaledVector(h,p),this.sale(),a>=1&&(this.anim=null,this.finGeste?.())}if(this.ancre&&!i&&!this.ctl._pointers.length&&(this.ancre=0,this.ancrer()),this.ctl.update(),this.borner(),this._sale<=0){if(this.der=0,this.repos||=e,this.fige||this.fini||this.ctl._pointers.length||e-this.repos<140)return;this.fini=!0;let a=Math.min(devicePixelRatio||1,2.5,Math.sqrt(7e6/(this.L*this.H)));if(a<=this.dpr+.05)return;this.dpr=a,this.taille(),this._sale=1}else this.repos=0,this.fini&&(this.fini=!1,!this.fige&&this.dpr!==this.vif&&(this.dpr=this.vif,this.taille()));this._sale--,this.nImg=(this.nImg||0)+1,this.cam.near=Math.max(.004,this.cam.position.distanceTo(this.ctl.target)*.08),this.cam.updateProjectionMatrix();let s=this.canvas.width,r=this.canvas.height;this.rendre3(s,r,this.cam,null,{ao:!0});for(let a of this.enImage)a();this.der&&!this.fini&&!this.fige&&(this.moy=(this.moy??16)*.92+(e-this.der)*.08,this.nb=(this.nb||0)+1,this.moy>34?(this.vif=Math.max(1,this.vif-.35),this.moy=20,this.nb=0):this.moy<19&&this.nb>240&&this.vif<2&&(this.hausse||0)<3&&(this.hausse=(this.hausse||0)+1,this.vif=Math.min(2,devicePixelRatio||1,this.vif+.35),this.nb=0)),this.der=e}};var vh={};Cr(vh,{accueil:()=>or,quitter:()=>ms,toucher:()=>Kr});var M_=864e5,S_=[0,1,3,7,16,35,70],ph=[["Tout",null],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]],["Tronc",["tronc"]],["Cou et t\xEAte",["cou","tete"]]],w_=[["mus","Muscles"],["os","Os"],["ner","Nerfs"]],_i=wt.lire("suivi",{}),Pt=wt.lire("reglages",{z:0,t:"mus"}),ye=null,fs=null,zi=n=>{n=[...n];for(let e=n.length;e>1;){let t=Math.random()*e--|0;[n[e],n[t]]=[n[t],n[e]]}return n},ps=n=>n.s+":"+n.k[0],mh=(n,e="r")=>n.k.map(t=>rn.get(t+"|"+n.s+"|"+e)??rn.get(t+"|"+n.s+"|")).filter(t=>t!=null),Yr=n=>ph[n][1]?.reduce((e,t)=>e|1<<Hi[t],0),hh=()=>Hn.filter(n=>n.s===Pt.t&&(!Yr(Pt.z)||mh(n).some(e=>G[e].r&Yr(Pt.z)))),uf=()=>G.flatMap((n,e)=>n.s==="os"&&n.d!=="l"&&(!Yr(Pt.z)||n.r&Yr(Pt.z))&&!/cartilage|cells|sinus|concha/i.test(n.k)?[{s:"os",k:[n.k],t:n.f,_i:e}]:[]),uh=n=>{let e=_i[ps(n)];return!e||e.d<=Date.now()};function or(){ye=null,P.jeu=null;let n=hh(),e=n.filter(s=>_i[ps(s)]),t=e.filter(s=>_i[ps(s)].b>=3).length,i=e.filter(uh).length;_t("panneau",`<div class="tete"><div><h2>R\xE9viser</h2></div><button class="rond" data-a="ferme" aria-label="Fermer la r\xE9vision">${_e("x")}</button></div><div class="corps">
   <div class="bilan"><div><b>${i}</b><span>\xE0 revoir aujourd\u2019hui</span></div><div><b>${n.length-e.length}</b><span>nouvelles</span></div><div><b>${t}<small style="font-size:15px;font-weight:500"> / ${n.length}</small></b><span>acquises</span></div></div>
   <h3>Quoi</h3><div class="puces">${w_.map(([s,r])=>`<button data-t="${s}" class="${Pt.t===s?"on":""}">${r}</button>`).join("")}</div>
   <h3>O\xF9</h3><div class="puces">${ph.map((s,r)=>`<button data-z="${r}" class="${Pt.z===r?"on":""}">${s[0]}</button>`).join("")}</div>
   <h3>Comment</h3><div class="modes">${[["cartes","Fiches","R\xE9ponds de t\xEAte, retourne la carte, note-toi"],["nommer","Nommer","Une structure est color\xE9e : trouve son nom"],["trouver","Trouver","On te donne le nom : touche-la sur le mod\xE8le"],...Pt.t==="os"?[]:[["qcm","Questions",Pt.t==="mus"?"Origine, terminaison, innervation, action":"Racines, territoires, clinique"]]].map(([s,r,a])=>`<button class="mode" data-m="${s}"><div><b>${r}</b><small>${a}</small></div>${_e("suiv")}</button>`).join("")}</div></div>`,.7)}W("#panneau").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset;e&&(t.t&&(Pt.t=t.t,wt.ecrire("reglages",Pt),or()),t.z&&(Pt.z=+t.z,wt.ecrire("reglages",Pt),or()),t.m&&df(t.m),t.j==="fin"&&(ms(),or()),t.j==="retourne"&&(ye.dos=1,mf()),t.n&&A_(+t.n),t.j==="suite"&&bf(),t.j==="refaire"&&df(ye?.mode||ff),t.r!=null&&C_(+t.r),t.j==="passe"&&Kr(-2))});var ff="cartes";async function df(n){ff=n;let e=n==="cartes"||n==="qcm"||Pt.t!=="os"?hh():uf();if(e.length<4&&n!=="cartes")return At("Pas assez de structures ici. Choisis une zone plus large.");if(!e.length)return At("Aucune fiche pour ce choix.");if(n==="cartes"){let t=zi(e.filter(r=>_i[ps(r)]&&uh(r))),i=zi(e.filter(r=>!_i[ps(r)])),s=zi(e.filter(r=>_i[ps(r)]&&!uh(r)));e=[...t,...i,...s].slice(0,12)}else e=zi(e).slice(0,10);fs||={c:{...P.couches},z:P.region,cote:P.cote,f:P.fantome},P.isole=null,P.region=0,P.retire.clear(),P.cote="",P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),Pt.t==="ner"&&(P.couches.ner=2,P.couches.musS=P.couches.musP=0,await zt(["ner"])),(Pt.t==="os"||n==="trouver"&&Pt.t==="ner")&&(P.couches.musS=P.couches.musP=0),P.jeu=n,ye={mode:n,l:e,n:0,ok:0,tout:n==="cartes"||n==="qcm"||Pt.t!=="os"?hh():uf(),rate:[]},gh()}function ms(){P.jeu=null,P.force=null,ye=null,W("#consigne").hidden=!0,fs&&(P.couches=fs.c,P.region=fs.z,P.cote=fs.cote,P.fantome=fs.f,fs=null),P.sel=[],ee.surligner([]),yi([]),je(),Ct("panneau")}var cr=()=>ye.l[ye.n],Bi=n=>n._i!=null?[n._i]:mh(n),E_=()=>`<div class="prog"><i style="width:${100*ye.n/ye.l.length}%"></i></div>`,pf=n=>`<div class="tete mince"><div><p class="gd">${n} \xB7 ${ye.n+1} sur ${ye.l.length}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${_e("x")}</button></div>${E_()}`;function dh(n,e){let t=new Set(Bi(n));P.sel=[...t],P.force=e?null:(i,s,r)=>t.has(s)?2:i.s==="ins"?0:r===2?1:r,ee.surligner([...t].map(i=>[i,G[i].s==="mus"?[16,142,156,215]:[22,146,158,235]])),je(),yi(e?null:[])}function gh(){if(W("#consigne").hidden=!0,ye.n>=ye.l.length)return R_();let n=cr();if(ye.dos=0,ye.fait=0,ye.mode==="trouver"){P.sel=[],P.force=null,ee.surligner([]),yi([]),je(),Ct("panneau");let e=ph[Pt.z][1],t=ye.tout.flatMap(Bi);ye.n||ee.viser(e?t.filter(s=>G[s].r&Yr(Pt.z)):[0],e?{marge:.8,dir:[0,0,1]}:{marge:1,min:.92,dir:[0,0,1]}),!e&&!ye.n&&ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45);let i=W("#consigne");i.innerHTML=`Touche sur le mod\xE8le (${ye.n+1}/${ye.l.length})<b>${oe(n.t)}</b><button data-p class="btn" style="margin-top:8px;color:var(--encre)">Montrer la r\xE9ponse</button>`,i.hidden=!1,i.querySelector("[data-p]").onclick=()=>Kr(-2);return}if(ye.mode,dh(n),ee.viser(Bi(n),{marge:1.7,dir:T_(n)}),ye.mode==="cartes")return mf();if(ye.mode==="nommer"){let e=Bi(n)[0];ye.q="Quelle est cette structure ?",ye.opt=zi([n,...zi(ye.tout.filter(t=>t!==n&&t.t!==n.t)).sort((t,i)=>fh(e,t)-fh(e,i)).slice(0,6).sort(()=>Math.random()-.5).slice(0,3)]).map(t=>[t.t,t===n])}else{let e=n.s==="mus"?[["o","Quelle est l\u2019origine"],["i","Quelle est la terminaison"],["n","Quelle est l\u2019innervation"],["a","Quelle est l\u2019action principale"]]:[["r","Quelles sont les racines"],["mo","Quel est le territoire moteur"],["c","Quelle atteinte ou quel signe clinique est typique"]],[t,i]=e[Math.random()*e.length|0],s=new Set([n[t]]);ye.q=`${n.t}\xA0: ${i[0].toLowerCase()+i.slice(1)}\xA0?`;let r=[];for(let a of zi(ye.tout.length>8?ye.tout:Hn.filter(o=>o.s===n.s)))if(a[t]&&!s.has(a[t])&&(s.add(a[t]),r.push(a),r.length===3))break;ye.opt=zi([n,...r]).map(a=>[a[t],a===n])}vf()}var fh=(n,e)=>{let t=Bi(e)[0];if(t==null)return 9;let i=ee.centre(n),s=ee.centre(t);return Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2])},T_=n=>{let e=Bi(n)[0],t=ee.centre(e),i={mus:1,os:1,ner:1}[n.s],s=t[1];return[t[0]<-.12?-.35:0,.05,s>.012&&i?-1:1]};function mf(){let n=cr();if(ye.dos){dh(n,!0),zt(["ins"]).then(()=>ye&&je());let e=new Set(Bi(n));P.force=(t,i,s)=>e.has(i)?2:t.s!=="ins"&&s===2?1:null,je()}_t("panneau",pf("Fiche")+(ye.dos?`<div class="corps"><h2 style="font-size:20px">${oe(n.t)}</h2>${xo(bo(n))}</div><div class="pied"><button class="btn" data-n="0">\xC0 revoir</button><button class="btn" data-n="1">H\xE9sitant</button><button class="btn pr" data-n="2">Je savais</button></div>`:`<div class="corps"><h2 style="font-size:22px;margin-bottom:4px">${oe(n.t)}</h2><p class="gd">${bo(n).slice(0,4).map(e=>e[0]).join(", ")} : essaie de tout dire avant de retourner la carte.</p></div><div class="pied"><button class="btn pr" data-j="retourne">Retourner la carte</button></div>`),ye.dos?.56:"peu"),ye.dos||W("#panneau").style.setProperty("--h","266px")}function gf(n,e){let t=ps(n),i=_i[t]||{b:0};i.b=e===0?0:e===1?Math.max(1,i.b):Math.min(6,i.b+1),i.d=Date.now()+S_[i.b]*M_-(i.b?4*36e5:0),_i[t]=i,wt.ecrire("suivi",_i)}function A_(n){let e=cr();gf(e,n),n===2?ye.ok++:n===0&&ye.rate.push(e),ye.n++,gh()}function vf(){_t("panneau",pf(ye.mode==="nommer"?"Nommer":"Question")+`<div class="corps"><p class="quest">${oe(ye.q)}</p><div class="choix">${ye.opt.map(([n,e],t)=>`<button data-r="${t}" ${ye.fait?"disabled":""} class="${ye.fait?e?"ok":t===ye.rep?"ko":"":""}">${Tt(n)}</button>`).join("")}</div></div>${ye.fait?'<div class="pied"><button class="btn pr" data-j="suite">Continuer</button></div>':""}`,ye.mode==="nommer"?.5:.56)}function C_(n){if(!ye||ye.fait)return;ye.fait=1,ye.rep=n;let e=ye.opt[n][1];e?ye.ok++:ye.rate.push(cr()),ye.mode==="qcm"&&!e&&gf(cr(),0),vf()}function bf(){ye.n++,gh()}function Kr(n){if(!ye||ye.mode!=="trouver"||ye.fait||n===-1)return;let e=cr(),t=Bi(e),i=e._i!=null?[n,n-1]:[n],s=n>=0&&(e.k.includes(G[n].k)&&G[n].s===e.s||G[n].s==="ins"&&G[n].mu.some(l=>t.includes(l)));ye.fait=1,s?ye.ok++:ye.rate.push(e);let r=n>=0?G[n].d:"r",a=e._i!=null?[rn.get(e.k[0]+"|os|"+r)??e._i]:mh(e,r||"r"),o=new Set(a);P.force=(l,u,h)=>o.has(u)?2:h===2&&!s?1:null,ee.surligner([...a.map(l=>[l,[40,160,96,220]]),...s||n<0?[]:[[n,[220,70,40,220]]]]),!s&&n>=0&&(P.force=(l,u,h)=>o.has(u)||u===n?2:h===2?1:null),je(),yi([[ee.centre(a[0]),"n",e.t],...s||n<0?[]:[[ee.centre(n),"o",G[n].f]]]),s||ee.viser(n>=0&&fh(n,e)<.35?[...a,n]:a,{marge:2});let c=W("#consigne");c.innerHTML=`${s?"Exact":n<0?"Voici la r\xE9ponse":"Ce n\u2019est pas \xE7a. Tu as touch\xE9 : "+oe(G[n].f)}<b>${oe(e.t)}</b><button class="btn" style="margin-top:8px;color:var(--encre)">Continuer</button>`,c.querySelector("button").onclick=bf}function R_(){W("#consigne").hidden=!0,P.force=null,P.sel=[],ee.surligner([]),yi([]),je(),ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45);let n=[...new Set(ye.rate)];_t("panneau",`<div class="tete"><div><h2>${ye.ok} sur ${ye.l.length}</h2><p class="gd">${n.length?"\xC0 retravailler :":"Tout est juste. Tu peux \xE9largir la zone."}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${_e("x")}</button></div><div class="corps">${n.length?`<ul style="list-style:none">${n.map(e=>`<li style="padding:9px 0;border-top:1px solid var(--trait)"><b>${oe(e.t)}</b>${e.i?`<div class="gd">${oe(e.n||"")}</div>`:""}</li>`).join("")}</ul>`:""}</div><div class="pied"><button class="btn" data-j="fin">Terminer</button><button class="btn pr" data-j="refaire">Nouvelle session</button></div>`,.5)}var gs=wt.lire("retours",[]),Jr=null;async function _f(){try{Jr=await window.claude?.use?.("db")||null}catch{Jr=null}if(Jr)for(let n of gs)n.envoye||await yf(n)}async function yf(n){if(Jr)try{await Jr.doc("retours/"+n.id).set({texte:n.texte,structure:n.structure||"",piece:n.piece||"",vue:n.vue||"",date:n.date}),n.envoye=1,wt.ecrire("retours",gs)}catch(e){console.warn("retour gard\xE9 localement",e)}}var xf=()=>`Retours Kin\xE9Atlas
`+gs.map((n,e)=>`${e+1}. [${n.structure||"g\xE9n\xE9ral"}${n.piece?" \xB7 "+n.piece:""}] ${n.texte}`).join(`
`);function bh(){let n=G[P.sel[0]];_t("panneau",`<div class="tete"><div><h2>Retours</h2></div>${gs.length?'<button class="btn" id="fCopie">Copier tout</button>':""}<button class="rond" data-a="ferme" aria-label="Fermer les retours">${_e("x")}</button></div>
  <div class="corps" id="fl"><div class="msgs"><p class="msg">Dis ce qui va et ce qui ne va pas : forme, position, texte, bouton g\xEAnant. Si une structure est s\xE9lectionn\xE9e, la remarque lui est rattach\xE9e.</p>${gs.map(e=>`<p class="msg moi">${oe(e.texte)}<small>${e.structure?oe(e.structure)+" \xB7 ":""}${new Date(e.date).toLocaleDateString("fr-FR")}${e.envoye?" \xB7 transmis":""}</small></p>`).join("")}</div></div>
  <div class="ecrire"><label for="ft">${n?"\xC0 propos de : "+oe(n.f):"Remarque g\xE9n\xE9rale"}</label><div class="l"><textarea id="ft" placeholder="Ex. : le tendon est trop court"></textarea><button class="btn pr" id="fe">Envoyer</button></div></div>`,.55),W("#fl").scrollTop=1e6,W("#fe").onclick=async()=>{let e=W("#ft").value.trim();if(!e)return W("#ft").focus();let t={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),texte:e,structure:n?.f,piece:n?n.k+(n.d?"."+n.d:""):"",vue:ee.cam.position.toArray().map(i=>i.toFixed(2)).join(","),date:new Date().toISOString()};gs.push(t),wt.ecrire("retours",gs),await yf(t),bh(),At(t.envoye?"Retour transmis":"Retour enregistr\xE9 sur cet appareil")},W("#fCopie")&&(W("#fCopie").onclick=async()=>{try{await navigator.clipboard.writeText(xf()),At("Retours copi\xE9s")}catch{W("#ft").value=xf(),W("#ft").select(),At("S\xE9lectionne et copie le texte")}})}var jh={};Cr(jh,{NE:()=>Co,OU:()=>xr,PM:()=>wh,TAILLE:()=>hr,accueil:()=>bs,fermerCoupe:()=>$i,outils:()=>Bo,ouvrirCoupe:()=>ra,placer:()=>lr,planche:()=>sa,pose:()=>ur,pourStructure:()=>qh,quitterMuscle:()=>Mi,rafraichir:()=>Wh,tableauNeuro:()=>Rh,zoomer:()=>dr});var wh={};Cr(wh,{P:()=>ut,VUES:()=>_o,bascule:()=>So,changer:()=>wo,choisir:()=>yh,clic:()=>Sh,court:()=>Tn,dessiner:()=>vs,entree:()=>_h,ficheM:()=>B_,liste:()=>D_,parTitre:()=>z_,pour:()=>Mh,preparer:()=>Ef,pret:()=>yo});var _o={av:["Ant\xE9rieure",[0,0,1]],ar:["Post\xE9rieure",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Sup\xE9rieure",[0,1,0]],ba:["Inf\xE9rieure",[0,-1,0]],al:["Ant\xE9ro-lat\xE9rale",[-.72,.12,.7]]},I_={av:"Palmaire",ar:"Dorsale"},L_=(n,e)=>e==="o"?"Zoom origine":e==="t"?"Zoom terminaison":n.g==="Main"&&I_[e]||_o[e][0],Mf=new Set(["Dos","Cou","T\xEAte","Thorax et abdomen","Bassin","Hanche","Plancher pelvien"]),ut={q:null,v:"av",sans:!1,muet:!1},Bt=null,Zr=null,Sf=0,yo=xn("planches.json").then(n=>{Bt=n,Zr=new Map(n.map(e=>[e.t,e]))}).catch(()=>{Bt=[],Zr=new Map}),Mo=n=>Hn.find(e=>e.s==="mus"&&e.t===n.t),xh=(n,e)=>rn.get(n+"|"+e+"|r")??rn.get(n+"|"+e+"|"),D_=()=>Bt||[],_h=()=>Bt?.length?`<button class="mode grande" data-pm="liste"><div><b>Une planche par muscle</b><small>${Bt.length} muscles : vues, origine, terminaison, nerf, ligaments, action, examen</small></div>${_e("suiv")}</button>`:"";async function yh(){await yo,Mi(),ut.q=null;let n=[...new Set(Bt.map(e=>e.g))];_t("grand",`<div class="tete mince"><button class="rond" data-pm="accueil" aria-label="Revenir aux planches">${_e("retour")}</button><div><h2>Une planche par muscle</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${_e("x")}</button></div>
   <div class="corps">${n.map(e=>{let t=Bt.filter(i=>i.g===e);return`<h3>${oe(e)} (${t.length})</h3><div class="puces">${t.map(i=>`<button class="plein" data-pm="m" data-t="${oe(i.t)}">${oe(i.t)}</button>`).join("")}</div>`}).join("")}</div>`,.86)}function Mh(n){let e=G[n],t=e.s==="mus"&&Hn.find(s=>s.s==="mus"&&s.k.includes(e.k)),i=t&&Zr?.get(t.t);return i?(wf(i),!0):!1}var wf=n=>{ut.q=n,ut.v=n.vu[0],ut.sans=!1,vs()},U_=n=>`<li>${Tt(n)}</li>`,Gt=(n,e,t="")=>e?`<div><dt class="${t}">${n}</dt><dd>${e}</dd></div>`:"",Tn={on:wt.lire("court",1)},So=()=>`<div class="seg court" role="group" aria-label="Niveau de d\xE9tail"><button data-court="1" class="${Tn.on?"on":""}">Essentiel</button><button data-court="0" class="${Tn.on?"":"on"}">Complet</button></div>`,wo=n=>{Tn.on=+n,wt.ecrire("court",Tn.on),W("#grand").dataset.pm=""};function N_(n){if(Tn.on){let[t,i,s,r,a]=n.e;return`<dl class="f fm ess">${Gt("Origine",oe(t),"o")}${Gt("Terminaison",oe(i),"e")}${Gt("Nerf",oe(s),"n")}${Gt("Action",oe(r))}${Gt("\xC0 retenir",oe(a))}</dl>`}let e=Mo(n);return`<dl class="f fm">${Gt("Origine",Tt(e.o),"o")}${Gt("Terminaison",Tt(e.i),"e")}${Gt("Innervation",Tt(e.n),"n")}${Gt("Actions",`<ul>${n.ac.split(" // ").map(U_).join("")}</ul>`)}${Gt("R\xF4le",Tt(n.ro))}${Gt("Tendons et ligaments",Tt(n.te),"l")}${Gt("Situation et rapports",Tt(n.pl))}${Gt("Vascularisation",Tt(n.va))}</dl>
   <h3>\xC0 l\u2019examen</h3><dl class="f fm">${Gt("Palper",Tt(n.pa))}${Gt("\xC9valuer",Tt(n.ts))}${Gt("\xC9tirer",Tt(n.et))}${Gt("\xC0 savoir",Tt(e.c))}</dl>`}async function vs(){let n=ut.q;if(!n)return yh();Mi();let e=++Sf,t=Mo(n),i=[...n.vu,"o","t"],s=Bt.indexOf(n),r=G[xh(t.k[0],"mus")]?.l||"",a=W("#grand").dataset.pm!==n.t||!W("#pmT");a&&(_t("grand",`<div class="tete mince"><button class="rond" data-pm="liste" aria-label="Revenir \xE0 la liste des muscles">${_e("retour")}</button><div><h2>${oe(n.t)}</h2>${t.k.length<2?`<p class="la">${oe(r)}</p>`:""}</div><button class="rond" data-p="ferme" aria-label="Fermer">${_e("x")}</button></div>
     <div class="rang">${So()}</div><div class="rang"><div class="puces defile" id="pmV">${i.map(o=>`<button data-pm="v" data-vm="${o}">${L_(n,o)}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div><div id="pmT">${N_(n)}</div>
      <div class="suite"><button class="btn" data-pm="m" data-t="${oe(Bt[(s+Bt.length-1)%Bt.length].t)}">${_e("retour")}${oe(Bt[(s+Bt.length-1)%Bt.length].t)}</button><button class="btn" data-pm="m" data-t="${oe(Bt[(s+1)%Bt.length].t)}">${oe(Bt[(s+1)%Bt.length].t)}${_e("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-pm="muet"></button><button class="btn" data-pm="sans"></button><button class="btn pr" data-pm="3d">Voir en 3D</button></div>`,.9),W("#grand").dataset.pm=n.t),document.querySelectorAll("#pmV button").forEach(o=>{let c=o.dataset.vm===ut.v;o.classList.toggle("on",c),c&&!a&&o.scrollIntoView({block:"nearest",inline:"center"})}),W("#grand [data-pm=muet]").textContent=ut.muet?"Montrer les noms":"Cacher les noms",W("#grand [data-pm=sans]").textContent=ut.sans?"Montrer le muscle":"Os seuls",await zt(["mus","os","lig","ins","ner",...n.L.some(o=>G[o].s==="fas")?["fas"]:[]]).catch(()=>{}),await new Promise(o=>setTimeout(o,30)),!(e!==Sf||!W("#pmT"))&&k_(n,t)}var F_=n=>n!=="me",O_=()=>ee.sexe==="f"?1:0;function Ef(n,e,t,i,s){let r=O_(),a=new Uint8Array(G.length),o=e.k.map(te=>xh(te,"mus")).filter(te=>te!=null&&!(G[te].sx&&G[te].sx!==ee.sexe)),c=te=>{te!=null&&!G[te].nul&&!(G[te].sx&&G[te].sx!==ee.sexe)&&(a[te]=2)};for(let te of n.os)c(te),Mf.has(n.g)&&G[te].d==="r"&&c(rn.get(G[te].k+"|"+G[te].s+"|l"));n.L.forEach(c),n.N.forEach(c),i||o.forEach(c),!i&&n.g==="Plancher pelvien"&&F_(t)&&o.forEach(te=>c(rn.get(G[te].k+"|mus|l"))),o.forEach(te=>(Vn.get(te)||[]).forEach(c));let l=n.O.map(([te,re])=>({c:"o",n:te,p:re.map(V=>V[r])})),u=n.T.map(([te,re])=>({c:"e",n:te,p:re.map(V=>V[r])})),h=t==="o"?l:t==="t"?u:null,d=h?t==="o"?n.zo:n.zt:t,p=_o[d][1],g=[];for(let te of h||[...l,...u])g.push(...te.p);if(!h){let te=n.bb[r];for(let re=0;re<8;re++)g.push([te[re&1?3:0],te[re&2?4:1],te[re&4?5:2]])}let v=[p[0],-p[2],p[1]],m=Math.hypot(...v),f=v.map(te=>te/m),w=Math.abs(f[2])>.95?[0,f[2]>0?-1:1,0]:[0,0,1],M=[w[1]*f[2]-w[2]*f[1],w[2]*f[0]-w[0]*f[2],w[0]*f[1]-w[1]*f[0]],b=Math.hypot(...M),I=M.map(te=>te/b),C=[f[1]*I[2]-f[2]*I[1],f[2]*I[0]-f[0]*I[2],f[0]*I[1]-f[1]*I[0]],y=(te,re)=>te[0]*re[0]+te[1]*re[1]+te[2]*re[2],T=te=>{let re=g.map(V=>y(V,te));return[Math.min(...re),Math.max(...re)]},x=T(I),_=T(C),A=T(f),O=h?.028:.012,L=(x[1]-x[0])/2*1.12+O,q=(_[1]-_[0])/2*1.08+O,$=[0,1,2].map(te=>(x[0]+x[1])/2*I[te]+(_[0]+_[1])/2*C[te]+(A[0]+A[1])/2*f[te]),H=s||ut.w||(innerWidth<700?900:1100),Y=Math.round(H*Math.min(1.3,Math.max(.72,q/L))),B=[...l,...u],z=B.flatMap(te=>te.p),Z;ee.pause=!0;try{Z=ee.planche({etat:a,dir:p,centre:$,demiL:L,demiH:q,w:H,h:Y,reperes:z,moitie:n.cp?.[d]||(d==="me"&&Mf.has(n.g)?[1,0,0,-5e-4]:null)})}finally{ee.pause=!1}let he=0;for(let te of B){te.r=te.p.map(()=>Z.rep[he++]);let re=te.r.filter(X=>!X.dehors&&!X.cache),V=re.length?re:te.r.filter(X=>!X.dehors);if(te.etat=re.length?"":V.length?"cache":"dehors",V.length){let X=[V.reduce((ae,ue)=>ae+ue.x,0)/V.length,V.reduce((ae,ue)=>ae+ue.y,0)/V.length];te.m=V.slice().sort((ae,ue)=>Math.hypot(ae.x-X[0],ae.y-X[1])-Math.hypot(ue.x-X[0],ue.y-X[1]))[0]}}return{res:Z,W:H,H:Y,O:l,T:u,mus:o,os:new Set(n.os)}}function k_(n,e){let{res:t,W:i,H:s,O:r,T:a,mus:o,os:c}=Ef(n,e,ut.v,ut.sans),l=new Map(t.pts.map(y=>[y.i,y])),u=document.createElement("canvas");u.width=i,u.height=s,u.getContext("2d").putImageData(t.im,0,0);let h=[],d=y=>y&&y.x>.015&&y.x<.985&&y.y>.015&&y.y<.985,p=(y,T,x)=>{let _=l.get(T);d(_)&&_.a>x&&h.push({c:y,n:G[T].f,x:_.x,y:_.y,pose:1})};o.length>1&&!Tn.on&&o.forEach(y=>p("m",y,4e-4));for(let y of[...r,...a])h.push(y.m?{...y,x:y.m.x,y:y.m.y}:y);n.N.forEach(y=>p("n",y,3e-5)),Tn.on||n.L.forEach(y=>p("l",y,1e-4));let g=new Set;Tn.on||[...c].filter(y=>G[y].s==="os"&&l.has(y)).sort((y,T)=>l.get(T).a-l.get(y).a).filter(y=>!/Vertebra|rib$/.test(G[y].k)&&!g.has(G[y].f)&&g.add(G[y].f)).slice(0,5).forEach(y=>p("b",y,.003)),h.forEach((y,T)=>{y.no=T+1});let v=W("#toile").clientWidth||360,m=hr*i/Math.min(v,640);for(let y of h)if(y.r&&y.m){let T=y.x-.5,x=y.y-.5,_=Math.hypot(T,x)||1;y.px=y.x+T/_*m*2.7/i,y.py=y.y+x/_*m*2.7/s}let f=lr(h.filter(y=>y.x!=null&&y.etat!=="dehors"),i,s,m),w=W("#toile"),M=document.createElement("div");w.innerHTML="",M.className="zoomable pms",M.append(u),M.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${i} ${s}">${f.map(y=>(y.r||[]).filter(T=>!T.dehors).map(T=>`<circle class="pp ${y.c}${T.cache?" cache":""}" cx="${T.x*i}" cy="${T.y*s}" r="${m*.42}" stroke-width="${m*.16}"/>`).join("")).join("")}${f.map(y=>`<g data-n="${y.no}" class="${y.c}${y.etat==="cache"?" cache":""}">${Math.hypot(y.X-y.bx,y.Y-y.by)>m?`<path d="M${y.X} ${y.Y}L${y.bx} ${y.by}" stroke-width="${m*.15}"/>`:""}<g class="pin" ${ur(y)}><circle class="tch" cx="${y.X}" cy="${y.Y}" r="${m*1.6}"/><circle class="pn" cx="${y.X}" cy="${y.Y}" r="${m}" stroke-width="${m*.16}"/><text x="${y.X}" y="${y.Y}" font-size="${m*1.12}" dy=".36em">${y.no}</text></g></g>`).join("")}</svg>`),w.append(M),dr(w,M);let b=[["m","Parties du muscle"],["o","Origine"],["e","Terminaison"],["n","Nerf"],["l","Ligaments et fascias"],["b","Os"]],I={cache:"non visible ici",dehors:"hors du cadre"};W("#leg").innerHTML=`<div class="lpm ${ut.muet?"muette":""}">${b.map(([y,T])=>{let x=h.filter(_=>_.c===y);return x.length?`<div class="gr ${y}"><h4>${T}</h4>${x.map(_=>`<button data-n="${_.no}"><b>${_.no}</b><span>${oe(_.n)}</span>${_.etat?`<small>${I[_.etat]}</small>`:""}</button>`).join("")}</div>`:""}).join("")}${n.N.length?"":'<p class="gd petit">Nerf trop fin pour \xEAtre dessin\xE9 dans le mod\xE8le : voir Innervation.</p>'}</div>`;let C=y=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(T=>T.classList.remove("on")),W(`#toile g[data-n="${y}"]`)?.classList.add("on"),W(`#leg button[data-n="${y}"]`)?.classList.add("on","vu")};W("#leg").onclick=y=>{let T=y.target.closest("button[data-n]");T&&C(T.dataset.n)},M.querySelector("svg").onclick=y=>{let T=y.target.closest("g[data-n]");if(T){C(T.dataset.n);let x=h[T.dataset.n-1];ut.muet||At(x.n)}}}function Sh(n,e){if(e.court)return wo(e.court),vs(),!0;switch(e.pm){case"liste":return yh(),!0;case"accueil":return ut.q=null,bs(),!0;case"m":return wf(Zr.get(e.t)),!0;case"v":return ut.v=e.vm,vs(),!0;case"sans":return ut.sans=!ut.sans,vs(),!0;case"muet":return ut.muet=!ut.muet,n.textContent=ut.muet?"Montrer les noms":"Cacher les noms",W(".lpm")?.classList.toggle("muette",ut.muet),document.querySelectorAll("#leg .vu").forEach(t=>t.classList.remove("vu")),!0;case"3d":{let t=Mo(ut.q),i=t.k.map(r=>xh(r,"mus")).filter(r=>r!=null),s=ut.v==="o"?ut.q.zo:ut.v==="t"?ut.q.zt:ut.v;Ct("grand"),window.__KA.acte();for(let r of["musS","musP","os","lig"])P.couches[r]=2;return P.region=0,P.cote="",P.isole=null,W("#regionT").textContent="Tout le corps",je(),$t(i,{viser:!0,dir:_o[s][1]}),!0}}return!1}var z_=n=>Zr.get(n),B_=Mo;var Co={};Cr(Co,{TB:()=>To,accueil:()=>mr,clic:()=>ea,dessiner:()=>pr,liste:()=>Ah,ouvrirPage:()=>Ao,preparer:()=>Pf,pret:()=>Eo,reglage:()=>V_});var Zt={bleu:"#2f6fc4",vert:"#2e8b57",jaune:"#c99700",rouge:"#c23b2a",violet:"#7a4fb0",orange:"#dd7a1f",rose:"#c2498a"},Rf={bleu:[47,111,196],vert:[46,139,87],jaune:[226,178,30],rouge:[205,58,40],violet:[122,79,176],orange:[228,126,34],rose:[200,74,142]},Th={ld:["Lat\xE9rale droite",[-1,0,0]],lg:["Lat\xE9rale gauche",[1,0,0]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale (h\xE9misph\xE8re droit)",[1,0,0],"r"],mg:["M\xE9diale (h\xE9misph\xE8re gauche)",[-1,0,0],"l"],av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]],ld45:["Trois quarts",[-.75,.25,.62]]},H_=[["aire","Cerveau : zones et r\xF4les"],["voie","Voies nerveuses"],["maladie","Maladies et syndromes"]],Ut={q:null,v:"",muet:!1},fr=null,Tf=0,Eo=xn("neuro.json").then(n=>{fr=n}).catch(()=>{fr=[]}),V_=Ut,Ah=()=>fr||[],G_=/gyrus|gyri|cuneus|lobule|pole|sulc|Lat_Fis|insula|plane|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil/i,$_=/lobule|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil|cerebellar ped|Lingula/i,Gn=/^(Midbrain|Pons|Medulla|Olive|Pyramid of|Base of ped|Superior coll|Inferior coll)/,Qr=/^(Caudate|Putamen|Globus|Thalamus|Lateral gen|Medial gen|Red nucleus|Hypothal)/,W_=/parietal lobule|Paracentral/,_n=n=>G.flatMap((e,t)=>e.s==="enc"&&n(e.k)?[t]:[]),xs=(n,e)=>G.flatMap((t,i)=>t.s===e&&n.test(t.k)?[i]:[]),Vi=n=>$_.test(n)&&!W_.test(n),Af=n=>G_.test(n)&&!Vi(n)&&!/nerve|nucleus/.test(n),Ch={cortex:()=>_n(n=>Af(n)||Vi(n)||Gn.test(n)),medial:()=>_n(n=>Af(n)||Vi(n)||Gn.test(n)||/Corpus callosum|Fornix|Thalamus/.test(n)),limbique:()=>_n(n=>/Corpus callosum|Thalamus/.test(n)||Gn.test(n)),profond:()=>_n(n=>Qr.test(n)||Gn.test(n)||Vi(n)),cervelet:()=>_n(n=>Vi(n)||Gn.test(n)),cervelet2:()=>[..._n(n=>Vi(n)||Gn.test(n)||Qr.test(n)),..._n(n=>/Spinal dura/.test(n))],tronc:()=>_n(n=>Gn.test(n)||Qr.test(n)||/nucle|Vestibular/i.test(n)&&!/Septal|Lentiform/.test(n)),sep:()=>_n(n=>Gn.test(n)||Vi(n)||Qr.test(n)),vaisseaux:()=>_n(n=>/Corpus callosum/.test(n)||Vi(n)||Gn.test(n)),visuel:()=>_n(n=>/Retina|Sclera|Optic|Lateral gen|Thalamus|Calcarine|Lingual|Cuneus|Occipital pole/.test(n)||Gn.test(n)).concat(xs(/^Optic nerve/,"ner")),moelle:()=>[..._n(n=>Qr.test(n)||Gn.test(n)||/Spinal dura/.test(n)),...xs(/^(Atlas|Axis|Vertebra (C|T[1-3]$))/,"os")],racines:()=>[..._n(n=>/Spinal dura/.test(n)),...xs(/^(Atlas|Axis|Vertebra|Sacrum|Hip bone)/,"os")],lombaire:()=>xs(/^(Vertebra (L|T12)|Sacrum|Hip bone|Coccyx)/,"os"),nerfs:()=>xs(/^(Humerus|Radius|Ulna|Scapula|Clavicle|.*(phalanx|metacarpal).*(finger|metacarpal).*|.*(Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate) bone)/,"os").filter(n=>G[n].d==="r"),visage:()=>xs(/Mandible|Maxilla|Zygom|Frontal bone|Parietal|Temporal bone|Occipital|Sphenoid|Nasal bone|incisor|molar|canine/,"os"),muscles:()=>xs(/^(Vertebra|Sacrum|Hip bone|Femur|Humerus|Scapula|Clavicle|Sternum|.*rib$|Patella)/,"os")},To=[["centralperi","Central ou p\xE9riph\xE9rique ?"],["moelle-synd","Syndromes de la moelle"],["avc-territoires","AVC : signes par art\xE8re"],["craniens","Nerfs cr\xE2niens"],["tonus","Spasticit\xE9 ou rigidit\xE9 ?"],["ataxies","Trois ataxies \xE0 distinguer"],["echelles-neuro","\xC9chelles et bilans"],["avc-reeduc","AVC chronique : ce que recommande la HAS"],["racines","Racines : muscle cl\xE9 et sensibilit\xE9 cl\xE9"],["reflexes","R\xE9flexes ost\xE9otendineux"]];async function mr(){await Eo,Mi("neuro"),Ut.q=null,_t("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${_e("retour")}</button><div><h2>Neuro</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la partie neuro">${_e("x")}</button></div><div class="corps">
   ${H_.map(([n,e])=>{let t=fr.filter(s=>s.ty===n),i=[...new Set(t.map(s=>s.g))];return`<h3>${e}</h3>${i.map(s=>`${i.length>1?`<p class="gd petit sg">${oe(s)}</p>`:""}<div class="puces">${t.filter(r=>r.g===s).map(r=>`<button class="plein" data-nq="${r.id}">${oe(r.t)}</button>`).join("")}</div>`).join("")}`}).join("")}
   <h3>Tableaux et examen</h3><div class="puces">${To.map(([n,e])=>`<button class="plein" data-ntb="${n}">${e}</button>`).join("")}</div>
   <p class="gd petit">Rep\xE8res de cours pour r\xE9viser. Ne remplace pas un avis m\xE9dical. En cas de signe d\u2019alerte r\xE9el : le 15 ou le 112.</p></div>`,.86)}function Ao(n){let e=fr.find(t=>t.id===n);e&&(Ut.q=e,Ut.v=e.vu[0],pr())}function Pf(n,e,t){let i=new Uint8Array(G.length),s=z=>!G[z].nul&&!(G[z].sx&&G[z].sx!==ee.sexe),[,r,a]=Th[e],o=ee.sexe==="f"?1:0,c=[];for(let z of Ch[n.mo]())s(z)&&!(a&&G[z].d&&G[z].d!==a)&&(i[z]=2);for(let[z,,Z]of n.C)for(let he of Z)s(he)&&!(a&&G[he].d&&G[he].d!==a)&&(i[he]=2,c.push([he,[...Rf[z],215]]));n.mo==="nerfs"&&G.forEach((z,Z)=>{z.d==="l"&&(i[Z]=0)});let l=new Set(c.map(z=>z[0]));G.forEach((z,Z)=>{i[Z]&&z.s==="enc"&&!l.has(Z)&&c.push([Z,[226,212,198,235]])}),a&&G.forEach((z,Z)=>{i[Z]&&!z.d&&/Falx|Tentorium/.test(z.k)&&(i[Z]=0)});let u=[],h=n.V.map(([z,Z])=>({c:z,p:Z.map(he=>he[o])})),d=n.V.length&&n.mo!=="moelle"&&n.mo!=="profond"?[]:n.C.flatMap(z=>z[2]).filter(z=>i[z]),p=["cortex","medial","vaisseaux","sep","cervelet","cervelet2","profond","tronc","limbique"].includes(n.mo)?G.map((z,Z)=>Z).filter(z=>i[z]&&(Z=>Z.s==="enc")(G[z])&&!/Spinal dura|Central canal/.test(G[z].k)):d.length?d:[];n.mo==="vaisseaux"&&p.push(...d);for(let z of p){let Z=ee.centre(z),he=ee.rayon(z)*(n.mo==="nerfs"?1:.7);for(let te=0;te<6;te++)u.push(Z.map((re,V)=>re+(V===te>>1?te&1?he:-he:0)))}h.forEach(z=>u.push(...z.p));let g=[r[0],-r[2],r[1]],v=Math.hypot(...g);g.forEach((z,Z)=>{g[Z]=z/v});let m=Math.abs(g[2])>.95?[0,g[2]>0?-1:1,0]:[0,0,1],f=(z,Z)=>[z[1]*Z[2]-z[2]*Z[1],z[2]*Z[0]-z[0]*Z[2],z[0]*Z[1]-z[1]*Z[0]],w=f(m,g),M=Math.hypot(...w),b=w.map(z=>z/M),I=f(g,b),C=(z,Z)=>z[0]*Z[0]+z[1]*Z[1]+z[2]*Z[2],y=z=>{let Z=u.map(he=>C(he,z));return[Math.min(...Z),Math.max(...Z)]},T=y(b),x=y(I),_=y(g),A=h.length?.016:.01,O=(T[1]-T[0])/2*1.06+A,L=(x[1]-x[0])/2*1.06+A,q=[0,1,2].map(z=>(T[0]+T[1])/2*b[z]+(x[0]+x[1])/2*I[z]+(_[0]+_[1])/2*g[z]),$=t||Ut.w||(innerWidth<700?900:1100),H=Math.round($*Math.min(1.35,Math.max(.7,L/O))),Y;ee.pause=!0;try{Y=ee.planche({etat:i,dir:r,centre:q,demiL:O,demiH:L,w:$,h:H,teintes:c,reperes:h.flatMap(z=>z.p)})}finally{ee.pause=!1}let B=0;return h.forEach(z=>{z.r=z.p.map(()=>Y.rep[B++])}),{res:Y,W:$,H,voies:h}}var q_=n=>n.length<3?`M${n.map(e=>e.join(" ")).join("L")}`:n.slice(0,-1).map((e,t)=>{let i=n[Math.max(0,t-1)],s=n[t+1],r=n[Math.min(n.length-1,t+2)],a=.16;return`${t?"":`M${e[0]} ${e[1]}`}C${e[0]+(s[0]-i[0])*a} ${e[1]+(s[1]-i[1])*a} ${s[0]-(r[0]-e[0])*a} ${s[1]-(r[1]-e[1])*a} ${s[0]} ${s[1]}`}).join("");async function pr(){let n=Ut.q;if(!n)return mr();Mi("neuro");let e=++Tf,t=fr.filter(c=>c.ty===n.ty),i=t.indexOf(n),s=W("#grand").dataset.pm!=="n-"+n.id||!W("#nT"),[r,a]=[t[(i+t.length-1)%t.length],t[(i+1)%t.length]];s&&(_t("grand",`<div class="tete mince"><button class="rond" data-n="accueil" aria-label="Revenir \xE0 la partie neuro">${_e("retour")}</button><div><h2>${oe(n.t)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${_e("x")}</button></div>
     <div class="rang">${So()}</div><div class="rang"><div class="puces defile" id="pmV">${n.vu.map(c=>`<button data-nv="${c}">${Th[c][0]}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div>${!Tn.on&&n.N.length?`<h3>Sch\xE9ma du trajet</h3>${Cf(n)}`:""}${n.M.length?`<h3>Coupe de la moelle</h3>${X_(n.M)}`:""}</div>
      <div id="nT">${n.al?`<div class="alerte"><b>Alerte</b><p>${oe(n.al)}</p></div>`:""}${Tn.on?`<h3>\xC0 retenir</h3><ul class="ret">${n.e.map(c=>`<li>${oe(c)}</li>`).join("")}</ul>${n.N.length?`<h3>Sch\xE9ma du trajet</h3>${Cf(n)}`:""}`:`<dl class="f fm">${n.x.map(([c,l])=>`<div><dt>${oe(c)}</dt><dd>${Tt(l[0].toUpperCase()+l.slice(1))}</dd></div>`).join("")}</dl>`}</div>
      <div class="suite"><button class="btn" data-nq="${r.id}">${_e("retour")}${oe(r.t)}</button><button class="btn" data-nq="${a.id}">${oe(a.t)}${_e("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-n="muet">${Ut.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn pr" data-n="3d">Voir en 3D</button></div>`,.9),W("#grand").dataset.pm="n-"+n.id),document.querySelectorAll("#pmV button").forEach(c=>c.classList.toggle("on",c.dataset.nv===Ut.v));let o=new Set(["enc",...n.C.flatMap(c=>c[2]).map(c=>G[c].s),...Ch[n.mo]().map(c=>G[c].s)]);await zt([...o]).catch(()=>{}),await new Promise(c=>setTimeout(c,30)),!(e!==Tf||!W("#nT"))&&j_(n)}function j_(n){let{res:e,W:t,H:i,voies:s}=Pf(n,Ut.v),r=new Map(e.pts.map(g=>[g.i,g])),a=document.createElement("canvas");a.width=t,a.height=i,a.getContext("2d").putImageData(e.im,0,0);let o=n.C.map(([g,v,m],f)=>{let w=m.map(M=>r.get(M)).filter(M=>M&&M.a>2e-4).sort((M,b)=>b.r-M.r)[0];return{c:g,n:v,no:f+1,...w?{x:w.x,y:w.y}:{cache:1}}}),c=hr*t/Math.min(W("#toile").clientWidth||360,640),l=lr(o.filter(g=>g.x!=null),t,i,c),u=W("#toile"),h=document.createElement("div");u.innerHTML="",h.className="zoomable pms",h.append(a),h.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}">${s.map((g,v)=>{let m=(v-(s.length-1)/2)*c*.55,f=g.r.map(T=>[+(T.x*t+m).toFixed(1),+(T.y*i).toFixed(1)]),w=q_(f),[M,b]=[f[f.length-2],f[f.length-1]],I=Math.atan2(b[1]-M[1],b[0]-M[0]),C=c*.95,y=[0,2.5,-2.5].map(T=>`${b[0]+Math.cos(I+T)*C} ${b[1]+Math.sin(I+T)*C}`).join("L");return`<path d="${w}" stroke="#fff" stroke-width="${c*.62}" stroke-linecap="round" opacity=".85"/><path d="${w}" stroke="${Zt[g.c]}" stroke-width="${c*.34}" stroke-linecap="round"/><path d="M${y}Z" fill="${Zt[g.c]}" stroke="#fff" stroke-width="${c*.1}"/><circle cx="${f[0][0]}" cy="${f[0][1]}" r="${c*.42}" fill="${Zt[g.c]}" stroke="#fff" stroke-width="${c*.14}"/>`}).join("")}
   ${l.map(g=>`<g data-n="${g.no}" style="--k:${Zt[g.c]}">${Math.hypot(g.X-g.bx,g.Y-g.by)>c?`<path d="M${g.X} ${g.Y}L${g.bx} ${g.by}" stroke-width="${c*.15}"/>`:""}<g class="pin" ${ur(g)}><circle class="tch" cx="${g.X}" cy="${g.Y}" r="${c*1.6}"/><circle class="pn" cx="${g.X}" cy="${g.Y}" r="${c}" stroke-width="${c*.16}"/><text x="${g.X}" y="${g.Y}" font-size="${c*1.12}" dy=".36em">${g.no}</text></g></g>`).join("")}</svg>`),u.append(h),dr(u,h);let d={av:"Droite du sujet \xE0 gauche de l\u2019image.",ar:"Droite du sujet \xE0 droite de l\u2019image.",ha:"Vue de dessus.",ba:"Vue de dessous."}[Ut.v];W("#leg").innerHTML=`<div class="lpm ${Ut.muet?"muette":""}"><div class="gr">${o.map(g=>`<button data-n="${g.no}"><b style="color:${Zt[g.c]}">${g.no}</b><span>${oe(g.n)}</span>${g.cache?"<small>non visible ici</small>":""}</button>`).join("")}</div>${s.length?`<p class="gd petit">Trait de couleur : trajet simplifi\xE9, du point vers la fl\xE8che.${d?" "+d:""}</p>`:d?`<p class="gd petit">${d}</p>`:""}</div>`;let p=g=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(v=>v.classList.remove("on")),W(`#toile g[data-n="${g}"]`)?.classList.add("on"),W(`#leg button[data-n="${g}"]`)?.classList.add("on","vu")};W("#leg").onclick=g=>{let v=g.target.closest("button[data-n]");v&&(g.stopPropagation(),p(v.dataset.n))},h.querySelector("svg").onclick=g=>{let v=g.target.closest("g[data-n]");v&&(p(v.dataset.n),Ut.muet||At(o[v.dataset.n-1].n))}}function Cf(n){let t=n.N.length*58+34,i=a=>62+a*-38,s=Zt[n.V[0]?.[0]||"bleu"],r=n.N.map((a,o)=>[i(a[1]),44+o*58]);return`<div class="schema"><svg viewBox="0 0 124 ${t}" width="124" height="${t}" style="width:124px;height:${t}px" role="img" aria-label="Sch\xE9ma du trajet, \xE9tape par \xE9tape"><text x="24" y="14" class="t">Droite</text><text x="100" y="14" class="t">Gauche</text><path d="M62 22V${t-6}" class="md"/><path d="M${r.map(a=>a.join(" ")).join("L")}" stroke="${s}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
  ${n.N.map((a,o)=>`<circle cx="${r[o][0]}" cy="${r[o][1]}" r="${a[3]?8:4.5}" fill="${a[3]?s:"var(--pap)"}" stroke="${a[3]?"var(--pap)":s}" stroke-width="2.500"/>`).join("")}</svg><ol>${n.N.map(a=>`<li class="${a[1]?"":"x"}"><b>${oe(a[0])}</b>${a[2]?`<span>${oe(a[2])}</span>`:""}</li>`).join("")}</ol></div><p class="gd petit">Gros point : corps d\u2019un neurone. Exemple dessin\xE9 pour un seul c\xF4t\xE9.</p>`}var Eh={gra:["Faisceau gracile (jambe) : toucher fin, position","M150 34C146 60 144 92 146 112L134 98C126 74 128 50 134 36C140 34 146 33 150 34Z"],cun:["Faisceau cun\xE9iforme (bras) : toucher fin, position","M133 36C126 50 124 76 132 97L122 92C108 76 98 62 100 48C110 41 122 37 133 36Z"],csl:["Corticospinal lat\xE9ral : mouvement volontaire","M66 88C80 82 100 90 108 104C108 120 98 134 82 136C66 134 58 122 58 108C58 100 61 92 66 88Z"],csa:["Corticospinal ant\xE9rieur : tronc","M148 164V216C142 217 136 216 132 214C132 196 136 178 142 164Z"],spt:["Spinothalamique : douleur, temp\xE9rature","M56 158C68 154 82 162 90 176C88 192 80 204 72 206C60 194 50 176 48 164C50 160 53 159 56 158Z"],scp:["Spinoc\xE9r\xE9belleux post\xE9rieur","M62 82C54 92 48 106 46 122L37 122C38 104 46 86 56 76Z"],sca:["Spinoc\xE9r\xE9belleux ant\xE9rieur","M46 126C46 138 48 148 52 156L42 160C38 148 36 138 36 126Z"],vsp:["Vestibulospinal : posture, extenseurs","M94 198C104 194 116 200 126 210C122 214 112 214 104 212C98 209 94 204 94 198Z"],rsp:["R\xE9ticulospinal : tonus, marche","M108 176C116 172 126 178 132 190C130 200 122 200 116 194C110 188 107 182 108 176Z"],rub:["Rubrospinal","M62 140C72 136 86 140 92 148C86 156 72 156 62 152C59 148 59 143 62 140Z"],cpo:["Corne post\xE9rieure : entr\xE9e sensitive","M94 62C100 60 106 66 110 76C118 92 128 104 136 114C128 122 118 122 114 114C108 98 98 80 94 62Z"],can:["Corne ant\xE9rieure : motoneurones","M114 130C124 126 134 130 138 138C138 156 130 174 116 178C102 176 98 162 104 148C107 140 110 134 114 130Z"]};function X_(n){let e=n.find(u=>u.startsWith("X:"))?.slice(2),t=n.filter(u=>!u.startsWith("X:")).map(u=>u.split(" ")),i=u=>`<g transform="translate(300 0) scale(-1 1)">${u}</g>`,s="M94 62C104 60 116 92 138 116C146 120 154 120 162 116C184 92 196 60 206 62C202 84 190 108 184 122C190 134 200 146 198 164C194 180 180 180 170 168C164 156 162 142 158 134H142C138 142 136 156 130 168C120 180 106 180 102 164C100 146 110 134 116 122C110 108 98 84 94 62Z",r="M150 30C196 26 262 58 266 122C268 182 212 220 156 220L150 170L144 220C88 220 32 182 34 122C38 58 104 26 150 30Z",a=(u,h,d=.85)=>{let p=`<path d="${Eh[u][1]}" fill="${h}" fill-opacity="${d}"/>`;return p+i(p)},o=e?Object.keys(Eh).filter(u=>!["cpo","can"].includes(u)).map(u=>a(u,{gra:Zt.bleu,cun:Zt.bleu,csl:Zt.rouge,csa:Zt.rouge,spt:Zt.jaune}[u]||"#9aa8a6",.55)).join(""):t.map(([u,h])=>a(u,Zt[h])).join(""),c=e==="tout"?`<path d="${r}" fill="url(#hac)"/>`:e==="brown"?`<clipPath id="dm"><path d="M150 0H300V240H150Z"/></clipPath><path d="${r}" fill="url(#hac)" clip-path="url(#dm)"/>`:"",l=e?[["Toucher fin et position",Zt.bleu,"m\xEAme c\xF4t\xE9, croise au bulbe"],["Mouvement volontaire",Zt.rouge,"m\xEAme c\xF4t\xE9, d\xE9j\xE0 crois\xE9"],["Douleur et temp\xE9rature",Zt.jaune,"c\xF4t\xE9 oppos\xE9, croise dans la moelle"]]:t.map(([u,h])=>[Eh[u][0],Zt[h],""]);return`<svg class="moelle" viewBox="20 8 260 226" role="img" aria-label="Coupe transversale de la moelle"><defs><pattern id="hac" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#17262b" stroke-width="3" opacity=".6"/></pattern></defs><path d="${r}" fill="#f6f1e4" stroke="#6a6256" stroke-width="1.500"/><path d="${s}" fill="#d9cfc0" stroke="#6a6256" stroke-width="1"/>${o}${c}<circle cx="150" cy="126" r="3" fill="#fff" stroke="#6a6256"/><text x="150" y="21">Arri\xE8re</text><text x="150" y="231">Avant</text></svg><ul class="lm">${l.map(([u,h,d])=>`<li><i style="background:${h}"></i><span>${oe(u)}${d?` <small>${d}</small>`:""}</span></li>`).join("")}${e?`<li><i class="hh"></i><span>Zone l\xE9s\xE9e${e==="brown"?" : une moiti\xE9 de la moelle":" : toute la coupe"}</span></li>`:""}</ul>`}function ea(n,e){if(e.court)return wo(e.court),pr(),!0;if(e.nq)return Ao(e.nq),!0;if(e.nv)return Ut.v=e.nv,pr(),!0;if(e.ntb)return Rh(e.ntb),!0;if(e.n==="accueil")return mr(),!0;if(e.n==="muet")return Ut.muet=!Ut.muet,n.textContent=Ut.muet?"Montrer les noms":"Cacher les noms",W(".lpm")?.classList.toggle("muette",Ut.muet),!0;if(e.n==="3d"){let t=Ut.q,i=window.__KA,s=t.C.flatMap(c=>c[2]).filter(c=>!G[c].nul&&!(G[c].sx&&G[c].sx!==ee.sexe)),r=Ch[t.mo](),a=[...new Set([...r,...s])],o=s.length?s:r;Ct("grand"),i.acte(),P.isole=a,P.region=0,P.cote="";for(let c of new Set(a.map(l=>G[l].s==="mus"?"musS":G[l].s)))P.couches[c]=2;return W("#regionT").textContent="Tout le corps",zt([...new Set(a.map(c=>G[c].s))]).then(()=>{i.rendre(),ee.surligner(t.C.flatMap(([c,,l])=>l.map(u=>[u,[...Rf[c],200]]))),ee.viser(o.slice(0,60),{dir:Th[Ut.v][1],marge:1.3})}),At("Bouton \xAB \xC0 z\xE9ro \xBB pour tout remontrer."),!0}return!1}var xr={};Cr(xr,{TUILES:()=>Oh,accueil:()=>kh,barre:()=>Uo,clic:()=>zh,etat:()=>sy,ouvrirPage:()=>Io,pret:()=>Do,pretRecherche:()=>ny,trouver:()=>iy});var dn='<defs><marker id="fbl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pbl"/></marker><marker id="fro" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pro"/></marker><marker id="fgris2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" style="fill:#17262b;stroke:none"/></marker></defs>',un=(n,e,t,i)=>`<svg class="des" viewBox="0 0 ${n} ${e}" role="img" aria-label="${t}">${i}</svg>`,Pe=(n,e,t,i="")=>`<text x="${n}" y="${e}" class="${i}">${t}</text>`,St=(n,e)=>`<path class="${n}" marker-end="url(#f${n})" d="${e}"/>`,gr=(n,e,t,i)=>`<path class="fin" d="M${n} ${t}H${e}M${n} ${t-4}v8M${e} ${t-4}v8"/>${Pe((n+e)/2,t-6,i,"gr")}`,Y_=(n,e)=>`<path class="os" d="M${n} ${e}l-9 15h18z"/>`,Ph=(n,e,t,i,s)=>`${Pe(12,n-(n<100?48:30),e,"deb gr")}<path class="ba" d="M30 ${n}H290"/>${Y_(t,n+3)}${St("bl",`M${i} ${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-26:28)}V${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-4:5)}`)}`,_s=(n,e)=>{let t=(e%100+100)%100;for(let i=1;i<n.length;i++)if(t<=n[i][0]){let[s,r]=[n[i-1],n[i]],a=(t-s[0])/(r[0]-s[0]),o=a*a*(3-2*a);return s[1]+(r[1]-s[1])*o}return n[0][1]},Ih=[[0,30],[10,28],[30,2],[50,-20],[60,-6],[73,18],[87,28],[100,30]],If=[[0,4],[12,18],[30,8],[40,5],[50,18],[60,38],[72,61],[87,24],[100,4]],Lf=[[0,0],[7,-7],[30,5],[46,10],[60,-18],[73,-5],[85,0],[100,0]],K_=[[0,"Contact initial"],[2,"Mise en charge"],[10,"Milieu d\u2019appui"],[30,"Fin d\u2019appui"],[50,"Pr\xE9-oscillation"],[60,"D\xE9but d\u2019oscillation"],[73,"Milieu d\u2019oscillation"],[87,"Fin d\u2019oscillation"]],Lh=(n,e,t)=>{let i=Math.round(n);return Math.abs(i)<1?"0\xB0":`${Math.abs(i)}\xB0 ${i>0?e:t}`};function Df(n){let e=d=>{let p=_s(Ih,d)*Math.PI/180,g=_s(If,d)*Math.PI/180,v=_s(Lf,d)*Math.PI/180,m=[Math.sin(p)*62,Math.cos(p)*62],f=p-g,w=[m[0]+Math.sin(f)*60,m[1]+Math.cos(f)*60],M=f+v,b=[Math.cos(M),-Math.sin(M)],I=[Math.sin(M),Math.cos(M)],C=[w[0]-b[0]*7+I[0]*9,w[1]-b[1]*7+I[1]*9],y=[w[0]+b[0]*21+I[0]*9,w[1]+b[1]*21+I[1]*9];return{K:m,A:w,ta:C,po:y,bas:Math.max(C[1],y[1])}},t=e(n),i=e(n+50),s=226-Math.max(t.bas,i.bas),r=150,a=d=>`${(r+d[0]).toFixed(1)} ${(s+d[1]).toFixed(1)}`,o=(d,p)=>`<path class="${p}" d="M${r} ${s.toFixed(1)}L${a(d.K)}L${a(d.A)}L${a(d.ta)}L${a(d.po)}L${a(d.A)}"/>`,c=(d,p)=>{let g=d*_s(Ih,n)*.7*Math.PI/180,v=[Math.sin(g)*34,-74+Math.cos(g)*34],m=[v[0]+Math.sin(g+.35)*30,v[1]+Math.cos(g+.35)*30];return`<path class="${p}" d="M${a([0,-74])}L${a(v)}L${a(m)}"/>`},l=K_.filter(d=>d[0]<=n).pop()[1],u=n<60,h=n<10||n>=50&&n<60;return{svg:`${c(1,"mb")}${o(i,"mb")}<path class="ma" d="M${a([0,0])}L${a([0,-80])}"/><circle class="mt" cx="${r}" cy="${(s-101).toFixed(1)}" r="13"/>${o(t,"ma")}${c(-1,"ma")}<path class="fin" d="M40 227H260"/>`,txt:`<b>${l}</b> \xB7 ${u?"appui":"oscillation"}${h?", double appui":""}<br>Hanche ${Lh(_s(Ih,n),"de flexion","d\u2019extension")} \xB7 Genou ${Lh(_s(If,n),"de flexion","")} \xB7 Cheville ${Lh(_s(Lf,n),"de flexion dorsale","de flexion plantaire")}`}}var Uf={leviers:()=>un(320,330,"Les trois types de leviers",`${dn}
   ${Ph(62,"1. Inter-appui",130,60,270)}${St("ro","M270 66V94")}${Pe(60,30,"Muscle","cbl")}${Pe(270,110,"R\xE9sistance","cro")}${Pe(130,98,"Appui","gr")}
   ${Ph(172,"2. Inter-r\xE9sistant",50,270,150)}${St("ro","M150 176V204")}${Pe(270,216,"Muscle","cbl")}${Pe(150,220,"R\xE9sistance","cro")}${Pe(50,208,"Appui","gr")}<path class="bl" marker-end="url(#fbl)" d="M270 200V177"/>
   ${Ph(282,"3. Inter-moteur",50,95,270)}${St("ro","M270 286V312")}${Pe(112,326,"Muscle","cbl")}${Pe(270,327,"R\xE9sistance","cro")}${Pe(50,318,"Appui","gr")}`),hauteurs:()=>un(320,300,"Hauteurs des rep\xE8res du corps en pourcentage de la taille",`<path class="ma" style="fill:none" d="M150 226V282H172M150 148V226M150 148V72M150 72L132 126V176"/><circle class="mt" cx="150" cy="42" r="17"/><path class="fin" d="M60 286H290"/>${[[1,"Taille",100],[.818,"\xC9paule",81.8],[.63,"Coude",63],[.53,"Hanche",53],[.285,"Genou",28.5],[.039,"Cheville",3.9]].map(([n,e,t])=>{let i=286-n*261;return`<path class="fin tir" d="M118 ${i.toFixed(1)}H206"/>${Pe(212,i+4,`${e} ${String(t).replace(".",",")} %`,"deb")}`}).join("")}<path class="bl" d="M84 286V25M76 286h16M76 25h16"/>${Pe(48,160,"Taille","cbl")}${Pe(48,176,"100 %","cbl")}`),cinematique:()=>un(320,232,"Position, vitesse et acc\xE9l\xE9ration au cours du temps",`${[["Position","M44 58C90 58 130 50 170 38C200 28 240 14 296 14","cbl"],["Vitesse","M44 136C90 134 130 94 170 90C210 94 250 134 296 136",""],["Acc\xE9l\xE9ration","M44 186C80 156 110 160 170 186C230 212 260 216 296 186","cro"]].map(([n,e,t],i)=>{let s=[62,138,186][i];return`<path class="fin" d="M44 ${s}H300M44 ${s-50+(i===2?20:0)}V${i===2?214:s}"/><path class="${["bl","gris","ro"][i]}" style="fill:none" d="${e}"/>${Pe(50,[18,88,158][i],n,"deb "+t)}`}).join("")}<path class="fin tir" d="M170 10V214"/>${Pe(170,225,"Vitesse maximale : acc\xE9l\xE9ration nulle","gr pt")}`),pfd:()=>un(320,206,"Forces sur une personne : immobile, elle pousse, elle descend",`${dn}${[[60,44,44,"Immobile","a = 0"],[160,74,44,"Elle remonte","a vers le haut"],[260,24,44,"Elle descend","a vers le bas"]].map(([n,e,t,i,s],r)=>`<path class="ma" style="fill:none" d="M${n} ${r?72:62}V${r?108:104}L${n+(r?14:0)} 128L${n} 154H${n+14}"/><circle class="mt" cx="${n}" cy="${r?54:44}" r="11"/><path class="fin" d="M${n-40} 158H${n+40}"/>${St("ro",`M${n-20} 94V${94+t}`)}${St("bl",`M${n+28} 154V${154-e}`)}${Pe(n,176,i,"gr")}${Pe(n,192,s,"gr pt")}`).join("")}${Pe(26,88,"P","cro")}${Pe(102,108,"R","cbl")}${Pe(8,14,"Rouge : poids. Bleu : force du sol.","deb gr pt")}`),pente:()=>un(320,176,"Forces sur un plan inclin\xE9",`${dn}<path class="os" d="M30 156H296L296 74z"/><g transform="translate(176 111) rotate(-17.100)"><rect class="po" x="-22" y="-34" width="44" height="34" rx="4"/></g>${St("ro","M170 94V152")}${St("bl","M166 78L150 26")}${St("gris2","M150 100L104 114")}<path class="fin" d="M82 156A52 52 0 0 0 79.700 140.700"/>${Pe(182,146,"Poids","cro deb")}${Pe(134,22,"Force de la pente","cbl")}${Pe(74,104,"P \xD7 sin(angle)","")}${Pe(102,151,"angle","gr pt")}`),equilibre:()=>un(320,190,"Centre de gravit\xE9 et polygone de sustentation",`${dn}${[[70,0,"Stable",26],[160,24,"Limite",26],[255,40,"Chute",26]].map(([n,e,t,i])=>`<g><path class="ma" d="M${n} 150L${n+e*.5} 92L${n+e} 44"/><circle class="mt" cx="${n+e*1.16}" cy="29" r="11"/><path class="ma" d="M${n-8} 152H${n+18}"/><path class="po" d="M${n-i/2-3} 158h${i+12}v7h-${i+12}z"/><circle class="cg" cx="${n+e*.55}" cy="86" r="5"/>${St("ro",`M${n+e*.55} 92V156`)}${Pe(n+5,184,t,"gr")}</g>`).join("")}${Pe(8,14,"Point : centre de gravit\xE9. Barre : base d\u2019appui.","deb gr pt")}`),contrainte:()=>un(320,210,"Courbe contrainte et d\xE9formation d\u2019un tendon",`${dn}<path class="fin" d="M40 12V172H306"/><path class="z1" d="M40 172V12H96V172z"/><path class="z2" d="M96 172V12H190V172z"/><path class="z3" d="M190 172V12H268V172z"/><path class="ma" style="fill:none" d="M40 172C70 168 84 160 96 142L190 52C214 32 240 26 262 34L268 74"/>${Pe(68,190,"Tension","gr")}${Pe(143,190,"\xC9lastique","gr")}${Pe(229,190,"Plastique","gr")}${Pe(290,70,"Rupture","cro")}${Pe(170,207,"D\xE9formation \u2192","gr")}<text class="gr" transform="translate(28 96) rotate(-90)">Contrainte \u2192</text>`),muscle:()=>un(320,200,"Relations force-longueur et force-vitesse",`${dn}<path class="fin" d="M20 20V150H145M180 20V150H310"/><path class="ma" style="fill:none" d="M26 148C44 120 58 44 82 40C106 44 122 120 140 148"/><path class="ma" style="fill:none" d="M184 40C208 42 226 48 238 74C250 110 276 132 306 138"/><path class="tir fin" d="M238 20V150"/>${Pe(82,34,"Longueur moyenne","gr pt")}${Pe(82,168,"Force selon la longueur","gr pt")}${Pe(245,168,"Force selon la vitesse","gr pt")}${Pe(208,34,"Excentrique","cbl pt")}${Pe(278,100,"Concentrique","cro pt")}${Pe(238,184,"Isom\xE9trique au milieu","gr pt")}`),glisse:()=>un(320,190,"R\xE8gle convexe et concave",`${dn}<g><path class="os" d="M30 128C44 150 96 150 110 128L116 146C92 172 48 172 24 146z"/><circle class="os" cx="70" cy="98" r="38"/><path class="os" d="M62 62L70 12L86 14L82 62z"/>${St("bl","M96 26C112 34 120 44 124 58")}${St("ro","M96 152H50")}</g><g transform="translate(160 0)"><path class="os" d="M36 172V130C44 108 110 108 118 130V172z"/><path class="os" d="M38 98C60 84 98 84 118 98L112 80L88 70L86 14H68L66 70L42 80z"/>${St("bl","M96 22C112 28 122 40 126 54")}${St("ro","M50 106C70 96 92 96 110 104")}</g>${Pe(70,186,"Convexe mobile : oppos\xE9","gr pt")}${Pe(238,186,"Concave mobile : m\xEAme sens","gr pt")}${Pe(150,24,"Mouvement","cbl pt")}${Pe(150,40,"Glissement","cro pt")}`),coude:()=>un(320,210,"Forces au coude, avant-bras horizontal",`${dn}<path class="os" d="M44 16H64L66 116H42z"/><path class="os" d="M46 116H250V134H46z"/><circle class="os" cx="54" cy="124" r="15"/><path class="os" d="M250 114h24c10 0 12 22 0 22h-24z"/><path class="mu" d="M60 20C92 46 98 78 86 116L80 116C82 80 74 50 58 30z"/>${St("bl","M84 114V52")}${St("ro","M154 128V172")}${St("ro","M262 130V184")}<circle class="cg" cx="54" cy="124" r="3.500"/>${gr(54,84,158,"b")}${gr(54,154,186,"d1")}${gr(54,262,206,"d2")}${Pe(122,62,"Muscle","cbl")}${Pe(172,160,"Avant-bras","cro deb")}${Pe(292,176,"Charge","cro")}`),pauwels:()=>un(320,240,"Balance de Pauwels, appui sur le pied droit",`${dn}<path class="os" d="M92 70C76 40 116 26 134 44C150 58 160 60 176 58C192 60 200 58 218 44C236 26 276 40 260 70C250 92 236 92 224 104H128C116 92 102 92 92 70z"/><circle class="os" cx="116" cy="108" r="17"/><path class="os" d="M106 100L82 96L70 112L78 134L84 226H106L104 146L122 122z"/>${St("bl","M74 102L90 52")}${St("ro","M190 62V150")}<circle class="cg" cx="116" cy="108" r="4"/>${gr(78,116,172,"a")}${gr(116,190,190,"b")}<path class="fin tir" d="M116 112V196M78 112V176M190 152V196"/>${Pe(40,70,"Abducteurs","cbl")}${Pe(216,140,"Poids","cro deb")}${Pe(116,236,"Pied au sol","gr")}${Pe(258,112,"C\xF4t\xE9 lev\xE9","gr")}`),dos:()=>un(320,220,"Charge loin ou pr\xE8s du corps",`${dn}${[[0,66,"Loin : forte charge"],[166,34,"Pr\xE8s : charge r\xE9duite"]].map(([n,e,t])=>`<g transform="translate(${n} 0)"><path class="ma" style="fill:none" d="M36 196L44 146L30 100L78 62"/><circle class="mt" cx="92" cy="47" r="11"/><path class="ma" d="M30 196H54"/><path class="ma" style="fill:none" d="M72 68L${30+e} 108"/><rect class="po" x="${20+e}" y="108" width="22" height="20" rx="3"/><circle class="cg" cx="30" cy="100" r="4.500"/>${St("ro",`M${31+e} 130V160`)}${St("bl","M24 92L52 66")}${gr(30,31+e,178,"d2")}${Pe(76,216,t,"gr pt")}</g>`).join("")}`),marche:()=>'<div class="marche"><svg class="des" viewBox="0 -26 300 258" role="img" aria-label="Silhouette qui marche"></svg><p class="mtx"></p><div class="frise"><i style="width:60%">Appui 60 %</i><i style="width:40%">Oscillation 40 %</i></div><div class="glisse"><input type="range" min="0" max="100" step="1" value="0" aria-label="Moment du cycle de marche"></div><button type="button" class="btn" data-mar="1">Lancer la marche</button></div>',tug:()=>un(320,110,"Timed Up and Go : se lever, marcher trois m\xE8tres, tourner, revenir s\u2019asseoir",`${dn}<path class="os" d="M24 40H32V66H56V92H50V74H32V92H24z"/><path class="fin tir" d="M70 78H266"/>${St("bl","M70 58H262")}${St("ro","M266 92H72")}<path class="ma" d="M280 40V96"/>${Pe(168,48,"3 m\xE8tres","gr")}${Pe(168,108,"demi-tour, retour, assis","gr")}`),rcp:()=>un(320,150,"Massage cardiaque : bras tendus, \xE9paules au-dessus des mains",`${dn}<path class="fin" d="M20 128H300"/><path class="po" d="M70 104C110 96 190 98 236 108L286 116V126H70z"/><circle class="po" cx="54" cy="112" r="14"/><circle class="mt" cx="112" cy="22" r="11"/><path class="ma" style="fill:none" d="M118 38L126 98M118 38L168 74L176 126L206 126"/>${St("ro","M96 60V96")}${Pe(60,58,"5 \xE0 6 cm","cro")}${Pe(240,60,"100 \xE0 120","gr")}${Pe(240,76,"par minute","gr")}`)};var Nt=(n,e)=>n.toLocaleString("fr-FR",{maximumFractionDigits:e}),dt=9.81,Qt=n=>n*Math.PI/180,le=(n,e=0)=>isFinite(n)?n.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}):"\u2013",Nf=[["Bras",.028,.436],["Avant-bras",.016,.43],["Main",.006,.506],["Avant-bras et main",.022,.682],["Membre sup\xE9rieur",.05,.53],["Cuisse",.1,.433],["Jambe",.0465,.433],["Pied",.0145,.5],["Jambe et pied",.061,.606],["Membre inf\xE9rieur",.161,.447]],Ro=[["Bras",.186,.028,.436,.542],["Avant-bras",.146,.016,.43,.526],["Main",.108,.006,.506,.587],["Cuisse",.245,.1,.433,.54],["Jambe",.246,.0465,.433,.528],["Pied",.152,.0145,.5,.69]],Dh=[["Sommet de la t\xEAte",1],["Yeux",.936],["Menton",.87],["\xC9paule",.818],["Coude, bras le long du corps",.63],["Hanche (grand trochanter)",.53],["Poignet",.485],["Bout des doigts",.377],["Genou",.285],["Cheville",.039]],Uh=["h","Taille","cm",172,80,230,1],Po=(n,e=1)=>le(n*100,e).replace(/,0+$/,""),ei=(n=70)=>["m","Masse du corps","kg",n,20,250,1],vr={poids:{t:"Masse et poids",c:[["m","Masse","kg",70,0,500,1]],f:n=>[["Poids",le(n.m*dt),"N",`${Nt(n.m,0)} \xD7 9,81`]]},pourcent:{t:"Pourcentage : trois questions",c:[["a","Valeur (partie)","",7,0,1e6,.1],["b","Total","",70,.001,1e6,.1],["p","Pourcentage \xE0 appliquer","%",10,0,1e3,.5]],f:n=>[["La partie repr\xE9sente",Nt(n.a/n.b*100,2),"%",`${Nt(n.a,1)} \xF7 ${Nt(n.b,1)} \xD7 100`],[`${Nt(n.p,1)} % du total`,Nt(n.b*n.p/100,2),"",`${Nt(n.b,1)} \xD7 ${Nt(n.p,1)} \xF7 100`],[`Total si la partie vaut ${Nt(n.p,1)} %`,n.p?Nt(n.a/(n.p/100),2):"\u2013","",`${Nt(n.a,1)} \xF7 ${Nt(n.p/100,3)}`]]},anthropo:{t:"Masse et longueur d\u2019un segment",c:[ei(),Uh,["s","Segment",Ro.map((n,e)=>[e,n[0]]),3]],f:n=>{let[,e,t,i]=Ro[n.s];return[["Masse",le(n.m*t,2),"kg",`${Po(t,2)} % de ${Nt(n.m,1)} kg`],["Longueur",le(n.h*e,1),"cm",`${Po(e)} % de ${Nt(n.h)} cm`],["Centre de masse",le(n.h*e*i,1),"cm depuis le haut",`${Po(i)} % de la longueur`],["Poids",le(n.m*t*dt,1),"N"]]}},hauteurs:{t:"Hauteur d\u2019un rep\xE8re au-dessus du sol",c:[Uh,["s","Rep\xE8re",Dh.map((n,e)=>[e,n[0]]),5]],f:n=>[["Hauteur",le(n.h*Dh[n.s][1],1),"cm",`${Po(Dh[n.s][1])} % de la taille`]]},cdm:{t:"Centre de masse de trois segments",c:[["a","Masse 1","kg",7,0,300,.1],["x","Position 1","cm",18,-500,500,1],["b","Masse 2","kg",3.3,0,300,.1],["y","Position 2","cm",60,-500,500,1],["c","Masse 3","kg",1,0,300,.1],["z","Position 3","cm",90,-500,500,1]],f:n=>{let e=n.a+n.b+n.c;return[["Masse totale",le(e,1),"kg"],["Position du centre",le((n.a*n.x+n.b*n.y+n.c*n.z)/e,1),"cm","moyenne pond\xE9r\xE9e par les masses"]]}},vitesse:{t:"Vitesse moyenne",c:[["d","Distance","m",100,0,1e6,1],["t","Temps","s",12,.01,1e6,.1]],f:n=>[["Vitesse",le(n.d/n.t,2),"m/s",`${Nt(n.d,1)} \xF7 ${Nt(n.t,2)}`],["Soit",le(n.d/n.t*3.6,1),"km/h","\xD7 3,6"]]},accel:{t:"Acc\xE9l\xE9ration",c:[["u","Vitesse de d\xE9part","m/s",0,-100,100,.1],["w","Vitesse d\u2019arriv\xE9e","m/s",6,-100,100,.1],["t","Dur\xE9e","s",2,.001,1e5,.1]],f:n=>{let e=(n.w-n.u)/n.t;return[["Acc\xE9l\xE9ration",le(e,2),"m/s\xB2",e<0?"signe n\xE9gatif : vers l\u2019arri\xE8re":`${le(e/dt,2)} \xD7 la pesanteur`],["Distance parcourue",le((n.u+n.w)/2*n.t,2),"m","si l\u2019acc\xE9l\xE9ration est constante"]]}},trois:{t:"\xC0 partir de trois images d\u2019une vid\xE9o",c:[["x","Position 1","cm",10,-1e4,1e4,.1],["y","Position 2","cm",14,-1e4,1e4,.1],["z","Position 3","cm",20,-1e4,1e4,.1],["f","Images par seconde","",50,1,2e3,1]],f:n=>[["Vitesse \xE0 l\u2019image 2",le((n.z-n.x)/100*n.f/2,2),"m/s","(position 3 \u2212 position 1) \xF7 (2 \xD7 dur\xE9e)"],["Acc\xE9l\xE9ration \xE0 l\u2019image 2",le((n.z-2*n.y+n.x)/100*n.f**2,1),"m/s\xB2","(P3 \u2212 2 \xD7 P2 + P1) \xF7 dur\xE9e\xB2"]],n:"Une petite erreur de position donne une grosse erreur d\u2019acc\xE9l\xE9ration : en pratique, on lisse les donn\xE9es."},angulaire:{t:"Vitesse d\u2019une articulation",c:[["a","Angle parcouru","\xB0",60,-3600,3600,1],["t","Temps","s",.4,.001,1e4,.05],["r","Rayon (axe \u2192 point)","cm",42,0,300,1]],f:n=>{let e=n.a/n.t,t=Qt(e),i=n.r/100;return[["Vitesse angulaire",le(e),"\xB0/s",`${le(t,2)} rad/s`],["Vitesse du point",le(Math.abs(t)*i,2),"m/s","\u03C9 \xD7 rayon"],["Acc\xE9l\xE9ration vers l\u2019axe",le(t*t*i,1),"m/s\xB2","\u03C9\xB2 \xD7 rayon"]]}},chute:{t:"Chute libre",c:[["h","Hauteur","m",.4,0,1e3,.05]],f:n=>[["Dur\xE9e",le(Math.sqrt(2*n.h/dt),2),"s","\u221A(2h \xF7 g)"],["Vitesse \xE0 l\u2019arriv\xE9e",le(Math.sqrt(2*dt*n.h),2),"m/s","\u221A(2gh)"]],n:"Sans les frottements de l\u2019air. La masse ne change rien."},pfd:{t:"Force du sol sur les pieds",c:[ei(),["a","Acc\xE9l\xE9ration (+ vers le haut)","m/s\xB2",4,-9.81,100,.5]],f:n=>{let e=n.m*dt,t=n.m*(dt+n.a);return[["Poids",le(e),"N"],["Force du sol",le(t),"N",`${Nt(n.m,1)} \xD7 (9,81 ${n.a<0?"\u2212":"+"} ${Nt(Math.abs(n.a),2)})`],["En multiple du poids",e?le(t/e,2):"\u2013","\xD7 le poids"]]},n:"Une balance affiche cette force, pas le poids : elle varie quand on descend ou remonte d\u2019un squat."},pousser:{t:"Pousser une charge \xE0 l\u2019horizontale",c:[["k","Masse d\xE9plac\xE9e","kg",90,.1,5e3,1],["F","Force de pouss\xE9e","N",60,0,1e4,5],["f","Frottements","N",25,0,1e4,5]],f:n=>{let e=n.F-n.f;return e<=0?[["Acc\xE9l\xE9ration","0","m/s\xB2","la pouss\xE9e ne d\xE9passe pas les frottements : d\xE9part impossible"]]:[["Force r\xE9sultante",le(e),"N","pouss\xE9e \u2212 frottements"],["Acc\xE9l\xE9ration",le(e/n.k,2),"m/s\xB2","force r\xE9sultante \xF7 masse"],["Vitesse apr\xE8s 2 s",le(e/n.k*2,2),"m/s","d\xE9part arr\xEAt\xE9"]]}},pente:{t:"Sur un plan inclin\xE9",c:[["k","Masse","kg",95,.1,5e3,1],["a","Angle de la pente","\xB0",5,0,60,1],["u","Coefficient de frottement","",.02,0,2,.01]],f:n=>{let e=n.k*dt,t=e*Math.sin(Qt(n.a)),i=e*Math.cos(Qt(n.a)),s=n.u*i;return[["Force qui tire vers le bas",le(t),"N","P \xD7 sin(angle)"],["Force contre la pente",le(i),"N","P \xD7 cos(angle)"],["Pente",le(Math.tan(Qt(n.a))*100,1),"%"],["Pour monter \xE0 vitesse constante",le(t+s),"N"],["Acc\xE9l\xE9ration si on l\xE2che",le(Math.max(0,(t-s)/n.k),2),"m/s\xB2"]]}},rotation:{t:"Moment pour acc\xE9l\xE9rer un segment",c:[ei(),Uh,["s","Segment",Ro.map((n,e)=>[e,n[0]]),4],["q","Acc\xE9l\xE9ration angulaire","rad/s\xB2",40,-1e3,1e3,5],["a","Angle avec la verticale","\xB0",0,0,180,5]],f:n=>{let[,e,t,i,s]=Ro[n.s],r=n.m*t,a=n.h*e/100,o=r*(s*a)**2,c=r*dt*i*a*Math.sin(Qt(n.a));return[["Moment d\u2019inertie",le(o,3),"kg\xB7m\xB2",`masse \xD7 (${le(s,3)} \xD7 longueur)\xB2`],["Pour l\u2019acc\xE9l\xE9ration",le(o*n.q,1),"N\xB7m","I \xD7 \u03B1"],["Pour porter le poids",le(c,1),"N\xB7m"],["Moment total des muscles",le(o*n.q+c,1),"N\xB7m"]]},n:"Segment seul, tournant autour de l\u2019articulation du haut, mouvement contre la pesanteur."},saut:{t:"Hauteur d\u2019un saut",c:[["t","Temps de vol","s",.5,.05,2,.01]],f:n=>[["Hauteur",le(dt*n.t**2/8*100,1),"cm","g \xD7 t\xB2 \xF7 8"],["Vitesse au d\xE9collage",le(dt*n.t/2,2),"m/s","g \xD7 t \xF7 2"]],n:"Valable si l\u2019on retombe dans la m\xEAme position qu\u2019au d\xE9collage."},reception:{t:"Amortir une r\xE9ception",c:[ei(),["h","Hauteur de chute","cm",30,0,500,5],["d","Distance d\u2019amortissement","cm",20,1,100,1]],f:n=>{let e=n.m*dt*(1+n.h/n.d);return[["Force moyenne du sol",le(e),"N",`${le(1+n.h/n.d,1)} \xD7 le poids`],["\xC9nergie \xE0 absorber",le(n.m*dt*(n.h+n.d)/100),"J"],["Vitesse au contact",le(Math.sqrt(2*dt*n.h/100),2),"m/s"]]},n:"Force moyenne : le pic r\xE9el est plus \xE9lev\xE9. Fl\xE9chir deux fois plus r\xE9duit nettement la force."},elan:{t:"Quantit\xE9 de mouvement et impulsion",c:[["k","Masse","kg",70,.01,1e4,1],["u","Vitesse avant","m/s",0,-100,100,.1],["w","Vitesse apr\xE8s","m/s",2.5,-100,100,.1],["t","Dur\xE9e de la pouss\xE9e","s",.3,.001,100,.05]],f:n=>{let e=n.k*(n.w-n.u);return[["Impulsion",le(e),"N\xB7s","masse \xD7 changement de vitesse"],["Force moyenne r\xE9sultante",le(e/n.t),"N","impulsion \xF7 dur\xE9e"],["\xC9nergie cin\xE9tique finale",le(n.k*n.w**2/2),"J","\xBD \xD7 m \xD7 v\xB2"]]}},moment:{t:"Calculer un moment",c:[["F","Force","N",50,0,5e3,5],["L","Distance \xE0 l\u2019axe","cm",30,0,200,1],["a","Angle force\u2013segment","\xB0",90,0,180,5]],f:n=>[["Bras de levier",le(n.L*Math.sin(Qt(n.a)),1),"cm"],["Moment",le(n.F*n.L/100*Math.sin(Qt(n.a)),1),"N\xB7m"]]},vecteurs:{t:"Additionner deux forces",c:[["A","Force 1","N",300,0,5e3,10],["B","Force 2","N",300,0,5e3,10],["a","Angle entre elles","\xB0",60,0,180,5]],f:n=>{let e=n.A+n.B*Math.cos(Qt(n.a)),t=n.B*Math.sin(Qt(n.a));return[["R\xE9sultante",le(Math.hypot(e,t)),"N"],["Direction",le(Math.atan2(t,e)*180/Math.PI),"\xB0 depuis la force 1"]]},d:n=>{let e=n.A,t=n.B*Math.cos(Qt(n.a)),i=n.B*Math.sin(Qt(n.a)),s=[0,e,t,e+t],r=Math.max(...s)-Math.min(...s)||1,a=Math.min(210/r,100/(i||1)),o=30-Math.min(...s)*a,c=122,l=(u,h)=>`${(o+u*a).toFixed(1)} ${(c-h*a).toFixed(1)}`;return`<svg viewBox="0 0 270 135" role="img" aria-label="Addition des deux forces">${dn}<path class="fin tir" d="M${l(e,0)}L${l(e+t,i)}L${l(t,i)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(e,0)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(t,i)}"/><path class="ro" marker-end="url(#fro)" d="M${l(0,0)}L${l(e+t,i)}"/></svg>`}},segment:{t:"Poids d\u2019un segment",c:[ei(),["s","Segment",Nf.map((n,e)=>[e,n[0]]),4],["L","Longueur du segment","cm",60,5,130,1],["a","Angle avec la verticale","\xB0",90,0,180,5]],f:n=>{let e=Nf[n.s],t=n.m*e[1],i=n.L*e[2];return[["Masse",le(t,1),"kg",`${le(e[1]*100,2).replace(/,?0+$/,"")} % du corps`],["Centre de masse",le(i,1),"cm depuis le haut"],["Moment \xE0 l\u2019articulation",le(t*dt*i/100*Math.sin(Qt(n.a)),1),"N\xB7m"]]},n:"Longueur \xE0 mesurer jusqu\u2019au poignet pour le membre sup\xE9rieur, jusqu\u2019\xE0 la cheville pour le membre inf\xE9rieur."},coude:{t:"Force du biceps",c:[ei(),["c","Charge dans la main","kg",5,0,80,.5],["L","Coude \u2192 main","cm",35,15,50,1],["b","Bras de levier du muscle","cm",4,1,8,.5]],f:n=>{let e=n.m*.022*dt,t=n.L*.49,i=n.c*dt,s=(e*t+i*n.L)/n.b;return[["Force du muscle",le(s),"N",`comme soulever ${le(s/dt)} kg`],["Force dans le coude",le(s-e-i),"N"],["Rapport muscle / charge",n.c?le(s/i,1):"\u2013","fois la charge"]]}},hanche:{t:"Force sur la hanche, un pied au sol",c:[ei(),["a","Bras de levier des abducteurs","cm",4,2,8,.5],["b","Hanche \u2192 verticale du poids","cm",11,0,20,.5],["c","Appui sur la canne, c\xF4t\xE9 oppos\xE9","kg",0,0,40,1]],f:n=>{let e=n.m*dt,t=e*.839,i=Math.min(n.c*dt,t*n.b/40),s=Math.max(0,(t*n.b-i*40)/n.a),r=Qt(21),a=Math.hypot(t-i+s*Math.cos(r),s*Math.sin(r));return[["Force des abducteurs",le(s),"N",`${le(s/e,1)} \xD7 le poids`],["Force sur la hanche",le(a),"N",`${le(a/e,1)} \xD7 le poids`]]},n:"Canne suppos\xE9e \xE0 40 cm de la hanche d\u2019appui. Muscles inclin\xE9s de 21\xB0. Personne immobile : en marchant, la force est plus \xE9lev\xE9e."},dos:{t:"Charge sur le bas du dos",c:[ei(),["i","Inclinaison du tronc","\xB0",45,0,90,5],["c","Charge port\xE9e","kg",10,0,60,1],["d","Charge \u2192 bas du dos (horizontal)","cm",45,5,90,5]],f:n=>{let e=n.m*.536*dt,t=28*Math.sin(Qt(n.i)),i=n.c*dt,s=(e*t+i*n.d)/5,r=s+(e+i)*Math.cos(Qt(n.i));return[["Force des muscles du dos",le(s),"N"],["Compression du disque, environ",le(r),"N",`${le(r/(n.m*dt),1)} \xD7 le poids`],["M\xEAme charge \xE0 20 cm",le((e*t+i*20)/5+(e+i)*Math.cos(Qt(n.i))),"N"]]},n:"Hypoth\xE8ses : haut du corps = 53,6 % du poids, son centre \xE0 28 cm de L5-S1, muscles \xE0 5 cm du disque. La pression abdominale et l\u2019\xE9lan ne sont pas compt\xE9s."},marche:{t:"Analyser une marche",c:[["d","Distance","m",10,1,1e3,1],["t","Temps","s",8,.5,3600,.5],["p","Nombre de pas","",15,1,5e3,1]],f:n=>{let e=n.d/n.t;return[["Vitesse",le(e,2),"m/s",`${Nt(e*3.6,1)} km/h`],["Cadence",le(n.p/n.t*60),"pas/min"],["Longueur du pas",le(n.d/n.p*100),"cm"],["Enjamb\xE9e",le(n.d/n.p*200),"cm"]]},n:"Mesurer apr\xE8s quelques pas de lancement, sans compter le d\xE9marrage ni le freinage."},escalier:{t:"Monter un escalier",c:[ei(),["h","Hauteur mont\xE9e","m",3,.1,500,.1],["t","Temps","s",12,1,7200,1]],f:n=>[["Travail",le(n.m*dt*n.h),"J"],["Puissance",le(n.m*dt*n.h/n.t),"W",`${le(n.m*dt*n.h/n.t/n.m,1)} W/kg`]]},pression:{t:"Pression sous un appui",c:[["F","Poids support\xE9","kg",35,0,300,1],["S","Surface d\u2019appui","cm\xB2",100,1,3e3,5]],f:n=>{let e=n.F*dt/(n.S/1e4);return[["Pression",le(e/1e3,1),"kPa"],["Soit",le(e/133.322),"mmHg"]]},n:"M\xEAme poids, surface deux fois plus grande : pression divis\xE9e par deux. C\u2019est le principe des semelles et des matelas anti-escarres."},imc:{t:"Indice de masse corporelle",c:[ei(),["h","Taille","cm",172,100,230,1]],f:n=>{let e=n.m/(n.h/100)**2;return[["IMC",le(e,1),"kg/m\xB2",e<18.5?"sous 18,5 : insuffisance pond\xE9rale":e<25?"18,5 \xE0 24,9 : intervalle de r\xE9f\xE9rence":e<30?"25 \xE0 29,9 : surpoids":"30 ou plus : ob\xE9sit\xE9"]]},n:"Adultes de 18 \xE0 65 ans. L\u2019IMC ne distingue pas muscle et graisse, et ne dit rien \xE0 lui seul de la sant\xE9 d\u2019une personne."},fc:{t:"Fr\xE9quence cardiaque d\u2019entra\xEEnement",c:[["a","\xC2ge","ans",40,18,100,1],["r","FC de repos","/min",65,35,120,1],["i","Intensit\xE9 (r\xE9serve)","%",60,20,95,5]],f:n=>{let e=208-.7*n.a;return[["FC maximale estim\xE9e",le(e),"/min"],["FC cible (Karvonen)",le(n.r+(e-n.r)*n.i/100),"/min",n.i<40?"effort l\xE9ger":n.i<60?"effort mod\xE9r\xE9":n.i<90?"effort intense":"effort proche du maximum"]]},n:"Karvonen : FC repos + intensit\xE9 \xD7 (FC max \u2212 FC repos). Chez un patient cardiaque, la cible vient de l\u2019\xE9preuve d\u2019effort."},borg:{t:"\xC9chelle de Borg CR10",c:[["b","Ressenti",[[0,"0"],[.5,"0,5"],...[1,2,3,4,5,6,7,8,9,10].map(n=>[n,String(n)])],3]],f:n=>[[{0:"Rien",.5:"\xC0 peine perceptible",1:"Tr\xE8s l\xE9ger",2:"L\xE9ger",3:"Mod\xE9r\xE9",4:"Assez fort",5:"Fort",6:"Fort",7:"Tr\xE8s fort",8:"Tr\xE8s fort",9:"Presque maximal",10:"Maximal"}[n.b],String(n.b).replace(".",","),"sur 10",n.b>=3&&n.b<=5?"zone souvent vis\xE9e en endurance":""]]},tm6:{t:"Test de marche de 6 minutes",c:[["s","Sexe",[[0,"Femme"],[1,"Homme"]],0],["a","\xC2ge","ans",65,18,100,1],["h","Taille","cm",165,120,220,1],["m","Poids","kg",68,30,200,1],["d","Distance mesur\xE9e","m",420,0,1e3,5]],f:n=>{let e=n.s?7.57*n.h-5.02*n.a-1.76*n.m-309:2.11*n.h-2.29*n.m-5.78*n.a+667,t=218+5.14*n.h-5.32*n.a-1.8*n.m+51.31*n.s;return[["Enright 1998",le(e),"m",`mesur\xE9 : ${le(n.d/e*100)} %`],["Troosters 1999",le(t),"m",`mesur\xE9 : ${le(n.d/t*100)} %`]]},n:"Les deux \xE9quations donnent des valeurs diff\xE9rentes : garder toujours la m\xEAme pour suivre un patient."},rm:{t:"Charge maximale estim\xE9e (Epley)",c:[["c","Charge soulev\xE9e","kg",40,1,400,1],["r","R\xE9p\xE9titions","",8,1,15,1],["p","Travailler \xE0","%",70,20,100,5]],f:n=>{let e=n.r<=1?n.c:n.c*(1+n.r/30);return[["1 RM estim\xE9e",le(e,1),"kg"],[`Charge \xE0 ${le(n.p)} %`,le(e*n.p/100,1),"kg"]]}},glasgow:{t:"Score de Glasgow",c:[["y","Ouverture des yeux",[[4,"4 \xB7 spontan\xE9e"],[3,"3 \xB7 \xE0 la voix"],[2,"2 \xB7 \xE0 la douleur"],[1,"1 \xB7 aucune"]],4],["v","R\xE9ponse verbale",[[5,"5 \xB7 orient\xE9e"],[4,"4 \xB7 confuse"],[3,"3 \xB7 mots inadapt\xE9s"],[2,"2 \xB7 sons"],[1,"1 \xB7 aucune"]],5],["m","R\xE9ponse motrice",[[6,"6 \xB7 ob\xE9it"],[5,"5 \xB7 localise la douleur"],[4,"4 \xB7 retrait"],[3,"3 \xB7 flexion anormale"],[2,"2 \xB7 extension"],[1,"1 \xB7 aucune"]],6]],f:n=>{let e=n.y+n.v+n.m;return[["Score",String(e),"sur 15",e<=8?"8 ou moins : coma, urgence vitale":e<15?"conscience alt\xE9r\xE9e : alerter":"conscience normale"]]}},test:{t:"Valeur d\u2019un test",c:[["a","Malades, test positif","",80,0,1e5,1],["b","Non malades, test positif","",30,0,1e5,1],["c","Malades, test n\xE9gatif","",20,0,1e5,1],["d","Non malades, test n\xE9gatif","",170,0,1e5,1]],f:n=>{let{a:e,b:t,c:i,d:s}=n,r=e/(e+i),a=s/(t+s),o=c=>le(c*100,1);return[["Sensibilit\xE9",o(r),"%","malades bien d\xE9tect\xE9s"],["Sp\xE9cificit\xE9",o(a),"%","non malades bien \xE9cart\xE9s"],["Valeur pr\xE9dictive positive",o(e/(e+t)),"%","malade si le test est positif"],["Valeur pr\xE9dictive n\xE9gative",o(s/(i+s)),"%","non malade si le test est n\xE9gatif"],["Rapport de vraisemblance +",le(r/(1-a),1),"","utile au-dessus de 5, tr\xE8s utile au-dessus de 10"],["Pr\xE9valence",o((e+i)/(e+t+i+s)),"%"]]}},risque:{t:"Comparer deux groupes",c:[["a","\xC9v\xE9nements, groupe trait\xE9","",12,0,1e6,1],["A","Personnes, groupe trait\xE9","",100,1,1e6,1],["b","\xC9v\xE9nements, groupe t\xE9moin","",24,0,1e6,1],["B","Personnes, groupe t\xE9moin","",100,1,1e6,1]],f:n=>{if(n.a>n.A||n.b>n.B)return[["\xC0 corriger","\u2013","","il y a plus d\u2019\xE9v\xE9nements que de personnes"]];let e=n.a/n.A,t=n.b/n.B,i=t-e;return[["Risque trait\xE9 / t\xE9moin",`${le(e*100,1)} / ${le(t*100,1)}`,"%"],["Risque relatif",le(e/t,2),""],["Odds ratio",le(n.a*(n.B-n.b)/(n.b*(n.A-n.a)),2),""],["Diff\xE9rence de risque",le(Math.abs(i)*100,1),"points",i>0?"en faveur du traitement":i<0?"en d\xE9faveur du traitement":"aucune diff\xE9rence"],...i?[[i>0?"Personnes \xE0 traiter pour \xE9viter 1 cas":"Personnes trait\xE9es pour 1 cas de plus",le(Math.ceil(+(1/Math.abs(i)).toFixed(6))),""]]:[]]}}};function Ff(n){let e=vr[n];return!e||n==="metronome"?"":`<form class="calc" data-calc="${n}" novalidate><b class="ct">${e.t}</b><div class="chs">${e.c.map(([t,i,s,r,a,o,c])=>Array.isArray(s)?`<label class="ch"><span>${i}</span><select name="${t}">${s.map(([l,u])=>`<option value="${l}"${l===r?" selected":""}>${oe(u)}</option>`).join("")}</select></label>`:`<label class="ch"><span>${i}</span><span class="nb"><input name="${t}" type="text" inputmode="${a<0?"text":"decimal"}" autocomplete="off" value="${String(r).replace(".",",")}" data-min="${a}" data-max="${o}" aria-label="${i}${s?", en "+s:""}">${s?`<i>${s}</i>`:""}</span></label>`).join("")}</div><div class="rs" aria-live="polite"></div>${e.n?`<p class="gd petit">${e.n}</p>`:""}</form>`}function Nh(n){let e=vr[n.dataset.calc],t={},i=null;for(let[s,r,a,,o,c]of e.c){let l=n.elements[s];if(Array.isArray(a)){t[s]=+l.value;continue}let u=l.value.trim().replace(/\s/g,"").replace(",",".").replace("\u2212","-"),h=u===""?NaN:+u,d=isFinite(h)&&h>=o&&h<=c;l.toggleAttribute("aria-invalid",!d),d||(i||=`${r} : entre ${le(o,o%1?2:0)} et ${le(c)}${a?" "+a:""}`),t[s]=h}n.querySelector(".rs").innerHTML=i?`<p class="av">${i}</p>`:`<dl>${e.f(t).map(([s,r,a,o])=>`<div><dt>${s}</dt><dd><b>${r}</b> ${a||""}${o?`<small>${o}</small>`:""}</dd></div>`).join("")}</dl>${e.d?e.d(t):""}`}var Lo={bio:["Biom\xE9canique","Forces, leviers, marche : comprendre et calculer"],sp:["Sant\xE9 publique","Vaccins, hygi\xE8ne, maladies, pr\xE9vention"],urg:["Urgences et signes d\u2019alerte","Quoi faire, quand adresser"],calc:["Calculs et \xE9chelles","Effort, force, conscience, suivi"]},Si=null,Fh=null,Gi=0,br=null,Do=()=>Si?Promise.resolve(Si):xn("outils.json").then(n=>Si=n),Oh=Object.entries(Lo).map(([n,[e,t]])=>[n,n,e,t,()=>kh(n)]),ta=()=>{cancelAnimationFrame(Gi),Gi=0,br&&(clearInterval(br.i),br.c.close().catch(()=>{}),br=null)};async function kh(n){ta(),Fh=null,await Do();let e=Si.filter(t=>t.o===n);_t("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${_e("retour")}</button><div><h2>${Lo[n][0]}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${_e("x")}</button></div>
   <div class="corps"><div class="outil">${Uo()}${[...new Set(e.map(t=>t.g))].map(t=>`<h3>${oe(t)}</h3><div class="modes grille">${e.filter(i=>i.g===t).map(i=>`<button class="mode" data-oq="${i.id}"><div><b>${oe(i.t)}</b></div>${i.b.some(s=>s[0]==="c")?`<span class="pc" title="Avec calcul">${_e("calc")}</span>`:""}${_e("suiv")}</button>`).join("")}</div>`).join("")}
   <p class="gd petit pied-o">Rep\xE8res de cours pour r\xE9viser. Ne remplace ni un enseignant, ni un avis m\xE9dical.${n==="urg"?" Urgence r\xE9elle : 15 ou 112.":""}</p></div></div>`,.86)}var J_=n=>{let[e,...t]=n;return`<div class="tcv"><table class="tc c${e.length}"><thead><tr>${e.map(i=>`<th scope="col">${oe(i)}</th>`).join("")}</tr></thead><tbody>${t.map(i=>`<tr>${i.map((s,r)=>r?`<td${s?"":' class="vide"'} data-l="${oe(e[r])}">${oe(s)||"\u2013"}</td>`:`<th scope="row">${oe(s)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`},Z_=([n,e,t,i])=>n==="x"?`<details class="exo"><summary><b>${oe(e)}</b><span>${oe(t)}</span></summary><ol>${i.map(s=>`<li>${oe(s)}</li>`).join("")}</ol></details>`:n==="h"?`<h3>${oe(e)}</h3>`:n==="l"?`<ul class="pts">${e.map(s=>`<li>${oe(s)}</li>`).join("")}</ul>`:n==="t"?J_(e):n==="f"?`<div class="formule"><b>${oe(e)}</b>${t?`<span>${oe(t)}</span>`:""}</div>`:n==="d"?`<div class="dess">${Uf[e]()}</div>`:e==="metronome"?`<button type="button" class="btn large" data-met="1">${_e("coeur")}<span>Donner le rythme, 110 par minute</span></button>`:Ff(e);async function Io(n,e){ta(),await Do();let t=Si.find(l=>l.id===n);if(!t)return;Fh=t;let i=Si.filter(l=>l.o===t.o),s=i.indexOf(t),r=i[s-1],a=i[s+1];_t("grand",`<div class="tete mince"><button class="rond" data-ot="${t.o}" aria-label="Revenir \xE0 ${oe(Lo[t.o][0])}">${_e("retour")}</button><div><h2>${oe(t.t)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${_e("x")}</button></div>
   <div class="corps"><article class="outil">${t.al?`<div class="alerte"><b>\xC0 faire</b><p>${oe(t.al)}</p></div>`:""}<ul class="cle">${t.e.map(l=>`<li>${oe(l)}</li>`).join("")}</ul>${t.b.map(Z_).join("")}
   ${t.s.length?`<h3>Sources</h3><ul class="src">${t.s.map(([l,u])=>`<li><a href="${oe(u)}" target="_blank" rel="noopener noreferrer">${oe(l)}</a></li>`).join("")}</ul><p class="gd petit">Consult\xE9es en d\xE9cembre 2026.</p>`:'<p class="gd petit">Notions classiques de cours, sans source en ligne associ\xE9e. \xC0 comparer avec tes cours.</p>'}
   <div class="suite">${r?`<button class="btn" data-oq="${r.id}">${_e("retour")}${oe(r.t)}</button>`:""}${a?`<button class="btn" data-oq="${a.id}">${oe(a.t)}${_e("suiv")}</button>`:""}</div></article></div>`,.9);let o=W("#grand .corps");o&&(o.scrollTop=0),document.querySelectorAll("#grand form.calc").forEach(l=>{Nh(l),l.oninput=()=>Nh(l),l.onsubmit=u=>u.preventDefault()}),e&&W(`#grand form[data-calc="${e}"]`)?.scrollIntoView({block:"start"});let c=W("#grand .marche");if(c){let l=c.querySelector("input"),u=h=>{let d=Df(h);c.querySelector("svg").innerHTML=d.svg,c.querySelector(".mtx").innerHTML=d.txt,l.style.setProperty("--p",h)};l.oninput=()=>{kf(c),u(+l.value)},c._pas=u,u(0)}}var kf=n=>{cancelAnimationFrame(Gi),Gi=0,n.querySelector("[data-mar]").textContent="Lancer la marche"};function Q_(n){if(Gi)return kf(n);n.querySelector("[data-mar]").textContent="Arr\xEAter";let e=n.querySelector("input"),t=+e.value%100,i=performance.now(),s=r=>{if(!n.isConnected||!n.offsetParent){Gi=0;return}t=(t+Math.max(0,r-i)/26)%100,i=r,e.value=t,n._pas(t),Gi=requestAnimationFrame(s)};Gi=requestAnimationFrame(s)}function ey(n){let e=n.querySelector("span");if(br){ta(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let i=new t,s=()=>{if(!n.isConnected||!n.offsetParent||document.hidden){ta(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let r=i.createOscillator(),a=i.createGain();r.frequency.value=880,a.gain.setValueAtTime(.25,i.currentTime),a.gain.exponentialRampToValueAtTime(.001,i.currentTime+.09),r.connect(a).connect(i.destination),r.start(),r.stop(i.currentTime+.1)};i.resume?.(),br={c:i,i:setInterval(s,6e4/110)},s(),n.classList.add("bat"),e.textContent="Arr\xEAter le rythme"}function zh(n,e){return e.cho?(document.dispatchEvent(new CustomEvent("ka:chercher",{detail:"outils"})),!0):e.ot?(kh(e.ot),!0):e.oq?(Io(e.oq),!0):e.mar?(Q_(n.closest(".marche")),!0):e.met?(ey(n),!0):((e.p==="ferme"||e.p==="outils")&&ta(),!1)}var Of=null,ty=[["indice de masse corporelle","imc bmi poids"],["calendrier vaccinal","vaccin vaccination rappel"],["arret cardiaque","rcp massage cardiaque defibrillateur dae"],["etouffement","heimlich"],["sang","aes piqure"],["pauwels","canne"],["frequence cardiaque","fc karvonen"],["marche de 6 minutes","tm6 6mwt"],["chutes","tug timed up and go equilibre"],["charge maximale","rm 1rm epley"],["vitesse et acceleration","cinematique mru mrua"],["moment","bras de levier"],["lombalgie","mal de dos drapeaux rouges"]],ny=()=>Promise.all([Do(),Eo]).catch(()=>{});function iy(n,e){if(!Si)return[];Of||=(()=>{let s=[],r=(a,o,c,l,u)=>{let h=e(a);for(let[d,p]of ty)h.includes(d)&&(h+=" "+p);s.push({t:a,s:o,g:c,ic:l,p:h,x:e(u||"")})};for(let a of Si){r(a.t,`${Lo[a.o][0]} \xB7 ${a.g}`,()=>Io(a.id),a.o,[a.al,...a.e,...a.b.flatMap(o=>o.slice(1).flat(3))].join(" "));for(let o of a.b)o[0]==="c"&&vr[o[1]]&&e(vr[o[1]].t)!==e(a.t)&&r(vr[o[1]].t,`Calcul \xB7 ${a.t}`,()=>Io(a.id,o[1]),"calc")}for(let a of Ah())r(a.t,`Neuro \xB7 ${a.g}`,()=>Ao(a.id),"neuro",[a.al,...a.e||[]].join(" "));for(let[a,o]of To)r(o,"Neuro \xB7 Tableau",()=>ea(null,{ntb:a}),"neuro");return s})();let t=e(n).split(/\s+/).filter(Boolean);if(!t.length)return[];let i=new Set;return Of.flatMap(s=>{let r=" "+s.p,a=t.every(o=>r.includes(o));return!a&&!t.every(o=>r.includes(o)||(" "+s.x).includes(" "+o))?[]:[{...s,n:a?r.startsWith(" "+t[0])?0:r.includes(" "+t[0])?1:2:5,fort:a&&r.includes(" "+t[0])}]}).sort((s,r)=>s.n-r.n||s.t.length-r.t.length).filter(s=>!i.has(s.t)&&i.add(s.t))}var Uo=()=>`<button type="button" class="cherO" data-cho="1">${_e("loupe")}<span>Chercher un cours, un calcul, une maladie</span></button>`,sy=()=>({page:Fh,liste:Si});var Vf={x:[0,1,2],y:[1,0,2],z:[2,0,1]},Fo={x:[-.36,.36],y:[-.15,.155],z:[.002,1.72]},ry={fas:{trait:[226,220,200],fil:1.1},mus:{fond:1,trait:[104,34,30],fil:1},lig:{fond:[214,219,212],trait:[150,158,150],fil:.8},vis:{fond:1,trait:[96,50,44],fil:1},coe:{fond:[160,58,52],trait:[84,24,22],fil:1},enc:{fond:1,trait:[150,116,104],fil:.7},os:{fond:[226,203,164],trait:[250,244,226],fil:3.2,bord:[128,104,72]},vei:{fond:[70,104,172],trait:[28,46,92],fil:.9},art:{fond:[206,48,40],trait:[104,14,12],fil:.9},ner:{fond:[240,200,70],trait:[130,96,16],fil:.9},lym:{fond:[120,164,92],trait:[60,90,44],fil:.7}},Hh=["fas","mus","vis","coe","enc","lig","os","vei","art","ner","lym"],zf={"Mammary gland":[[226,164,150],[206,138,126],.8],Spleen:[[122,58,78],[70,30,44],1],Thymus:[[214,176,156],[150,110,94],.8]},ay=/jejun|ileum|bronch|trachea|ureter/i,oy=n=>{for(let e=0;e<2;e++){let t=[];n.forEach((i,s)=>{let r=n[(s+1)%n.length];t.push([i[0]*.75+r[0]*.25,i[1]*.75+r[1]*.25],[i[0]*.25+r[0]*.75,i[1]*.25+r[1]*.75])}),n=t}return n},cy=/colon|rectum|duoden|jejun|ileum|stomach|bladder|uterus|vagina|sophag|appendix/i,ly=/trachea|bronch|pharynx|nasal cavity/i,Bh=/^(Left|Right) (atrium|ventricle)$/,ti=n=>`rgb(${n[0]|0},${n[1]|0},${n[2]|0})`;function No(n,e,t,i,s){let[r,a,o]=Vf[i],c=n.paquets[e];if(!c)return[];let[l,u]=n.positions(e),h=n.base.lo,d=n.base.sc,p=(s-h[r])/d+.137,g=c.J,v=new Map,m=[],f=(C,y)=>{let T=C*u,x=y*u;if(l[T]>l[x]||l[T]===l[x]&&(l[T+1]>l[x+1]||l[T+1]===l[x+1]&&l[T+2]>l[x+2])){let A=T;T=x,x=A}let _=(p-l[T+r])/(l[x+r]-l[T+r]);return[l[T+a]+(l[x+a]-l[T+a])*_,l[T+o]+(l[x+o]-l[T+o])*_]},w=C=>Math.round(C[0]*64)*8388608+Math.round(C[1]*64);for(let[C,y]of t)for(let T=C;T<C+y;T+=3){let x=g[T],_=g[T+1],A=g[T+2],O=l[x*u+r]>p,L=l[_*u+r]>p,q=l[A*u+r]>p;if(O===L&&L===q)continue;let $,H;O!==L&&L!==q?($=f(x,_),H=f(_,A),L&&([$,H]=[H,$])):L!==q?($=f(_,A),H=f(A,x),q&&([$,H]=[H,$])):($=f(A,x),H=f(x,_),O&&([$,H]=[H,$]));let Y=w($),B=w(H);if(Y===B)continue;let z=v.get(Y);z?z.push([H,B,$]):v.set(Y,[[H,B,$]])}for(;v.size;){let C=v.keys().next().value,y=[],T=C,x=v.get(T);for(;x;){let[_,A,O]=x.pop();if(x.length||v.delete(T),y.length||y.push(O),y.push(_),T=A,T===C)break;x=v.get(T)}T===C&&y.pop(),m.push({p:y.map(_=>[_[0]*d+h[a],_[1]*d+h[o]]),ouvert:T!==C})}let M=m.filter(C=>C.ouvert),b=m.filter(C=>!C.ouvert),I=(C,y)=>{let T=C.p[C.p.length-1],x=y.p[0];return Math.hypot(T[0]-x[0],T[1]-x[1])};for(;M.length;){let C=0,y=0,T=1e9,x=M.length;if(x<160)for(let O=0;O<x;O++)for(let L=0;L<x;L++){let q=I(M[O],M[L]);q<T&&(T=q,C=O,y=L)}else T=I(M[0],M[0]);let _=M[C],A=M[y];if(C===y){_.ecart=T,_.ouvert=!(T<.012||e!=="peau"&&T<.7*Gf(_.p)),T>.004&&(_.p[0]=[..._.p[0].slice(0,2),1]),b.push(_),M.splice(C,1);continue}if(T>(e==="peau"?.006:.06)){M.forEach(O=>{O.ouvert=!0,b.push(O)});break}T>.004?A.p[0]=[...A.p[0].slice(0,2),1]:T<1e-6&&A.p.shift(),_.p=_.p.concat(A.p),M.splice(y,1)}return b.filter(C=>C.p.length>2).map(C=>({p:C.p,ferme:!C.ouvert}))}var Gf=n=>{let e=0;for(let t=1;t<n.length;t++)e+=Math.hypot(n[t][0]-n[t-1][0],n[t][1]-n[t-1][1]);return e},ys=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return e/2};function Oo(n,e,t,i,s,{L:r=1024,filtre:a=()=>!0,fond:o=null,ancres:c=!1,syst:l=Hh}={}){let[u,h,d,p]=s,g=r/(h-u),v=Math.round(r),m=Math.round((p-d)*g);(e.width!==v||e.height!==m)&&(e.width=v,e.height=m);let f=e.getContext("2d",{willReadFrequently:!1});f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,v,m),o&&(f.fillStyle=o,f.fillRect(0,0,v,m));let w=A=>(A-u)*g,M=A=>(p-A)*g,b=n.S,I=Vf[t][0],C=Math.max(.7,Math.min(2.4,g/1900))*(r/1024),y=[],T=(A,O)=>{let L=new Path2D;for(let q of A)O&&!q.ferme||(q.p.forEach(($,H)=>H&&(O||!$[2])?L.lineTo(w($[0]),M($[1])):L.moveTo(w($[0]),M($[1]))),q.ferme&&(O||!q.p[0][2])&&L.closePath());return L};f.lineJoin="round";let x=n.paquets.peau,_=null;if(x){let A=x.plages.filter(([L])=>b[L].sx===n.sexe).map(([,L,q])=>[L,q]),O=No(n,"peau",A,t,i).filter(L=>Gf(L.p)>.015);O.length&&(_=T(O),f.fillStyle="rgb(240,216,150)",f.fill(_,"nonzero"),f.save(),f.clip(_,"nonzero"),f.strokeStyle="rgb(214,160,132)",f.lineWidth=5.5*C,f.stroke(_),f.restore(),f.strokeStyle="rgb(120,74,58)",f.lineWidth=1.1*C,f.stroke(_))}for(let A of l.includes("vis")?["sein",...l]:l){let O=A==="sein",L=O?"vis":A,q=n.paquets[L],$=ry[L];if(!q)continue;let H=[];for(let[Y,B,z]of q.plages){let Z=b[Y];if(L==="vis"&&Z.k==="Mammary gland"!==O||Z.sx&&Z.sx!==n.sexe||Z.nul||!a(Z,Y))continue;let he=n.centre(Y),te=n.rayon(Y);if(Math.abs(he[I]-i)>te+.003)continue;let re=No(n,L,[[B,z]],t,i);if(!re.length)continue;if(/art|vei|ner|lym/.test(L)||ay.test(Z.k))for(let X of re)X.ferme&&X.p.length<26&&(X.p=oy(X.p));let V=0;for(let X of re)X.ferme&&(V+=ys(X.p));Bh.test(Z.k)&&(V=1),H.push({i:Y,l:re,A:Math.abs(V)})}if(H.sort((Y,B)=>B.A-Y.A),O){let Y=zf["Mammary gland"],B=H.flatMap(he=>he.l),z=T(B),Z=T(B.map(he=>({p:he.p.map(te=>[te[0],te[1]]),ferme:!0})),!0);if(f.lineCap="round",f.strokeStyle=ti(Y[1]),f.lineWidth=.0064*g,f.stroke(z),f.strokeStyle=f.fillStyle=ti(Y[0]),f.lineWidth=.0054*g,f.stroke(z),f.fill(Z,"nonzero"),c)for(let he of H){let te=[...he.l].sort((X,ae)=>Math.abs(ys(ae.p))-Math.abs(ys(X.p)))[0],re=te&&Hf(te.p),V=T(he.l.map(X=>({p:X.p.map(ae=>[ae[0],ae[1]]),ferme:!0})),!0);re&&y.push({i:he.i,sys:L,A:Math.max(he.A,4e-4),u:re[0],v:re[1],x:w(re[0])/v,y:M(re[1])/m,q:V})}continue}if(L==="coe")for(let[Y,B]of[["R",[128,146,200]],["L",[222,104,92]]]){let z=Bf(H.filter(Z=>Bh.test(b[Z.i].k)&&b[Z.i].k[0]===Y).flatMap(Z=>Z.l.flatMap(he=>he.p)));z.length>5&&(f.fillStyle=ti(B),f.fill(T([{p:z,ferme:!0}],!0)))}if(L==="enc"){let Y=Bf(H.filter(B=>B.i!=null&&/cerebr|cerebel|gyrus|lobul|pons|medulla|thalam|cort/i.test(b[B.i].k)&&!/spinal|artery|vein/i.test(b[B.i].k)).flatMap(B=>B.l.flatMap(z=>z.p)));Y.length>6&&(f.fillStyle="rgb(214,228,235)",f.fill(T([{p:Y,ferme:!0}],!0)))}for(let Y of H){let B=T(Y.l),z=T(Y.l,!0),Z=zf[b[Y.i].k],he=Z?Z[0]:$.fond===1?n.coul[Y.i]:$.fond,te=b[Y.i].k,re=Bh.test(te)?te[0]==="L"?[222,104,92]:[128,146,200]:L!=="vis"?null:ly.test(te)?[236,239,241]:cy.test(te)?[247,229,218]:null,V=t==="y"?-1:1;if(re){f.fillStyle=ti(re);for(let X of Y.l){let ae=hy(X.p);ae&&f.fill(T([{p:ae,ferme:!0}],!0))}}if(he&&(f.fillStyle=ti(L==="mus"?he.map((X,ae)=>X*[1.02,.98,.98][ae]):he),f.fill(z,"nonzero")),re){let X=Y.l.filter(ae=>ae.ferme&&ys(ae.p)*V<0);X.length&&(X.length<Y.l.length&&(f.fillStyle=ti(he),f.fill(T(Y.l.filter(ae=>ae.ferme&&!X.includes(ae)),!0))),f.fillStyle=ti(re),f.fill(T(X,!0)))}if($.bord?(f.save(),f.clip(z,"nonzero"),f.strokeStyle=ti($.trait),f.lineWidth=$.fil*2*C,f.stroke(B),f.restore(),f.strokeStyle=ti($.bord),f.lineWidth=.9*C,f.stroke(B)):(f.strokeStyle=ti(Z?Z[1]:$.trait),f.lineWidth=(Z?Z[2]:$.fil)*C,f.stroke(B)),c&&he){let X=Y.l.filter(ae=>ae.ferme).sort((ae,ue)=>Math.abs(ys(ue.p))-Math.abs(ys(ae.p)))[0];if(X){let ae=Hf(X.p);ae&&y.push({i:Y.i,sys:L,A:Y.A,u:ae[0],v:ae[1],x:w(ae[0])/v,y:M(ae[1])/m,q:z})}}}}return{pts:y,W:v,H:m,vide:!_}}function hy(n){let e=n.length;if(e<8)return null;let t=Math.abs(ys(n)),i=[0];for(let o=1;o<e;o++)i.push(i[o-1]+(n[o-1][0]*n[o][1]-n[o][0]*n[o-1][1])/2);let s=0,r=0,a=0;for(let o=0;o<e;o++)for(let c=o+3;c<e;c++){let l=Math.abs(i[c]-i[o]+(n[c][0]*n[o][1]-n[o][0]*n[c][1])/2);l>s&&(s=l,r=o,a=c)}return s>1.8*t?n.slice(r,a+1):null}function Bf(n){n=n.map(t=>[t[0],t[1]]).sort((t,i)=>t[0]-i[0]||t[1]-i[1]);let e=t=>{let i=[];for(let s of t){for(;i.length>1&&(i[i.length-1][0]-i[i.length-2][0])*(s[1]-i[i.length-2][1])-(i[i.length-1][1]-i[i.length-2][1])*(s[0]-i[i.length-2][0])<=0;)i.pop();i.push(s)}return i.pop(),i};return n.length<3?[]:[...e(n),...e(n.reverse())]}function Hf(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let u of n)e=Math.min(e,u[0]),t=Math.max(t,u[0]),i=Math.min(i,u[1]),s=Math.max(s,u[1]);let r=null,a=-1,o=9,c=Math.max(1,n.length/60|0),l=(u,h)=>{let d=!1;for(let p=0,g=n.length-1;p<n.length;g=p++)n[p][1]>h!=n[g][1]>h&&u<(n[g][0]-n[p][0])*(h-n[p][1])/(n[g][1]-n[p][1])+n[p][0]&&(d=!d);return d};for(let u=1;u<o;u++)for(let h=1;h<o;h++){let d=e+(t-e)*u/o,p=i+(s-i)*h/o;if(!l(d,p))continue;let g=1e9;for(let v=0;v<n.length;v+=c)g=Math.min(g,(n[v][0]-d)**2+(n[v][1]-p)**2);g>a&&(a=g,r=[d,p])}return r}var $f=(n,e,t,i)=>{let s=n.getContext("2d");for(let r=e.length-1;r>=0;r--)if(s.isPointInPath(e[r].q,t,i,"nonzero"))return e[r];return null};var yr=!1,na=["epaule","bras","avantbras","main","cuisse","jambe","pied"],uy=[["epaule","\xC9paule"],["bras","Bras"],["avantbras","Avant-bras"],["main","Main"],["cuisse","Cuisse"],["jambe","Jambe"],["pied","Pied"]],Kf={epaule:[["Acromion",.86],["T\xEAte hum\xE9rale",.68],["Col chirurgical",.5],["Aisselle",.3]],bras:[["Tiers sup\xE9rieur",.72],["Mi-bras",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du coude",.12]],avantbras:[["Sous le coude",.88],["Tiers sup\xE9rieur",.7],["Mi-avant-bras",.5],["Tiers inf\xE9rieur",.3],["Poignet",.08]],main:[["Carpe",.86],["Base des m\xE9tacarpiens",.72],["M\xE9tacarpiens",.58],["T\xEAtes m\xE9tacarpiennes",.44],["Phalanges proximales",.3],["Doigts",.14]],cuisse:[["Petit trochanter",.88],["Tiers sup\xE9rieur",.72],["Mi-cuisse",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du genou",.1]],jambe:[["Tub\xE9rosit\xE9 tibiale",.88],["Tiers sup\xE9rieur",.72],["Mi-jambe",.5],["Tiers inf\xE9rieur",.3],["Au-dessus des mall\xE9oles",.1]],pied:[["Mall\xE9oles",.9],["Talus",.72],["Calcan\xE9us",.5],["Mi-pied",.3]]},dy={y:[["Avant",-.55],["Milieu",0],["Arri\xE8re",.55]],x:[["Dedans",-.45],["Milieu",0],["Dehors",.45]]},$h=[["mus","Muscles",["mus","os","lig"]],["musP","Muscles profonds",["mus","os","lig"]],["os","Os",["os"]],["lig","Ligaments",["os","lig"]],["ins","Insertions",["os","ins"]],["ner","Nerfs",["os","ner"]],["vas","Vaisseaux",["os","art","vei","coe"]],["vis","Organes",["os","vis","coe"]],["pp","Plancher pelvien",["mus","os","lig"]]],fy=new Set(["Pubococcygeus muscle","Pubo-analis muscle","Iliococcygeus muscle","Coccygeus muscle","External anal sphincter","Obturator internus","Piriformis muscle","Sacrospinous ligament","Sacrotuberous ligament","Tendinous arch of levator ani","Obturator membrane","Pubic symphysis","Sacrococcygeal symphysis"]),Jf={av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]]},py=(n,e)=>e==="pp"?[["ha","Dessus"],["ba","Dessous"],["la","Profil"],["ar","Arri\xE8re"]]:n==="main"?[["av","Palmaire"],["ar","Dorsale"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:n==="pied"?[["ha","Dorsale"],["ba","Plantaire"],["la","Lat\xE9rale"],["me","M\xE9diale"],["ar","Arri\xE8re"]]:na.includes(n)?[["av","Avant"],["ar","Arri\xE8re"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:[["av","Avant"],["ar","Arri\xE8re"],["la","Profil"]],Ze={z:4,su:"mus",v:"av",muet:!1},_r=null,Le=null,Wt=null,ia=()=>en[Ze.z][1][0];async function bs(){Wt="accueil",yr=!1,await yo,_r||=await xn("tableaux.json"),P.region&&(Ze.z=P.region);let n=ia(),e=_r.filter(i=>i.z.includes(n)),t=_r.filter(i=>i.z.includes("tout"));_t("grand",`<div class="tete"><div><h2>Planches et tableaux</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les planches">${_e("x")}</button></div><div class="corps">
   <div class="puces">${en.slice(1).map((i,s)=>`<button data-z="${s+1}" class="${Ze.z===s+1?"on":""}">${i[0]}</button>`).join("")}</div>
   ${_h()}<h3>Planches par r\xE9gion</h3><div class="puces">${my(n).map(([i,s])=>`<button class="plein" data-su="${i}">${s}</button>`).join("")}</div>
   <h3>Coupes</h3><div class="puces"><button class="plein" data-cp="z">Coupe axiale</button><button class="plein" data-cp="y">Coupe frontale</button><button class="plein" data-cp="x">Coupe sagittale</button></div>
   <h3>Coupes des membres</h3><div class="puces">${uy.map(([i,s])=>`<button class="plein" data-cpm="${i}">${s}</button>`).join("")}</div>
   <h3>Tableaux : ${en[Ze.z][0].toLowerCase()}</h3><div class="modes"><button class="mode" data-tm="mus"><div><b>Muscles</b><small>Origine, terminaison, innervation, action</small></div>${_e("suiv")}</button>${e.map(i=>Wf(i)).join("")}</div>
   <h3>Tableaux g\xE9n\xE9raux</h3><div class="modes"><button class="mode" data-tm="ner"><div><b>Nerfs p\xE9riph\xE9riques</b><small>Racines, territoires, atteintes</small></div>${_e("suiv")}</button>${t.map(i=>Wf(i)).join("")}</div></div>`,.86)}var Wf=n=>`<button class="mode" data-tb="${n.id}"><div><b>${oe(n.t)}</b><small>${oe(n.h.slice(1).join(", "))}</small></div>${_e("suiv")}</button>`,my=n=>$h.filter(([e])=>(e!=="vis"||["tronc","bassin","cou","tete"].includes(n))&&(e!=="pp"||n==="bassin")),aa=n=>1<<Hi[n];function Ms(n,e){if(Ze.su==="pp"&&Wt==="planche")return{c:[0,.025,ee.sexe==="f"?.855:.865],dl:e==="la"?.1:.095,dh:e==="ha"||e==="ba"?.085:.075};let t=aa(n),i=na.includes(n),s=[9,9,9],r=[-9,-9,-9],a=G.filter(h=>h.s==="os"&&h.r===t&&(!i||h.d!=="l"));a.length<2&&(a=G.filter(h=>h.s==="os"&&h.r&t&&(!i||h.d!=="l")));for(let h of a){let d=ee.centre(h.i),p=ee.rayon(h.i),g=[0,1,2].map(v=>a.length<4&&v<2?.055:p*.62);a.length<4&&(g[2]=p*.98);for(let v=0;v<3;v++)s[v]=Math.min(s[v],d[v]-g[v]),r[v]=Math.max(r[v],d[v]+g[v])}let o=s.map((h,d)=>(h+r[d])/2),c=s.map((h,d)=>(r[d]-h)/2),l=e==="la"||e==="me"?c[1]:c[0],u=e==="ha"||e==="ba"?c[1]:c[2];return{c:o,dl:l*1.12+.012,dh:u*1.06+.008}}function gy(n,e){let t=aa(n),i=na.includes(n),s=new Uint8Array(G.length),r=$h.find(a=>a[0]===e)[2];return G.forEach((a,o)=>{if(e==="pp"){(a.s==="os"&&/Hip bone|Sacrum|Coccyx|Vertebra L5/.test(a.k)||fy.has(a.k))&&!a.nul&&!(a.sx&&a.sx!==ee.sexe)&&(s[o]=2);return}!r.includes(a.s)||!(a.r&t)||a.sx&&a.sx!==ee.sexe||a.nul||i&&a.d==="l"||e==="musP"&&a.s==="mus"&&a.sup||(s[o]=2)}),s}async function sa(){Wt="planche";let n=ia(),e=py(n,Ze.su);e.some(d=>d[0]===Ze.v)||(Ze.v=e[0][0]);let t=$h.find(d=>d[0]===Ze.su);if(_t("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${_e("retour")}</button><div><h2>${en[Ze.z][0]} : ${t[1].toLowerCase()}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${_e("x")}</button></div>
   <div class="rang"><div class="seg">${e.map(([d,p])=>`<button data-v="${d}" class="${Ze.v===d?"on":""}">${p}</button>`).join("")}</div></div>
   <div class="corps deux"><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muet">${Ze.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn" data-p="tt">Tableau</button><button class="btn pr" data-p="3d">Voir en 3D</button></div>`,.9),await zt(t[2]),await new Promise(d=>setTimeout(d,30)),Wt!=="planche")return;let i=Ms(n,Ze.v),s=innerWidth<700?900:1200,r=Math.round(s*Math.min(1.45,Math.max(.8,i.dh/i.dl))),a;ee.pause=!0;try{a=ee.planche({etat:gy(n,Ze.su),dir:Jf[Ze.v][1],centre:i.c,demiL:i.dl,demiH:i.dh,w:s,h:r})}finally{ee.pause=!1}let o=document.createElement("canvas");o.width=s,o.height=r,o.getContext("2d").putImageData(a.im,0,0);let c={pp:["mus","lig"],mus:["mus"],musP:["mus"],os:["os"],lig:["lig"],ins:["ins"],ner:["ner"],vas:["art","vei","coe"],vis:["vis","coe"]}[Ze.su],l={ner:4e-5,vas:4e-5,ins:2e-4,lig:2e-4}[Ze.su]||5e-4,u=a.pts.filter(d=>c.includes(G[d.i].s)&&d.a>l&&d.x>.02&&d.x<.98&&d.y>.02&&d.y<.98&&(Ze.su!=="ins"||G[d.i].mu.length)),h=new Set;u=u.sort((d,p)=>qf(p)-qf(d)).filter(d=>{let p=Qf(d.i);return h.has(p)?!1:(h.add(p),!0)}).slice(0,24),ep(o,u,s,r)}var Mi=(n="muscle")=>{Wt=n,yr=n==="neuro"},Zf=[["neuro","neuro","Neuro","Cerveau, voies nerveuses, maladies et examen",()=>mr()],...Oh];function Bo(){Wt="outils",yr=!1,_t("grand",`<div class="tete"><div><h2>Outils</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les outils">${_e("x")}</button></div><div class="corps">${Uo()}<div class="modes">${Zf.map(([n,e,t,i])=>`<button class="mode outil" data-outil="${n}"><span class="pic">${_e(e)}</span><div><b>${t}</b><small>${i}</small></div>${_e("suiv")}</button>`).join("")}</div></div>`,.86)}var Rh=async n=>{_r||=await xn("tableaux.json");let e=_r.find(t=>t.id===n);e&&(zo(e.t,e.h,e.l,e.n),yr=!0)},qf=n=>Math.sqrt(n.a)*(Wn.get(G[n.i].k+"|"+G[n.i].s)?1.7:1),Qf=n=>{let e=G[n];return e.s==="ins"?`${G[e.mu[0]].f}${e.mu.length>1&&Wn.get(G[e.mu[0]].k+"|mus"),""} (${e.ty==="o"?"origine":"terminaison"})`:e.f};function lr(n,e,t,i){let s=n.map(r=>({...r,X:(r.px??r.x)*e,Y:(r.py??r.y)*t,bx:r.x*e,by:r.y*t}));for(let r=0;r<160;r++){let a=!1;for(let o=0;o<s.length;o++){for(let c=o+1;c<s.length;c++){let l=s[c].X-s[o].X,u=s[c].Y-s[o].Y,h=Math.hypot(l,u);if(h<.5&&(l=1,u=.3,h=1.044),h<i*2.25){let d=(i*2.25-h)/h/2;s[o].X-=l*d,s[o].Y-=u*d,s[c].X+=l*d,s[c].Y+=u*d,a=!0}}s[o].X=Math.max(i+2,Math.min(e-i-2,s[o].X)),s[o].Y=Math.max(i+2,Math.min(t-i-2,s[o].Y))}if(!a)break}return s.sort((r,a)=>Math.round(r.Y/(i*3))-Math.round(a.Y/(i*3))||r.X-a.X)}function vy(n,e,t,i){let s=n.map(o=>({...o,bx:o.x*e,by:o.y*t})).sort((o,c)=>o.bx-c.bx),r=Math.ceil(s.length/2),a=(o,c)=>{o.sort((u,h)=>u.by-h.by);let l=Math.min(i*2.5,(t-i*2.4)/Math.max(1,o.length-1));o.forEach((u,h)=>{u.X=c,u.Y=Math.max(u.by,h?o[h-1].Y+l:i*1.2)});for(let u=o.length-1;u>=0;u--)o[u].Y=Math.min(o[u].Y,u===o.length-1?t-i*1.2:o[u+1].Y-l);return o};return[...a(s.slice(0,r),i*1.5),...a(s.slice(r),e-i*1.5)]}var hr=7.6,ur=n=>`style="transform-origin:${n.X.toFixed(1)}px ${n.Y.toFixed(1)}px"`;function ep(n,e,t,i,s){let r=W("#toile").clientWidth||360,a=hr*t/Math.min(r,640),o=s?vy(e,t,i,a):lr(e,t,i,a),c=W("#toile");c.innerHTML="";let l=document.createElement("div");l.className="zoomable",l.append(n),l.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}" style="stroke-width:0">${o.map((h,d)=>`<g data-n="${d}">${Math.hypot(h.X-h.bx,h.Y-h.by)>a*.8?`<path d="M${h.X} ${h.Y}L${h.bx} ${h.by}" stroke="#17262b" stroke-width="${a*.13}"/><circle cx="${h.bx}" cy="${h.by}" r="${a*.24}" fill="#17262b" stroke="#fff" stroke-width="${a*.08}"/>`:""}<g class="pin" ${ur(h)}><circle class="tch" cx="${h.X}" cy="${h.Y}" r="${a*1.6}"/><circle class="pn" cx="${h.X}" cy="${h.Y}" r="${a}" stroke-width="${a*.14}"/><text x="${h.X}" y="${h.Y}" font-size="${a*1.15}" dy=".36em">${d+1}</text></g></g>`).join("")}</svg>`),c.append(l),dr(c,l),W("#leg").innerHTML=`<ol class="legende ${Ze.muet?"muette":""}">${o.map((h,d)=>`<li><button data-n="${d}" data-i="${h.i}"><b>${d+1}</b><span>${oe(Qf(h.i))}</span></button></li>`).join("")}</ol>${e.length?"":'<p class="gd">Aucune structure visible pour ce choix. Change de vue ou de sujet.</p>'}`;let u=h=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(p=>p.classList.remove("on")),W(`#toile g[data-n="${h}"]`)?.classList.add("on");let d=W(`#leg button[data-n="${h}"]`);d?.classList.add("on","vu"),d?.scrollIntoView({block:"nearest"})};W("#leg").onclick=h=>{let d=h.target.closest("button[data-n]");d&&u(d.dataset.n)},l.querySelector("svg").onclick=h=>{let d=h.target.closest("g[data-n]");d?u(d.dataset.n):s?.(h,l)}}var Vh=5;function dr(n,e){n._fin?.abort();let t=n._fin=new AbortController,i={signal:t.signal},s={signal:t.signal,passive:!1},r=1,a=0,o=0,c=null,l=0,u=null,h=0,d=document.createElement("button");d.className="reduire",d.type="button",d.textContent="Revenir",d.hidden=!0,n.querySelector(".reduire")?.remove(),n.append(d);let p=()=>{l=0,r=Math.max(1,Math.min(Vh,r));let y=n.clientWidth,T=e.offsetHeight;a=Math.min(0,Math.max(y-y*r,a)),o=Math.min(0,Math.max(T-T*r,o)),e.style.transform=r>1.001?`translate3d(${a.toFixed(1)}px,${o.toFixed(1)}px,0) scale(${r.toFixed(4)})`:""},g=()=>{l||=requestAnimationFrame(p)},v=()=>{c=null,l&&(cancelAnimationFrame(l),p()),r<1.03&&(r=1,a=o=0,p()),e.classList.remove("geste"),e.style.setProperty("--iz",(r**-.75).toFixed(3)),n.style.touchAction=r>1?"none":"pan-y",d.hidden=r===1},m=y=>{let T=n.getBoundingClientRect();return[y.clientX-T.left,y.clientY-T.top]},f=(y,T,x)=>{x=Math.max(1,Math.min(Vh,x)),a=y-(y-a)*x/r,o=T-(T-o)*x/r,r=x,g()},w=y=>{if(e.classList.add("geste"),y.length>1){let[T,x]=y;c={n:2,d:Math.max(20,Math.hypot(T[0]-x[0],T[1]-x[1])),k:r,u:((T[0]+x[0])/2-a)/r,v:((T[1]+x[1])/2-o)/r}}else c={n:1,x:a-y[0][0],y:o-y[0][1]}},M=y=>{if(y.length>1){if(c?.n!==2)return w(y);let[T,x]=y;r=Math.max(1,Math.min(Vh,c.k*Math.hypot(T[0]-x[0],T[1]-x[1])/c.d)),a=(T[0]+x[0])/2-c.u*r,o=(T[1]+x[1])/2-c.v*r}else{if(c?.n!==1)return w(y);a=c.x+y[0][0],o=c.y+y[0][1]}h=1,g()},b=y=>[...y.touches].slice(0,2).map(m);n.addEventListener("touchstart",y=>{let T=b(y);T.length===1&&(h=0),(T.length>1||r>1)&&(T.length>1&&y.cancelable&&y.preventDefault(),w(T))},s),n.addEventListener("touchmove",y=>{let T=b(y);if(T.length<2&&r===1){h=1;return}y.cancelable&&y.preventDefault(),M(T)},s);let I=y=>{if(y.touches.length){c&&w(b(y));return}let T=y.changedTouches[0],x=performance.now();if(c&&v(),!h&&T&&y.type==="touchend"){let _=m(T);u&&x-u.t<320&&Math.hypot(_[0]-u.q[0],_[1]-u.q[1])<30?(u=null,y.cancelable&&y.preventDefault(),r>1.05?r=1:f(..._,2.6),v()):u={t:x,q:_}}else u=null};n.addEventListener("touchend",I,s),n.addEventListener("touchcancel",I,s);let C;n.addEventListener("wheel",y=>{y.preventDefault(),f(...m(y),r*Math.exp(-y.deltaY*(y.ctrlKey?.01:.0016))),clearTimeout(C),C=setTimeout(v,140)},s),n.addEventListener("mousedown",y=>{h=0,r>1&&!y.target.closest(".reduire")&&(w([m(y)]),y.preventDefault())},i),addEventListener("mousemove",y=>{c&&y.buttons?M([m(y)]):c&&!y.buttons&&v()},i),addEventListener("mouseup",()=>{c&&v()},i),n.addEventListener("dblclick",y=>{y.target.closest(".reduire")||(r>1.05?r=1:f(...m(y),2.6),v())},i),n.addEventListener("click",y=>{y.target===d?(r=1,v()):h&&(y.stopPropagation(),y.preventDefault(),h=0)},{signal:t.signal,capture:!0})}var tp={z:["Axiale","Vue de dessous, droite du sujet \xE0 gauche de l\u2019image"],y:["Frontale","Vue de face, droite du sujet \xE0 gauche de l\u2019image"],x:["Sagittale","Vue du c\xF4t\xE9 gauche, avant du sujet \xE0 gauche de l\u2019image"]},by={z:[["Cerveau",.957],["Bouche",.893],["Cou",.845],["\xC9paules",.8],["C\u0153ur",.735],["Foie",.675],["Reins",.635],["Bassin",.56],["Hanches",.515],["Mi-cuisse",.4],["Genoux",.275],["Mi-jambe",.19],["Chevilles",.055]],y:[["Visage",.24],["C\u0153ur",.36],["Milieu",.52],["Rachis",.66],["Dos",.78]],x:[["Main droite",.06],["Bras droit",.17],["Jambe droite",.33],["M\xE9dian",.5065],["Jambe gauche",.67]]},Gh,ko;async function ra(n,e){if(Le||={axe:"z",k:{z:1.262,y:.01,x:0},muet:!1},n&&(Le.axe=n),e!=null){let t=Ms(e,"av");Le.k={z:t.c[2],y:t.c[1],x:t.c[0]},["tete","cou","tronc","bassin"].includes(e)&&(Le.k.x=0),Le.z=e}else n==null&&(Le.z=null);Wt="coupe",Le.actif=!0,P.sel.length&&$t([],{montrer:!1}),_t("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${_e("retour")}</button><div><h2>Coupe</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la coupe">${_e("x")}</button></div>
   <div class="rang"><div class="seg">${Object.entries(tp).map(([t,i])=>`<button data-axe="${t}" class="${Le.axe===t?"on":""}">${i[0]}</button>`).join("")}</div></div>
   <div class="rang glisse"><button class="rond" data-pas="-1" aria-label="Coupe pr\xE9c\xE9dente">${_e("moins")}</button><input type="range" id="kC" min="0" max="1" step=".001" aria-label="Position de la coupe"><button class="rond" data-pas="1" aria-label="Coupe suivante">${_e("plus")}</button></div>
   <div class="rang" id="niv"></div><div class="corps deux"><div class="toile" id="toile"></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muetC">${Ze.muet?"Montrer les noms":"Cacher les noms"}</button></div>`,.7),P.force=t=>t.s==="peau"?null:0,Le.av||={...P.couches},Object.keys(P.couches).forEach(t=>P.couches[t]=t==="peau"?2:0),je(),await zt(["peau",...Hh.map(t=>t==="mus"?"musS":t)]).catch(()=>{}),Wt==="coupe"&&(je(),W("#kC").oninput=t=>{let[i,s]=Fo[Le.axe];Le.k[Le.axe]=i+(s-i)*t.target.value,$n(!0)},W("#kC").onchange=()=>$n(!1),np())}function xy(n){let e=Le.z,t=Ms(e,"av"),i={x:0,y:1,z:2}[n];if(n==="z")return Kf[e].map(([a,o])=>[a,t.c[2]-t.dh+2*t.dh*o]);let s=n==="y"?Ms(e,"la").dl:t.dl,r=n==="x"&&t.c[0]<0?-1:1;return dy[n].map(([a,o])=>[a,t.c[i]+o*s*(n==="x"?-r:1)])}function np(){let n=Le.axe;document.querySelectorAll("[data-axe]").forEach(s=>s.classList.toggle("on",s.dataset.axe===n)),W("#niv").innerHTML=Le.z&&Kf[Le.z]?`<div class="puces defile">${xy(n).map(([s,r])=>`<button data-nivm="${r.toFixed(4)}">${s}</button>`).join("")}</div>`:`<div class="puces defile">${by[n].map(([s,r])=>`<button data-niv="${r}">${s}</button>`).join("")}</div>`;let e={z:[0,.95,1],y:[.45,.2,1],x:[1,.15,.45]}[n];$n(!1);let t=[0,0,.865],i=Le.z?Ms(Le.z,"av"):null;ee.aller(ee.monde(i?i.c:t),i?Math.max(i.dh,i.dl)*1.5:.92,e,i?void 0:.45)}function _y(){let n=Le.axe,e={x:[-.37,.37],y:[-.19,.2],z:[-.01,1.73]},[t,i]={z:["x","y"],y:["x","z"],x:["y","z"]}[n];if(!Le.z)return[...e[t],...e[i]];if(n==="z"&&na.includes(Le.z)){let h=Le.k.z,d=aa(Le.z),p=G.filter(v=>v.s==="os"&&v.r&d&&v.d!=="l"&&!v.nul&&!(v.sx&&v.sx!==ee.sexe)),g=p.filter(v=>Math.abs(ee.centre(v.i)[2]-h)<ee.rayon(v.i)*.9);if(g.length||(g=p.sort((v,m)=>Math.abs(ee.centre(v.i)[2]-h)-Math.abs(ee.centre(m.i)[2]-h)).slice(0,2)),g.length){let v=0,m=0;g.forEach(w=>{let M=ee.centre(w.i);v+=M[0],m+=M[1]}),v/=g.length,m/=g.length;let f={cuisse:.115,epaule:.13,pied:.1,jambe:.085,main:.075}[Le.z]||.08;return[v-f,v+f,m-f,m+f]}}let s=Ms(Le.z,"av"),r={x:s.dl,y:Ms(Le.z,"la").dl,z:s.dh},a={x:0,y:1,z:2},o=.03,c=h=>{let d=r[h]+o;return h!=="z"&&na.includes(Le.z)&&(d=Math.max(d,Le.z==="cuisse"?.1:.075)),[s.c[a[h]]-d,s.c[a[h]]+d]},l=c(t),u=c(i);return[...l,...u]}function jf(){let n=Le.axe,e=_y();if(!Le.z){let c=ee.paquets.peau,l=c?No(ee,"peau",c.plages.filter(([u])=>G[u].sx===ee.sexe).map(([,u,h])=>[u,h]),n,Le.k[n]).flatMap(u=>u.p):[];if(l.length>8){let[u,h,d,p]=[9,-9,9,-9];for(let[v,m]of l)u=Math.min(u,v),h=Math.max(h,v),d=Math.min(d,m),p=Math.max(p,m);let g=.006;e=[u-g,h+g,d-g,p+g]}}let t=e[1]-e[0],i=e[3]-e[2],s=Math.max(t/.76,i/1.9),r=Math.max(i*1.03,s*.6),a=(e[0]+e[1])/2,o=(e[2]+e[3])/2;return{D:e,F:[a-s/2,a+s/2,o-r/2,o+r/2]}}function $n(n){if(!Le?.actif)return;let e=Le.axe,t=Le.k[e],[i,s]=Fo[e];W("#kC").value=(t-i)/(s-i),ee.coupe(e,t),Gh||=document.createElement("canvas");let r={z:[-.37,.37,-.19,.2],y:[-.37,.37,0,1.73],x:[-.19,.2,0,1.73]}[e],a=()=>{if(n?ee.plan&&(ee.plan.visible=!1):(Oo(ee,Gh,e,t,r,{L:e==="z"?1400:e==="y"?900:480}),ee.poserCoupe(Gh,e,t,r)),n){let b=W("#toile");b.querySelector("canvas.viv")||(b.innerHTML='<div class="zoomable"><canvas class="viv"></canvas></div>');let{D:I,F:C}=jf(),y=b.querySelector("canvas"),T=Oo(ee,y,e,t,C,{L:520,fond:"#fff"});Xf(y.getContext("2d"),I,C,T.W,T.H),yy(b.querySelector("canvas"),e)}};if(n){$n.p||($n.p=!0,requestAnimationFrame(()=>{$n.p=!1,a()})),clearTimeout(ko),ko=setTimeout(()=>$n(!1),260);return}clearTimeout(ko),a();let{D:o,F:c}=jf(),l=document.createElement("canvas"),u=Math.min(2e3,Math.round(1600*Math.max(1,(c[1]-c[0])/(c[3]-c[2])))),h=Oo(ee,l,e,t,c,{L:e==="z"||Le.z?u:e==="y"?1200:640,fond:"#fff",ancres:!0});Xf(l.getContext("2d"),o,c,h.W,h.H);let d=b=>b.u>o[0]&&b.u<o[1]&&b.v>o[2]&&b.v<o[3],p=document.createElement("canvas");p.width=h.W,p.height=h.H;let g=p.getContext("2d"),v=e==="z";v&&(g.translate(0,h.H),g.scale(1,-1)),g.drawImage(l,0,0);let m=(o[1]-o[0])*(o[3]-o[2])*1.3,f=new Set,w={os:2.2,mus:1.6,vis:1.6,coe:1.4,enc:.9,art:3,vei:2.2,ner:3.4,lig:.8},M=h.pts.filter(b=>w[b.sys]&&G[b.i].f&&d(b)).map(b=>({...b,y:v?1-b.y:b.y,a:b.A/m,w:Math.sqrt(b.A/m)*w[b.sys]*(Wn.get(G[b.i].k+"|"+G[b.i].s)?1.6:1)})).sort((b,I)=>I.w-b.w).filter(b=>{let I=G[b.i].f+(Le.z,"");return f.has(I)?!1:(f.add(I),b.w>.012)}).slice(0,26);ep(p,M,h.W,h.H,(b,I)=>{let C=I.getBoundingClientRect(),y=(b.clientX-C.left)/C.width*h.W,T=(b.clientY-C.top)/C.height*h.H,x=$f(l,h.pts,y,v?h.H-T:T);x&&At(G[x.i].f+(G[x.i].d?G[x.i].d==="r"?" (droit)":" (gauche)":""))}),W("#leg").insertAdjacentHTML("afterbegin",`<p class="gd petit">${tp[e][1]}. Touche une partie pour son nom, \xE9carte deux doigts pour agrandir.</p>`)}var Xf=(n,e,t,i,s)=>{let r=i/(t[1]-t[0]),a=(e[0]-t[0])*r,o=(t[3]-e[3])*r,c=(e[1]-e[0])*r,l=(e[3]-e[2])*r;n.fillStyle="#fff",n.fillRect(0,0,a,s),n.fillRect(a+c,0,i,s),n.fillRect(0,0,i,o),n.fillRect(0,o+l,i,s)},yy=(n,e)=>{n.style.transform=e==="z"?"scaleY(-1)":""};function $i(){Le?.actif&&(Le.actif=!1,Wt=null,clearTimeout(ko),ee.coupe(null),P.force=null,Le.av&&(P.couches=Le.av,Le.av=null),je())}function Wh(){Wt==="coupe"?(P.force=n=>n.s==="peau"?null:0,$n(!1)):Wt==="planche"?sa():Wt==="muscle"?vs():Wt==="neuro"&&pr()}function zo(n,e,t,i,s){Wt="tableau",_t("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${_e("retour")}</button><div><h2>${oe(n)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${_e("x")}</button></div><p class="gd petit" style="padding:0 18px 8px">${i?oe(i)+" ":""}Touche un titre de colonne pour la cacher, puis chaque case pour v\xE9rifier.</p>
   <div class="corps tab"><table><thead><tr>${e.map((r,a)=>`<th scope="col">${a?`<button data-col="${a}">${oe(r)}${_e("oeil")}</button>`:oe(r)}</th>`).join("")}</tr></thead><tbody>${t.map(r=>`<tr>${r.map((a,o)=>o?`<td data-c="${o}"><span>${Tt(a)}</span></td>`:`<th scope="row">${oe(a)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`,.9)}function Yf(n){if(n==="ner")return zo("Nerfs p\xE9riph\xE9riques",["Nerf","Racines","Moteur","Sensitif","Atteinte"],Hn.filter(i=>i.s==="ner").map(i=>[i.t,i.r,i.mo,i.se,i.c]));let e=aa(ia()),t=Hn.filter(i=>i.s==="mus"&&G.some(s=>s.s==="mus"&&s.r&e&&i.k.includes(s.k)));zo(`Muscles : ${en[Ze.z][0].toLowerCase()}`,["Muscle","Origine","Terminaison","Innervation","Action"],t.map(i=>[i.t,i.o,i.i,i.n,i.a]),`${t.length} muscles.`)}W("#grand").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset,i=n.target.closest("td");if(i?.classList.contains("masque"))return i.classList.toggle("montre");if(e&&!zh(e,t)){if(t.outil)return Zf.find(s=>s[0]===t.outil)[4]();if(t.p==="outils")return Bo();if(Wt==="neuro"||yr&&!t.col){if(ea(e,t))return;if(t.p==="retour")return mr()}if(!((Wt==="muscle"||"pm"in t)&&Sh(e,t))){if(t.z)return Ze.z=+t.z,bs();if(t.su)return Ze.su=t.su,sa();if(t.v)return Ze.v=t.v,sa();if(t.cp)return ra(t.cp,ia());if(t.tm)return Yf(t.tm);if(t.tb){let s=_r.find(r=>r.id===t.tb);return zo(s.t,s.h,s.l,s.n)}if(t.axe)return Le.axe=t.axe,np();if(t.niv){let[s,r]=Fo[Le.axe];return Le.z=null,Le.k[Le.axe]=Le.axe==="z"?t.niv*(ee.sexe==="f"?1.667:1.71):s+(r-s)*t.niv,$n(!1)}if(t.nivm)return Le.k[Le.axe]=+t.nivm,$n(!1);if(t.cpm){let s=en.findIndex(r=>r[1]?.[0]===t.cpm);return s>0&&(Ze.z=s),ra("z",t.cpm)}if(t.pas)return Le.k[Le.axe]+=t.pas*.004,$n(!1);if(t.col){let s=e.classList.toggle("cache");document.querySelectorAll(`#grand td[data-c="${t.col}"]`).forEach(r=>{r.classList.toggle("masque",s),r.classList.remove("montre")});return}switch(t.p){case"ferme":return Wt=null,yr=!1,$i(),Ct("grand");case"retour":return $i(),bs();case"tt":return Yf("mus");case"muet":case"muetC":Ze.muet=!Ze.muet,e.textContent=Ze.muet?"Montrer les noms":"Cacher les noms",W("#leg ol")?.classList.toggle("muette",Ze.muet),document.querySelectorAll("#leg .vu").forEach(s=>s.classList.remove("vu"));return;case"3d":{Ct("grand");let s=ia(),r=Ze.su;return window.__KA.acte(),Object.keys(P.couches).forEach(o=>P.couches[o]=0),{pp:["musP","os","lig"],mus:["musS","musP","os","lig"],musP:["musP","os","lig"],os:["os"],lig:["os","lig"],ins:["os","ins"],ner:["os","ner"],vas:["os","art","vei","coe"],vis:["os","vis","coe"]}[r].forEach(o=>P.couches[o]=2),P.cote="",window.__KA.choisirRegion(Ze.z,!0,Jf[Ze.v][1]),zt(oa()).then(je)}}}}});function qh(n,e){let t=G[n];if(!e&&Mh(n))return;let i=en.findIndex((s,r)=>r&&t.r&aa(s[1][0]));Ze.z=i>0?i:1,Ze.su=t.s==="mus"?t.sup?"mus":"musP":{os:"os",lig:"lig",ner:"ner",art:"vas",vei:"vas",coe:"vas",vis:"vis"}[t.s]||"mus",sa()}var sp=matchMedia("(min-width:700px),(min-width:560px) and (max-height:480px)"),Er=()=>!sp.matches,qo=()=>innerWidth<1100,Jh=[["peau","Peau","#d6a488"],["fas","Fascias, gaines et bourses","#d9cdb6"],["musS","Muscles superficiels","#a9463b"],["musP","Muscles profonds","#8a352c"],["lig","Ligaments et disques","#b9c4ae"],["os","Os et cartilages","#d8c59c"],["ins","Zones d\u2019insertion","#1e5fb4"],["ner","Nerfs","#e3b437"],["art","Art\xE8res","#c42c26"],["vei","Veines","#4262a0"],["coe","C\u0153ur","#ac423a"],["vis","Organes","#c98a7c"],["enc","Enc\xE9phale et \u0153il","#d3a99a"],["lym","Syst\xE8me lymphatique","#709854"]],Xh=[["Peau",["peau"],"#d6a488"],["Muscles",["musS","musP"],"#a9463b"],["Muscles profonds",["musP"],"#8a352c",1],["Os",["os"],"#d8c59c"],["Ligaments",["lig"],"#b9c4ae"],["Nerfs",["ner"],"#e3b437"],["Vaisseaux",["art","vei","coe"],"#c42c26"],["Organes",["vis","coe"],"#c98a7c"],["Insertions",["ins"],"#1e5fb4"]],en=[["Tout le corps",null],["T\xEAte",["tete"]],["Cou",["cou"]],["Thorax et dos",["tronc"]],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Bassin et hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]]],My={r:"droit",l:"gauche","":""},P={couches:{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0},retire:new Set,passe:[],futur:[],toucheCache:!1,isole:null,sel:[],fantome:!1,region:0,vue:0,cote:"",force:null,jeu:null},ee,G,Hn,rn=new Map,Wn=new Map,Vn=new Map,Hi,rp=()=>({c:{...P.couches},r:[...P.retire],iso:P.isole,reg:P.region,cote:P.cote,f:P.fantome});function qt(){P.passe.push(rp()),P.passe.length>60&&P.passe.shift(),P.futur=[],ap()}function ap(){let[n,e]=document.querySelectorAll("#histo button");n.disabled=!P.passe.length,e.disabled=!P.futur.length,W("#histo").classList.toggle("vu",!!(P.passe.length||P.futur.length))}function op(n){let[e,t]=n<0?[P.passe,P.futur]:[P.futur,P.passe],i=e.pop();i&&(t.push(rp()),P.couches={...P.couches,...i.c},P.retire=new Set(i.r),P.isole=i.iso,P.region=i.reg,P.cote=i.cote,P.fantome=i.f,W("#regionT").textContent=en[P.region][0],ap(),zt(oa()).then(je).catch(()=>{}),je(),An==="couches"&&yn("panneau")&&$o(),P.sel.length&&(P.retire.has(P.sel[0])?$t([]):Go()))}var oa=()=>Object.keys(P.couches).filter(n=>P.couches[n]),Sy=/^(Anterior|Posterior) segment of eyeball$|^(Anterior|Posterior) chamber of eyeball$/,jo=n=>n.s==="mus"?n.sup?"musS":"musP":n.s,wy=n=>n.startsWith("mus")?"mus":n;async function zt(n){let e=[...new Set(n.map(wy))].filter(t=>!ee.paquets[t]);if(e.length)try{await Promise.all(e.map(t=>ee.charger(t)))}catch(t){throw At("Impossible de charger cette couche. V\xE9rifie la connexion puis r\xE9essaie."),t}}function je(){let n=new Set(P.sel),e=new Set(P.sel.flatMap(s=>Vn.get(s)||[])),t=en[P.region][1]?.reduce((s,r)=>s|1<<Hi[r],0),i=P.isole&&new Set(P.isole);for(let s=0;s<G.length;s++){let r=G[s],a=P.couches[jo(r)];if(r.s==="ins"&&(e.has(s)?a=2:P.jeu&&(a=0)),P.retire.has(s)||r.nul||r.sx&&r.sx!==ee.sexe){ee.etat[s]=0;continue}if(t&&!(r.r&t)&&!n.has(s)&&!e.has(s)&&(a=0),P.cote&&r.d&&r.d!==P.cote&&(a=0),i?a=i.has(s)||e.has(s)?2:r.s==="os"&&a?1:0:P.fantome&&P.sel.length&&a===2&&!n.has(s)&&!e.has(s)&&(a=1),P.force){let o=P.force(r,s,a);o!=null&&(a=o)}a&&!i&&!n.has(s)&&Sy.test(r.k)&&["Sclera","Cornea"].some(o=>!P.retire.has(rn.get(o+"|enc|"+r.d)))&&(a=0),n.has(s)&&!P.retire.has(s)&&!P.jeu&&(a=i&&P.insMode?1:2),ee.etat[s]=a}ee.appliquer(),Ly()}var cp=[22,146,158,215];function $t(n,{viser:e=!1,dir:t,montrer:i=!0}={}){P.sel=n,P.insMode=!1;let s=G[n[0]];ee.surligner(n.map(a=>[a,s?.s==="mus"?[16,142,156,215]:s?.s==="ins"?[20,205,215,255]:cp]));let r=[...new Set(n.map(a=>G[a].s))];if(n.some(a=>Vn.has(a))&&r.push("ins"),n.length)for(let a of n)P.retire.delete(a);je(),yi(),i&&(n.length?Go():Ct("info")),zt(r).then(()=>{je()}).catch(()=>{}),e&&n.length&&ee.viser(n,{dir:t,marge:1.5})}var lp=[],hp={};function up(n){let e=G[P.sel[0]],t=e?.s==="mus"&&Wn.get(e.k+"|mus"),i=t&&hp[t.t]?.[n]||[];return e?.d==="l"?i.map(s=>[s[0],s[1]].map(r=>[-r[0],r[1],r[2]]).concat(rn.get(G[s[2]].k+"|"+G[s[2]].s+"|l")??s[2])):i}function yi(n){let e=n||[];if(!n){let t={};for(let s of P.sel)G[s].s==="ins"&&(t[G[s].ty]=[s]);for(let s of P.sel)for(let r of Vn.get(s)||[]){let a=G[r].ty;(t[a]||=[]).push(r)}let i=ee.sexe==="f"?1:0;for(let s of["o","e"]){let r=s==="o"?"Origine":"Terminaison";if(t[s]){let a=t[s].sort((o,c)=>ee.rayon(c)-ee.rayon(o))[0];e.push([ee.centre(a),s,r])}else{let a=up(s);if(a.length&&e.push([a[a.length>>1][i],s,r]),P.insMode)for(let o of a)e.push([o[i],s+" pt3",""])}}}W("#etiq").innerHTML=e.map(t=>`<span class="${t[1]}">${oe(t[2])}</span>`).join(""),lp=e.map((t,i)=>[t[0],W("#etiq").children[i]]),ee.sale()}function Ey(){for(let[n,e]of lp){let[t,i,s]=ee.ecran(n);e.style.opacity=s<1?1:0,e.style.transform=e.classList.contains("pt3")?`translate(${t-6}px,${i-6}px)`:`translate(${Math.max(4,Math.min(ee.L-96,t+8))}px,${i-26}px)`}}var Ho={peu:186,mi:.46,plein:.86};function _t(n,e,t="mi"){let i=W("#"+n);i.innerHTML='<div class="poignee"></div>'+e,i.classList.add("ouvre");for(let s of["info","panneau","grand"])s!==n&&(Er()||qo()||n==="grand"||s==="grand")&&W("#"+s).classList.remove("ouvre");n!=="grand"&&$i(),i.style.setProperty("--h",typeof Ho[t]=="number"&&Ho[t]>1?Ho[t]+"px":(Ho[t]??t)*100+"dvh"),Ty(i,n),Zh(),wi()}function Ct(n){W("#"+n).classList.remove("ouvre"),n==="grand"&&$i(),Zh(),wi()}var yn=n=>W("#"+n).classList.contains("ouvre");function wi(){if(!ee)return;let n=document.body,e=yn("grand"),t=yn("panneau"),i=yn("info");if(Er()){let o=e?W("#grand"):i?W("#info"):t?W("#panneau"):null,c=o?Math.min(o.offsetHeight,ee.H*.62):0;ee.marges({l:0,r:0,t:56,b:c?56+c:112}),n.classList.toggle("feuilleO",!!o),n.classList.toggle("feuilleH",!!o&&o.offsetHeight>innerHeight*.62),n.style.removeProperty("--g"),n.style.removeProperty("--d");return}let s=W("#onglets").getBoundingClientRect().right+12,r=e?qo()?s:W("#grand").offsetWidth+s+12:t?W("#panneau").offsetWidth+s+12:s,a=i?W("#info").offsetWidth+24:12;n.classList.remove("feuilleO","feuilleH"),n.style.setProperty("--g",r+"px"),n.style.setProperty("--d",a+"px"),ee.marges({l:r,r:a+60,t:64,b:innerHeight<480?50:64})}sp.addEventListener("change",()=>{let n=["grand","info","panneau"].filter(yn);(Er()||qo())&&n.slice(1).forEach(e=>W("#"+e).classList.remove("ouvre")),wi()});addEventListener("resize",()=>{clearTimeout(wi.t),wi.t=setTimeout(()=>{qo()&&yn("info")&&W("#panneau").classList.remove("ouvre"),wi()},120)});function Ty(n,e){let t=n.querySelector(".poignee"),i,s,r,a,o=0;t.onpointerdown=c=>{t.setPointerCapture(c.pointerId),i=c.clientY,s=n.offsetHeight,r=0,o=0,a=[c.timeStamp,c.clientY],n.classList.add("tire")},t.onpointermove=c=>{i!=null&&(r=i-c.clientY,c.timeStamp-a[0]>30&&(o=(c.clientY-a[1])/(c.timeStamp-a[0]),a=[c.timeStamp,c.clientY]),n.style.setProperty("--h",Math.max(80,s+r)+"px"))},t.onpointerup=t.onpointercancel=()=>{n.classList.remove("tire");let c=n.offsetHeight,l=innerHeight;i=null,Math.abs(r)<5?n.style.setProperty("--h",c<l*.6?"86dvh":"46dvh"):c<130||o>.7&&r<-30?e==="info"&&!P.jeu?$t([]):P.jeu?n.style.setProperty("--h","186px"):Ct(e):n.style.setProperty("--h",c<l*.33?"186px":c<l*.66?"46dvh":"86dvh"),setTimeout(wi,230)}}var An=null;function Zh(){document.querySelectorAll("#onglets button").forEach(n=>n.classList.toggle("on",(yn("panneau")||yn("grand"))&&n.dataset.v===An))}function At(n,e){let t=W("#note");if(t.textContent=n,e){let i=document.createElement("button");i.textContent=e[0],i.onclick=()=>{t.classList.remove("vu"),e[1]()},t.append(i)}t.classList.add("vu"),clearTimeout(At.t),At.t=setTimeout(()=>t.classList.remove("vu"),e?4200:2600)}var bo=n=>n.s==="mus"?[["Origine",n.o,"o"],["Terminaison",n.i,"e"],["Innervation",n.n],["Action",n.a],["\xC0 savoir",n.c]]:n.s==="ner"?[["Racines",n.r],["Trajet",n.tj],["Territoire moteur",n.mo],["Territoire sensitif",n.se],["Clinique",n.c]]:[["Description",n.de],["Rep\xE8res palpables",n.rp],["Clinique",n.c]],xo=n=>`<dl class="f">${n.filter(e=>e[1]).map(([e,t,i])=>`<div><dt class="${i||""}">${e}</dt><dd>${Tt(t)}</dd></div>`).join("")}</dl>`,Ay=n=>Jh.find(e=>e[0]===jo(n))[1],Qh=n=>n.d?` (${My[n.d]})`:"";function dp(n){let e=Wn.get(G[n].k+"|"+G[n].s);if(!e)return[n];let t=e.k.map(i=>rn.get(i+"|"+e.s+"|"+G[n].d)).filter(i=>i!=null);return t.length?t:[n]}var Cy=n=>n.match(/\(?([CTL]\d+)\)?$/)?.[1];function ca(n){let e=G[n],t=e?.s==="mus"&&Wn.get(e.k+"|mus"),i=o=>(o||[]).map(c=>rn.get(c+"|os|"+e.d)??rn.get(c+"|os|")).filter(c=>c!=null),s=P.sel.length<2&&t?.vp?.[e.k],r=o=>up(o).map(c=>c[2]).filter(c=>G[c].s==="os"),a=(o,c)=>[...new Set([...o,...r(c)])];return t?{o:a(i(s?s[0]:t.vo),"o"),e:a(i(s?s[1]:t.ve),"e")}:{o:[],e:[]}}function fp(){let n=new Map(P.sel.map(e=>[e,G[e].s==="ins"?[20,205,215,255]:cp]));if(P.insMode&&P.sel.length){let e=ca(P.sel[0]);for(let t of e.o)n.set(t,[208,60,40,205]);for(let t of e.e)n.set(t,n.has(t)?[132,60,168,205]:[36,96,205,205])}ee.surligner([...n])}var ni=(n,e,t,i,s)=>`<button class="tuile${i?" on":""}" data-a="${n}"${i==null?"":` aria-pressed="${!!i}"`}${s?` aria-label="${s}"`:""}>${_e(e)}<span>${t}</span></button>`;function Ry(n,e){let t=G[n],i=t.mu[0],s=i!=null&&Wn.get(G[i].k+"|mus"),r=t.ty==="o",a=i!=null?G[i].f:t.f.replace(/^\(|\)$/g,""),o=new Set([t.ty+t.b]),c=t.mu.flatMap(l=>Vn.get(l)||[]).filter(l=>l!==n&&!G[l].nul&&!P.retire.has(l)&&!o.has(G[l].ty+G[l].b)&&o.add(G[l].ty+G[l].b)).sort((l,u)=>(G[l].ty==="e")-(G[u].ty==="e"));_t("info",`<div class="tete"><div><h2>${oe(a)}${t.d?`<span class="gd" style="font-weight:400;font-size:15px">${Qh(t)}</span>`:""}</h2><p class="gd"><i class="pt ${t.ty}"></i> ${r?"Origine":"Terminaison"} sur : ${oe(G[t.b].f)}</p></div><button class="rond" data-a="ferme" aria-label="Fermer la fiche">${_e("x")}</button></div>
   <div class="tuiles">${ni("retire","oeilx","Cacher")}${ni("isole","isoler",P.isole?"Revenir":"Isoler",!!P.isole)}${ni("autour","fantome","Estomper",P.fantome,"Rendre le reste transparent")}${ni("zoom","zoom","Zoomer")}</div><div class="corps">${s?xo([[r?"Origine compl\xE8te":"Terminaison compl\xE8te",r?s.o:s.i,t.ty],["Action du muscle",s.a],["Innervation",s.n]]):""}
   <div class="liens zone">${i!=null?`<button class="btn pr" data-va="${i}">Voir le muscle</button>`:""}<button class="btn" data-va="${t.b}">Voir l\u2019os</button></div>
   ${c.length?`<h3>Autres insertions de ce muscle</h3><div class="liens">${c.map(l=>`<button class="lien" data-va="${l}"><i class="pt ${G[l].ty}"></i>${oe(G[G[l].b].f)}</button>`).join("")}</div>`:""}<div class="bas"><button class="btn" data-a="signale">${_e("bulle")}Signaler une erreur</button></div></div>`,e||(Er()?.46:"mi"))}function Go(n){if(G[P.sel[0]].s==="ins")return Ry(P.sel[0],n);let e=P.sel[0],t=G[e],i=Wn.get(t.k+"|"+t.s),s=i?dp(e):[e],r=P.sel.length>1,a=r?i.t:t.f,o="";i&&(o+=(!r&&s.length>1?`<p class="gd">Fait partie de l\u2019ensemble : ${oe(i.t)}.</p>`:"")+xo(bo(i)));let c=[...new Set(P.sel.flatMap(u=>Vn.get(u)||[]))];if(t.s==="mus"){let u={};for(let g of c){let v=G[g].ty+G[g].b;u[v]||=g}let h=Object.values(u).sort((g,v)=>(G[g].ty==="e")-(G[v].ty==="e"));h.length&&(o+=`<h3>Insertions sur le mod\xE8le</h3><div class="liens">${h.map(g=>`<button class="lien" data-ins="${g}"><i class="pt ${G[g].ty}"></i>${oe(G[G[g].b].f)}</button>`).join("")}</div>`);let d=ca(e),p=(g,v)=>g.map(m=>`<button class="lien niv" data-niv="${m}"><i class="pt ${v}"></i>${Cy(G[m].k)||oe(G[m].f)}</button>`).join("");d.o.length+d.e.length&&(o+=`<h3>Niveaux sur le mod\xE8le</h3>${d.o.length?`<p class="gd">Origine</p><div class="liens">${p(d.o,"o")}</div>`:""}${d.e.length?`<p class="gd">Terminaison</p><div class="liens">${p(d.e,"e")}</div>`:""}`),t.nv!=null&&(o+=`<h3>Nerf sur le mod\xE8le</h3><div class="liens"><button class="lien" data-va="${t.nv}">${oe(G[t.nv].f)}</button></div>`)}if(t.s==="os"){let u={};G.forEach((d,p)=>{if(d.s==="ins"&&d.b===e&&!d.nul)for(let g of d.mu)u[d.ty+G[g].f]||=[d.ty,g]});let h=Object.values(u).sort((d,p)=>d[0]===p[0]?G[d[1]].f.localeCompare(G[p[1]].f,"fr"):d[0]==="o"?-1:1);h.length&&(o+=`<h3>Muscles qui s\u2019y attachent (${h.length})</h3><p class="gd">Rouge : origine. Bleu : terminaison.</p><div class="liens">${h.map(([d,p])=>`<button class="lien" data-va="${p}"><i class="pt ${d}"></i>${oe(G[p].f)}</button>`).join("")}</div>`)}if(t.s==="ner"){let u=G.flatMap((h,d)=>h.nv===e?[d]:[]);u.length&&(o+=`<h3>Muscles innerv\xE9s sur le mod\xE8le</h3><div class="liens">${u.map(h=>`<button class="lien" data-va="${h}">${oe(G[h].f)}</button>`).join("")}</div>`)}o||(o=`<dl class="f"><div><dt>Syst\xE8me</dt><dd>${oe(Ay(t))}</dd></div>${t.g&&t.g!==t.f?`<div><dt>Groupe</dt><dd>${oe(t.g)}</dd></div>`:""}</dl><p class="gd">Pas encore de fiche d\xE9taill\xE9e pour cette structure.</p>`);let l=!!P.isole;_t("info",`<div class="tete"><div><h2>${oe(a)}${t.d?`<span class="gd" style="font-weight:400;font-size:15px">${Qh(t)}</span>`:""}</h2><p class="la">${oe(r?t.l.replace(/^Caput \w+ |^Pars \w+ /,""):t.l)}</p></div><button class="rond" data-a="ferme" aria-label="Fermer la fiche">${_e("x")}</button></div>
   <div class="tuiles">${ni("retire","oeilx","Cacher")}${ni("isole","isoler",l?"Revenir":"Isoler",l)}${ni("autour","fantome","Estomper",P.fantome,"Rendre le reste transparent")}${c.length||ca(e).o.length+ca(e).e.length?ni("insertions","insert","Insertions",P.insMode):ni("zoom","zoom","Zoomer")}${["mus","os","lig","ner","art","vei","vis"].includes(t.s)?ni("planche","planche","Planche"):""}</div><div class="corps">${o}<div class="bas">${s.length>1&&!r?`<button class="btn" data-a="entier">Voir ${t.s==="mus"?"le muscle entier":"l\u2019ensemble"}</button>`:""}<button class="btn" data-a="zoom">${_e("zoom")}Zoomer</button><button class="btn" data-a="signale">${_e("bulle")}Signaler une erreur</button></div></div>`,n||(Er()?.46:"mi"))}W("#info").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=P.sel[0];if(e.dataset.va){let i=+e.dataset.va;return qt(),P.isole=null,pp(i),$t([i],{viser:!0})}if(e.dataset.niv)return Yh(),ee.viser([+e.dataset.niv],{marge:3.4});if(e.dataset.ins){let i=G[e.dataset.ins];return Yh(),ee.viser([+e.dataset.ins],{marge:3.2,min:.03,dir:Py(i)})}switch(e.dataset.a){case"ferme":return P.isole=null,$t([]);case"autour":return qt(),P.fantome=!P.fantome,je(),Go();case"zoom":return ee.viser(P.sel,{marge:1.25});case"isole":return qt(),P.insMode=!1,fp(),P.isole=P.isole?null:[...P.sel],je(),Go(),ee.viser(P.sel,{marge:1.4});case"retire":return eu(P.sel);case"entier":return $t(dp(t),{viser:!0});case"insertions":return qt(),Yh(),ee.viser(P.sel,{marge:1.25});case"planche":return An="planches",qh(t);case"signale":return ua("retours")}});var Py=n=>{let e=G[n.b],t=ee.monde(ee.centre(n.i)),i=ee.monde(ee.centre(e.i)),s=t.sub(i);return s.y*=.15,s.z+=Math.sign(s.z||1)*.01,s.lengthSq()>1e-6?s.toArray():void 0};function Yh(){let n=ca(P.sel[0]);P.isole=[...new Set([...P.sel.flatMap(t=>Vn.get(t)||[]).map(t=>G[t].b),...n.o,...n.e])],P.insMode=!0,fp(),zt(["ins"]).then(je).catch(()=>{}),je(),yi();let e=W("#info [data-a=isole]");e&&(e.querySelector("span").textContent="Revenir",e.classList.add("on")),W("#info [data-a=insertions]")?.classList.add("on")}function pp(n){let e=jo(G[n]);P.couches[e]!==2&&!["ins"].includes(e)&&(P.couches[e]=2);let t=en[P.region][1]?.reduce((i,s)=>i|1<<Hi[s],0);t&&!(G[n].r&t)&&da(0,!1)}function eu(n){n=[...n],P.sel=[],ee.surligner([]),qt(),n.forEach(e=>P.retire.add(e)),je(),yi(),Ct("info"),At(n.length>1?`${n.length} parties cach\xE9es`:`${G[n[0]].f} : cach\xE9`,["Annuler",()=>op(-1)])}function ua(n){if(An===n&&yn("panneau")&&!P.jeu)return Ct("panneau");if(P.jeu&&n!=="reviser"&&ms(),(n==="planches"||n==="outils")&&An===n&&yn("grand"))return An=null,Ct("grand");An=n,n==="planches"&&bs(),n==="outils"&&Bo(),n==="couches"&&$o(),n==="reviser"&&or(),n==="retours"&&bh(),Zh()}var Mr=[["Peau",["peau"]],["Fascias",["fas"]],["Muscles superficiels",["musS"]],["Muscles profonds",["musP"]],["Ligaments",["lig"]],["Squelette",["os"]]];function Iy(){for(let n=0;n<Mr.length;n++)if(P.couches[Mr[n][1][0]]===2)return n;return Mr.length-1}function $o(){let n=Iy(),e=[...P.retire];_t("panneau",`<div class="tete"><div><h2>Couches</h2></div><button class="btn" data-tout>Tout r\xE9afficher</button><button class="rond" data-a="ferme" aria-label="Fermer les couches">${_e("x")}</button></div><div class="corps">
   <div class="peau"><label for="diss">Dissection : <b id="dissT">${Mr[n][0]}</b></label><input id="diss" type="range" min="0" max="5" step="1" value="${n}"><div class="ech"><span>Surface</span><span>Squelette</span></div></div>
   ${e.length?`<h3>Parties cach\xE9es (${e.length})</h3><div class="liens" style="padding-bottom:14px">${e.slice(-24).reverse().map(i=>`<button class="lien" data-rendre="${i}">${_e("oeil")}${oe(G[i].f)}${G[i].d?Qh(G[i]):""}</button>`).join("")}</div>`:""}
   ${Jh.map(([i,s,r])=>`<div class="couche" data-l="${i}"><label class="inter"><input type="checkbox" data-c="${i}" ${P.couches[i]?"checked":""}><i style="--c:${r}"></i><span>${s}</span></label><button class="btn ${P.couches[i]===1?"on":""}" data-transp="${i}" aria-pressed="${P.couches[i]===1}" aria-label="Transparent : ${s}" title="Transparent" ${P.couches[i]?"":"hidden"}>${_e("fantome")}</button><button class="btn" data-seul="${i}" aria-label="Afficher seulement : ${s}">Seul</button></div>`).join("")}
   <h3>C\xF4t\xE9 affich\xE9</h3><div class="seg">${[["","Les deux"],["r","Droit"],["l","Gauche"]].map(([i,s])=>`<button data-cote="${i}" class="${P.cote===i?"on":""}">${s}</button>`).join("")}</div></div>`),W("#diss").onchange=()=>{};let t=!1;W("#diss").oninput=i=>{t||(qt(),t=!0);let s=+i.target.value;W("#dissT").textContent=Mr[s][0],Mr.forEach(([,r],a)=>r.forEach(o=>P.couches[o]=a>=s?2:0)),s<=1&&(P.couches.fas=s<=1?2:0),P.isole=null,la()}}function la(){document.querySelectorAll("[data-l]").forEach(n=>{let e=P.couches[n.dataset.l];n.querySelector("input").checked=!!e;let t=n.querySelector("[data-transp]");t.hidden=!e,t.classList.toggle("on",e===1),t.setAttribute("aria-pressed",e===1)}),je(),zt(oa()).then(je).catch(()=>{})}document.querySelectorAll("#onglets button").forEach(n=>n.onclick=()=>ua(n.dataset.v));W("#panneau").addEventListener("change",n=>{let e=n.target.dataset.c;e&&(qt(),P.couches[e]=n.target.checked?2:0,P.isole=null,la())});W("#panneau").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=e.dataset;if(t.a==="ferme")return Ct("panneau");if(t.transp)return qt(),P.couches[t.transp]=P.couches[t.transp]===1?2:1,la();if(t.seul){qt();for(let i in P.couches)P.couches[i]=i===t.seul?2:0;return P.isole=null,la()}if(t.rendre)return qt(),P.retire.delete(+t.rendre),je(),$o();if("tout"in t)return qt(),P.retire.clear(),P.isole=null,P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),je(),$o();if(t.cote!=null)return qt(),P.cote=t.cote,document.querySelectorAll("[data-cote]").forEach(i=>i.classList.toggle("on",i===e)),je()});function Ly(){let n=W("#rapide");n.children.length||(n.innerHTML=Xh.map(([e,,t],i)=>`<button data-q="${i}" style="--c:${t}"><i></i>${e}</button>`).join(""),n.onclick=e=>{let t=e.target.closest("button");if(!t)return;qt();let[,i,,s]=Xh[t.dataset.q],r=t.classList.contains("on");if(s){let a=!P.couches.musS&&P.couches.musP;P.couches.musP=2,P.couches.musS=a?2:0}else for(let a of i)P.couches[a]=r?0:2;P.isole=null,je(),zt(oa()).then(je).catch(()=>{}),An==="couches"&&yn("panneau")&&la()}),Xh.forEach(([,e,,t],i)=>{let s=n.children[i],r=t?!!P.couches.musP&&!P.couches.musS:e.some(a=>P.couches[a]);s.classList.toggle("on",r),s.setAttribute("aria-pressed",r)})}function da(n,e=!0,t){if(P.region=n,P.isole=null,W("#regionT").textContent=en[n][0],je(),!e)return;if(!n)return ha(P.vue);let i=1<<Hi[en[n][1][0]],s=G.flatMap((r,a)=>r.s==="os"&&r.r===i&&(!r.d||r.d===(P.cote||"r")||["tete","cou","tronc","bassin"].includes(en[n][1][0]))?[a]:[]);ee.viser(s.length?s:G.flatMap((r,a)=>r.s==="os"&&r.r&i&&r.d!=="l"?[a]:[]),{marge:.82,dir:t||tu[P.vue][1]})}var tu=[["Face",[0,0,1]],["Dos",[0,0,-1]],["C\xF4t\xE9 droit",[-1,0,.02]],["C\xF4t\xE9 gauche",[1,0,.02]],["Dessus",[0,1,.02]],["Dessous",[0,-1,.02]]];function ha(n){P.vue=n;let e=tu[n][1];if(P.sel.length)return ee.viser(P.sel,{dir:e,marge:1.6});if(P.region)return da(P.region);ee.aller(ee.monde([0,0,.865]),.92,e,.45)}function nu(n,e){let t=W("#menu");t.innerHTML=e.map((r,a)=>r?`<button role="menuitem" data-i="${a}" class="${r[2]?"on":""}">${oe(r[0])}${r[2]?_e("ok"):""}</button>`:"<hr>").join(""),t.hidden=!1;let i=n.getBoundingClientRect(),s=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-s-8,i.left<innerWidth/2?i.left:i.right-s))+"px",t.style.top=Math.min(i.bottom+6,innerHeight-t.offsetHeight-8)+"px",t.onclick=r=>{let a=r.target.closest("button");a&&(t.hidden=!0,e[a.dataset.i][1]())},setTimeout(()=>addEventListener("pointerdown",function r(a){t.contains(a.target)||(t.hidden=!0),removeEventListener("pointerdown",r,!0)},!0))}W("#region").onclick=n=>nu(n.currentTarget,[...en.map((e,t)=>[e[0],()=>{qt(),da(t)},t===P.region])]);var Vo=matchMedia("(pointer:fine)").matches,iu=n=>{let e=W("#aide");return e.innerHTML=n,e.open||e.showModal(),e.onclick=t=>{(t.target===e||t.target.closest("[data-f]"))&&e.close()},e};xu(iu,At);var Dy=_u();function mp(n){let e=[["tourner",Vo?"Glisser":"Un doigt","Tourner autour du corps"],["zoom",Vo?"Molette":"Deux doigts",Vo?"Zoomer. Clic droit pour d\xE9placer":"Zoomer et d\xE9placer"],["doigt",Vo?"Cliquer":"Toucher","Ouvrir la fiche de cette partie"],["couches","Couches","De la peau au squelette, afficher ou cacher"],["fiches","R\xE9viser","Fiches, quiz et questions sur le mod\xE8le"]],t=iu(`<div class="logo">${W("#marque").innerHTML}</div><h2 id="aideT">${n?"Bienvenue dans Kin\xE9Atlas 3D":"Comment \xE7a marche"}</h2><ul>${e.map(([i,s,r])=>`<li>${_e(i)}<div><b>${s}</b><span>${r}</span></div></li>`).join("")}</ul><div class="pied"><button class="btn" data-f data-rev>R\xE9viser</button><button class="btn pr" data-f autofocus>Explorer le mod\xE8le</button></div>`);t.querySelector("[data-rev]").onclick=()=>{An==="reviser"&&yn("panneau")||ua("reviser")}}var Uy="Mod\xE8les : Z-Anatomy (CC BY-SA 4.0), d\u2019apr\xE8s BodyParts3D, \xA9 The Database Center for Life Science. Peau : BodyParts3D. Corps f\xE9minin : peau et visage Human Base Meshes de Blender Studio (CC0, issus de scans), mains de BodyParts3D adapt\xE9es ; bassin, os des jambes, ut\xE9rus, ovaires, trompes et glandes mammaires du Visible Human (HuBMAP, CC BY 4.0) ; muscles, vaisseaux et nerfs adapt\xE9s de l\u2019homme ; vagin sch\xE9matique. Maillages all\xE9g\xE9s et modifi\xE9s pour Kin\xE9Atlas. Fiches \xE0 v\xE9rifier avec tes cours.",Ny=()=>iu(`<div class="logo">${W("#marque").innerHTML}</div><h2 id="aideT">Kin\xE9Atlas 3D</h2><p>Atlas d\u2019anatomie et r\xE9visions pour \xE9tudiants en kin\xE9sith\xE9rapie. Les fiches sont \xE0 v\xE9rifier avec tes cours.</p><p class="credit">${Uy}</p><div class="pied"><button class="btn pr" data-f autofocus>Fermer</button></div>`);W("#marque").onclick=n=>{let e=document.documentElement.dataset.theme==="sombre";nu(n.currentTarget,[["Comment \xE7a marche",()=>mp()],["Donner un retour",()=>ua("retours")],[e?"Passer en fond clair":"Passer en fond sombre",()=>vp(e?"clair":"sombre")],...Qo()?[[/Android|iPhone|iPad/.test(navigator.userAgent)||navigator.maxTouchPoints>1?"Ajouter \xE0 l\u2019\xE9cran d\u2019accueil":"Installer l\u2019appli",()=>ga()]]:[],["\xC0 propos et cr\xE9dits",Ny]])};function gp(){let n=W("meta[name=theme-color]");n&&(n.content=document.documentElement.dataset.theme==="sombre"?"#1a2529":"#e6eae8")}gp();function vp(n){document.documentElement.dataset.theme=n,gp(),wt.ecrire("theme",n),ee?.sale()}W("#outils").onclick=n=>{let e=n.target.closest("button");if(e)switch(e.dataset.o){case"vue":return nu(e,tu.map((t,i)=>[t[0],()=>ha(i),i===P.vue]));case"cacher":return P.toucheCache=!P.toucheCache,e.setAttribute("aria-pressed",P.toucheCache),At(P.toucheCache?"Touche chaque partie \xE0 cacher. Retouche l\u2019\u0153il pour arr\xEAter.":"Le toucher s\xE9lectionne \xE0 nouveau");case"coupe":return P.jeu&&ms(),An="planches",ra();case"raz":return qt(),P.retire.clear(),P.isole=null,P.fantome=!1,P.toucheCache=!1,W("[data-o=cacher]").setAttribute("aria-pressed",!1),P.jeu||($t([]),P.region=0,W("#regionT").textContent=en[0][0]),$i(),Ct("grand"),ha(0),je()}};W("#histo").onclick=n=>{let e=n.target.closest("button");e&&op(+e.dataset.h)};W("#corps").onclick=async n=>{let e=n.target.closest("button");if(!e||e.dataset.x===ee.sexe)return;let t=i=>document.querySelectorAll("#corps button").forEach(s=>{s.classList.toggle("on",s.dataset.x===i),s.setAttribute("aria-pressed",s.dataset.x===i)});t(e.dataset.x);try{await ee.changerCorps(e.dataset.x),wt.ecrire("corps",e.dataset.x)}catch{return t(ee.sexe),At("Impossible de charger ce corps. V\xE9rifie la connexion puis r\xE9essaie.")}P.sel.some(i=>G[i].sx&&G[i].sx!==ee.sexe)&&$t([]),je(),Wh(),P.sel.length?ee.viser(P.sel,{marge:1.5}):P.jeu||(P.region?da(P.region):ha(P.vue))};var Sr=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’\-()]/g," "),Fy=[["ulnaire","cubital"],["ulna","cubitus"],["fibula","perone"],["fibulaire","peronier sciatique poplite externe"],["scapula","omoplate"],["patella","rotule"],["axillaire","circonflexe"],["supra epineux","sus epineux"],["infra epineux","sous epineux"],["subscapulaire","sous scapulaire"],["brachioradial","long supinateur"],["supinateur","court supinateur"],["tibial anterieur","jambier anterieur"],["tibial posterieur","jambier posterieur"],["nerf tibial","sciatique poplite interne"],["gastrocnemien","jumeau jumeaux mollet triceps sural"],["soleaire","triceps sural mollet"],["piriforme","pyramidal du bassin"],["gracile","droit interne"],["sartorius","couturier"],["sterno cleido","scom sternocleidomastoidien"],["quadriceps","droit anterieur vaste crural"],["talus","astragale"],["naviculaire","scaphoide tarsien"],["fessier","gluteal"],["dentele anterieur","grand dentele"],["carpe","palmaire radial cubital"],["elevateur de la scapula","angulaire de l omoplate"],["ischio","ischiojambier"],["biceps femoral","ischio jambier"],["semi tendineux","demi tendineux ischio jambier"],["semi membraneux","demi membraneux ischio jambier"],["calcaneen","achille"],["calcaneus","calcaneum"],["glutealis","fessier"],["coxal","iliaque bassin"],["tenseur du fascia","tfl"],["croise","lca lcp"]],ip;function Oy(n){ip||=(()=>{let i=new Map;return G.forEach((s,r)=>{if(s.s==="ins"||s.d==="l"||s.s==="peau"&&s.sx==="f"&&!/areola/.test(s.k))return;let a=Wn.get(s.k+"|"+s.s),o=Sr(`${s.f} ${s.l} ${a?a.t:""}`).replace(/\s+/g," ");for(let[c,l]of Fy)o.includes(c)&&(o+=" "+l);i.set(r,o)}),i})();let e=Sr(n).split(/\s+/).filter(Boolean);if(!e.length)return[];let t=[];for(let[i,s]of ip){if(!e.every(a=>s.includes(a)))continue;let r=Sr(G[i].f);t.push([(r.startsWith(e[0])?0:(" "+r).includes(" "+e[0])?1:3)+({mus:0,os:.1,ner:.3}[G[i].s]??.8)+r.length/200,i])}return t.sort((i,s)=>i[0]-s[0]).slice(0,40).map(i=>i[1])}var Wi="",bp=[],su=n=>{Wi=n==="outils"?n:"",W("#recherche").hidden=!1;let e=W("#q");e.value="",e.placeholder=Wi?"Ex. : PFD, vaccin, IMC, AVC":"Ex. : delto\xEFde, radius, vaccin, PFD",Kh(),e.focus(),xr.pretRecherche().then(Kh)},Xo=()=>W("#recherche").hidden=!0;W("#cherche").onclick=()=>su(An==="outils"&&yn("grand")?"outils":"");document.addEventListener("ka:chercher",n=>su(n.detail));W("#rFerme").onclick=Xo;W("#recherche").onclick=n=>{n.target.id==="recherche"&&Xo()};function Kh(){let n=W("#q").value,e=Oy(n),t=xr.trouver(n,Sr),i=g=>`<p class="rt">${g}</p>`,s=t.filter(g=>g.fort),r=Wi?t.slice(0,30):s.slice(0,5),a=Wi?[]:t.filter(g=>!r.includes(g)).slice(0,e.length?5:15);bp=[...r,...a];let o=(g,v)=>`<button data-o="${v}"><span class="ro-i">${_e(g.ic)}</span><div>${oe(g.t)}<div class="so">${oe(g.s)}</div></div></button>`,c=g=>{let v=G[g],m=Jh.find(f=>f[0]===jo(v));return`<button data-i="${g}"><i class="pt" style="background:${m[2]}"></i><div>${oe(v.f)}<div class="la">${oe(v.l)}</div></div><small>${m[1].split(",")[0]}</small></button>`},l=e.slice(0,Wi?8:40),u=!Wi&&l.length&&Sr(G[l[0]].f).startsWith(Sr(n).trim()),h=l.length?i("Anatomie")+l.map(c).join(""):"",d=r.length?i("Cours et calculs")+r.map((g,v)=>o(g,v)).join(""):"",p=a.length?i(r.length?"Aussi dans les cours":"Dans les cours")+a.map((g,v)=>o(g,v+r.length)).join(""):"";W("#res").innerHTML=n.trim()?!e.length&&!t.length?`<p class="gd" style="padding:12px 8px">Rien ne correspond \xE0 \xAB ${oe(n)} \xBB. Essaie un seul mot, ou le nom latin pour l\u2019anatomie.</p>`:u?h+d+p:d+h+p:`<p class="gd" style="padding:12px 8px">${Wi?"Cherche un cours, un calcul, une \xE9chelle ou une maladie.":"Cherche un muscle, un os, un nerf, un cours ou un calcul."}</p>`}W("#q").oninput=Kh;W("#q").onkeydown=n=>{n.key==="Escape"&&Xo(),n.key==="Enter"&&W("#res button")?.click()};W("#res").onclick=n=>{let e=n.target.closest("button");if(!e)return;if(Xo(),P.jeu&&ms(),e.dataset.o){let i=bp[+e.dataset.o];Ct("info"),Ct("panneau"),$i(),Mi("outils"),An="outils",i.g();return}Wi&&Ct("grand");let t=+e.dataset.i;qt(),P.isole=null,G[t].sx&&G[t].sx!==ee.sexe&&W(`#corps [data-x=${G[t].sx}]`).click(),pp(t),P.fantome=G[t].s!=="peau",$t([t],{viser:!0})};addEventListener("keydown",n=>{n.target.matches("input,textarea")||(n.key==="/"&&(n.preventDefault(),su()),n.key==="Escape"&&(P.jeu?ms():(P.isole=null,$t([]))),(n.key==="Delete"||n.key==="Backspace")&&P.sel.length&&!P.jeu&&eu(P.sel))});mu({fermer:Ct,jeu:()=>!!P.jeu,deselectionner:()=>{P.isole=null,$t([])},grandir:n=>{Er()&&(W("#"+n).style.setProperty("--h","86dvh"),setTimeout(wi,230))}});vp(wt.lire("theme",matchMedia("(prefers-color-scheme: dark)").matches?"sombre":"clair"));(async()=>{let n=(e,t)=>{W("#chargeT").textContent=e,W("#chargeB").style.width=t+"%"};try{let[e,t,i]=await Promise.all([xn("structures.json"),xn("fiches.json"),xn("reperes.json").catch(()=>({}))]);hp=i,n("Chargement du squelette\u2026",25),G=e.S,Hn=t,Hi=Object.fromEntries(e.regions.map((s,r)=>[s,r])),G.forEach((s,r)=>{if(rn.set(s.k+"|"+s.s+"|"+s.d,r),s.s==="ins")for(let a of s.mu)Vn.has(a)||Vn.set(a,[]),Vn.get(a).push(r)}),Hn.forEach(s=>s.k.forEach(r=>Wn.set(r+"|"+s.s,s))),ee=new vo(W("#c"),e),ee.enImage.push(Ey);for(let s of["selectstart","contextmenu","dragstart"])W("#scene").addEventListener(s,r=>r.preventDefault());window.__KA={M:ee,E:P,S:G,R:vh,P:jh,acte:qt,selectionner:$t,rendre:je,assurer:zt,montrer:ua,choisirRegion:da,vue:ha},je(),wi(),ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45),await ee.charger("os"),n("Chargement des muscles\u2026",60),await Promise.all(["mus","lig","enc"].map(s=>ee.charger(s))),je(),W("#charge").remove(),W("#charge")?.remove(),Dy.then(()=>{wt.lire("vu",0)||(wt.ecrire("vu",1),mp(!0))}),_f(),wt.lire("corps","h")==="f"&&W("#corps [data-x=f]").click();for(let s of["peau","ins","ner","art","vei","fas","vis","coe","lym"])await ee.charger(s).catch(()=>{})}catch(e){console.error(e),n("Le mod\xE8le n\u2019a pas pu se charger. V\xE9rifie la connexion, puis recharge la page.",0)}})();var wr=null,Wo=W("#c");Wo.addEventListener("pointerdown",n=>{wr=wr?{n:9}:{x:n.clientX,y:n.clientY,t:performance.now(),n:1}});Wo.addEventListener("pointerup",n=>{let e=wr;if(wr=null,!e||e.n>1||!ee||Math.hypot(n.clientX-e.x,n.clientY-e.y)>7||performance.now()-e.t>600)return;let t=Wo.getBoundingClientRect(),i=ee.pointer(n.clientX-t.left,n.clientY-t.top);if(P.jeu)return Kr(i);if(P.toucheCache){i>=0&&eu([i]);return}if(i<0){P.sel.length&&(P.isole=null,$t([]));return}$t([i])});Wo.addEventListener("pointercancel",()=>wr=null);addEventListener("pointerdown",n=>{n.isPrimary&&(wr=null)},!0);for(let n of["gesturestart","gesturechange"])document.addEventListener(n,e=>e.preventDefault(),{passive:!1});if("serviceWorker"in navigator&&window.__KA_PWA){let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(e=>e.update()).catch(()=>{}),navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&location.reload()})}export{Jh as COUCHES,P as E,Hn as FI,ee as M,en as REGIONS,G as S,qt as acte,oa as actives,mp as aide,zt as assurer,bo as champs,da as choisirRegion,xo as dl,yi as etiqueter,Ct as fermer,Wn as ficheDe,dp as freres,Vn as insDe,wi as marges,ua as montrer,ca as niveaux,At as noter,_t as ouvrir,rn as parCle,Hi as regBit,je as rendre,eu as retirer,$t as selectionner};
