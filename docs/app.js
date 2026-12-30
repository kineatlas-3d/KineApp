var ip=Object.defineProperty;var yr=(n,e)=>{for(var t in e)ip(n,t,{get:e[t],enumerable:!0})};var $=n=>document.querySelector(n),ae=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),we=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`,At={lire(n,e){try{return JSON.parse(localStorage.getItem("ka."+n))??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("ka."+n,JSON.stringify(e))}catch{}}},Et=n=>{let e=String(n??"").split(" // ");return e.length===1?ae(n):e.map(t=>{let i=t.match(/^([^:]{2,60}) : (.*)$/);return`<span class="pz">${i?`<b>${ae(i[1])}</b> ${ae(i[2])}`:ae(t)}</span>`}).join("")};var tu=(n,e,t)=>{for(let i=n;i&&i!==e.parentElement;i=i.parentElement){let[s,r,a]=t==="y"?[i.scrollHeight,i.clientHeight,i.scrollTop]:[i.scrollWidth,i.clientWidth,i.scrollLeft];if(s>r+2&&a>1&&/auto|scroll/.test(getComputedStyle(i)[t==="y"?"overflowY":"overflowX"]))return!0}return!1},sp=n=>{let e=n.closest(".zoomable");return e&&/scale\((?!1\))/.test(e.style.transform)},nu=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function vs(n,e){let t=null,i=()=>n.querySelector(".corps")||n,s=(c,l)=>{c.style.transform=l},r=()=>{n.classList.remove("tire"),s(n,""),i()!==n&&(i().style.transition="",s(i(),"")),n.style.opacity=""};n.addEventListener("touchstart",c=>{t&&(r(),t=null);let l=c.target;if(c.touches.length!==1||e.libre?.()===!1||l.closest("input,select,textarea,.poignee")||sp(l))return;let u=c.touches[0];t={x:u.clientX,y:u.clientY,c:l,h:"",p:[[c.timeStamp,u.clientX,u.clientY]]}},{passive:!0}),n.addEventListener("touchmove",c=>{if(!t)return;if(c.touches.length>1){r(),t=null;return}let l=c.touches[0],u=l.clientX-t.x,h=l.clientY-t.y;if(t.p.push([c.timeStamp,l.clientX,l.clientY]),t.p.length>6&&t.p.shift(),!t.h){if(Math.max(Math.abs(u),Math.abs(h))<4)return;let d=!!t.c.closest(".tete");if(Math.abs(h)>Math.abs(u)?t.h=h>0&&e.ferme&&(d||!tu(t.c,n,"y"))?"bas":h<0&&d&&e.monte?"haut":"non":t.h=u>0&&e.recule&&u>Math.abs(h)*1.4&&!tu(t.c,n,"x")?"droite":"non",t.h==="non"||!c.cancelable){t=null;return}t.h==="bas"&&(n.classList.add("tire"),document.activeElement?.blur?.()),t.h==="droite"&&(i().style.transition="none")}c.cancelable&&c.preventDefault(),t.h==="bas"?s(n,`translateY(${Math.max(0,h)}px)`):t.h==="droite"&&s(i(),`translateX(${Math.max(0,u*.6).toFixed(1)}px)`)},{passive:!1});let a=c=>{if(!t)return;let l=t,u=c.changedTouches[0],h=u.clientX-l.x,d=u.clientY-l.y,[p,g,b]=l.p[0],m=Math.max(16,c.timeStamp-p),f=(u.clientX-g)/m,w=(u.clientY-b)/m,S=c.type==="touchend";if(t=null,!!l.h){if(l.h==="bas"&&S&&(d>Math.min(170,n.offsetHeight*.3)&&w>-.1||d>28&&w>.45))return o(d);if(r(),l.h==="haut"&&S&&d<-24&&e.monte(),l.h==="droite"&&S&&(h>innerWidth*.38&&f>-.1||h>45&&f>.3)){e.recule();let v=i();v!==n&&n.classList.contains("ouvre")&&(v.classList.remove("revient"),v.offsetWidth,v.classList.add("revient"))}}},o=c=>{if(n.classList.remove("tire"),e.feuille&&/transform/.test(getComputedStyle(n).transitionProperty)){n.offsetWidth,e.ferme(),s(n,"");return}n.style.transition=nu()?"none":"transform .18s ease-in, opacity .18s",s(n,`translateY(${c+90}px)`),n.style.opacity=0,setTimeout(()=>{e.ferme(),n.style.transition=n.style.opacity="",s(n,"")},nu()?0:180)};n.addEventListener("touchend",a,{passive:!0}),n.addEventListener("touchcancel",a,{passive:!0})}var rp=()=>[...document.querySelectorAll("#grand .tete button")].find(n=>/^Revenir/.test(n.getAttribute("aria-label")||""));function iu({fermer:n,deselectionner:e,jeu:t,grandir:i}){let s=()=>(rp()||$("#grand .tete [data-p=ferme]"))?.click(),r=h=>$(h).classList.contains("ouvre"),a=()=>!t();vs($("#grand"),{feuille:1,libre:a,recule:s,monte:()=>i("grand"),ferme:()=>$("#grand .tete [data-p=ferme]")?$("#grand .tete [data-p=ferme]").click():n("grand")}),vs($("#panneau"),{feuille:1,libre:a,monte:()=>i("panneau"),ferme:()=>n("panneau")}),vs($("#info"),{feuille:1,libre:a,monte:()=>i("info"),ferme:e}),vs($("#menu"),{ferme:()=>{$("#menu").hidden=!0}}),vs($("#recherche .rech"),{ferme:()=>{$("#recherche").hidden=!0}}),vs($("#aide"),{ferme:()=>$("#aide").close()});let o=()=>$("#aide").open||!$("#recherche").hidden||!$("#menu").hidden||["#grand","#info","#panneau"].some(r),c=!1,l=()=>{if(!(c||!o()))try{history.pushState({ka:1},""),c=!0}catch{}};addEventListener("popstate",()=>{c=!1,$("#aide").open?$("#aide").close():$("#recherche").hidden?$("#menu").hidden?t()||(r("#grand")?s():r("#info")?e():r("#panneau")&&n("panneau")):$("#menu").hidden=!0:$("#recherche").hidden=!0,setTimeout(l,0)});let u=new MutationObserver(l);for(let h of["#grand","#info","#panneau","#menu","#recherche","#aide"])u.observe($(h),{attributes:!0,attributeFilter:["class","hidden","open"]});addEventListener("click",()=>setTimeout(l,0),!0)}var rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ap=0,su=1,op=2;var od=1,cp=2,oi=3,jn=0,Kt=1,gn=2,Fn=0,Us=1,ru=2,au=3,ou=4,lp=5,Ki=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,bp=203,xc=204,_c=205,vp=206,xp=207,_p=208,yp=209,Mp=210,Sp=211,wp=212,Ep=213,Tp=214,yc=0,Mc=1,Sc=2,ks=3,wc=4,Ec=5,Tc=6,Ac=7,cd=0,Ap=1,Cp=2,qn=0,Rp=1,Pp=2,Ip=3,Lp=4,Dp=5,Up=6,Np=7;var ld=300,zs=301,Bs=302,Cc=303,Rc=304,no=306,Pc=1e3,Qi=1001,Ic=1002,Ot=1003,Fp=1004;var la=1005;var Wn=1006,Go=1007;var es=1008;var di=1009,hd=1010,ud=1011,Lr=1012,Ul=1013,fi=1014,ci=1015,os=1016,Nl=1017,Fl=1018,Hs=1020,dd=35902,fd=1021,pd=1022,Nn=1023,md=1024,gd=1025,Ns=1026,Vs=1027,bd=1028,Ol=1029,vd=1030,kl=1031;var zl=1033,Ia=33776,La=33777,Da=33778,Ua=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,Fc=36196,Oc=37492,kc=37496,zc=37808,Bc=37809,Hc=37810,Vc=37811,Gc=37812,$c=37813,Wc=37814,qc=37815,jc=37816,Xc=37817,Yc=37818,Kc=37819,Jc=37820,Zc=37821,Na=36492,Qc=36494,el=36495,xd=36283,tl=36284,nl=36285,il=36286;var Fa=2300,sl=2301,$o=2302,cu=2400,lu=2401,hu=2402;var Op=3200,kp=3201;var _d=0,zp=1,Pi="",on="srgb",Ks="srgb-linear",io="linear",lt="srgb";var xs=7680;var uu=519,Bp=512,Hp=513,Vp=514,yd=515,Gp=516,$p=517,Wp=518,qp=519,rl=35044,Md=35048;var du="300 es",li=2e3,Oa=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,Rr=Math.PI/180,Dr=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Bl(n,e){return(n%e+e)%e}function jp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Xp(n,e,t){return n!==e?(t-n)/(e-n):0}function Pr(n,e,t){return(1-t)*n+t*e}function Yp(n,e,t,i){return Pr(n,e,1-Math.exp(-t*i))}function Kp(n,e=1){return e-Math.abs(Bl(n,e*2)-e)}function Jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Qp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function em(n,e){return n+Math.random()*(e-n)}function tm(n){return n*(.5-Math.random())}function nm(n){n!==void 0&&(fu=n);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function im(n){return n*Rr}function sm(n){return n*Dr}function rm(n){return(n&n-1)===0&&n!==0}function am(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function om(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Sd={DEG2RAD:Rr,RAD2DEG:Dr,generateUUID:hi,clamp:Vt,euclideanModulo:Bl,mapLinear:jp,inverseLerp:Xp,lerp:Pr,damp:Yp,pingpong:Kp,smoothstep:Jp,smootherstep:Zp,randInt:Qp,randFloat:em,randFloatSpread:tm,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:am,floorPowerOfTwo:om,setQuaternionFromProperEuler:cm,normalize:ot,denormalize:Un},Fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],b=s[0],m=s[3],f=s[6],w=s[1],S=s[4],v=s[7],I=s[2],A=s[5],x=s[8];return r[0]=a*b+o*w+c*I,r[3]=a*m+o*S+c*A,r[6]=a*f+o*v+c*x,r[1]=l*b+u*w+h*I,r[4]=l*m+u*S+h*A,r[7]=l*f+u*v+h*x,r[2]=d*b+p*w+g*I,r[5]=d*m+p*S+g*A,r[8]=d*f+p*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*l-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Ve;function wd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lm(){let n=ka("canvas");return n.style.display="block",n}var pu={};function Ar(n){n in pu||(pu[n]=!0,console.warn(n))}function hm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function um(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(n.r=ui(n.r),n.g=ui(n.g),n.b=ui(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pi?io:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mu=[.64,.33,.3,.6,.15,.06],gu=[.2126,.7152,.0722],bu=[.3127,.329],vu=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[Ks]:{primaries:mu,whitePoint:bu,transfer:io,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:gu,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:mu,whitePoint:bu,transfer:lt,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:gu,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var _s,al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_s===void 0&&(_s=ka("canvas")),_s.width=e.width,_s.height=e.height;let i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fm=0,za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pm=0,cn=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=Wn,a=es,o=Nn,c=di,l=n.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=hi(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pc:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pc:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=ld;cn.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],b=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(p+1)/2,I=(f+1)/2,A=(u+d)/4,x=(h+b)/4,C=(g+m)/4;return S>v&&S>I?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=x/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=C/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=x/r,s=C/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-b)/w,this.z=(d-u)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends pi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new za(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends ol{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==d||l!==p||u!==g){let m=1-o,f=c*d+l*p+u*g+h*b,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let I=Math.sqrt(S),A=Math.atan2(I,f*w);m=Math.sin(m*A)/I,o=Math.sin(o*A)/I}let v=o*w;if(c=c*m+d*v,l=l*m+p*v,u=u*m+g*v,h=h*m+b*v,m===1-o){let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-o*p,e[t+2]=l*g+u*p+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new U,_u=new bn,Xn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),ua.subVectors(this.max,Mr),ys.subVectors(e.a,Mr),Ms.subVectors(e.b,Mr),Ss.subVectors(e.c,Mr),wi.subVectors(Ms,ys),Ei.subVectors(Ss,Ms),Gi.subVectors(ys,Ss);let t=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Gi.y,Gi.x,0];return!Xo(t,ys,Ms,Ss,ua)||(t=[1,0,0,0,1,0,0,0,1],!Xo(t,ys,Ms,Ss,ua))?!1:(da.crossVectors(wi,Ei),t=[da.x,da.y,da.z],Xo(t,ys,Ms,Ss,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new U,new U,new U,new U,new U,new U,new U,new U],Pn=new U,ha=new Xn,ys=new U,Ms=new U,Ss=new U,wi=new U,Ei=new U,Gi=new U,Mr=new U,ua=new U,da=new U,$i=new U;function Xo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),u=i.dot($i);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var mm=new Xn,Sr=new U,Yo=new U,Ur=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Yo)),this.expandByPoint(Sr.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new U,Ko=new U,fa=new U,Ti=new U,Jo=new U,pa=new U,Zo=new U,Nr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ko.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=Ti.dot(this.direction),c=-Ti.dot(fa),l=Ti.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let b=1/u;h*=b,d*=b,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ko).addScaledVector(fa,d),p}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,i,s,r){Jo.subVectors(t,e),pa.subVectors(i,e),Zo.crossVectors(Jo,pa);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,e);let c=o*this.direction.dot(pa.crossVectors(Ti,pa));if(c<0)return null;let l=o*this.direction.dot(Jo.cross(Ti));if(l<0||c+l>a)return null;let u=-o*Ti.dot(Zo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class n{constructor(e,t,i,s,r,a,o,c,l,u,h,d,p,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,p,g,b,m)}set(e,t,i,s,r,a,o,c,l,u,h,d,p,g,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,b=l*h;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gm,e,bm)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ai.crossVectors(i,pn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ai.crossVectors(i,pn)),Ai.normalize(),ma.crossVectors(pn,Ai),s[0]=Ai.x,s[4]=ma.x,s[8]=pn.x,s[1]=Ai.y,s[5]=ma.y,s[9]=pn.y,s[2]=Ai.z,s[6]=ma.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],b=i[6],m=i[10],f=i[14],w=i[3],S=i[7],v=i[11],I=i[15],A=s[0],x=s[4],C=s[8],_=s[12],y=s[1],T=s[5],k=s[9],L=s[13],B=s[2],G=s[6],H=s[10],Q=s[14],W=s[3],z=s[7],K=s[11],de=s[15];return r[0]=a*A+o*y+c*B+l*W,r[4]=a*x+o*T+c*G+l*z,r[8]=a*C+o*k+c*H+l*K,r[12]=a*_+o*L+c*Q+l*de,r[1]=u*A+h*y+d*B+p*W,r[5]=u*x+h*T+d*G+p*z,r[9]=u*C+h*k+d*H+p*K,r[13]=u*_+h*L+d*Q+p*de,r[2]=g*A+b*y+m*B+f*W,r[6]=g*x+b*T+m*G+f*z,r[10]=g*C+b*k+m*H+f*K,r[14]=g*_+b*L+m*Q+f*de,r[3]=w*A+S*y+v*B+I*W,r[7]=w*x+S*T+v*G+I*z,r[11]=w*C+S*k+v*H+I*K,r[15]=w*_+S*L+v*Q+I*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*o*d+i*l*d+s*o*p-i*c*p)+b*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+i*a*p+r*o*u-i*l*u)+f*(-s*o*u-t*c*h+t*o*d+s*a*h-i*a*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],f=e[15],w=h*m*l-b*d*l+b*c*p-o*m*p-h*c*f+o*d*f,S=g*d*l-u*m*l-g*c*p+a*m*p+u*c*f-a*d*f,v=u*b*l-g*h*l+g*o*p-a*b*p-u*o*f+a*h*f,I=g*h*c-u*b*c-g*o*d+a*b*d+u*o*m-a*h*m,A=t*w+i*S+s*v+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/A;return e[0]=w*x,e[1]=(b*d*r-h*m*r-b*s*p+i*m*p+h*s*f-i*d*f)*x,e[2]=(o*m*r-b*c*r+b*s*l-i*m*l-o*s*f+i*c*f)*x,e[3]=(h*c*r-o*d*r-h*s*l+i*d*l+o*s*p-i*c*p)*x,e[4]=S*x,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*x,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*x,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*p+t*c*p)*x,e[8]=v*x,e[9]=(g*h*r-u*b*r-g*i*p+t*b*p+u*i*f-t*h*f)*x,e[10]=(a*b*r-g*o*r+g*i*l-t*b*l-a*i*f+t*o*f)*x,e[11]=(u*o*r-a*h*r-u*i*l+t*h*l+a*i*p-t*o*p)*x,e[12]=I*x,e[13]=(u*b*s-g*h*s+g*i*d-t*b*d-u*i*m+t*h*m)*x,e[14]=(g*o*s-a*b*s-g*i*c+t*b*c+a*i*m-t*o*m)*x,e[15]=(a*h*s-u*o*s+u*i*c-t*h*c-a*i*d+t*o*d)*x,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,g=r*h,b=a*u,m=a*h,f=o*h,w=c*l,S=c*u,v=c*h,I=i.x,A=i.y,x=i.z;return s[0]=(1-(b+f))*I,s[1]=(p+v)*I,s[2]=(g-S)*I,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(d+f))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+S)*x,s[9]=(m-w)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),o=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);let l=1/r,u=1/a,h=1/o;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=li){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===li)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Oa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*l,p=(i+s)*u,g,b;if(o===li)g=(a+r)*h,b=-2*h;else if(o===Oa)g=r*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ws=new U,In=new xt,gm=new U(0,0,0),bm=new U(1,1,1),Ai=new U,ma=new U,pn=new U,yu=new xt,Mu=new bn,Yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vm=0,Su=new U,Es=new bn,si=new xt,ga=new U,wr=new U,xm=new U,_m=new bn,wu=new U(1,0,0),Eu=new U(0,1,0),Tu=new U(0,0,1),Au={type:"added"},ym={type:"removed"},Ts={type:"childadded",child:null},Qo={type:"childremoved",child:null},ln=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Yn,i=new bn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ve}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(wu,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wu,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ga.copy(e):ga.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(wr,ga,this.up):si.lookAt(ga,wr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(si),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Au),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ym),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Au),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new U(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new U,ri=new U,ec=new U,ai=new U,As=new U,Cs=new U,Cu=new U,tc=new U,nc=new U,ic=new U,sc=new rt,rc=new rt,ac=new rt,Ji=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ln.subVectors(s,t),ri.subVectors(i,t),ec.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ri),c=Ln.dot(ec),l=ri.dot(ri),u=ri.dot(ec),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,i),ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(e,t,i,s){return Ln.subVectors(i,t),ri.subVectors(e,t),Ln.cross(ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ln.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,i),Cs.subVectors(r,i),tc.subVectors(e,i);let c=As.dot(tc),l=Cs.dot(tc);if(c<=0&&l<=0)return t.copy(i);nc.subVectors(e,s);let u=As.dot(nc),h=Cs.dot(nc);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(As,a);ic.subVectors(e,r);let p=As.dot(ic),g=Cs.dot(ic);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Cs,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Cu.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Cu,o);let f=1/(m+b+d);return a=b*f,o=d*f,t.copy(i).addScaledVector(As,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ba={h:0,s:0,l:0};function oc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Bl(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=oc(a,r,e+1/3),this.g=oc(a,r,e),this.b=oc(a,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return et.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Vt(Yt.r*255,0,255))*65536+Math.round(Vt(Yt.g*255,0,255))*256+Math.round(Vt(Yt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Yt.copy(this),t);let i=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=on){et.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,s=Yt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(ba);let i=Pr(Ci.h,ba.h,t),s=Pr(Ci.s,ba.s,t),r=Pr(Ci.l,ba.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new qe;qe.NAMES=Ed;var Mm=0,ts=class extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=hi(),this.name="",this.blending=Us,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=_c,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xc&&(i.blendSrc=this.blendSrc),this.blendDst!==_c&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends ts{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new U,va=new Fe,sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rl,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rl&&(e.usage=this.usage),e}};var Va=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ga=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var En=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Sm=0,wn=new xt,cc=new ln,Rs=new U,mn=new Xn,Er=new Xn,Ft=new U,Kn=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Ga:Va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new En(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(mn.min,Er.min),mn.expandByPoint(Ft),Ft.addVectors(mn.max,Er.max),mn.expandByPoint(Ft)):(mn.expandByPoint(Er.min),mn.expandByPoint(Er.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ft.fromBufferAttribute(o,l),c&&(Rs.fromBufferAttribute(e,l),Ft.add(Rs)),s=Math.max(s,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;let l=new U,u=new U,h=new U,d=new Fe,p=new Fe,g=new Fe,b=new U,m=new U;function f(C,_,y){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,y),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(T),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(T),o[C].add(b),o[_].add(b),o[y].add(b),c[C].add(m),c[_].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,_=w.length;C<_;++C){let y=w[C],T=y.start,k=y.count;for(let L=T,B=T+k;L<B;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new U,v=new U,I=new U,A=new U;function x(C){I.fromBufferAttribute(s,C),A.copy(I);let _=o[C];S.copy(_),S.sub(I.multiplyScalar(I.dot(_))).normalize(),v.crossVectors(A,_);let T=v.dot(c[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,T)}for(let C=0,_=w.length;C<_;++C){let y=w[C],T=y.start,k=y.count;for(let L=T,B=T+k;L<B;L+=3)x(e.getX(L+0)),x(e.getX(L+1)),x(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new sn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new xt,Wi=new Nr,xa=new Ur,Pu=new U,_a=new U,ya=new U,Ma=new U,lc=new U,Sa=new U,Iu=new U,wa=new U,ct=class extends ln{constructor(e=new Kn,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(lc.fromBufferAttribute(h,e),a?Sa.addScaledVector(lc,u):Sa.addScaledVector(lc.sub(t),u))}t.add(Sa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(xa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(xa,Pu)===null||Wi.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,I=S;v<I;v+=3){let A=o.getX(v),x=o.getX(v+1),C=o.getX(v+2);s=Ea(this,f,e,i,l,u,h,A,x,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let w=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=Ea(this,a,e,i,l,u,h,w,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,I=S;v<I;v+=3){let A=v,x=v+1,C=v+2;s=Ea(this,f,e,i,l,u,h,A,x,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let w=m,S=m+1,v=m+2;s=Ea(this,a,e,i,l,u,h,w,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wm(n,e,t,i,s,r,a,o){let c;if(e.side===Kt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===jn,o),c===null)return null;wa.copy(o),wa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(wa);return l<t.near||l>t.far?null:{distance:l,point:wa.clone(),object:n}}function Ea(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,_a),n.getVertexPosition(c,ya),n.getVertexPosition(l,Ma);let u=wm(n,e,t,i,_a,ya,Ma,Iu);if(u){let h=new U;Ji.getBarycoord(Iu,_a,ya,Ma,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,o,c,l,h,new Fe)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,o,c,l,h,new Fe)),a&&(u.normal=Ji.getInterpolatedAttribute(a,o,c,l,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};Ji.getNormal(_a,ya,Ma,d.normal),u.face=d,u.barycoord=h}return u}var ns=class n extends Kn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new En(l,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(h,2));function g(b,m,f,w,S,v,I,A,x,C,_){let y=v/x,T=I/C,k=v/2,L=I/2,B=A/2,G=x+1,H=C+1,Q=0,W=0,z=new U;for(let K=0;K<H;K++){let de=K*T-L;for(let ne=0;ne<G;ne++){let ce=ne*y-k;z[b]=ce*w,z[m]=de*S,z[f]=B,l.push(z.x,z.y,z.z),z[b]=0,z[m]=0,z[f]=A>0?1:-1,u.push(z.x,z.y,z.z),h.push(ne/x),h.push(1-K/C),Q+=1}}for(let K=0;K<C;K++)for(let de=0;de<x;de++){let ne=d+de+G*K,ce=d+de+G*(K+1),V=d+(de+1)+G*(K+1),Z=d+(de+1)+G*K;c.push(ne,ce,Z),c.push(ce,V,Z),W+=6}o.addGroup(p,W,_),p+=W,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function Em(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Td(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Tm={clone:Gs,merge:nn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends ts{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},$a=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new U,Lu=new Fe,Du=new Fe,Gt=class extends $a{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Du),t.subVectors(Du,Lu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Is=1,ll=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Ps,Is,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Ps,Is,e,t);r.layers=this.layers,this.add(r);let a=new Gt(Ps,Is,e,t);a.layers=this.layers,this.add(a);let o=new Gt(Ps,Is,e,t);o.layers=this.layers,this.add(o);let c=new Gt(Ps,Is,e,t);c.layers=this.layers,this.add(c);let l=new Gt(Ps,Is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wa=class extends cn{constructor(e,t,i,s,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:zs,super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hl=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Fn});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=Wn),new ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},hc=new U,Rm=new U,Pm=new Ve,Dn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hc.subVectors(i,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pm.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Ur,Ta=new U,Fr=class{constructor(e=new Dn,t=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],b=s[10],m=s[11],f=s[12],w=s[13],S=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,m-p,v-f).normalize(),i[1].setComponents(c+r,d+l,m+p,v+f).normalize(),i[2].setComponents(c+a,d+u,m+g,v+w).normalize(),i[3].setComponents(c-a,d-u,m-g,v-w).normalize(),i[4].setComponents(c-o,d-h,m-b,v-S).normalize(),t===li)i[5].setComponents(c+o,d+h,m+b,v+S).normalize();else if(t===Oa)i[5].setComponents(o,h,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ad(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Im(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],b=h[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let b=h[p];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $s=class n extends Kn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,p=[],g=[],b=[],m=[];for(let f=0;f<u;f++){let w=f*d-a;for(let S=0;S<l;S++){let v=S*h-r;g.push(v,-w,0),b.push(0,0,1),m.push(S/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let S=w+l*f,v=w+l*(f+1),I=w+1+l*(f+1),A=w+1+l*f;p.push(S,v,A),p.push(v,I,A)}this.setIndex(p),this.setAttribute("position",new En(g,3)),this.setAttribute("normal",new En(b,3)),this.setAttribute("uv",new En(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,tb=`#define STANDARD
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
}`,nb=`#define STANDARD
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
}`,ib=`#define TOON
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
}`,sb=`#define TOON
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
}`,rb=`uniform float size;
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,cb=`uniform vec3 color;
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
}`,lb=`uniform float rotation;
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
}`,hb=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Um,alphamap_pars_fragment:Nm,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:km,aomap_pars_fragment:zm,batching_pars_vertex:Bm,batching_vertex:Hm,begin_vertex:Vm,beginnormal_vertex:Gm,bsdfs:$m,iridescence_fragment:Wm,bumpmap_pars_fragment:qm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:Km,color_fragment:Jm,color_pars_fragment:Zm,color_pars_vertex:Qm,color_vertex:eg,common:tg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:ag,emissivemap_pars_fragment:og,colorspace_fragment:cg,colorspace_pars_fragment:lg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:bg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:Mg,lights_pars_begin:Sg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Cg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Ig,lights_fragment_maps:Lg,lights_fragment_end:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:kg,map_pars_fragment:zg,map_particle_fragment:Bg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:$g,morphcolor_vertex:Wg,morphnormal_vertex:qg,morphtarget_pars_vertex:jg,morphtarget_vertex:Xg,normal_fragment_begin:Yg,normal_fragment_maps:Kg,normal_pars_fragment:Jg,normal_pars_vertex:Zg,normal_vertex:Qg,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:c0,dithering_fragment:l0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:b0,skinning_pars_vertex:v0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:y0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:E0,transmission_pars_fragment:T0,uv_pars_fragment:A0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:P0,background_vert:I0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:k0,distanceRGBA_vert:z0,distanceRGBA_frag:B0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:G0,linedashed_frag:$0,meshbasic_vert:W0,meshbasic_frag:q0,meshlambert_vert:j0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:K0,meshnormal_vert:J0,meshnormal_frag:Z0,meshphong_vert:Q0,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ab,shadow_vert:ob,shadow_frag:cb,sprite_vert:lb,sprite_frag:hb},pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},$n={basic:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:nn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:nn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:nn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:nn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:nn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:nn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:nn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:nn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:nn([pe.common,pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:nn([pe.lights,pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};$n.physical={uniforms:nn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Aa={r:0,b:0,g:0},ji=new Yn,ub=new xt;function db(n,e,t,i,s,r,a){let o=new qe(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function b(w){let S=!1,v=g(w);v===null?f(o,c):v&&v.isColor&&(f(v,1),S=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,S){let v=g(S);v&&(v.isCubeTexture||v.mapping===no)?(u===void 0&&(u=new ct(new ns(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Gs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ji.copy(S.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(ji)),u.material.toneMapped=et.getTransfer(v.colorSpace)!==lt,(h!==v||d!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ct(new $s(2,2),new Jt({name:"BackgroundMaterial",uniforms:Gs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=et.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,S){w.getRGB(Aa,Td(n)),i.buffers.color.setClear(Aa.r,Aa.g,Aa.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),c=S,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:b,addToRenderList:m}}function fb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,T,k,L,B){let G=!1,H=h(L,k,T);r!==H&&(r=H,l(r.object)),G=p(y,L,k,B),G&&g(y,L,k,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(y,T,k,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,T,k){let L=k.wireframe===!0,B=i[y.id];B===void 0&&(B={},i[y.id]=B);let G=B[T.id];G===void 0&&(G={},B[T.id]=G);let H=G[L];return H===void 0&&(H=d(c()),G[L]=H),H}function d(y){let T=[],k=[],L=[];for(let B=0;B<t;B++)T[B]=0,k[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:k,attributeDivisors:L,object:y,attributes:{},index:null}}function p(y,T,k,L){let B=r.attributes,G=T.attributes,H=0,Q=k.getAttributes();for(let W in Q)if(Q[W].location>=0){let K=B[W],de=G[W];if(de===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),K===void 0||K.attribute!==de||de&&K.data!==de.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(y,T,k,L){let B={},G=T.attributes,H=0,Q=k.getAttributes();for(let W in Q)if(Q[W].location>=0){let K=G[W];K===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let de={};de.attribute=K,K&&K.data&&(de.data=K.data),B[W]=de,H++}r.attributes=B,r.attributesNum=H,r.index=L}function b(){let y=r.newAttributes;for(let T=0,k=y.length;T<k;T++)y[T]=0}function m(y){f(y,0)}function f(y,T){let k=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;k[y]=1,L[y]===0&&(n.enableVertexAttribArray(y),L[y]=1),B[y]!==T&&(n.vertexAttribDivisor(y,T),B[y]=T)}function w(){let y=r.newAttributes,T=r.enabledAttributes;for(let k=0,L=T.length;k<L;k++)T[k]!==y[k]&&(n.disableVertexAttribArray(k),T[k]=0)}function S(y,T,k,L,B,G,H){H===!0?n.vertexAttribIPointer(y,T,k,B,G):n.vertexAttribPointer(y,T,k,L,B,G)}function v(y,T,k,L){b();let B=L.attributes,G=k.getAttributes(),H=T.defaultAttributeValues;for(let Q in G){let W=G[Q];if(W.location>=0){let z=B[Q];if(z===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let K=z.normalized,de=z.itemSize,ne=e.get(z);if(ne===void 0)continue;let ce=ne.buffer,V=ne.type,Z=ne.bytesPerElement,fe=V===n.INT||V===n.UNSIGNED_INT||z.gpuType===Ul;if(z.isInterleavedBufferAttribute){let ue=z.data,Ie=ue.stride,Oe=z.offset;if(ue.isInstancedInterleavedBuffer){for(let We=0;We<W.locationSize;We++)f(W.location+We,ue.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let We=0;We<W.locationSize;We++)m(W.location+We);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let We=0;We<W.locationSize;We++)S(W.location+We,de/W.locationSize,V,K,Ie*Z,(Oe+de/W.locationSize*We)*Z,fe)}else{if(z.isInstancedBufferAttribute){for(let ue=0;ue<W.locationSize;ue++)f(W.location+ue,z.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ue=0;ue<W.locationSize;ue++)m(W.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let ue=0;ue<W.locationSize;ue++)S(W.location+ue,de/W.locationSize,V,K,de*Z,de/W.locationSize*ue*Z,fe)}}else if(H!==void 0){let K=H[Q];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}w()}function I(){C();for(let y in i){let T=i[y];for(let k in T){let L=T[k];for(let B in L)u(L[B].object),delete L[B];delete T[k]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let T=i[y.id];for(let k in T){let L=T[k];for(let B in L)u(L[B].object),delete L[B];delete T[k]}delete i[y.id]}function x(y){for(let T in i){let k=i[T];if(k[y.id]===void 0)continue;let L=k[y.id];for(let B in L)u(L[B].object),delete L[B];delete k[y.id]}}function C(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:w}}function pb(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*d[b];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Nn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let C=x===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==ci&&!C)}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:I,maxSamples:A}}function gb(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Dn,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let w=r?0:i,S=w*4,v=f.clippingState||null;c.value=v,v=u(g,d,S,p);for(let I=0;I!==S;++I)v[I]=t[I];f.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let f=p+b*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==b;++S,v+=4)a.copy(h[S]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function bb(n){let e=new WeakMap;function t(a,o){return o===Cc?a.mapping=zs:o===Rc&&(a.mapping=Bs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Cc||o===Rc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new hl(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ws=class extends $a{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,Uu=[.125,.215,.35,.446,.526,.582],Zi=20,uc=new Ws,Nu=new qe,dc=null,fc=0,pc=0,mc=!1,Yi=(1+Math.sqrt(5))/2,Ls=1/Yi,Fu=[new U(-Yi,Ls,0),new U(Yi,Ls,0),new U(-Ls,0,Yi),new U(Ls,0,Yi),new U(0,Yi,-Ls),new U(0,Yi,Ls),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,Ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:os,format:Nn,colorSpace:Ks,depthBuffer:!1},s=Ou(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vb(r)),this._blurMaterial=xb(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,uc)}_sceneToCubeUV(e,t,i,s){let o=new Gt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Nu),u.toneMapping=qn,u.autoClear=!1;let p=new Li({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new ct(new ns,p),b=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,b=!0):(p.color.copy(Nu),b=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):w===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let S=this._cubeSize;Ca(s,w*S,f>2?S:0,S,S),u.setRenderTarget(s),b&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===zs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ca(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,uc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fu[(s-r-1)%Fu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let f=[],w=0;for(let x=0;x<Zi;++x){let C=x/b,_=Math.exp(-C*C/2);f.push(_),x===0?w+=_:x<m&&(w+=2*_)}for(let x=0;x<f.length;x++)f[x]=f[x]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let v=this._sizeLods[s],I=3*v*(s>S-Ds?s-S+Ds:0),A=4*(this._cubeSize-v);Ca(t,I,A,3*v,2*v),c.setRenderTarget(t),c.render(h,uc)}};function vb(n){let e=[],t=[],i=[],s=n,r=n-Ds+1+Uu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Ds?c=Uu[a-n+Ds-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,b=3,m=2,f=1,w=new Float32Array(b*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let A=0;A<p;A++){let x=A%3*2/3-1,C=A>2?0:-1,_=[x,C,0,x+2/3,C,0,x+2/3,C+1,0,x,C,0,x+2/3,C+1,0,x,C+1,0];w.set(_,b*g*A),S.set(d,m*g*A);let y=[A,A,A,A,A,A];v.set(y,f*g*A)}let I=new Kn;I.setAttribute("position",new sn(w,b)),I.setAttribute("uv",new sn(S,m)),I.setAttribute("faceIndex",new sn(v,f)),e.push(I),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ou(n,e,t){let i=new kt(n,e,t);return i.texture.mapping=no,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function xb(n,e,t){let i=new Float32Array(Zi),s=new U(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ku(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function zu(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function _b(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Cc||c===Rc,u=c===zs||c===Bs;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new qs(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new qs(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function yb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mb(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let m=0,f=b.length;m<f;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let b=p[g];for(let m=0,f=b.length;m<f;m++)e.update(b[m],n.ARRAY_BUFFER)}}function l(h){let d=[],p=h.index,g=h.attributes.position,b=0;if(p!==null){let w=p.array;b=p.version;for(let S=0,v=w.length;S<v;S+=3){let I=w[S+0],A=w[S+1],x=w[S+2];d.push(I,A,A,x,x,I)}}else if(g!==void 0){let w=g.array;b=g.version;for(let S=0,v=w.length/3-1;S<v;S+=3){let I=S+0,A=S+1,x=S+2;d.push(I,A,A,x,x,I)}}else return;let m=new(wd(d)?Ga:Va)(d,1);m.version=b;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Sb(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,b,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*b[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Eb(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let _=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let v=o.attributes.position.count*S,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*I*4*h),x=new Ba(A,v,I,h);x.type=ci,x.needsUpdate=!0;let C=S*4;for(let y=0;y<h;y++){let T=m[y],k=f[y],L=w[y],B=v*I*4*y;for(let G=0;G<T.count;G++){let H=G*C;p===!0&&(s.fromBufferAttribute(T,G),A[B+H+0]=s.x,A[B+H+1]=s.y,A[B+H+2]=s.z,A[B+H+3]=0),g===!0&&(s.fromBufferAttribute(k,G),A[B+H+4]=s.x,A[B+H+5]=s.y,A[B+H+6]=s.z,A[B+H+7]=0),b===!0&&(s.fromBufferAttribute(L,G),A[B+H+8]=s.x,A[B+H+9]=s.y,A[B+H+10]=s.z,A[B+H+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Fe(v,I)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var js=class extends cn{constructor(e,t,i,s,r,a,o,c,l,u=Ns){if(u!==Ns&&u!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ns&&(i=fi),i===void 0&&u===Vs&&(i=Hs),super(null,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ot,this.minFilter=c!==void 0?c:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cd=new cn,Bu=new js(1,1),Rd=new Ba,Pd=new cl,Id=new Wa,Hu=[],Vu=[],Gu=new Float32Array(16),$u=new Float32Array(9),Wu=new Float32Array(4);function Js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function so(n,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ab(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function Ib(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Wu.set(i),n.uniformMatrix2fv(this.addr,!1,Wu),Lt(t,i)}}function Lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;$u.set(i),n.uniformMatrix3fv(this.addr,!1,$u),Lt(t,i)}}function Db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;Gu.set(i),n.uniformMatrix4fv(this.addr,!1,Gu),Lt(t,i)}}function Ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function kb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Vb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Bu.compareFunction=yd,r=Bu):r=Cd,t.setTexture2D(e||r,s)}function Gb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pd,s)}function $b(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Id,s)}function Wb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rd,s)}function qb(n){switch(n){case 5126:return Ab;case 35664:return Cb;case 35665:return Rb;case 35666:return Pb;case 35674:return Ib;case 35675:return Lb;case 35676:return Db;case 5124:case 35670:return Ub;case 35667:case 35671:return Nb;case 35668:case 35672:return Fb;case 35669:case 35673:return Ob;case 5125:return kb;case 36294:return zb;case 36295:return Bb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Wb}}function jb(n,e){n.uniform1fv(this.addr,e)}function Xb(n,e){let t=Js(e,this.size,2);n.uniform2fv(this.addr,t)}function Yb(n,e){let t=Js(e,this.size,3);n.uniform3fv(this.addr,t)}function Kb(n,e){let t=Js(e,this.size,4);n.uniform4fv(this.addr,t)}function Jb(n,e){let t=Js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zb(n,e){let t=Js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qb(n,e){let t=Js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ev(n,e){n.uniform1iv(this.addr,e)}function tv(n,e){n.uniform2iv(this.addr,e)}function nv(n,e){n.uniform3iv(this.addr,e)}function iv(n,e){n.uniform4iv(this.addr,e)}function sv(n,e){n.uniform1uiv(this.addr,e)}function rv(n,e){n.uniform2uiv(this.addr,e)}function av(n,e){n.uniform3uiv(this.addr,e)}function ov(n,e){n.uniform4uiv(this.addr,e)}function cv(n,e,t){let i=this.cache,s=e.length,r=so(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Cd,r[a])}function lv(n,e,t){let i=this.cache,s=e.length,r=so(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pd,r[a])}function hv(n,e,t){let i=this.cache,s=e.length,r=so(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Id,r[a])}function uv(n,e,t){let i=this.cache,s=e.length,r=so(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rd,r[a])}function dv(n){switch(n){case 5126:return jb;case 35664:return Xb;case 35665:return Yb;case 35666:return Kb;case 35674:return Jb;case 35675:return Zb;case 35676:return Qb;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}var ul=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qb(t.type)}},dl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}},fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},gc=/(\w+)(\])?(\[|\.)?/g;function qu(n,e){n.seq.push(e),n.map[e.id]=e}function fv(n,e,t){let i=n.name,s=i.length;for(gc.lastIndex=0;;){let r=gc.exec(i),a=gc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qu(t,l===void 0?new ul(o,n,e):new dl(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new fl(o),qu(t,h)),t=h}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);fv(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ju(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var pv=37297,mv=0;function gv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Xu=new Ve;function bv(n){et._getMatrix(Xu,et.workingColorSpace,n);let e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case io:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+gv(n.getShaderSource(e),a)}else return s}function vv(n,e){let t=bv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(n,e){let t;switch(e){case Rp:t="Linear";break;case Pp:t="Reinhard";break;case Ip:t="Cineon";break;case Lp:t="ACESFilmic";break;case Up:t="AgX";break;case Np:t="Neutral";break;case Dp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ra=new U;function _v(){et.getLuminanceCoefficients(Ra);let n=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Mv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cr(n){return n!==""}function Ku(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ju(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(n){return n.replace(wv,Tv)}var Ev=new Map;function Tv(n,e){let t=$e[e];if(t===void 0){let i=Ev.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pl(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(n){return n.replace(Av,Cv)}function Cv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Rv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===od?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Pv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zs:case Bs:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Iv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Bs&&(e="ENVMAP_MODE_REFRACTION"),e}function Lv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case cd:e="ENVMAP_BLENDING_MULTIPLY";break;case Ap:e="ENVMAP_BLENDING_MIX";break;case Cp:e="ENVMAP_BLENDING_ADD";break}return e}function Dv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Uv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Rv(t),l=Pv(t),u=Iv(t),h=Lv(t),d=Dv(t),p=yv(t),g=Mv(r),b=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),f.length>0&&(f+=`
`)):(m=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),f=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?$e.tonemapping_pars_fragment:"",t.toneMapping!==qn?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,vv("linearToOutputTexel",t.outputColorSpace),_v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=pl(a),a=Ku(a,t),a=Ju(a,t),o=pl(o),o=Ku(o,t),o=Ju(o,t),a=Zu(a),o=Zu(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+m+a,v=w+f+o,I=ju(s,s.VERTEX_SHADER,S),A=ju(s,s.FRAGMENT_SHADER,v);s.attachShader(b,I),s.attachShader(b,A),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function x(T){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(b).trim(),L=s.getShaderInfoLog(I).trim(),B=s.getShaderInfoLog(A).trim(),G=!0,H=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,I,A);else{let Q=Yu(s,I,"vertex"),W=Yu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+Q+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||B==="")&&(H=!1);H&&(T.diagnostics={runnable:G,programLog:k,vertexShader:{log:L,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(I),s.deleteShader(A),C=new Os(s,b),_=Sv(s,b)}let C;this.getUniforms=function(){return C===void 0&&x(this),C};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,pv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=I,this.fragmentShader=A,this}var Nv=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gl(e),t.set(e,i)),i}},gl=class{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}};function Fv(n,e,t,i,s,r,a){let o=new Ha,c=new ml,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,T,k,L){let B=k.fog,G=L.geometry,H=_.isMeshStandardMaterial?k.environment:null,Q=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),W=Q&&Q.mapping===no?Q.image.height:null,z=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let K=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=K!==void 0?K.length:0,ne=0;G.morphAttributes.position!==void 0&&(ne=1),G.morphAttributes.normal!==void 0&&(ne=2),G.morphAttributes.color!==void 0&&(ne=3);let ce,V,Z,fe;if(z){let at=$n[z];ce=at.vertexShader,V=at.fragmentShader}else ce=_.vertexShader,V=_.fragmentShader,c.update(_),Z=c.getVertexShaderID(_),fe=c.getFragmentShaderID(_);let ue=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,We=L.isBatchedMesh===!0,ft=!!_.map,Xe=!!_.matcap,_t=!!Q,O=!!_.aoMap,Mn=!!_.lightMap,Ye=!!_.bumpMap,Ke=!!_.normalMap,Ue=!!_.displacementMap,gt=!!_.emissiveMap,De=!!_.metalnessMap,R=!!_.roughnessMap,M=_.anisotropy>0,q=_.clearcoat>0,ie=_.dispersion>0,re=_.iridescence>0,te=_.sheen>0,Ce=_.transmission>0,ge=M&&!!_.anisotropyMap,ye=q&&!!_.clearcoatMap,Qe=q&&!!_.clearcoatNormalMap,le=q&&!!_.clearcoatRoughnessMap,Me=re&&!!_.iridescenceMap,Ne=re&&!!_.iridescenceThicknessMap,ke=te&&!!_.sheenColorMap,Se=te&&!!_.sheenRoughnessMap,Je=!!_.specularMap,Ge=!!_.specularColorMap,pt=!!_.specularIntensityMap,D=Ce&&!!_.transmissionMap,me=Ce&&!!_.thicknessMap,J=!!_.gradientMap,se=!!_.alphaMap,xe=_.alphaTest>0,be=!!_.alphaHash,Be=!!_.extensions,wt=qn;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(wt=n.toneMapping);let jt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:V,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:We,batchingColor:We&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ks,alphaToCoverage:!!_.alphaToCoverage,map:ft,matcap:Xe,envMap:_t,envMapMode:_t&&Q.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:Mn,bumpMap:Ye,normalMap:Ke,displacementMap:d&&Ue,emissiveMap:gt,normalMapObjectSpace:Ke&&_.normalMapType===zp,normalMapTangentSpace:Ke&&_.normalMapType===_d,metalnessMap:De,roughnessMap:R,anisotropy:M,anisotropyMap:ge,clearcoat:q,clearcoatMap:ye,clearcoatNormalMap:Qe,clearcoatRoughnessMap:le,dispersion:ie,iridescence:re,iridescenceMap:Me,iridescenceThicknessMap:Ne,sheen:te,sheenColorMap:ke,sheenRoughnessMap:Se,specularMap:Je,specularColorMap:Ge,specularIntensityMap:pt,transmission:Ce,transmissionMap:D,thicknessMap:me,gradientMap:J,opaque:_.transparent===!1&&_.blending===Us&&_.alphaToCoverage===!1,alphaMap:se,alphaTest:xe,alphaHash:be,combine:_.combine,mapUv:ft&&b(_.map.channel),aoMapUv:O&&b(_.aoMap.channel),lightMapUv:Mn&&b(_.lightMap.channel),bumpMapUv:Ye&&b(_.bumpMap.channel),normalMapUv:Ke&&b(_.normalMap.channel),displacementMapUv:Ue&&b(_.displacementMap.channel),emissiveMapUv:gt&&b(_.emissiveMap.channel),metalnessMapUv:De&&b(_.metalnessMap.channel),roughnessMapUv:R&&b(_.roughnessMap.channel),anisotropyMapUv:ge&&b(_.anisotropyMap.channel),clearcoatMapUv:ye&&b(_.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&b(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&b(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&b(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&b(_.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&b(_.sheenColorMap.channel),sheenRoughnessMapUv:Se&&b(_.sheenRoughnessMap.channel),specularMapUv:Je&&b(_.specularMap.channel),specularColorMapUv:Ge&&b(_.specularColorMap.channel),specularIntensityMapUv:pt&&b(_.specularIntensityMap.channel),transmissionMapUv:D&&b(_.transmissionMap.channel),thicknessMapUv:me&&b(_.thicknessMap.channel),alphaMapUv:se&&b(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ke||M),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(ft||se),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ie,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:ft&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gn,flipSided:_.side===Kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function f(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)y.push(T),y.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(w(y,_),S(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function w(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function S(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function v(_){let y=g[_.type],T;if(y){let k=$n[y];T=Tm.clone(k.uniforms)}else T=_.uniforms;return T}function I(_,y){let T;for(let k=0,L=u.length;k<L;k++){let B=u[k];if(B.cacheKey===y){T=B,++T.usedTimes;break}}return T===void 0&&(T=new Uv(n,y,_,r),u.push(T)),T}function A(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function x(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:I,releaseProgram:A,releaseShaderCache:x,programs:u,dispose:C}}function Ov(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function kv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ed(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function td(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,g,b,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=b,f.group=m),e++,f}function o(h,d,p,g,b,m){let f=a(h,d,p,g,b,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,b,m){let f=a(h,d,p,g,b,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||kv),i.length>1&&i.sort(d||ed),s.length>1&&s.sort(d||ed)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function zv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new td,n.set(i,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Hv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Vv=0;function Gv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $v(n){let e=new Bv,t=Hv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new xt,a=new xt;function o(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,w=0,S=0,v=0,I=0,A=0,x=0;l.sort(Gv);for(let _=0,y=l.length;_<y;_++){let T=l[_],k=T.color,L=T.intensity,B=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=k.r*L,h+=k.g*L,d+=k.b*L;else if(T.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(T.sh.coefficients[H],L);x++}else if(T.isDirectionalLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,W=t.get(T);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=T.shadow.matrix,w++}i.directional[p]=H,p++}else if(T.isSpotLight){let H=e.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(k).multiplyScalar(L),H.distance=B,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,i.spot[b]=H;let Q=T.shadow;if(T.map&&(i.spotLightMap[I]=T.map,I++,Q.updateMatrices(T),T.castShadow&&A++),i.spotLightMatrix[b]=Q.matrix,T.castShadow){let W=t.get(T);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[b]=W,i.spotShadowMap[b]=G,v++}b++}else if(T.isRectAreaLight){let H=e.get(T);H.color.copy(k).multiplyScalar(L),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=H,m++}else if(T.isPointLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let Q=T.shadow,W=t.get(T);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=H,g++}else if(T.isHemisphereLight){let H=e.get(T);H.skyColor.copy(T.color).multiplyScalar(L),H.groundColor.copy(T.groundColor).multiplyScalar(L),i.hemi[f]=H,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==I||C.numLightProbes!==x)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=x,C.directionalLength=p,C.pointLength=g,C.spotLength=b,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=I,C.numLightProbes=x,i.version=Vv++)}function c(l,u){let h=0,d=0,p=0,g=0,b=0,m=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let S=l[f];if(S.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(S.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let v=i.hemi[b];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:i}}function nd(n){let e=new $v(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Wv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nd(n),e.set(s,[o])):r>=a.length?(o=new nd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var bl=class extends ts{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends ts{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`;function Xv(n,e,t){let i=new Fr,s=new Fe,r=new Fe,a=new rt,o=new bl({depthPacking:kp}),c=new vl,l={},u=t.maxTextureSize,h={[jn]:Kt,[Kt]:jn,[gn]:gn},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:qv,fragmentShader:jv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Kn;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let f=this.type;this.render=function(A,x,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Fn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=f!==oi&&this.type===oi,B=f===oi&&this.type!==oi;for(let G=0,H=A.length;G<H;G++){let Q=A[G],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let z=W.getFrameExtents();if(s.multiply(z),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,W.mapSize.y=r.y)),W.map===null||L===!0||B===!0){let de=this.type!==oi?{minFilter:Ot,magFilter:Ot}:{};W.map!==null&&W.map.dispose(),W.map=new kt(s.x,s.y,de),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let K=W.getViewportCount();for(let de=0;de<K;de++){let ne=W.getViewport(de);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),k.viewport(a),W.updateMatrices(Q,de),i=W.getFrustum(),v(x,C,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===oi&&w(W,C),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,T)};function w(A,x){let C=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kt(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,C,d,b,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,C,p,b,null)}function S(A,x,C,_){let y=null,T=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)y=T;else if(y=C.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let k=y.uuid,L=x.uuid,B=l[k];B===void 0&&(B={},l[k]=B);let G=B[L];G===void 0&&(G=y.clone(),B[L]=G,x.addEventListener("dispose",I)),y=G}if(y.visible=x.visible,y.wireframe=x.wireframe,_===oi?y.side=x.shadowSide!==null?x.shadowSide:x.side:y.side=x.shadowSide!==null?x.shadowSide:h[x.side],y.alphaMap=x.alphaMap,y.alphaTest=x.alphaTest,y.map=x.map,y.clipShadows=x.clipShadows,y.clippingPlanes=x.clippingPlanes,y.clipIntersection=x.clipIntersection,y.displacementMap=x.displacementMap,y.displacementScale=x.displacementScale,y.displacementBias=x.displacementBias,y.wireframeLinewidth=x.wireframeLinewidth,y.linewidth=x.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=n.properties.get(y);k.light=C}return y}function v(A,x,C,_,y){if(A.visible===!1)return;if(A.layers.test(x.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===oi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let L=e.update(A),B=A.material;if(Array.isArray(B)){let G=L.groups;for(let H=0,Q=G.length;H<Q;H++){let W=G[H],z=B[W.materialIndex];if(z&&z.visible){let K=S(A,z,_,y);A.onBeforeShadow(n,A,x,C,L,K,W),n.renderBufferDirect(C,null,L,K,A,W),A.onAfterShadow(n,A,x,C,L,K,W)}}}else if(B.visible){let G=S(A,B,_,y);A.onBeforeShadow(n,A,x,C,L,G,null),n.renderBufferDirect(C,null,L,G,A,null),A.onAfterShadow(n,A,x,C,L,G,null)}}let k=A.children;for(let L=0,B=k.length;L<B;L++)v(k[L],x,C,_,y)}function I(A){A.target.removeEventListener("dispose",I);for(let C in l){let _=l[C],y=A.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Yv={[yc]:Mc,[Sc]:Tc,[wc]:Ac,[ks]:Ec,[Mc]:yc,[Tc]:Sc,[Ac]:wc,[Ec]:ks};function Kv(n,e){function t(){let D=!1,me=new rt,J=null,se=new rt(0,0,0,0);return{setMask:function(xe){J!==xe&&!D&&(n.colorMask(xe,xe,xe,xe),J=xe)},setLocked:function(xe){D=xe},setClear:function(xe,be,Be,wt,jt){jt===!0&&(xe*=wt,be*=wt,Be*=wt),me.set(xe,be,Be,wt),se.equals(me)===!1&&(n.clearColor(xe,be,Be,wt),se.copy(me))},reset:function(){D=!1,J=null,se.set(-1,0,0,0)}}}function i(){let D=!1,me=!1,J=null,se=null,xe=null;return{setReversed:function(be){if(me!==be){let Be=e.get("EXT_clip_control");me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);let wt=xe;xe=null,this.setClear(wt)}me=be},getReversed:function(){return me},setTest:function(be){be?ue(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(be){J!==be&&!D&&(n.depthMask(be),J=be)},setFunc:function(be){if(me&&(be=Yv[be]),se!==be){switch(be){case yc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case wc:n.depthFunc(n.EQUAL);break;case Ec:n.depthFunc(n.GEQUAL);break;case Tc:n.depthFunc(n.GREATER);break;case Ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=be}},setLocked:function(be){D=be},setClear:function(be){xe!==be&&(me&&(be=1-be),n.clearDepth(be),xe=be)},reset:function(){D=!1,J=null,se=null,xe=null,me=!1}}}function s(){let D=!1,me=null,J=null,se=null,xe=null,be=null,Be=null,wt=null,jt=null;return{setTest:function(at){D||(at?ue(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(at){me!==at&&!D&&(n.stencilMask(at),me=at)},setFunc:function(at,Cn,ei){(J!==at||se!==Cn||xe!==ei)&&(n.stencilFunc(at,Cn,ei),J=at,se=Cn,xe=ei)},setOp:function(at,Cn,ei){(be!==at||Be!==Cn||wt!==ei)&&(n.stencilOp(at,Cn,ei),be=at,Be=Cn,wt=ei)},setLocked:function(at){D=at},setClear:function(at){jt!==at&&(n.clearStencil(at),jt=at)},reset:function(){D=!1,me=null,J=null,se=null,xe=null,be=null,Be=null,wt=null,jt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,w=null,S=null,v=null,I=null,A=null,x=new qe(0,0,0),C=0,_=!1,y=null,T=null,k=null,L=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let z=null,K={},de=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),ce=new rt().fromArray(de),V=new rt().fromArray(ne);function Z(D,me,J,se){let xe=new Uint8Array(4),be=n.createTexture();n.bindTexture(D,be),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<J;Be++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(me+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return be}let fe={};fe[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(ks),Ye(!1),Ke(su),ue(n.CULL_FACE),O(Fn);function ue(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ie(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Oe(D,me){return h[D]!==me?(n.bindFramebuffer(D,me),h[D]=me,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=me),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=me),!0):!1}function We(D,me){let J=p,se=!1;if(D){J=d.get(me),J===void 0&&(J=[],d.set(me,J));let xe=D.textures;if(J.length!==xe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Be=xe.length;be<Be;be++)J[be]=n.COLOR_ATTACHMENT0+be;J.length=xe.length,se=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,se=!0);se&&n.drawBuffers(J)}function ft(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Xe={[Ki]:n.FUNC_ADD,[hp]:n.FUNC_SUBTRACT,[up]:n.FUNC_REVERSE_SUBTRACT};Xe[dp]=n.MIN,Xe[fp]=n.MAX;let _t={[pp]:n.ZERO,[mp]:n.ONE,[gp]:n.SRC_COLOR,[xc]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[vp]:n.DST_ALPHA,[bp]:n.ONE_MINUS_SRC_COLOR,[_c]:n.ONE_MINUS_SRC_ALPHA,[yp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[Ep]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function O(D,me,J,se,xe,be,Be,wt,jt,at){if(D===Fn){b===!0&&(Ie(n.BLEND),b=!1);return}if(b===!1&&(ue(n.BLEND),b=!0),D!==lp){if(D!==m||at!==_){if((f!==Ki||v!==Ki)&&(n.blendEquation(n.FUNC_ADD),f=Ki,v=Ki),at)switch(D){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,S=null,I=null,A=null,x.set(0,0,0),C=0,m=D,_=at}return}xe=xe||me,be=be||J,Be=Be||se,(me!==f||xe!==v)&&(n.blendEquationSeparate(Xe[me],Xe[xe]),f=me,v=xe),(J!==w||se!==S||be!==I||Be!==A)&&(n.blendFuncSeparate(_t[J],_t[se],_t[be],_t[Be]),w=J,S=se,I=be,A=Be),(wt.equals(x)===!1||jt!==C)&&(n.blendColor(wt.r,wt.g,wt.b,jt),x.copy(wt),C=jt),m=D,_=!1}function Mn(D,me){D.side===gn?Ie(n.CULL_FACE):ue(n.CULL_FACE);let J=D.side===Kt;me&&(J=!J),Ye(J),D.blending===Us&&D.transparent===!1?O(Fn):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let se=D.stencilWrite;o.setTest(se),se&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),gt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function Ke(D){D!==ap?(ue(n.CULL_FACE),D!==T&&(D===su?n.cullFace(n.BACK):D===op?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),T=D}function Ue(D){D!==k&&(H&&n.lineWidth(D),k=D)}function gt(D,me,J){D?(ue(n.POLYGON_OFFSET_FILL),(L!==me||B!==J)&&(n.polygonOffset(me,J),L=me,B=J)):Ie(n.POLYGON_OFFSET_FILL)}function De(D){D?ue(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function R(D){D===void 0&&(D=n.TEXTURE0+G-1),z!==D&&(n.activeTexture(D),z=D)}function M(D,me,J){J===void 0&&(z===null?J=n.TEXTURE0+G-1:J=z);let se=K[J];se===void 0&&(se={type:void 0,texture:void 0},K[J]=se),(se.type!==D||se.texture!==me)&&(z!==J&&(n.activeTexture(J),z=J),n.bindTexture(D,me||fe[D]),se.type=D,se.texture=me)}function q(){let D=K[z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(D){ce.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ce.copy(D))}function Se(D){V.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),V.copy(D))}function Je(D,me){let J=l.get(me);J===void 0&&(J=new WeakMap,l.set(me,J));let se=J.get(D);se===void 0&&(se=n.getUniformBlockIndex(me,D.name),J.set(D,se))}function Ge(D,me){let se=l.get(me).get(D);c.get(me)!==se&&(n.uniformBlockBinding(me,se,D.__bindingPointIndex),c.set(me,se))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},z=null,K={},h={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,w=null,S=null,v=null,I=null,A=null,x=new qe(0,0,0),C=0,_=!1,y=null,T=null,k=null,L=null,B=null,ce.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Ie,bindFramebuffer:Oe,drawBuffers:We,useProgram:ft,setBlending:O,setMaterial:Mn,setFlipSided:Ye,setCullFace:Ke,setLineWidth:Ue,setPolygonOffset:gt,setScissorTest:De,activeTexture:R,bindTexture:M,unbindTexture:q,compressedTexImage2D:ie,compressedTexImage3D:re,texImage2D:Me,texImage3D:Ne,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:Qe,texStorage3D:le,texSubImage2D:te,texSubImage3D:Ce,compressedTexSubImage2D:ge,compressedTexSubImage3D:ye,scissor:ke,viewport:Se,reset:pt}}function id(n,e,t,i){let s=Jv(i);switch(t){case fd:return n*e;case md:return n*e;case gd:return n*e*2;case bd:return n*e/s.components*s.byteLength;case Ol:return n*e/s.components*s.byteLength;case vd:return n*e*2/s.components*s.byteLength;case kl:return n*e*2/s.components*s.byteLength;case pd:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case zl:return n*e*4/s.components*s.byteLength;case Ia:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Nc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case Uc:return Math.max(n,8)*Math.max(e,8)/2;case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Na:case Qc:case el:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xd:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nl:case il:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jv(n){switch(n){case di:case hd:return{byteLength:1,components:1};case Lr:case ud:case os:return{byteLength:2,components:1};case Nl:case Fl:return{byteLength:2,components:4};case fi:case Ul:case ci:return{byteLength:4,components:1};case dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Zv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):ka("canvas")}function b(R,M,q){let ie=1,re=De(R);if((re.width>q||re.height>q)&&(ie=q/Math.max(re.width,re.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let te=Math.floor(ie*re.width),Ce=Math.floor(ie*re.height);h===void 0&&(h=g(te,Ce));let ge=M?g(te,Ce):h;return ge.width=te,ge.height=Ce,ge.getContext("2d").drawImage(R,0,0,te,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+Ce+")."),ge}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,M,q,ie,re=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te=M;if(M===n.RED&&(q===n.FLOAT&&(te=n.R32F),q===n.HALF_FLOAT&&(te=n.R16F),q===n.UNSIGNED_BYTE&&(te=n.R8)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.R8UI),q===n.UNSIGNED_SHORT&&(te=n.R16UI),q===n.UNSIGNED_INT&&(te=n.R32UI),q===n.BYTE&&(te=n.R8I),q===n.SHORT&&(te=n.R16I),q===n.INT&&(te=n.R32I)),M===n.RG&&(q===n.FLOAT&&(te=n.RG32F),q===n.HALF_FLOAT&&(te=n.RG16F),q===n.UNSIGNED_BYTE&&(te=n.RG8)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RG8UI),q===n.UNSIGNED_SHORT&&(te=n.RG16UI),q===n.UNSIGNED_INT&&(te=n.RG32UI),q===n.BYTE&&(te=n.RG8I),q===n.SHORT&&(te=n.RG16I),q===n.INT&&(te=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RGB8UI),q===n.UNSIGNED_SHORT&&(te=n.RGB16UI),q===n.UNSIGNED_INT&&(te=n.RGB32UI),q===n.BYTE&&(te=n.RGB8I),q===n.SHORT&&(te=n.RGB16I),q===n.INT&&(te=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),q===n.UNSIGNED_INT&&(te=n.RGBA32UI),q===n.BYTE&&(te=n.RGBA8I),q===n.SHORT&&(te=n.RGBA16I),q===n.INT&&(te=n.RGBA32I)),M===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),M===n.RGBA){let Ce=re?io:et.getTransfer(ie);q===n.FLOAT&&(te=n.RGBA32F),q===n.HALF_FLOAT&&(te=n.RGBA16F),q===n.UNSIGNED_BYTE&&(te=Ce===lt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(R,M){let q;return R?M===null||M===fi||M===Hs?q=n.DEPTH24_STENCIL8:M===ci?q=n.DEPTH32F_STENCIL8:M===Lr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===Hs?q=n.DEPTH_COMPONENT24:M===ci?q=n.DEPTH_COMPONENT32F:M===Lr&&(q=n.DEPTH_COMPONENT16),q}function I(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ot&&R.minFilter!==Wn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),C(M),M.isVideoTexture&&u.delete(M)}function x(R){let M=R.target;M.removeEventListener("dispose",x),y(M)}function C(R){let M=i.get(R);if(M.__webglInit===void 0)return;let q=R.source,ie=d.get(q);if(ie){let re=ie[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&_(R),Object.keys(ie).length===0&&d.delete(q)}i.remove(R)}function _(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let q=R.source,ie=d.get(q);delete ie[M.__cacheKey],a.memory.textures--}function y(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let re=0;re<M.__webglFramebuffer[ie].length;re++)n.deleteFramebuffer(M.__webglFramebuffer[ie][re]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=R.textures;for(let ie=0,re=q.length;ie<re;ie++){let te=i.get(q[ie]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(q[ie])}i.remove(R)}let T=0;function k(){T=0}function L(){let R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function B(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function G(R,M){let q=i.get(R);if(R.isVideoTexture&&Ue(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let ie=R.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(q,R,M);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function H(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){V(q,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function Q(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){V(q,R,M);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function W(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){Z(q,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let z={[Pc]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Ic]:n.MIRRORED_REPEAT},K={[Ot]:n.NEAREST,[Fp]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[Go]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},de={[Bp]:n.NEVER,[qp]:n.ALWAYS,[Hp]:n.LESS,[yd]:n.LEQUAL,[Vp]:n.EQUAL,[Wp]:n.GEQUAL,[Gp]:n.GREATER,[$p]:n.NOTEQUAL};function ne(R,M){if(M.type===ci&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Wn||M.magFilter===Go||M.magFilter===la||M.magFilter===es||M.minFilter===Wn||M.minFilter===Go||M.minFilter===la||M.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,z[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,z[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,z[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,K[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,K[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,de[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ot||M.minFilter!==la&&M.minFilter!==es||M.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ce(R,M){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let ie=M.source,re=d.get(ie);re===void 0&&(re={},d.set(ie,re));let te=B(M);if(te!==R.__cacheKey){re[te]===void 0&&(re[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),re[te].usedTimes++;let Ce=re[R.__cacheKey];Ce!==void 0&&(re[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&_(M)),R.__cacheKey=te,R.__webglTexture=re[te].texture}return q}function V(R,M,q){let ie=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=n.TEXTURE_3D);let re=ce(R,M),te=M.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+q);let Ce=i.get(te);if(te.version!==Ce.__version||re===!0){t.activeTexture(n.TEXTURE0+q);let ge=et.getPrimaries(et.workingColorSpace),ye=M.colorSpace===Pi?null:et.getPrimaries(M.colorSpace),Qe=M.colorSpace===Pi||ge===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let le=b(M.image,!1,s.maxTextureSize);le=gt(M,le);let Me=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),ke=S(M.internalFormat,Me,Ne,M.colorSpace,M.isVideoTexture);ne(ie,M);let Se,Je=M.mipmaps,Ge=M.isVideoTexture!==!0,pt=Ce.__version===void 0||re===!0,D=te.dataReady,me=I(M,le);if(M.isDepthTexture)ke=v(M.format===Vs,M.type),pt&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,ke,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ke,le.width,le.height,0,Me,Ne,null));else if(M.isDataTexture)if(Je.length>0){Ge&&pt&&t.texStorage2D(n.TEXTURE_2D,me,ke,Je[0].width,Je[0].height);for(let J=0,se=Je.length;J<se;J++)Se=Je[J],Ge?D&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Se.width,Se.height,Me,Ne,Se.data):t.texImage2D(n.TEXTURE_2D,J,ke,Se.width,Se.height,0,Me,Ne,Se.data);M.generateMipmaps=!1}else Ge?(pt&&t.texStorage2D(n.TEXTURE_2D,me,ke,le.width,le.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le.width,le.height,Me,Ne,le.data)):t.texImage2D(n.TEXTURE_2D,0,ke,le.width,le.height,0,Me,Ne,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ge&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ke,Je[0].width,Je[0].height,le.depth);for(let J=0,se=Je.length;J<se;J++)if(Se=Je[J],M.format!==Nn)if(Me!==null)if(Ge){if(D)if(M.layerUpdates.size>0){let xe=id(Se.width,Se.height,M.format,M.type);for(let be of M.layerUpdates){let Be=Se.data.subarray(be*xe/Se.data.BYTES_PER_ELEMENT,(be+1)*xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,be,Se.width,Se.height,1,Me,Be)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Se.width,Se.height,le.depth,Me,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ke,Se.width,Se.height,le.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Se.width,Se.height,le.depth,Me,Ne,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,ke,Se.width,Se.height,le.depth,0,Me,Ne,Se.data)}else{Ge&&pt&&t.texStorage2D(n.TEXTURE_2D,me,ke,Je[0].width,Je[0].height);for(let J=0,se=Je.length;J<se;J++)Se=Je[J],M.format!==Nn?Me!==null?Ge?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,J,ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?D&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Se.width,Se.height,Me,Ne,Se.data):t.texImage2D(n.TEXTURE_2D,J,ke,Se.width,Se.height,0,Me,Ne,Se.data)}else if(M.isDataArrayTexture)if(Ge){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,ke,le.width,le.height,le.depth),D)if(M.layerUpdates.size>0){let J=id(le.width,le.height,M.format,M.type);for(let se of M.layerUpdates){let xe=le.data.subarray(se*J/le.data.BYTES_PER_ELEMENT,(se+1)*J/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,le.width,le.height,1,Me,Ne,xe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,Ne,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,le.width,le.height,le.depth,0,Me,Ne,le.data);else if(M.isData3DTexture)Ge?(pt&&t.texStorage3D(n.TEXTURE_3D,me,ke,le.width,le.height,le.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,Ne,le.data)):t.texImage3D(n.TEXTURE_3D,0,ke,le.width,le.height,le.depth,0,Me,Ne,le.data);else if(M.isFramebufferTexture){if(pt)if(Ge)t.texStorage2D(n.TEXTURE_2D,me,ke,le.width,le.height);else{let J=le.width,se=le.height;for(let xe=0;xe<me;xe++)t.texImage2D(n.TEXTURE_2D,xe,ke,J,se,0,Me,Ne,null),J>>=1,se>>=1}}else if(Je.length>0){if(Ge&&pt){let J=De(Je[0]);t.texStorage2D(n.TEXTURE_2D,me,ke,J.width,J.height)}for(let J=0,se=Je.length;J<se;J++)Se=Je[J],Ge?D&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Me,Ne,Se):t.texImage2D(n.TEXTURE_2D,J,ke,Me,Ne,Se);M.generateMipmaps=!1}else if(Ge){if(pt){let J=De(le);t.texStorage2D(n.TEXTURE_2D,me,ke,J.width,J.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ne,le)}else t.texImage2D(n.TEXTURE_2D,0,ke,Me,Ne,le);m(M)&&f(ie),Ce.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Z(R,M,q){if(M.image.length!==6)return;let ie=ce(R,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let te=i.get(re);if(re.version!==te.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);let Ce=et.getPrimaries(et.workingColorSpace),ge=M.colorSpace===Pi?null:et.getPrimaries(M.colorSpace),ye=M.colorSpace===Pi||Ce===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let se=0;se<6;se++)!Qe&&!le?Me[se]=b(M.image[se],!0,s.maxCubemapSize):Me[se]=le?M.image[se].image:M.image[se],Me[se]=gt(M,Me[se]);let Ne=Me[0],ke=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),Je=S(M.internalFormat,ke,Se,M.colorSpace),Ge=M.isVideoTexture!==!0,pt=te.__version===void 0||ie===!0,D=re.dataReady,me=I(M,Ne);ne(n.TEXTURE_CUBE_MAP,M);let J;if(Qe){Ge&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Je,Ne.width,Ne.height);for(let se=0;se<6;se++){J=Me[se].mipmaps;for(let xe=0;xe<J.length;xe++){let be=J[xe];M.format!==Nn?ke!==null?Ge?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,be.width,be.height,ke,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,Je,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,be.width,be.height,ke,Se,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,Je,be.width,be.height,0,ke,Se,be.data)}}}else{if(J=M.mipmaps,Ge&&pt){J.length>0&&me++;let se=De(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Je,se.width,se.height)}for(let se=0;se<6;se++)if(le){Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Me[se].width,Me[se].height,ke,Se,Me[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,Me[se].width,Me[se].height,0,ke,Se,Me[se].data);for(let xe=0;xe<J.length;xe++){let Be=J[xe].image[se].image;Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,Be.width,Be.height,ke,Se,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,Je,Be.width,Be.height,0,ke,Se,Be.data)}}else{Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke,Se,Me[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,ke,Se,Me[se]);for(let xe=0;xe<J.length;xe++){let be=J[xe];Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,ke,Se,be.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,Je,ke,Se,be.image[se])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),te.__version=re.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function fe(R,M,q,ie,re,te){let Ce=r.convert(q.format,q.colorSpace),ge=r.convert(q.type),ye=S(q.internalFormat,Ce,ge,q.colorSpace),Qe=i.get(M),le=i.get(q);if(le.__renderTarget=M,!Qe.__hasExternalTextures){let Me=Math.max(1,M.width>>te),Ne=Math.max(1,M.height>>te);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,te,ye,Me,Ne,M.depth,0,Ce,ge,null):t.texImage2D(re,te,ye,Me,Ne,0,Ce,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,re,le.__webglTexture,0,Ye(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,re,le.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(R,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let ie=M.depthTexture,re=ie&&ie.isDepthTexture?ie.type:null,te=v(M.stencilBuffer,re),Ce=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=Ye(M);Ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,te,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,te,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,te,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{let ie=M.textures;for(let re=0;re<ie.length;re++){let te=ie[re],Ce=r.convert(te.format,te.colorSpace),ge=r.convert(te.type),ye=S(te.internalFormat,Ce,ge,te.colorSpace),Qe=Ye(M);q&&Ke(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,ye,M.width,M.height):Ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,ye,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ye,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(M.depthTexture);ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let re=ie.__webglTexture,te=Ye(M);if(M.depthTexture.format===Ns)Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(M.depthTexture.format===Vs)Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Oe(R){let M=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",re)};ie.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ie}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Ie(M.__webglFramebuffer,R)}else if(q){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=n.createRenderbuffer(),ue(M.__webglDepthbuffer[ie],R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ue(M.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(R,M,q){let ie=i.get(R);M!==void 0&&fe(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Oe(R)}function ft(R){let M=R.texture,q=i.get(R),ie=i.get(M);R.addEventListener("dispose",x);let re=R.textures,te=R.isWebGLCubeRenderTarget===!0,Ce=re.length>1;if(Ce||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=M.version,a.memory.textures++),te){q.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ge]=[];for(let ye=0;ye<M.mipmaps.length;ye++)q.__webglFramebuffer[ge][ye]=n.createFramebuffer()}else q.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)q.__webglFramebuffer[ge]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ge=0,ye=re.length;ge<ye;ge++){let Qe=i.get(re[ge]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ke(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){let ye=re[ge];q.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ge]);let Qe=r.convert(ye.format,ye.colorSpace),le=r.convert(ye.type),Me=S(ye.internalFormat,Qe,le,ye.colorSpace,R.isXRRenderTarget===!0),Ne=Ye(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,q.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ne(n.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)fe(q.__webglFramebuffer[ge][ye],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ye);else fe(q.__webglFramebuffer[ge],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ge=0,ye=re.length;ge<ye;ge++){let Qe=re[ge],le=i.get(Qe);t.bindTexture(n.TEXTURE_2D,le.__webglTexture),ne(n.TEXTURE_2D,Qe),fe(q.__webglFramebuffer,R,Qe,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),m(Qe)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),ne(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)fe(q.__webglFramebuffer[ye],R,M,n.COLOR_ATTACHMENT0,ge,ye);else fe(q.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,ge,0);m(M)&&f(ge),t.unbindTexture()}R.depthBuffer&&Oe(R)}function Xe(R){let M=R.textures;for(let q=0,ie=M.length;q<ie;q++){let re=M[q];if(m(re)){let te=w(R),Ce=i.get(re).__webglTexture;t.bindTexture(te,Ce),f(te),t.unbindTexture()}}}let _t=[],O=[];function Mn(R){if(R.samples>0){if(Ke(R)===!1){let M=R.textures,q=R.width,ie=R.height,re=n.COLOR_BUFFER_BIT,te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),ge=M.length>1;if(ge)for(let ye=0;ye<M.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ye=0;ye<M.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[ye]);let Qe=i.get(M[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,q,ie,0,0,q,ie,re,n.NEAREST),c===!0&&(_t.length=0,O.length=0,_t.push(n.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.resolveDepthBuffer===!1&&(_t.push(te),O.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let ye=0;ye<M.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[ye]);let Qe=i.get(M[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ye(R){return Math.min(s.maxSamples,R.samples)}function Ke(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function gt(R,M){let q=R.colorSpace,ie=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ks&&q!==Pi&&(et.getTransfer(q)===lt?(ie!==Nn||re!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function De(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=We,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ke}function Qv(n,e){function t(i,s=Pi){let r,a=et.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hd)return n.BYTE;if(i===ud)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===Ul)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===os)return n.HALF_FLOAT;if(i===fd)return n.ALPHA;if(i===pd)return n.RGB;if(i===Nn)return n.RGBA;if(i===md)return n.LUMINANCE;if(i===gd)return n.LUMINANCE_ALPHA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===bd)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===vd)return n.RG;if(i===kl)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===Ia||i===La||i===Da||i===Ua)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Dc||i===Uc||i===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Oc||i===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fc||i===Oc)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zc||i===Bc||i===Hc||i===Vc||i===Gc||i===$c||i===Wc||i===qc||i===jc||i===Xc||i===Yc||i===Kc||i===Jc||i===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Na||i===Qc||i===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Na)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xd||i===tl||i===nl||i===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xl=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ii=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),f=this._getHandJoint(l,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`,_l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:tx,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new $s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yl=class extends pi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,b=new _l,m=t.getContextAttributes(),f=null,w=null,S=[],v=[],I=new Fe,A=null,x=new Gt;x.viewport=new rt;let C=new Gt;C.viewport=new rt;let _=[x,C],y=new xl,T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Z=S[V];return Z===void 0&&(Z=new Ir,S[V]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(V){let Z=S[V];return Z===void 0&&(Z=new Ir,S[V]=Z),Z.getGripSpace()},this.getHand=function(V){let Z=S[V];return Z===void 0&&(Z=new Ir,S[V]=Z),Z.getHandSpace()};function L(V){let Z=v.indexOf(V.inputSource);if(Z===-1)return;let fe=S[Z];fe!==void 0&&(fe.update(V.inputSource,V.frame,l||a),fe.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let V=0;V<S.length;V++){let Z=v[V];Z!==null&&(v[V]=null,S[V].disconnect(Z))}T=null,k=null,b.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,w=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new kt(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,fe=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?Vs:Ns,fe=m.stencil?Hs:fi);let Ie={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new kt(d.textureWidth,d.textureHeight,{format:Nn,type:di,depthTexture:new js(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function G(V){for(let Z=0;Z<V.removed.length;Z++){let fe=V.removed[Z],ue=v.indexOf(fe);ue>=0&&(v[ue]=null,S[ue].disconnect(fe))}for(let Z=0;Z<V.added.length;Z++){let fe=V.added[Z],ue=v.indexOf(fe);if(ue===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=v.length){v.push(fe),ue=Oe;break}else if(v[Oe]===null){v[Oe]=fe,ue=Oe;break}if(ue===-1)break}let Ie=S[ue];Ie&&Ie.connect(fe)}}let H=new U,Q=new U;function W(V,Z,fe){H.setFromMatrixPosition(Z.matrixWorld),Q.setFromMatrixPosition(fe.matrixWorld);let ue=H.distanceTo(Q),Ie=Z.projectionMatrix.elements,Oe=fe.projectionMatrix.elements,We=Ie[14]/(Ie[10]-1),ft=Ie[14]/(Ie[10]+1),Xe=(Ie[9]+1)/Ie[5],_t=(Ie[9]-1)/Ie[5],O=(Ie[8]-1)/Ie[0],Mn=(Oe[8]+1)/Oe[0],Ye=We*O,Ke=We*Mn,Ue=ue/(-O+Mn),gt=Ue*-O;if(Z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(gt),V.translateZ(Ue),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ie[10]===-1)V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let De=We+Ue,R=ft+Ue,M=Ye-gt,q=Ke+(ue-gt),ie=Xe*ft/R*De,re=_t*ft/R*De;V.projectionMatrix.makePerspective(M,q,ie,re,De,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function z(V,Z){Z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Z=V.near,fe=V.far;b.texture!==null&&(b.depthNear>0&&(Z=b.depthNear),b.depthFar>0&&(fe=b.depthFar)),y.near=C.near=x.near=Z,y.far=C.far=x.far=fe,(T!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,k=y.far),x.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,y.layers.mask=x.layers.mask|C.layers.mask;let ue=V.parent,Ie=y.cameras;z(y,ue);for(let Oe=0;Oe<Ie.length;Oe++)z(Ie[Oe],ue);Ie.length===2?W(y,x,C):y.projectionMatrix.copy(x.projectionMatrix),K(V,y,ue)};function K(V,Z,fe){fe===null?V.matrix.copy(Z.matrixWorld):(V.matrix.copy(fe.matrixWorld),V.matrix.invert(),V.matrix.multiply(Z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Dr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let de=null;function ne(V,Z){if(u=Z.getViewerPose(l||a),g=Z,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ue=!1;fe.length!==y.cameras.length&&(y.cameras.length=0,ue=!0);for(let Oe=0;Oe<fe.length;Oe++){let We=fe[Oe],ft=null;if(p!==null)ft=p.getViewport(We);else{let _t=h.getViewSubImage(d,We);ft=_t.viewport,Oe===0&&(e.setRenderTargetTextures(w,_t.colorTexture,d.ignoreDepthValues?void 0:_t.depthStencilTexture),e.setRenderTarget(w))}let Xe=_[Oe];Xe===void 0&&(Xe=new Gt,Xe.layers.enable(Oe),Xe.viewport=new rt,_[Oe]=Xe),Xe.matrix.fromArray(We.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(We.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ft.x,ft.y,ft.width,ft.height),Oe===0&&(y.matrix.copy(Xe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ue===!0&&y.cameras.push(Xe)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Oe=h.getDepthInformation(fe[0]);Oe&&Oe.isValid&&Oe.texture&&b.init(e,Oe,s.renderState)}}for(let fe=0;fe<S.length;fe++){let ue=v[fe],Ie=S[fe];ue!==null&&Ie!==void 0&&Ie.update(ue,Z,l||a)}de&&de(V,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let ce=new Ad;ce.setAnimationLoop(ne),this.setAnimationLoop=function(V){de=V},this.dispose=function(){}}},Xi=new Yn,ix=new xt;function sx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Td(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,w,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,v=w.envMapRotation;S&&(m.envMap.value=S,Xi.copy(v),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(Xi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let v=S.program;i.uniformBlockBinding(w,v)}function l(w,S){let v=s[w.id];v===void 0&&(g(w),v=u(w),s[w.id]=v,w.addEventListener("dispose",m));let I=S.program;i.updateUBOMapping(w,I);let A=e.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function u(w){let S=h();w.__bindingPointIndex=S;let v=n.createBuffer(),I=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],v=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,x=v.length;A<x;A++){let C=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,y=C.length;_<y;_++){let T=C[_];if(p(T,A,_,I)===!0){let k=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],B=0;for(let G=0;G<L.length;G++){let H=L[G],Q=b(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+B,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,S,v,I){let A=w.value,x=S+"_"+v;if(I[x]===void 0)return typeof A=="number"||typeof A=="boolean"?I[x]=A:I[x]=A.clone(),!0;{let C=I[x];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return I[x]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(w){let S=w.uniforms,v=0,I=16;for(let x=0,C=S.length;x<C;x++){let _=Array.isArray(S[x])?S[x]:[S[x]];for(let y=0,T=_.length;y<T;y++){let k=_[y],L=Array.isArray(k.value)?k.value:[k.value];for(let B=0,G=L.length;B<G;B++){let H=L[B],Q=b(H),W=v%I,z=W%Q.boundary,K=W+z;v+=z,K!==0&&I-K<Q.storage&&(v+=I-K),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=Q.storage}}}let A=v%I;return A>0&&(v+=I-A),w.__size=v,w.__cache={},this}function b(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var qa=class{constructor(e={}){let{canvas:t=lm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=qn,this.toneMappingExposure=1;let v=this,I=!1,A=0,x=0,C=null,_=-1,y=null,T=new rt,k=new rt,L=null,B=new qe(0),G=0,H=t.width,Q=t.height,W=1,z=null,K=null,de=new rt(0,0,H,Q),ne=new rt(0,0,H,Q),ce=!1,V=new Fr,Z=!1,fe=!1,ue=new xt,Ie=new xt,Oe=new U,We=new rt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function _t(){return C===null?W:1}let O=i;function Mn(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let N="webgl2";if(O=Mn(N,E),O===null)throw Mn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ye,Ke,Ue,gt,De,R,M,q,ie,re,te,Ce,ge,ye,Qe,le,Me,Ne,ke,Se,Je,Ge,pt,D;function me(){Ye=new yb(O),Ye.init(),Ge=new Qv(O,Ye),Ke=new mb(O,Ye,e,Ge),Ue=new Kv(O,Ye),Ke.reverseDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),gt=new wb(O),De=new Ov,R=new Zv(O,Ye,Ue,De,Ke,Ge,gt),M=new bb(v),q=new _b(v),ie=new Im(O),pt=new fb(O,ie),re=new Mb(O,ie,gt,pt),te=new Tb(O,re,ie,gt),ke=new Eb(O,Ke,R),le=new gb(De),Ce=new Fv(v,M,q,Ye,Ke,pt,le),ge=new sx(v,De),ye=new zv,Qe=new Wv(Ye),Ne=new db(v,M,q,Ue,te,p,c),Me=new Xv(v,te,Ke),D=new rx(O,gt,Ke,Ue),Se=new pb(O,Ye,gt),Je=new Sb(O,Ye,gt),gt.programs=Ce.programs,v.capabilities=Ke,v.extensions=Ye,v.properties=De,v.renderLists=ye,v.shadowMap=Me,v.state=Ue,v.info=gt}me();let J=new yl(v,O);this.xr=J,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(H,Q,!1))},this.getSize=function(E){return E.set(H,Q)},this.setSize=function(E,N,j=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,Q=N,t.width=Math.floor(E*W),t.height=Math.floor(N*W),j===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(H*W,Q*W).floor()},this.setDrawingBufferSize=function(E,N,j){H=E,Q=N,W=j,t.width=Math.floor(E*j),t.height=Math.floor(N*j),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(de)},this.setViewport=function(E,N,j,Y){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,N,j,Y),Ue.viewport(T.copy(de).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,N,j,Y){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,N,j,Y),Ue.scissor(k.copy(ne).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){Ue.setScissorTest(ce=E)},this.setOpaqueSort=function(E){z=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(E=!0,N=!0,j=!0){let Y=0;if(E){let F=!1;if(C!==null){let he=C.texture.format;F=he===zl||he===kl||he===Ol}if(F){let he=C.texture.type,ve=he===di||he===fi||he===Lr||he===Hs||he===Nl||he===Fl,Ee=Ne.getClearColor(),Te=Ne.getClearAlpha(),ze=Ee.r,He=Ee.g,Ae=Ee.b;ve?(g[0]=ze,g[1]=He,g[2]=Ae,g[3]=Te,O.clearBufferuiv(O.COLOR,0,g)):(b[0]=ze,b[1]=He,b[2]=Ae,b[3]=Te,O.clearBufferiv(O.COLOR,0,b))}else Y|=O.COLOR_BUFFER_BIT}N&&(Y|=O.DEPTH_BUFFER_BIT),j&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ye.dispose(),Qe.dispose(),De.dispose(),M.dispose(),q.dispose(),te.dispose(),pt.dispose(),D.dispose(),Ce.dispose(),J.dispose(),J.removeEventListener("sessionstart",jh),J.removeEventListener("sessionend",Xh),Vi.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=gt.autoReset,N=Me.enabled,j=Me.autoUpdate,Y=Me.needsUpdate,F=Me.type;me(),gt.autoReset=E,Me.enabled=N,Me.autoUpdate=j,Me.needsUpdate=Y,Me.type=F}function be(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){let N=E.target;N.removeEventListener("dispose",Be),wt(N)}function wt(E){jt(E),De.remove(E)}function jt(E){let N=De.get(E).programs;N!==void 0&&(N.forEach(function(j){Ce.releaseProgram(j)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,j,Y,F,he){N===null&&(N=ft);let ve=F.isMesh&&F.matrixWorld.determinant()<0,Ee=ep(E,N,j,Y,F);Ue.setMaterial(Y,ve);let Te=j.index,ze=1;if(Y.wireframe===!0){if(Te=re.getWireframeAttribute(j),Te===void 0)return;ze=2}let He=j.drawRange,Ae=j.attributes.position,tt=He.start*ze,mt=(He.start+He.count)*ze;he!==null&&(tt=Math.max(tt,he.start*ze),mt=Math.min(mt,(he.start+he.count)*ze)),Te!==null?(tt=Math.max(tt,0),mt=Math.min(mt,Te.count)):Ae!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,Ae.count));let bt=mt-tt;if(bt<0||bt===1/0)return;pt.setup(F,Y,Ee,j,Te);let an,it=Se;if(Te!==null&&(an=ie.get(Te),it=Je,it.setIndex(an)),F.isMesh)Y.wireframe===!0?(Ue.setLineWidth(Y.wireframeLinewidth*_t()),it.setMode(O.LINES)):it.setMode(O.TRIANGLES);else if(F.isLine){let Re=Y.linewidth;Re===void 0&&(Re=1),Ue.setLineWidth(Re*_t()),F.isLineSegments?it.setMode(O.LINES):F.isLineLoop?it.setMode(O.LINE_LOOP):it.setMode(O.LINE_STRIP)}else F.isPoints?it.setMode(O.POINTS):F.isSprite&&it.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Re=F._multiDrawStarts,ti=F._multiDrawCounts,st=F._multiDrawCount,Rn=Te?ie.get(Te).bytesPerElement:1,bs=De.get(Y).currentProgram.getUniforms();for(let fn=0;fn<st;fn++)bs.setValue(O,"_gl_DrawID",fn),it.render(Re[fn]/Rn,ti[fn])}else if(F.isInstancedMesh)it.renderInstances(tt,bt,F.count);else if(j.isInstancedBufferGeometry){let Re=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ti=Math.min(j.instanceCount,Re);it.renderInstances(tt,bt,ti)}else it.render(tt,bt)};function at(E,N,j){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=Kt,E.needsUpdate=!0,ca(E,N,j),E.side=jn,E.needsUpdate=!0,ca(E,N,j),E.side=gn):ca(E,N,j)}this.compile=function(E,N,j=null){j===null&&(j=E),f=Qe.get(j),f.init(N),S.push(f),j.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),E!==j&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let Y=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let he=F.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let Ee=he[ve];at(Ee,j,F),Y.add(Ee)}else at(he,j,F),Y.add(he)}),S.pop(),f=null,Y},this.compileAsync=function(E,N,j=null){let Y=this.compile(E,N,j);return new Promise(F=>{function he(){if(Y.forEach(function(ve){De.get(ve).currentProgram.isReady()&&Y.delete(ve)}),Y.size===0){F(E);return}setTimeout(he,10)}Ye.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Cn=null;function ei(E){Cn&&Cn(E)}function jh(){Vi.stop()}function Xh(){Vi.start()}let Vi=new Ad;Vi.setAnimationLoop(ei),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(E){Cn=E,J.setAnimationLoop(E),E===null?Vi.stop():Vi.start()},J.addEventListener("sessionstart",jh),J.addEventListener("sessionend",Xh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(N),N=J.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,C),f=Qe.get(E,S.length),f.init(N),S.push(f),Ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V.setFromProjectionMatrix(Ie),fe=this.localClippingEnabled,Z=le.init(this.clippingPlanes,fe),m=ye.get(E,w.length),m.init(),w.push(m),J.enabled===!0&&J.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&Vo(he,N,-1/0,v.sortObjects)}Vo(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,K),Xe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Xe&&Ne.addToRenderList(m,E),this.info.render.frame++,Z===!0&&le.beginShadows();let j=f.state.shadowsArray;Me.render(j,E,N),Z===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let he=N.cameras;if(F.length>0)for(let ve=0,Ee=he.length;ve<Ee;ve++){let Te=he[ve];Kh(Y,F,E,Te)}Xe&&Ne.render(E);for(let ve=0,Ee=he.length;ve<Ee;ve++){let Te=he[ve];Yh(m,E,Te,Te.viewport)}}else F.length>0&&Kh(Y,F,E,N),Xe&&Ne.render(E),Yh(m,E,N);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,N),pt.resetDefaultState(),_=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],Z===!0&&le.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Vo(E,N,j,Y){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){Y&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ie);let ve=te.update(E),Ee=E.material;Ee.visible&&m.push(E,ve,Ee,j,We.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){let ve=te.update(E),Ee=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),We.copy(ve.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ee)){let Te=ve.groups;for(let ze=0,He=Te.length;ze<He;ze++){let Ae=Te[ze],tt=Ee[Ae.materialIndex];tt&&tt.visible&&m.push(E,ve,tt,j,We.z,Ae)}}else Ee.visible&&m.push(E,ve,Ee,j,We.z,null)}}let he=E.children;for(let ve=0,Ee=he.length;ve<Ee;ve++)Vo(he[ve],N,j,Y)}function Yh(E,N,j,Y){let F=E.opaque,he=E.transmissive,ve=E.transparent;f.setupLightsView(j),Z===!0&&le.setGlobalState(v.clippingPlanes,j),Y&&Ue.viewport(T.copy(Y)),F.length>0&&oa(F,N,j),he.length>0&&oa(he,N,j),ve.length>0&&oa(ve,N,j),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Kh(E,N,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new kt(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?os:di,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let he=f.state.transmissionRenderTarget[Y.id],ve=Y.viewport||T;he.setSize(ve.z,ve.w);let Ee=v.getRenderTarget();v.setRenderTarget(he),v.getClearColor(B),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Xe&&Ne.render(j);let Te=v.toneMapping;v.toneMapping=qn;let ze=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),Z===!0&&le.setGlobalState(v.clippingPlanes,Y),oa(E,j,Y),R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ae=0,tt=N.length;Ae<tt;Ae++){let mt=N[Ae],bt=mt.object,an=mt.geometry,it=mt.material,Re=mt.group;if(it.side===gn&&bt.layers.test(Y.layers)){let ti=it.side;it.side=Kt,it.needsUpdate=!0,Jh(bt,j,Y,an,it,Re),it.side=ti,it.needsUpdate=!0,He=!0}}He===!0&&(R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he))}v.setRenderTarget(Ee),v.setClearColor(B,G),ze!==void 0&&(Y.viewport=ze),v.toneMapping=Te}function oa(E,N,j){let Y=N.isScene===!0?N.overrideMaterial:null;for(let F=0,he=E.length;F<he;F++){let ve=E[F],Ee=ve.object,Te=ve.geometry,ze=Y===null?ve.material:Y,He=ve.group;Ee.layers.test(j.layers)&&Jh(Ee,N,j,Te,ze,He)}}function Jh(E,N,j,Y,F,he){E.onBeforeRender(v,N,j,Y,F,he),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,N,j,Y,E,he),F.transparent===!0&&F.side===gn&&F.forceSinglePass===!1?(F.side=Kt,F.needsUpdate=!0,v.renderBufferDirect(j,N,Y,F,E,he),F.side=jn,F.needsUpdate=!0,v.renderBufferDirect(j,N,Y,F,E,he),F.side=gn):v.renderBufferDirect(j,N,Y,F,E,he),E.onAfterRender(v,N,j,Y,F,he)}function ca(E,N,j){N.isScene!==!0&&(N=ft);let Y=De.get(E),F=f.state.lights,he=f.state.shadowsArray,ve=F.state.version,Ee=Ce.getParameters(E,F.state,he,N,j),Te=Ce.getProgramCacheKey(Ee),ze=Y.programs;Y.environment=E.isMeshStandardMaterial?N.environment:null,Y.fog=N.fog,Y.envMap=(E.isMeshStandardMaterial?q:M).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",Be),ze=new Map,Y.programs=ze);let He=ze.get(Te);if(He!==void 0){if(Y.currentProgram===He&&Y.lightsStateVersion===ve)return Qh(E,Ee),He}else Ee.uniforms=Ce.getUniforms(E),E.onBeforeCompile(Ee,v),He=Ce.acquireProgram(Ee,Te),ze.set(Te,He),Y.uniforms=Ee.uniforms;let Ae=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=le.uniform),Qh(E,Ee),Y.needsLights=np(E),Y.lightsStateVersion=ve,Y.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=He,Y.uniformsList=null,He}function Zh(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Os.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Qh(E,N){let j=De.get(E);j.outputColorSpace=N.outputColorSpace,j.batching=N.batching,j.batchingColor=N.batchingColor,j.instancing=N.instancing,j.instancingColor=N.instancingColor,j.instancingMorph=N.instancingMorph,j.skinning=N.skinning,j.morphTargets=N.morphTargets,j.morphNormals=N.morphNormals,j.morphColors=N.morphColors,j.morphTargetsCount=N.morphTargetsCount,j.numClippingPlanes=N.numClippingPlanes,j.numIntersection=N.numClipIntersection,j.vertexAlphas=N.vertexAlphas,j.vertexTangents=N.vertexTangents,j.toneMapping=N.toneMapping}function ep(E,N,j,Y,F){N.isScene!==!0&&(N=ft),R.resetTextureUnits();let he=N.fog,ve=Y.isMeshStandardMaterial?N.environment:null,Ee=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ks,Te=(Y.isMeshStandardMaterial?q:M).get(Y.envMap||ve),ze=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,He=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ae=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,mt=!!j.morphAttributes.color,bt=qn;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(bt=v.toneMapping);let an=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,it=an!==void 0?an.length:0,Re=De.get(Y),ti=f.state.lights;if(Z===!0&&(fe===!0||E!==y)){let Sn=E===y&&Y.id===_;le.setState(Y,E,Sn)}let st=!1;Y.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ti.state.version||Re.outputColorSpace!==Ee||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==Te||Y.fog===!0&&Re.fog!==he||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==le.numPlanes||Re.numIntersection!==le.numIntersection)||Re.vertexAlphas!==ze||Re.vertexTangents!==He||Re.morphTargets!==Ae||Re.morphNormals!==tt||Re.morphColors!==mt||Re.toneMapping!==bt||Re.morphTargetsCount!==it)&&(st=!0):(st=!0,Re.__version=Y.version);let Rn=Re.currentProgram;st===!0&&(Rn=ca(Y,N,F));let bs=!1,fn=!1,xr=!1,vt=Rn.getUniforms(),Gn=Re.uniforms;if(Ue.useProgram(Rn.program)&&(bs=!0,fn=!0,xr=!0),Y.id!==_&&(_=Y.id,fn=!0),bs||y!==E){Ue.buffers.depth.getReversed()?(ue.copy(E.projectionMatrix),um(ue),dm(ue),vt.setValue(O,"projectionMatrix",ue)):vt.setValue(O,"projectionMatrix",E.projectionMatrix),vt.setValue(O,"viewMatrix",E.matrixWorldInverse);let Mi=vt.map.cameraPosition;Mi!==void 0&&Mi.setValue(O,Oe.setFromMatrixPosition(E.matrixWorld)),Ke.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,fn=!0,xr=!0)}if(F.isSkinnedMesh){vt.setOptional(O,F,"bindMatrix"),vt.setOptional(O,F,"bindMatrixInverse");let Sn=F.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),vt.setValue(O,"boneTexture",Sn.boneTexture,R))}F.isBatchedMesh&&(vt.setOptional(O,F,"batchingTexture"),vt.setValue(O,"batchingTexture",F._matricesTexture,R),vt.setOptional(O,F,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",F._indirectTexture,R),vt.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",F._colorsTexture,R));let _r=j.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&ke.update(F,j,Rn),(fn||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,vt.setValue(O,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Gn.envMap.value=Te,Gn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&N.environment!==null&&(Gn.envMapIntensity.value=N.environmentIntensity),fn&&(vt.setValue(O,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&tp(Gn,xr),he&&Y.fog===!0&&ge.refreshFogUniforms(Gn,he),ge.refreshMaterialUniforms(Gn,Y,W,Q,f.state.transmissionRenderTarget[E.id]),Os.upload(O,Zh(Re),Gn,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Os.upload(O,Zh(Re),Gn,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(O,"center",F.center),vt.setValue(O,"modelViewMatrix",F.modelViewMatrix),vt.setValue(O,"normalMatrix",F.normalMatrix),vt.setValue(O,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Sn=Y.uniformsGroups;for(let Mi=0,Si=Sn.length;Mi<Si;Mi++){let eu=Sn[Mi];D.update(eu,Rn),D.bind(eu,Rn)}}return Rn}function tp(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function np(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,j){De.get(E.texture).__webglTexture=N,De.get(E.depthTexture).__webglTexture=j;let Y=De.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=j===void 0,Y.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let j=De.get(E);j.__webglFramebuffer=N,j.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,j=0){C=E,A=N,x=j;let Y=!0,F=null,he=!1,ve=!1;if(E){let Te=De.get(E);if(Te.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(Te.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Te.__hasExternalTextures)R.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(Te.__boundDepthTexture!==Ae){if(Ae!==null&&De.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ve=!0);let He=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[N])?F=He[N][j]:F=He[N],he=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=De.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?F=He[j]:F=He,T.copy(E.viewport),k.copy(E.scissor),L=E.scissorTest}else T.copy(de).multiplyScalar(W).floor(),k.copy(ne).multiplyScalar(W).floor(),L=ce;if(Ue.bindFramebuffer(O.FRAMEBUFFER,F)&&Y&&Ue.drawBuffers(E,F),Ue.viewport(T),Ue.scissor(k),Ue.setScissorTest(L),he){let Te=De.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,j)}else if(ve){let Te=De.get(E.texture),ze=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.__webglTexture,j||0,ze)}_=-1},this.readRenderTargetPixels=function(E,N,j,Y,F,he,ve){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee){Ue.bindFramebuffer(O.FRAMEBUFFER,Ee);try{let Te=E.texture,ze=Te.format,He=Te.type;if(!Ke.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-Y&&j>=0&&j<=E.height-F&&O.readPixels(N,j,Y,F,Ge.convert(ze),Ge.convert(He),he)}finally{let Te=C!==null?De.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(O.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,N,j,Y,F,he,ve){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee){let Te=E.texture,ze=Te.format,He=Te.type;if(!Ke.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-Y&&j>=0&&j<=E.height-F){Ue.bindFramebuffer(O.FRAMEBUFFER,Ee);let Ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ae),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),O.readPixels(N,j,Y,F,Ge.convert(ze),Ge.convert(He),0);let tt=C!==null?De.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(O.FRAMEBUFFER,tt);let mt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hm(O,mt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.deleteBuffer(Ae),O.deleteSync(mt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,j=0){E.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-j),F=Math.floor(E.image.width*Y),he=Math.floor(E.image.height*Y),ve=N!==null?N.x:0,Ee=N!==null?N.y:0;R.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,ve,Ee,F,he),Ue.unbindTexture()},this.copyTextureToTexture=function(E,N,j=null,Y=null,F=0){E.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,j=null);let he,ve,Ee,Te,ze,He,Ae,tt,mt,bt=E.isCompressedTexture?E.mipmaps[F]:E.image;j!==null?(he=j.max.x-j.min.x,ve=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Te=j.min.x,ze=j.min.y,He=j.isBox3?j.min.z:0):(he=bt.width,ve=bt.height,Ee=bt.depth||1,Te=0,ze=0,He=0),Y!==null?(Ae=Y.x,tt=Y.y,mt=Y.z):(Ae=0,tt=0,mt=0);let an=Ge.convert(N.format),it=Ge.convert(N.type),Re;N.isData3DTexture?(R.setTexture3D(N,0),Re=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Re=O.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ti=O.getParameter(O.UNPACK_ROW_LENGTH),st=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Rn=O.getParameter(O.UNPACK_SKIP_PIXELS),bs=O.getParameter(O.UNPACK_SKIP_ROWS),fn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Te),O.pixelStorei(O.UNPACK_SKIP_ROWS,ze),O.pixelStorei(O.UNPACK_SKIP_IMAGES,He);let xr=E.isDataArrayTexture||E.isData3DTexture,vt=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Gn=De.get(E),_r=De.get(N),Sn=De.get(Gn.__renderTarget),Mi=De.get(_r.__renderTarget);Ue.bindFramebuffer(O.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let Si=0;Si<Ee;Si++)xr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(E).__webglTexture,F,He+Si),E.isDepthTexture?(vt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(N).__webglTexture,F,mt+Si),O.blitFramebuffer(Te,ze,he,ve,Ae,tt,he,ve,O.DEPTH_BUFFER_BIT,O.NEAREST)):vt?O.copyTexSubImage3D(Re,F,Ae,tt,mt+Si,Te,ze,he,ve):O.copyTexSubImage2D(Re,F,Ae,tt,mt+Si,Te,ze,he,ve);Ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else vt?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Re,F,Ae,tt,mt,he,ve,Ee,an,it,bt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,F,Ae,tt,mt,he,ve,Ee,an,bt.data):O.texSubImage3D(Re,F,Ae,tt,mt,he,ve,Ee,an,it,bt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,Ae,tt,he,ve,an,it,bt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,Ae,tt,bt.width,bt.height,an,bt.data):O.texSubImage2D(O.TEXTURE_2D,F,Ae,tt,he,ve,an,it,bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ti),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Rn),O.pixelStorei(O.UNPACK_SKIP_ROWS,bs),O.pixelStorei(O.UNPACK_SKIP_IMAGES,fn),F===0&&N.generateMipmaps&&O.generateMipmap(Re),Ue.unbindTexture()},this.copyTextureToTexture3D=function(E,N,j=null,Y=null,F=0){return E.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,j,Y,F)},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Ue.unbindTexture()},this.resetState=function(){A=0,x=0,C=null,Ue.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Di=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new U,mi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ja=class extends cn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ot,u=Ot,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends cn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xs=class extends ts{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ya=class extends Xs{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Pa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ax(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lu:r=e,o=2*t-i;break;case hu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lu:a=e,c=2*i-t;break;case hu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),b=g*g,m=b*g,f=-d*m+2*d*b-d*g,w=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let I=0;I!==o;++I)r[I]=f*a[u+I]+w*a[l+I]+S*a[c+I]+v*a[h+I];return r}},Sl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},wl=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fa:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ax(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=sl;var is=class extends On{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Fa;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends On{};El.prototype.ValueTypeName="color";var Tl=class extends On{};Tl.prototype.ValueTypeName="number";var Al=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ka=class extends On{InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends On{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Fa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends On{};Cl.prototype.ValueTypeName="vector";var Rl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},ox=new Rl,Pl=class{constructor(e){this.manager=e!==void 0?e:ox,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var bc=new xt,sd=new U,rd=new U,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ad=new xt,Tr=new U,vc=new U,Il=class extends Za{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Tr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Tr),vc.copy(i.position),vc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(vc),i.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),ad.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad)}},Qa=class extends Ja{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ll=class extends Za{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vl="\\[\\]\\.:\\/",cx=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",lx="[^"+Vl.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",Gl),ux=/(WCOD+)?/.source.replace("WCOD",lx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),px=new RegExp("^"+hx+ux+dx+fx+"$"),mx=["material","materials","bones","map"],Dl=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=px.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Dl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var Or=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var to=class extends pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ld={type:"change"},Wl={type:"start"},Ud={type:"end"},ro=new Nr,Dd=new Dn,bx=Math.cos(70*Sd.DEG2RAD),Dt=new U,hn=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$l=1e-6,ao=class extends to{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new bn,this._lastTargetPosition=new U,this._quat=new bn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Or,this._sphericalDelta=new Or,this._scale=1,this._panOffset=new U,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new U,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xx.bind(this),this._onPointerDown=vx.bind(this),this._onPointerUp=_x.bind(this),this._onContextMenu=Ax.bind(this),this._onMouseWheel=Sx.bind(this),this._onKeyDown=wx.bind(this),this._onTouchStart=Ex.bind(this),this._onTouchMove=Tx.bind(this),this._onMouseDown=yx.bind(this),this._onMouseMove=Mx.bind(this),this._interceptControlDown=Cx.bind(this),this._interceptControlUp=Rx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ld),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=hn:i>Math.PI&&(i-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Dt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ro.origin.copy(this.object.position),ro.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ro.direction))<bx?this.object.lookAt(this.target):(Dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ro.intersectPlane(Dd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$l||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$l||this._lastTargetPosition.distanceToSquared(this.target)>$l?(this.dispatchEvent(Ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Dt.copy(s).sub(this.target);let r=Dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-hn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function vx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function xx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function _x(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ud),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function yx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ht.DOLLY;break;case rs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}break;case rs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Wl)}function Mx(n){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Sx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(n.preventDefault(),this.dispatchEvent(Wl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ud))}function wx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Ex(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case as.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ht.TOUCH_ROTATE;break;case as.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case as.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ht.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Wl)}function Tx(n){switch(this._trackPointer(n),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ht.NONE}}function Ax(n){this.enabled!==!1&&n.preventDefault()}function Cx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var oo=class extends Di{constructor(){super();let e=new ns;e.deleteAttribute("uv");let t=new Xs({side:Kt}),i=new Xs,s=new Qa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ct(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ct(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new ct(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ct(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new ct(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new ct(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new ct(e,Zs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ct(e,Zs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ct(e,Zs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let b=new ct(e,Zs(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);let m=new ct(e,Zs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new ct(e,Zs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zs(n){let e=new Li;return e.color.setScalar(n),e}var vn=Uint8Array,Qs=Uint16Array,Px=Int32Array,Nd=new vn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Fd=new vn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ix=new vn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Od=function(n,e){for(var t=new Qs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Px(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},kd=Od(Nd,2),zd=kd.b,Lx=kd.r;zd[28]=258,Lx[258]=28;var Bd=Od(Fd,0),Dx=Bd.b,fy=Bd.r,Xl=new Qs(32768);for(nt=0;nt<32768;++nt)gi=(nt&43690)>>1|(nt&21845)<<1,gi=(gi&52428)>>2|(gi&13107)<<2,gi=(gi&61680)>>4|(gi&3855)<<4,Xl[nt]=((gi&65280)>>8|(gi&255)<<8)>>1;var gi,nt,kr=(function(n,e,t){for(var i=n.length,s=0,r=new Qs(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Qs(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Qs(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=a[n[s]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[Xl[h]>>c]=l}else for(o=new Qs(i),s=0;s<i;++s)n[s]&&(o[s]=Xl[a[n[s]-1]++]>>15-n[s]);return o}),zr=new vn(288);for(nt=0;nt<144;++nt)zr[nt]=8;var nt;for(nt=144;nt<256;++nt)zr[nt]=9;var nt;for(nt=256;nt<280;++nt)zr[nt]=7;var nt;for(nt=280;nt<288;++nt)zr[nt]=8;var nt,Hd=new vn(32);for(nt=0;nt<32;++nt)Hd[nt]=5;var nt;var Ux=kr(zr,9,1);var Nx=kr(Hd,5,1),ql=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},kn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},jl=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Fx=function(n){return(n+7)/8|0},Ox=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new vn(n.subarray(e,t))};var kx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],zn=function(n,e,t){var i=new Error(e||kx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,zn),!t)throw i;return i},zx=function(n,e,t,i){var s=n.length,r=i?i.length:0;if(!s||e.f&&!e.l)return t||new vn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new vn(s*3));var l=function(ft){var Xe=t.length;if(ft>Xe){var _t=new vn(Math.max(Xe*2,ft));_t.set(t),t=_t}},u=e.f||0,h=e.p||0,d=e.b||0,p=e.l,g=e.d,b=e.m,m=e.n,f=s*8;do{if(!p){u=kn(n,h,1);var w=kn(n,h+1,3);if(h+=3,w)if(w==1)p=Ux,g=Nx,b=9,m=5;else if(w==2){var A=kn(n,h,31)+257,x=kn(n,h+10,15)+4,C=A+kn(n,h+5,31)+1;h+=14;for(var _=new vn(C),y=new vn(19),T=0;T<x;++T)y[Ix[T]]=kn(n,h+T*3,7);h+=x*3;for(var k=ql(y),L=(1<<k)-1,B=kr(y,k,1),T=0;T<C;){var G=B[kn(n,h,L)];h+=G&15;var S=G>>4;if(S<16)_[T++]=S;else{var H=0,Q=0;for(S==16?(Q=3+kn(n,h,3),h+=2,H=_[T-1]):S==17?(Q=3+kn(n,h,7),h+=3):S==18&&(Q=11+kn(n,h,127),h+=7);Q--;)_[T++]=H}}var W=_.subarray(0,A),z=_.subarray(A);b=ql(W),m=ql(z),p=kr(W,b,1),g=kr(z,m,1)}else zn(1);else{var S=Fx(h)+4,v=n[S-4]|n[S-3]<<8,I=S+v;if(I>s){c&&zn(0);break}o&&l(d+v),t.set(n.subarray(S,I),d),e.b=d+=v,e.p=h=I*8,e.f=u;continue}if(h>f){c&&zn(0);break}}o&&l(d+131072);for(var K=(1<<b)-1,de=(1<<m)-1,ne=h;;ne=h){var H=p[jl(n,h)&K],ce=H>>4;if(h+=H&15,h>f){c&&zn(0);break}if(H||zn(2),ce<256)t[d++]=ce;else if(ce==256){ne=h,p=null;break}else{var V=ce-254;if(ce>264){var T=ce-257,Z=Nd[T];V=kn(n,h,(1<<Z)-1)+zd[T],h+=Z}var fe=g[jl(n,h)&de],ue=fe>>4;fe||zn(3),h+=fe&15;var z=Dx[ue];if(ue>3){var Z=Fd[ue];z+=jl(n,h)&(1<<Z)-1,h+=Z}if(h>f){c&&zn(0);break}o&&l(d+131072);var Ie=d+V;if(d<z){var Oe=r-z,We=Math.min(z,Ie);for(Oe+d<0&&zn(3);d<We;++d)t[d]=i[Oe+d]}for(;d<Ie;++d)t[d]=t[d-z]}}e.l=p,e.p=ne,e.b=d,e.f=u,p&&(u=1,e.m=b,e.d=g,e.n=m)}while(!u);return d!=t.length&&a?Ox(t,0,d):t.subarray(0,d)};var Bx=new vn(0);var Hx=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&zn(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Vx=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Vd(n,e){var t=Hx(n);return t+8>n.length&&zn(6,"invalid gzip data"),zx(n.subarray(t,-8),{i:2},e&&e.out||new vn(Vx(n)),e&&e.dictionary)}var Gx=typeof TextDecoder<"u"&&new TextDecoder,$x=0;try{Gx.decode(Bx,{stream:!0}),$x=1}catch{}var Br=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var w=new Uint8Array(f.length),S=0;S<f.length;++S){var v=f.charCodeAt(S);w[S]=v>96?v-97:v>64?v-39:v+4}for(var I=0,S=0;S<f.length;++S)w[I++]=w[S]<60?i[w[S]]:(w[S]-60)*64+w[++S];return w.buffer.slice(0,I)}function c(f,w,S,v,I,A,x){var C=f.exports.sbrk,_=v+3&-4,y=C(_*I),T=C(A.length),k=new Uint8Array(f.exports.memory.buffer);k.set(A,T);var L=w(y,v,I,T,A.length);if(L==0&&x&&x(y,_,I),S.set(k.subarray(y,y+v*I)),C(y-C(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(f){var w={object:new Worker(f),pending:0,requests:{}};return w.object.onmessage=function(S){var v=S.data;w.pending-=v.count,w.requests[v.id][v.action](v.value),delete w.requests[v.id]},w}function g(f){for(var w="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([w],{type:"text/javascript"}),v=URL.createObjectURL(S),I=h.length;I<f;++I)h[I]=p(v);for(var I=f;I<h.length;++I)h[I].object.postMessage({});h.length=f,URL.revokeObjectURL(v)}function b(f,w,S,v,I){for(var A=h[0],x=1;x<h.length;++x)h[x].pending<A.pending&&(A=h[x]);return new Promise(function(C,_){var y=new Uint8Array(S),T=++d;A.pending+=f,A.requests[T]={resolve:C,reject:_},A.object.postMessage({id:T,count:f,size:w,source:y,mode:v,filter:I},[y.buffer])})}function m(f){var w=f.data;self.ready.then(function(S){if(!w.id)return self.close();try{var v=new Uint8Array(w.count*w.size);c(S,S.exports[w.mode],v,w.count,w.size,w.source,S.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:v},[v.buffer])}catch(I){self.postMessage({id:w.id,count:w.count,action:"reject",value:I})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,w,S,v,I){c(r,r.exports.meshopt_decodeVertexBuffer,f,w,S,v,r.exports[l[I]])},decodeIndexBuffer:function(f,w,S,v){c(r,r.exports.meshopt_decodeIndexBuffer,f,w,S,v)},decodeIndexSequence:function(f,w,S,v){c(r,r.exports.meshopt_decodeIndexSequence,f,w,S,v)},decodeGltfBuffer:function(f,w,S,v,I,A){c(r,r.exports[u[I]],f,w,S,v,r.exports[l[A]])},decodeGltfBufferAsync:function(f,w,S,v,I){return h.length>0?b(f,w,S,u[v],l[I]):a.then(function(){var A=new Uint8Array(f*w);return c(r,r.exports[u[v]],A,f,w,S,r.exports[l[I]]),A})}}})();var Wx=n=>{let e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)},qx=[[/mammary/i,[232,200,158]],[/uterus/i,[186,96,92]],[/ovary/i,[226,194,176]],[/uterine tube/i,[208,132,122]],[/vagina/i,[196,110,112]],[/poumon|lung|lobe/i,[206,150,146]],[/liver|foie/i,[138,66,52]],[/gallbladder|bile/i,[96,128,70]],[/kidney/i,[148,70,58]],[/suprarenal/i,[206,164,92]],[/pancrea/i,[214,172,118]],[/stomach|oesoph/i,[204,136,120]],[/duoden|jejun/i,[212,150,128]],[/colon|appendix|taenia/i,[196,140,122]],[/oment/i,[226,196,128]],[/bladder|ureter|urethra/i,[214,178,128]],[/trachea|bronch|epiglott/i,[198,206,204]],[/thyroid gland|parathy/i,[170,82,74]],[/gingiva|tongue|palate|uvula|pharyn|mucosa/i,[204,118,116]],[/gland|parotid/i,[214,176,130]]],jx={"Frontal lobe":[222,176,160],"Parietal lobe":[214,186,140],"Temporal lobe":[186,194,150],"Occipital lobe":[168,184,200],"Limbic lobe":[206,160,184],Insula:[200,150,130],Cerebellum:[196,150,142],"White matter":[232,226,212],"Interlobar sulci":[170,128,120],Eye:[240,238,232],Cornea:[210,226,232],Iris:[92,116,104],LCR:[150,186,206]};function Gd(n,e){let t=Wx(e-(n.m?1:0)),i=(s,r=8)=>s.map(a=>Math.max(0,Math.min(255,Math.round(a+(t-.5)*2*r))));switch(n.s){case"os":return/incisor|canine|premolar|molar/i.test(n.k)?[244,240,228]:i([222,205,172],4);case"mus":return i([158,72,62],9);case"fas":return/bursa/i.test(n.k)?[150,190,206]:i([222,214,196],5);case"lig":return/disc|menisc|labrum|pulposus/i.test(n.k)?[176,200,204]:i([216,208,182],6);case"art":return/pulmonary/i.test(n.k)?[72,96,160]:i([196,44,38],8);case"vei":return/pulmonary/i.test(n.k)?[190,60,54]:i([66,98,160],8);case"coe":return/leaflet/i.test(n.k)?[232,214,190]:i([172,66,58],10);case"ner":return i([236,192,62],8);case"enc":return jx[n.mt]||i([216,180,160],12);case"vis":return qx.find(s=>s[0].test(n.k))?.[1]||[206,146,126];case"lym":return i([112,152,84],8);case"ins":return n.ty==="o"?[206,58,44]:[38,104,196];default:return[214,164,136]}}var Hr=64,Yl=`uniform sampler2D tBase, tHi, tAxe; ivec2 tc(float id){ int i=int(id+.5); return ivec2(i%${Hr}, i/${Hr}); }`,Kl="vec3 oct(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v);} ",Jl="vec3 zhaut(vec4 w){ return vec3(w.x,-w.z,w.y); }",Zl="if(uCoupeOn>.5 && dot(vP,uCoupe.xyz)>uCoupe.w) discard;",$d="if(b.a<.35&&b.a>.1){ float dv=-(modelViewMatrix*vec4(position,1.)).z; transformed+=objectNormal*min(b.a>.2?.0014:.0007,dv*(b.a>.2?.00042:.0002))/length(modelMatrix[0].xyz); }";async function qd(n){let e=window.__KA_DONNEES?.[n],t=r=>{let a=atob(r),o=new Uint8Array(a.length);for(let c=0;c<a.length;c++)o[c]=a.charCodeAt(c);return o};if(e)return t(e);let i=window.__KA_TEXTE&&n.endsWith(".bin"),s=await fetch("data/"+(i?n.replace(".bin",".json"):n));if(!s.ok)throw new Error("Fichier introuvable : "+n);return i?t(await s.json()):new Uint8Array(await s.arrayBuffer())}var xn=async n=>JSON.parse(new TextDecoder().decode(await qd(n)));async function Wd(n){let e=await qd(n);return e[0]!==31||e[1]!==139?e:window.DecompressionStream?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):Vd(e)}var co=class{constructor(e,t){this.canvas=e,this.S=t.S,this.base=t,this.paquets={},this.attente={},this.sexe="h";let i=this.S.length,s=Math.ceil(i/Hr),r=()=>{let d=new ja(new Uint8Array(Hr*s*4),Hr,s);return d.needsUpdate=!0,d};this.tBase=r(),this.tHi=r(),this.tAxe=r(),this.coul=[];let a={mus:255,peau:200,os:128,ner:70,art:35,vei:35};this.S.forEach((d,p)=>{d.i=p;let g=this.coul[p]=Gd(d,p);this.tBase.image.data.set([g[0],g[1],g[2],(/^Sinus of/.test(d.k)?120:a[d.s])??0],p*4),this.tAxe.image.data.set(d.a.map(b=>Math.round((b+1)*127.5)),p*4)}),this.etat=new Uint8Array(i),this.u={tBase:{value:this.tBase},tHi:{value:this.tHi},tAxe:{value:this.tAxe},uCoupe:{value:new rt},uCoupeOn:{value:0},uFantome:{value:new qe(7176076)},uOeil:{value:new U},uGlobe:{value:new U}},this.yeux();let o=this.renderer=new qa({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"});o.toneMapping=qn,o.autoClear=!0,this.scene=new Di,this.pickScene=new Di;let c=new qs(o);this.scene.environment=c.fromScene(new oo,.04).texture,this.scene.environmentIntensity=.5,this.cam=new Gt(28,1,.02,30),this.scene.add(this.cam);let l=(d,p,g,b,m)=>{let f=new eo(d,p);f.position.set(g,b,m),this.cam.add(f),this.cam.add(f.target),f.target.position.set(0,0,-2)};l(16773860,2.3,-1.5,1.9,1.1),l(14674687,.6,2.2,-.3,.4),l(16777215,1.1,.6,1.6,-4.5);let u=d=>{let p=new Ii;return p.rotation.x=-Math.PI/2,d.add(p),p.updateMatrixWorld(!0),p};this.racine=u(this.scene),this.racineP=u(this.pickScene),this.ctl=new ao(this.cam,e),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.1,minDistance:.085,maxDistance:7,zoomToCursor:!0,rotateSpeed:.8,screenSpacePanning:!0}),this.ctl._clampDistance=d=>d>7+1e-5?7:d<.085-1e-5?.085:d,this.ctl.addEventListener("change",()=>this.sale()),this.ctl.addEventListener("start",()=>{this.anim=null}),this.ctl.addEventListener("end",()=>{this.ancre=1,this.finGeste?.()}),this.garder(e),this.inset={l:0,r:0,t:0,b:0},this.materiaux(),this.post(),this.cible=new kt(15,15),this.enImage=[],this.calme=matchMedia("(prefers-reduced-motion: reduce)").matches,this.dpr=this.vif=Math.min(devicePixelRatio||1,2),new ResizeObserver(()=>{this.taille(),this.rt&&this.image(performance.now())}).observe(e.parentElement),this.taille(),this.cam.position.set(0,.9,4.4),this.ctl.target.set(0,.87,0),this._sale=3;let h=d=>{requestAnimationFrame(h),this.image(d)};requestAnimationFrame(h)}yeux(){let e=this.sexe==="f";this.u.uOeil.value.set(...e?[.0326,-.0873,1.5257]:[.0298,-.0535,1.5909]),this.u.uGlobe.value.set(...e?[.0324,-.0895,1.5241]:[.0312,-.0633,1.5912])}garder(e){let t=()=>{let s=this.ctl;s._pointers.length&&(s._pointers.length=0,s._pointerPositions={},s.state=-1)};addEventListener("pointerdown",s=>{s.isPrimary&&t()},!0),addEventListener("blur",t),document.addEventListener("visibilitychange",()=>{t(),document.hidden||this.sale()});let i=()=>{let s=0;try{s=+sessionStorage.getItem("ka.gl")||0,sessionStorage.setItem("ka.gl",Date.now())}catch{}Date.now()-s>2e4&&location.reload()};e.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.pause=!0,setTimeout(i,1500)})}borner(){let e=this.ctl.target,t=this._b||=new U;t.set(Math.max(-.5,Math.min(.5,e.x)),Math.max(-.02,Math.min(1.8,e.y)),Math.max(-.3,Math.min(.3,e.z))).sub(e),t.lengthSq()>1e-12&&(e.add(t),this.cam.position.add(t),this.sale())}ancrer(){let e=this.cam,t=this.ctl.target,i=e.position.distanceTo(t);if(i>.9||!this.rt?.c)return;let s=this.rt.w,r=this.rt.h,a=t.clone().project(e),o=this.lireProfondeur([[a.x*.5+.5,a.y*.5+.5]],s,r)[0];if(!(o>.02)||o>2)return;let c=Math.max(.09,o+Math.min(.03,o*.12));Math.abs(c-i)<.004||t.copy(e.position).add(e.getWorldDirection(new U).multiplyScalar(c))}lireProfondeur(e,t,i){this.matZ();let s=this.rtZ||=new kt(1,1,{depthBuffer:!1}),r=new Uint8Array(4),a=this.cam.near,o=this.cam.far;s.setSize(t,i),this.mZ.uniforms.tD.value=this.rt.c.depthTexture,this.passe(this.mZ,s);let c=e.map(([l,u])=>{let h=Math.round(l*t),d=Math.round(u*i);if(h<0||d<0||h>=t||d>=i)return NaN;this.renderer.readRenderTargetPixels(s,h,d,1,1,r);let p=r[0]/255+r[1]/65025+r[2]/16581375;return p>.99999?NaN:a*o/(o-p*(o-a))});return this.renderer.setRenderTarget(null),c}sale(){this._sale=Math.max(this._sale,2)}centre(e){let t=this.S[e];return this.sexe==="f"?t.cf:t.c}rayon(e){let t=this.S[e];return this.sexe==="f"?t.ef:t.e}materiaux(){let e=()=>{let i=new Ya({roughness:.5,metalness:0,side:gn,clearcoat:0});return i.onBeforeCompile=t,i},t=i=>{Object.assign(i.uniforms,this.u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec2 aN; attribute vec2 aF; attribute float aI; attribute vec4 aG; vec2 finN(float w){ vec2 l=vec2(mod(w,256.),floor(w/256.)); return (l-step(127.5,l)*256.)/32512.; } // suite des normales, 8 bits de plus
        ${Yl} ${Kl} ${Jl}
        varying vec3 vCol; varying vec4 vHi; varying vec3 vP; varying vec3 vG; varying vec2 vF; flat varying float vT;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = oct(aN+finN(aG.w));").replace("#include <begin_vertex>",`vec3 transformed = position; ivec2 q=tc(aI); vec4 b=texelFetch(tBase,q,0);
          vCol=pow(b.rgb,vec3(2.2)); vT=b.a; vHi=texelFetch(tHi,q,0); vHi.rgb=pow(vHi.rgb,vec3(2.2)); vF=aF; vP=zhaut(modelMatrix*vec4(position,1.)); vG=zhaut(modelMatrix*vec4(aG.xyz,1.)); ${$d}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCol; varying vec4 vHi; varying vec3 vP; varying vec3 vG; varying vec2 vF; flat varying float vT; uniform vec4 uCoupe; uniform float uCoupeOn;
        // hasard entier : identique sur toutes les cartes graphiques, sans bandes ni scintillement
        float h3(vec3 p){ uvec3 q=uvec3(ivec3(p))*uvec3(1597334673u,3812015801u,2798796415u); uint n=q.x^q.y^q.z; n=(n^(n>>15u))*2246822519u; n^=n>>13u; return float(n>>8u)/16777215.; }
        float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
        vec3 bosse(vec3 N, float h, float k){ vec3 vp=-vViewPosition, sx=dFdx(vp), sy=dFdy(vp), r1=cross(sy,N), r2=cross(N,sx); float det=dot(sx,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(det)*N-k*g); }
        float relief=0., kR=0.; float rug=.55, vern=0.; uniform vec3 uOeil, uGlobe; float globe=0.; vec3 nOeil=vec3(0.);
        // \u0153il : blanc, iris, pupille, peints selon l'angle autour de l'axe du regard (vers l'avant, y n\xE9gatif)
        const float PH[12]=float[](1.5904,1.5919,1.5932,1.5942,1.5947,1.5948,1.5948,1.5946,1.5941,1.5934,1.5928,1.5919), PB[12]=float[](1.5905,1.5897,1.5888,1.5878,1.5870,1.58665,1.5866,1.5869,1.5877,1.5887,1.5900,1.5916);
        float paupiere(float u, out float bord){ float k=clamp((u-.0186)/.00204,0.,10.999); int i=int(k); float f=k-float(i); float h=mix(PH[i],PH[i+1],f), b=mix(PB[i],PB[i+1],f); bord=min(h-vP.z,vP.z-b); return h-vP.z; }
        vec3 oeil(vec3 d, vec3 teinte, float aI_, float aP, float px){ // px : taille d'un pixel, mesur\xE9e hors de toute condition (sinon des traits apparaissent le long des triangles sur iPhone)
           vec3 e=normalize(d); float a=degrees(acos(clamp(-e.y,-1.,1.))), th=atan(e.z,e.x), w=clamp(px/.012*57.3,.4,6.);
          vec3 bl=mix(vec3(.80,.77,.74),vec3(.66,.47,.41),smoothstep(38.,78.,a)*.55); float st=vn(vec3(cos(th)*9.,sin(th)*9.,a*.16))*.6+vn(vec3(cos(th)*26.,sin(th)*26.,a*.1+4.))*.4;
          vec3 ir=teinte*(.62+.85*st)*mix(1.35,.75,smoothstep(aP,aI_,a)); ir=mix(ir,teinte*vec3(1.7,1.25,.7),(1.-smoothstep(aP+1.,aP+5.,a))*.4); ir*=1.-.72*smoothstep(aI_-4.5,aI_,a);
          vec3 c=mix(ir,bl,smoothstep(aI_-w,aI_+w+.6,a)); return mix(vec3(.006),c,smoothstep(aP-w,aP+w,a)); }`).replace("#include <clipping_planes_fragment>",Zl+` if(!gl_FrontFacing&&vT>.49&&vT<.7&&uCoupeOn<.5) discard; // os minces : la face interne ne traverse plus la face externe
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
            col*=mix(vec3(1.),vec3(1.05,.93,.90),smoothstep(.45,.85,a)*.8)*mix(vec3(.97,.99,1.),vec3(1.03,1.,.96),b); bool pe=vG.x+vG.y+vG.z>.06; if(pe) col*=pow(max(vG,vec3(0.))/vec3(.871,.690,.596),vec3(2.2)); else col=mix(col,vec3(.36,.12,.085),vF.x*.62); col*=vec3(.86,.825,.79); col*=1.+(p2-.5)*.07*kk; relief=p*.00006*k+p2*.00009*kk; kR=1.; rug=.52; vec3 co=vec3(sign(vP.x)*uOeil.x,uOeil.yz);
            if(pe&&vF.x>.5){ vec3 d=vP-co; col=oeil(d,vec3(.13,.085,.032),25.,9.5,px)*mix(.62,1.,smoothstep(.0055,.0030,d.z)); nOeil=normalize(d); kR=0.; rug=.12; vern=1.; }
            else if(!pe&&abs(vP.z-1.591)<.006&&vP.y<-.045&&abs(vP.x)>.0186&&abs(vP.x)<.0410){ float b, h=paupiere(abs(vP.x),b), k=smoothstep(-px*.7,px*.7+.00012,b); vec2 q=vec2(abs(vP.x)-.030,vP.z-1.591); k*=1.-(1.-smoothstep(.0014,.0020,h))*smoothstep(.0019,.0024,-.0512-sqrt(max(1e-8,.000196-dot(q,q)))-vP.y); // seulement le globe, pas le dessous de la paupi\xE8re
             
              if(k>0.){ vec3 d=vec3(vP.x-co.x,0.,vP.z-co.z); d.y=-sqrt(max(1e-6,.000144-dot(d,d))); vec3 o=oeil(d,vec3(.105,.048,.018),26.5,9.5,px)*mix(.5,1.,smoothstep(0.,.0021,h)); col=mix(col,o,k); if(k>.5){ nOeil=normalize(d); kR=0.; rug=.12; vern=1.; } } } }
          else if(vT>.4){ float g=vn(vP*260.)*.6+vn(vP*70.)*.4, po=vn(vP*1500.); float k=1.-smoothstep(.0003,.0012,px); col*=.88+.24*mix(.5,g,1.-smoothstep(.001,.006,px)); col*=1.-.22*smoothstep(.66,.9,po)*k; relief=(g*.0002-po*.00008*k)*(1.-smoothstep(.001,.004,px)); kR=1.;
            float ca=smoothstep(.4,.7,vF.x); col=mix(col,vec3(.52,.62,.65),ca*.8); rug=mix(.62,.3,ca); }
          else if(vT>.1){ rug=.34; vern=.4; } else { float g=vn(vP*160.); col*=.92+.16*g; rug=.45; vern=.25; vec3 d=vP-vec3(sign(vP.x)*uGlobe.x,uGlobe.yz); float l=length(d); if(l>.0098&&l<.0165&&-d.y>l*.35){ col=mix(col*vec3(1.,.985,.97),oeil(d,uGlobe.z>1.55?vec3(.105,.048,.018):vec3(.13,.085,.032),25.,9.5,px),smoothstep(.62,.80,-d.y/l)); rug=.12; vern=1.; globe=1.; } }
          col=mix(col,vHi.rgb,vHi.a*.8); diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rug;").replace("#include <normal_fragment_maps>","vec3 nBosse=bosse(normal,relief,1.); if(kR>.5) normal=nBosse; if(dot(nOeil,nOeil)>.5) normal=normalize((viewMatrix*vec4(nOeil.x,nOeil.z,-nOeil.y,0.)).xyz);").replace("#include <opaque_fragment>",`
          float nv=abs(dot(normal,normalize(vViewPosition))); float bas=globe>.5?.88:.5; if(vT>.7&&vT<.9) { float oe=1.-smoothstep(.016,.026,distance(vec3(abs(vP.x),vP.yz),uOeil)); bas=mix(.5,.80,oe); outgoingLight*=1.+.75*oe*max(0.,-dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)); } // paupi\xE8res : pas de tache sombre
          if(vT>.4&&vT<.7&&uGlobe.z<1.55) bas=mix(.96,bas,smoothstep(.024,.036,distance(vec3(abs(vP.x),vP.yz),vec3(.050,-.075,1.530)))); float ao=mix(bas,1.,vF.y); // tempe f\xE9minine : sutures affleurantes \xE9claircies outgoingLight*=mix(.70,1.,smoothstep(0.,.55,nv))*ao;
          if(vT>.7&&vT<.9) outgoingLight+=col*vec3(.30,.075,.04)*pow(1.-nv,2.2)*ao; // diffusion sous la peau
          #include <opaque_fragment>`)};this.mk=e,this.mat=e(),this.matF=new Jt({uniforms:this.u,transparent:!0,depthWrite:!1,side:jn,vertexShader:`attribute vec2 aN; attribute float aI; ${Yl} ${Kl} ${Jl} varying vec3 vN,vV,vC,vP; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*oct(aN); vV=-mv.xyz; vC=pow(texelFetch(tBase,tc(aI),0).rgb,vec3(2.2)); vP=zhaut(modelMatrix*vec4(position,1.)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec3 vN,vV,vC,vP; uniform vec3 uFantome; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${Zl} float nv=abs(dot(normalize(vN),normalize(vV))); float f=pow(1.-nv,2.6); gl_FragColor=vec4(mix(vC,uFantome,.4),.03+.30*f); }`}),this.matP=new Jt({uniforms:this.u,side:gn,vertexShader:`attribute vec2 aN; attribute float aI; ${Yl} ${Kl} ${Jl} flat varying float vI; varying vec3 vP; void main(){ vI=aI; vP=zhaut(modelMatrix*vec4(position,1.)); vec3 transformed=position, objectNormal=oct(aN); vec4 b=texelFetch(tBase,tc(aI),0); ${$d} gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.); }`,fragmentShader:`flat varying float vI; varying vec3 vP; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${Zl} float i=floor(vI+1.5); gl_FragColor=vec4(mod(i,256.)/255.,floor(i/256.)/255.,0.,1.); }`})}post(){this.quad=new ct(new $s(2,2)),this.qs=new Di,this.qs.add(this.quad),this.quad.frustumCulled=!1,this.qc=new Ws(-1,1,1,-1,0,1);let e="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }";this.uA={tD:{value:null},uPi:{value:new xt},uP:{value:new xt},uR:{value:.01},uT:{value:new Fe}};let t="uniform sampler2D tD; uniform mat4 uPi; vec3 vpos(vec2 u){ ivec2 s=textureSize(tD,0), q=clamp(ivec2(floor(u*vec2(s)+.25)),ivec2(0),s-1); float d=texelFetch(tD,q,0).x; u=(vec2(q)+.5)/vec2(s); vec4 p=uPi*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }";this.mA=new Jt({uniforms:this.uA,depthTest:!1,depthWrite:!1,vertexShader:e,fragmentShader:`varying vec2 vU; ${t} uniform mat4 uP; uniform float uR; uniform vec2 uT;
      void main(){ float d=texelFetch(tD,ivec2(floor(vU*vec2(textureSize(tD,0))+.25)),0).x; if(d>=1.){ gl_FragColor=vec4(1.); return; } vec3 p=vpos(vU); vec2 e=uT;
        vec3 r=vpos(vU+vec2(e.x,0.))-p,l=p-vpos(vU-vec2(e.x,0.)),t=vpos(vU+vec2(0.,e.y))-p,b=p-vpos(vU-vec2(0.,e.y)); bool dr=vU.x+e.x*1.5>1., ga=vU.x-e.x*1.5<0., hau=vU.y+e.y*1.5>1., ba=vU.y-e.y*1.5<0.; vec3 n=normalize(cross(ga||(!dr&&abs(r.z)<abs(l.z))?r:l,ba||(!hau&&abs(t.z)<abs(b.z))?t:b)); // au bord de l'image, le voisin qui existe
        float s=uP[0][0]*uR/-p.z*.5, sy=uP[1][1]*uR/-p.z*.5, o=0.; vec2 m4=mod(floor(gl_FragCoord.xy),4.), mb=mod(m4,2.), mh=floor(m4*.5); float a=(4.*(abs(mb.x-mb.y)*2.+mb.y)+abs(mh.x-mh.y)*2.+mh.y)/16.*6.2832; // motif 4 x 4, effac\xE9 exactement par le flou 4 x 4
        for(int i=0;i<12;i++){ float k=(float(i)+.6)/12.; float q=a+float(i)*2.39996; vec2 w=vU+vec2(cos(q)*s,sin(q)*sy)*k; if(any(lessThan(w,vec2(0.)))||any(greaterThan(w,vec2(1.)))) continue; vec3 v=vpos(w)-p; float vv=dot(v,v); o+=max(0.,dot(v,n)-uR*.025)/(sqrt(vv)+uR*.06)*max(0.,1.-vv/(uR*uR*1.4)); }
        gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.1,0.,1.)),1.); }`}),this.uC={tC:{value:null},tD:this.uA.tD,tA:{value:null},tI:{value:null},uT:{value:new Fe},uTA:{value:new Fe},uPi:this.uA.uPi,uAO:{value:1},uDes:{value:0},uExp:{value:.84}},this.mC=new Jt({uniforms:this.uC,depthTest:!1,depthWrite:!1,transparent:!0,blending:Fn,vertexShader:e,fragmentShader:`varying vec2 vU; uniform sampler2D tC,tA,tI; ${t} uniform vec2 uT,uTA; uniform float uAO,uDes,uExp;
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
        gl_FragColor=vec4(o*c.a,c.a); }`})}cibles(e,t){let i=e+"x"+t;if(this.rt?.k===i)return this.rt;let s=this.rt;s&&(s.c.dispose(),s.a.dispose(),s.i?.dispose());let r=new kt(e,t,{type:os,samples:4});r.depthTexture=new js(e,t,fi);let a=new kt(Math.ceil(e/2),Math.ceil(t/2),{depthBuffer:!1});return this.rt={k:i,c:r,a,w:e,h:t}}passe(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.qs,this.qc)}rendre3(e,t,i,s,{ao:r=!0,dessin:a=!1}={}){let o=this.renderer,c=this.cibles(e,t);o.setRenderTarget(c.c),o.setClearColor(0,0),o.clear(),o.render(this.scene,i),this.uA.tD.value=c.c.depthTexture,this.uA.uPi.value.copy(i.projectionMatrixInverse),this.uA.uP.value.copy(i.projectionMatrix),this.uA.uT.value.set(1/e,1/t);let l=i.position.distanceTo(this.ctl.target);this.uA.uR.value=Math.min(.03,Math.max(.0025,l*.016)),r&&this.passe(this.mA,c.a),a&&(c.i||=new kt(e,t,{minFilter:Ot,magFilter:Ot}),o.setRenderTarget(c.i),o.setClearColor(0,0),o.clear(),o.render(this.pickScene,i),this.uC.tI.value=c.i.texture),this.uC.tC.value=c.c.texture,this.uC.tA.value=c.a.texture,this.uC.uT.value.set(1/e,1/t),this.uC.uTA.value.set(2/e,2/t),this.uC.uAO.value=r?1:0,this.uC.uDes.value=a?1:0,this.passe(this.mC,s),o.setRenderTarget(null)}charger(e){return this.attente[e]??=this._charger(e).catch(t=>{throw delete this.attente[e],t})}async lire(e,t,i){let s=await Wd(t),r=new Uint8Array(i.v*8);return Br.decodeVertexBuffer(r,i.v,8,s),new Uint16Array(r.buffer)}async _charger(e){let t=this.base.chunks[e],i=await Wd(e+".bin");await Br.ready;let s=new Uint8Array(t.v*12),r=new Uint32Array(t.t);Br.decodeVertexBuffer(s,t.v,12,i.subarray(0,t.vb)),Br.decodeIndexBuffer(new Uint8Array(r.buffer),t.t,4,i.subarray(t.vb,t.vb+t.ib));let a=e==="mus"||e==="peau"?await this.lire(e,e==="mus"?"fibres.bin":"teinte.bin",t):null,o=new Uint16Array(s.buffer),c=this.S,l=T=>c[T+1]?.m===1,u=0;for(let T=0;T<t.v;T++)l(o[T*6+3])&&u++;let h=t.v+u,d=new Uint8Array(h*12);d.set(s);let p=new Uint16Array(d.buffer),g=new Int8Array(d.buffer),b=new Uint32Array(t.v),m=new Uint32Array(u),f=t.v;for(let T=0;T<t.v;T++){let k=o[T*6+3];l(k)&&(d.copyWithin(f*12,T*12,T*12+12),p[f*6]=65535-p[T*6],p[f*6+3]=k+1,g[f*12+8]=-g[T*12+8],m[f-t.v]=T,b[T]=f++)}let w=[],S=t.t;c.forEach((T,k)=>{T.s===e&&T.q&&(w.push([k,T.q[0],T.q[1]]),l(k)&&(w.push([k+1,S,T.q[1]]),S+=T.q[1]))});let v=new Uint32Array(S);v.set(r);for(let[T,k,L]of w)if(c[T].m){let B=c[T-1].q[0];for(let G=0;G<L;G+=3)v[k+G]=b[r[B+G]],v[k+G+1]=b[r[B+G+2]],v[k+G+2]=b[r[B+G+1]]}let I=new Ui(p,6),A=new Ui(g,12),x=new Ui(d,12),C=T=>{let k=new Uint16Array(h*4);k.set(T);for(let L=0;L<u;L++){let B=m[L]*4,G=(t.v+L)*4;k[G]=65535-T[B],k[G+1]=T[B+1],k[G+2]=T[B+2];let H=T[B+3];k[G+3]=H&65280|-(H&255)&255}return k},_=this.paquets[e]={J:v,plages:w,info:t,etendre:C,H:p,posH:new mi(I,3,0),geos:[]},y=a&&new mi(new Ui(C(a),4),4,0);_.geo=()=>{let T=new Kn;T.setAttribute("position",this.sexe==="f"&&_.posF||_.posH),T.setAttribute("aI",new mi(I,1,3)),T.setAttribute("aN",new mi(A,2,8,!0)),T.setAttribute("aF",new mi(x,2,10,!0)),y&&T.setAttribute("aG",y);let k=new sn(new Uint32Array(S),1);return k.setUsage(Md),T.setIndex(k),T.setDrawRange(0,0),_.geos.push(T),T},this.sexe==="f"&&await this.positionsF(e),_.plein=_.geo(),_.pose=(T,k,L,B=0)=>{let G=new ct(T,k);return G.scale.setScalar(this.base.sc),G.position.fromArray(this.base.lo),G.frustumCulled=!1,G.renderOrder=B,L.add(G),G.updateMatrixWorld(!0),G},e==="ins"&&(_.mat=this.mk(),_.mat.polygonOffset=!0,_.mat.polygonOffsetFactor=-3,_.mat.polygonOffsetUnits=-12),_.pose(_.plein,_.mat||this.mat,this.racine),_.pick=_.pose(_.plein,this.matP,this.racineP),this.appliquer(e)}async positionsF(e){let t=this.paquets[e];if(e==="peau"||t.posF)return;let i=t.etendre(await this.lire(e,"f_"+e+".bin",t.info));t.F=i,t.posF=new mi(new Ui(i,4),3,0);for(let s of t.geos)s.setAttribute("position",t.posF)}async changerCorps(e){if(e==="f"){let t=this.sexe;this.sexe="f";try{await Promise.all(Object.keys(this.paquets).map(i=>this.positionsF(i)))}catch(i){throw this.sexe=t,i}}else this.sexe="h";this.yeux();for(let t of Object.values(this.paquets))for(let i of t.geos)i.setAttribute("position",e==="f"&&t.posF||t.posH);this.sale()}positions(e){let t=this.paquets[e];return this.sexe==="f"&&t.F?[t.F,4]:[t.H,6]}peauEntiere(){if(this.u.uCoupeOn.value)return!1;let e=this.paquets.peau;if(!e)return!1;let t=0;for(let[i]of e.plages){let s=this.S[i];if(!(s.sx&&s.sx!==this.sexe)){if(this.etat[i]!==2)return!1;t++}}return t>0}appliquer(e){let t=this.peauEntiere();e&&t!==this._pl&&(e=null),this._pl=t;for(let i of e?[e]:Object.keys(this.paquets)){let s=this.paquets[i],r=0,a=0;if(!s.plein)continue;!s.fantome&&s.plages.some(u=>this.etat[u[0]]===1)&&(s.fantome=s.geo(),s.pose(s.fantome,this.matF,this.racine,5));let o=s.plein.index.array,c=s.fantome?.index.array;for(let[u,h,d]of s.plages){let p=t&&i!=="peau"?0:this.etat[u];p===2?(o.set(s.J.subarray(h,h+d),r),r+=d):p===1&&(c.set(s.J.subarray(h,h+d),a),a+=d)}let l=(u,h)=>{u.index.clearUpdateRanges(),h&&(u.index.addUpdateRange(0,h),u.index.needsUpdate=!0),u.setDrawRange(0,h)};l(s.plein,r),s.fantome&&l(s.fantome,a)}this.sale()}surligner(e){let t=this.tHi.image.data;t.fill(0);for(let[i,s]of e)t.set(s,i*4);this.tHi.needsUpdate=!0,this.sale()}pointer(e,t){let i=this.L,s=this.H,r=this.renderer,a=this.cam,o=15,c=a.view?{...a.view}:null,l=c?.enabled?c.offsetX:0,u=c?.enabled?c.offsetY:0;a.setViewOffset(i,s,l+e-o/2,u+t-o/2,o,o),r.setRenderTarget(this.cible),r.setClearColor(0,0),r.clear(),r.render(this.pickScene,a);let h=new Uint8Array(o*o*4);r.readRenderTargetPixels(this.cible,0,0,o,o,h),r.setRenderTarget(null),this.cadre();let d=-1,p=1e9;for(let g=0;g<o;g++)for(let b=0;b<o;b++){let m=(g*o+b)*4,f=h[m]+h[m+1]*256;if(!f)continue;let w=(b-7)**2+(g-7)**2;w<p&&(p=w,d=f-1)}return d}planche({etat:e,dir:t,centre:i,demiH:s,demiL:r,w:a,h:o,dessin:c=!0,reperes:l,moitie:u,teintes:h=[]}){let d=this.etat,p=this.tHi.image.data.slice(),g=this.u.uCoupeOn.value;this.etat=e,this.tHi.image.data.fill(0);for(let[ce,V]of h)this.tHi.image.data.set(V,ce*4);this.tHi.needsUpdate=!0;let b=this.u.uCoupe.value.clone();this.u.uCoupeOn.value=u?1:0,u&&this.u.uCoupe.value.set(...u),this.plan&&(this.plan.visible=!1),this.appliquer();let m=this.camP||=new Gt(12,1,.05,30);m.aspect=a/o;let f=Math.tan(m.fov*Math.PI/360),w=Math.max(s/f,r/(f*m.aspect)),S=this.monde(i),v=new U(...t).normalize();m.position.copy(S).addScaledVector(v,w),m.up.set(0,Math.abs(v.y)>.95?0:1,Math.abs(v.y)>.95?-Math.sign(v.y):0),m.lookAt(S),m.near=Math.max(.02,w-1),m.far=w+1,m.updateProjectionMatrix(),m.updateMatrixWorld(!0);let I=this.cam.position.clone(),A=this.cam.quaternion.clone(),x=this.ctl.target.clone();this.cam.position.copy(m.position),this.cam.quaternion.copy(m.quaternion),this.cam.updateMatrixWorld(!0),this.ctl.target.copy(S);let C=new kt(a,o,{depthBuffer:!1}),_=this.renderer,y=new Uint8Array(a*o*4),T=new Uint8Array(a*o*4),k=this.rt;if(this.rt=null,this.rendre3(a,o,m,C,{ao:!0,dessin:c}),!c){let ce=this.rt;ce.i=new kt(a,o,{minFilter:Ot,magFilter:Ot}),_.setRenderTarget(ce.i),_.setClearColor(0,0),_.clear(),_.render(this.pickScene,m)}_.readRenderTargetPixels(C,0,0,a,o,y),_.readRenderTargetPixels(this.rt.i,0,0,a,o,T);let L=l&&this.sonder(l,m,a,o);_.setRenderTarget(null),C.dispose();let B=this.rt;B.c.dispose(),B.a.dispose(),B.i.dispose(),this.rt=k,this.cam.position.copy(I),this.cam.quaternion.copy(A),this.ctl.target.copy(x),this.cam.updateMatrixWorld(!0),this.etat=d,this.tHi.image.data.set(p),this.tHi.needsUpdate=!0,this.u.uCoupe.value.copy(b),this.u.uCoupeOn.value=g,this.plan&&(this.plan.visible=!!g),this.appliquer();let G=new ImageData(a,o);for(let ce=0;ce<o;ce++)G.data.set(y.subarray((o-1-ce)*a*4,(o-ce)*a*4),ce*a*4);let H=3,Q=Math.floor(a/H),W=Math.floor(o/H),z=new Int32Array(Q*W),K=new Uint16Array(Q*W);for(let ce=0;ce<W;ce++)for(let V=0;V<Q;V++){let Z=((o-1-ce*H)*a+V*H)*4;z[ce*Q+V]=T[Z]+T[Z+1]*256}for(let ce=0;ce<W;ce++)for(let V=0;V<Q;V++){let Z=ce*Q+V;K[Z]=!z[Z]||!V||!ce||z[Z-1]!==z[Z]||z[Z-Q]!==z[Z]?1:Math.min(K[Z-1],K[Z-Q])+1}let de=new Map,ne=new Map;for(let ce=W-1;ce>=0;ce--)for(let V=Q-1;V>=0;V--){let Z=ce*Q+V,fe=z[Z],ue=V===Q-1||ce===W-1||z[Z+1]!==fe||z[Z+Q]!==fe?1:Math.min(K[Z+1],K[Z+Q])+1;if(K[Z]=Math.min(K[Z],ue),!fe)continue;ne.set(fe,(ne.get(fe)||0)+1);let Ie=de.get(fe);(!Ie||K[Z]>Ie[2])&&de.set(fe,[V*H,ce*H,K[Z]])}return{im:G,rep:L,pts:[...de].map(([ce,V])=>({i:ce-1,x:V[0]/a,y:V[1]/o,r:V[2]*H/a,a:ne.get(ce)/(Q*W)}))}}matZ(){this.mZ||=new Jt({uniforms:{tD:{value:null}},depthTest:!1,depthWrite:!1,blending:Fn,vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 vU; uniform sampler2D tD; void main(){ float d=min(texelFetch(tD,ivec2(gl_FragCoord.xy),0).x,.9999999); vec3 e=fract(d*vec3(1.,255.,65025.)); e.xy-=e.yz/255.; gl_FragColor=vec4(e,1.); }"})}sonder(e,t,i,s){this.matZ(),this.mZ.uniforms.tD.value=this.uA.tD.value;let r=new kt(i,s,{depthBuffer:!1}),a=new Uint8Array(100),o=new U,c=t.near,l=t.far,u=d=>c*l/(l-d*(l-c));this.passe(this.mZ,r);let h=e.map(d=>{o.copy(this.monde(d));let p=-o.clone().applyMatrix4(t.matrixWorldInverse).z;o.project(t);let g=o.x*.5+.5,b=.5-o.y*.5,m=Math.round(g*i),f=Math.round((1-b)*s);if(m<3||f<3||m>i-4||f>s-4)return{x:g,y:b,dehors:!0};this.renderer.readRenderTargetPixels(r,m-2,f-2,5,5,a);let w=0;for(let S=0;S<100;S+=4)w=Math.max(w,u(a[S]/255+a[S+1]/65025+a[S+2]/16581375));return{x:g,y:b,cache:p-w>.006}});return r.dispose(),h}monde(e){return new U(e[0],e[2],-e[1])}viser(e,{dir:t,marge:i=1.25,min:s=.035}={}){let r=new Xn,a=new U;for(let o of e){let c=this.monde(this.centre(o)),l=this.rayon(o);r.union(new Xn(a.copy(c).subScalar(l*.6),c.clone().addScalar(l*.6)))}r.isEmpty()||this.aller(r.getCenter(new U),Math.max(s,e.length===1?this.rayon(e[0]):r.getSize(a).length()/2)*i,t)}aller(e,t,i,s=t){let r=this.insetC||this.inset,a=(this.H-r.t-r.b)/this.H,o=(this.L-r.l-r.r)/this.L,c=Math.tan(this.cam.fov*Math.PI/360),l=Math.min(6.5,Math.max(t/(c*a),s/(c*this.cam.aspect*o))),u=i?new U(...i).normalize():this.cam.position.clone().sub(this.ctl.target).normalize(),h=e.clone().addScaledVector(u,l);if(this.calme){this.cam.position.copy(h),this.ctl.target.copy(e),this.sale();return}this.anim={t0:performance.now(),p0:this.cam.position.clone().sub(this.ctl.target),c0:this.ctl.target.clone(),v:u,d:l,c:e}}coupe(e,t){this.u.uCoupeOn.value=e?1:0,e&&this.u.uCoupe.value.set(...{x:[1,0,0],y:[0,-1,0],z:[0,0,1]}[e],e==="y"?-t:t),this.plan&&(this.plan.visible=!!e),!e==!!this._cp&&(this._cp=!!e,this.appliquer()),this.sale()}poserCoupe(e,t,i,[s,r,a,o]){this.plan||(this.texC=new Xa(e),this.texC.colorSpace=on,this.texC.anisotropy=4,this.plan=new ct(new Kn,new Li({map:this.texC,side:gn,alphaTest:.5,color:new qe(1.22,1.22,1.22)})),this.plan.frustumCulled=!1,this.racine.add(this.plan)),(this.texC.image!==e||this.texC.w!==e.width||this.texC.h!==e.height)&&(this.texC.dispose(),this.texC.image=e,this.texC.w=e.width,this.texC.h=e.height),this.texC.needsUpdate=!0;let c=4e-4,l={z:(h,d)=>[h,d,i+c],y:(h,d)=>[h,i-c,d],x:(h,d)=>[i+c,h,d]}[t],u=this.plan.geometry;u.setAttribute("position",new En([...l(s,a),...l(r,a),...l(r,o),...l(s,o)],3)),u.setAttribute("uv",new En([0,0,1,0,1,1,0,1],2)),u.setIndex([0,1,2,0,2,3]),this.plan.updateMatrixWorld(!0),this.plan.visible=!0,this.sale()}taille(){let e=this.canvas.parentElement;this.L=e.clientWidth||1,this.H=e.clientHeight||1,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.L,this.H,!1),this.cam.aspect=this.L/this.H,this.cadre()}marges(e){this.insetC={...this.inset,...e},this.sale()}cadre(){let e=this.inset,t=(e.r-e.l)/2,i=(e.b-e.t)/2;t||i?this.cam.setViewOffset(this.L,this.H,t,i,this.L,this.H):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.sale()}ecran(e){let t=this.monde(e).project(this.cam);return[(t.x*.5+.5)*this.L,(-t.y*.5+.5)*this.H,t.z]}image(e){if(this.pause)return;let t=this.insetC;if(t){let a=!0;for(let o in t){let c=t[o]-this.inset[o];Math.abs(c)>.6&&!this.calme?(this.inset[o]+=c*.22,a=!1):this.inset[o]=t[o]}a&&(this.insetC=null),this.cadre()}let i=this.anim;if(i){let a=Math.max(0,Math.min(1,(e-i.t0)/620)),o=a<.5?4*a**3:1-(-2*a+2)**3/2,c=i.p0.clone().normalize(),l=c.angleTo(i.v),u=new bn,h=c;l>3.1?(u.setFromAxisAngle(new U(0,1,0),Math.PI*o),h=c.applyQuaternion(u)):l>.001&&(h=c.applyAxisAngle(new U().crossVectors(c,i.v).normalize(),l*o));let d=Math.log(i.p0.length()),p=Math.exp(d+(Math.log(i.d)-d)*o);this.ctl.target.lerpVectors(i.c0,i.c,o),this.cam.position.copy(this.ctl.target).addScaledVector(h,p),this.sale(),a>=1&&(this.anim=null,this.finGeste?.())}if(this.ancre&&!i&&!this.ctl._pointers.length&&(this.ancre=0,this.ancrer()),this.ctl.update(),this.borner(),this._sale<=0){if(this.der=0,this.repos||=e,this.fige||this.fini||this.ctl._pointers.length||e-this.repos<140)return;this.fini=!0;let a=Math.min(devicePixelRatio||1,2.5,Math.sqrt(7e6/(this.L*this.H)));if(a<=this.dpr+.05)return;this.dpr=a,this.taille(),this._sale=1}else this.repos=0,this.fini&&(this.fini=!1,!this.fige&&this.dpr!==this.vif&&(this.dpr=this.vif,this.taille()));this._sale--,this.nImg=(this.nImg||0)+1,this.cam.near=Math.max(.004,this.cam.position.distanceTo(this.ctl.target)*.08),this.cam.updateProjectionMatrix();let s=this.canvas.width,r=this.canvas.height;this.rendre3(s,r,this.cam,null,{ao:!0});for(let a of this.enImage)a();this.der&&!this.fini&&!this.fige&&(this.moy=(this.moy??16)*.92+(e-this.der)*.08,this.nb=(this.nb||0)+1,this.moy>34?(this.vif=Math.max(1,this.vif-.35),this.moy=20,this.nb=0):this.moy<19&&this.nb>240&&this.vif<2&&(this.hausse||0)<3&&(this.hausse=(this.hausse||0)+1,this.vif=Math.min(2,devicePixelRatio||1,this.vif+.35),this.nb=0)),this.der=e}};var ah={};yr(ah,{accueil:()=>er,quitter:()=>hs,toucher:()=>Gr});var Xx=864e5,Yx=[0,1,3,7,16,35,70],ih=[["Tout",null],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]],["Tronc",["tronc"]],["Cou et t\xEAte",["cou","tete"]]],Kx=[["mus","Muscles"],["os","Os"],["ner","Nerfs"]],bi=At.lire("suivi",{}),Rt=At.lire("reglages",{z:0,t:"mus"}),_e=null,cs=null,Ni=n=>{n=[...n];for(let e=n.length;e>1;){let t=Math.random()*e--|0;[n[e],n[t]]=[n[t],n[e]]}return n},ls=n=>n.s+":"+n.k[0],sh=(n,e="r")=>n.k.map(t=>rn.get(t+"|"+n.s+"|"+e)??rn.get(t+"|"+n.s+"|")).filter(t=>t!=null),Vr=n=>ih[n][1]?.reduce((e,t)=>e|1<<Oi[t],0),Ql=()=>Bn.filter(n=>n.s===Rt.t&&(!Vr(Rt.z)||sh(n).some(e=>X[e].r&Vr(Rt.z)))),jd=()=>X.flatMap((n,e)=>n.s==="os"&&n.d!=="l"&&(!Vr(Rt.z)||n.r&Vr(Rt.z))&&!/cartilage|cells|sinus|concha/i.test(n.k)?[{s:"os",k:[n.k],t:n.f,_i:e}]:[]),eh=n=>{let e=bi[ls(n)];return!e||e.d<=Date.now()};function er(){_e=null,P.jeu=null;let n=Ql(),e=n.filter(s=>bi[ls(s)]),t=e.filter(s=>bi[ls(s)].b>=3).length,i=e.filter(eh).length;Mt("panneau",`<div class="tete"><div><h2>R\xE9viser</h2></div><button class="rond" data-a="ferme" aria-label="Fermer la r\xE9vision">${we("x")}</button></div><div class="corps">
   <div class="bilan"><div><b>${i}</b><span>\xE0 revoir aujourd\u2019hui</span></div><div><b>${n.length-e.length}</b><span>nouvelles</span></div><div><b>${t}<small style="font-size:15px;font-weight:500"> / ${n.length}</small></b><span>acquises</span></div></div>
   <h3>Quoi</h3><div class="puces">${Kx.map(([s,r])=>`<button data-t="${s}" class="${Rt.t===s?"on":""}">${r}</button>`).join("")}</div>
   <h3>O\xF9</h3><div class="puces">${ih.map((s,r)=>`<button data-z="${r}" class="${Rt.z===r?"on":""}">${s[0]}</button>`).join("")}</div>
   <h3>Comment</h3><div class="modes">${[["cartes","Fiches","R\xE9ponds de t\xEAte, retourne la carte, note-toi"],["nommer","Nommer","Une structure est color\xE9e : trouve son nom"],["trouver","Trouver","On te donne le nom : touche-la sur le mod\xE8le"],...Rt.t==="os"?[]:[["qcm","Questions",Rt.t==="mus"?"Origine, terminaison, innervation, action":"Racines, territoires, clinique"]]].map(([s,r,a])=>`<button class="mode" data-m="${s}"><div><b>${r}</b><small>${a}</small></div>${we("suiv")}</button>`).join("")}</div></div>`,.7)}$("#panneau").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset;e&&(t.t&&(Rt.t=t.t,At.ecrire("reglages",Rt),er()),t.z&&(Rt.z=+t.z,At.ecrire("reglages",Rt),er()),t.m&&Xd(t.m),t.j==="fin"&&(hs(),er()),t.j==="retourne"&&(_e.dos=1,Jd()),t.n&&Qx(+t.n),t.j==="suite"&&ef(),t.j==="refaire"&&Xd(_e?.mode||Yd),t.r!=null&&e_(+t.r),t.j==="passe"&&Gr(-2))});var Yd="cartes";async function Xd(n){Yd=n;let e=n==="cartes"||n==="qcm"||Rt.t!=="os"?Ql():jd();if(e.length<4&&n!=="cartes")return Pt("Pas assez de structures ici. Choisis une zone plus large.");if(!e.length)return Pt("Aucune fiche pour ce choix.");if(n==="cartes"){let t=Ni(e.filter(r=>bi[ls(r)]&&eh(r))),i=Ni(e.filter(r=>!bi[ls(r)])),s=Ni(e.filter(r=>bi[ls(r)]&&!eh(r)));e=[...t,...i,...s].slice(0,12)}else e=Ni(e).slice(0,10);cs||={c:{...P.couches},z:P.region,cote:P.cote,f:P.fantome},P.isole=null,P.region=0,P.retire.clear(),P.cote="",P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),Rt.t==="ner"&&(P.couches.ner=2,P.couches.musS=P.couches.musP=0,await zt(["ner"])),(Rt.t==="os"||n==="trouver"&&Rt.t==="ner")&&(P.couches.musS=P.couches.musP=0),P.jeu=n,_e={mode:n,l:e,n:0,ok:0,tout:n==="cartes"||n==="qcm"||Rt.t!=="os"?Ql():jd(),rate:[]},rh()}function hs(){P.jeu=null,P.force=null,_e=null,$("#consigne").hidden=!0,cs&&(P.couches=cs.c,P.region=cs.z,P.cote=cs.cote,P.fantome=cs.f,cs=null),P.sel=[],ee.surligner([]),vi([]),je(),Tt("panneau")}var tr=()=>_e.l[_e.n],Fi=n=>n._i!=null?[n._i]:sh(n),Jx=()=>`<div class="prog"><i style="width:${100*_e.n/_e.l.length}%"></i></div>`,Kd=n=>`<div class="tete mince"><div><p class="gd">${n} \xB7 ${_e.n+1} sur ${_e.l.length}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${we("x")}</button></div>${Jx()}`;function th(n,e){let t=new Set(Fi(n));P.sel=[...t],P.force=e?null:(i,s,r)=>t.has(s)?2:i.s==="ins"?0:r===2?1:r,ee.surligner([...t].map(i=>[i,X[i].s==="mus"?[16,142,156,215]:[22,146,158,235]])),je(),vi(e?null:[])}function rh(){if($("#consigne").hidden=!0,_e.n>=_e.l.length)return t_();let n=tr();if(_e.dos=0,_e.fait=0,_e.mode==="trouver"){P.sel=[],P.force=null,ee.surligner([]),vi([]),je(),Tt("panneau");let e=ih[Rt.z][1],t=_e.tout.flatMap(Fi);_e.n||ee.viser(e?t.filter(s=>X[s].r&Vr(Rt.z)):[0],e?{marge:.8,dir:[0,0,1]}:{marge:1,min:.92,dir:[0,0,1]}),!e&&!_e.n&&ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45);let i=$("#consigne");i.innerHTML=`Touche sur le mod\xE8le (${_e.n+1}/${_e.l.length})<b>${ae(n.t)}</b><button data-p class="btn" style="margin-top:8px;color:var(--encre)">Montrer la r\xE9ponse</button>`,i.hidden=!1,i.querySelector("[data-p]").onclick=()=>Gr(-2);return}if(_e.mode,th(n),ee.viser(Fi(n),{marge:1.7,dir:Zx(n)}),_e.mode==="cartes")return Jd();if(_e.mode==="nommer"){let e=Fi(n)[0];_e.q="Quelle est cette structure ?",_e.opt=Ni([n,...Ni(_e.tout.filter(t=>t!==n&&t.t!==n.t)).sort((t,i)=>nh(e,t)-nh(e,i)).slice(0,6).sort(()=>Math.random()-.5).slice(0,3)]).map(t=>[t.t,t===n])}else{let e=n.s==="mus"?[["o","Quelle est l\u2019origine"],["i","Quelle est la terminaison"],["n","Quelle est l\u2019innervation"],["a","Quelle est l\u2019action principale"]]:[["r","Quelles sont les racines"],["mo","Quel est le territoire moteur"],["c","Quelle atteinte ou quel signe clinique est typique"]],[t,i]=e[Math.random()*e.length|0],s=new Set([n[t]]);_e.q=`${n.t}\xA0: ${i[0].toLowerCase()+i.slice(1)}\xA0?`;let r=[];for(let a of Ni(_e.tout.length>8?_e.tout:Bn.filter(o=>o.s===n.s)))if(a[t]&&!s.has(a[t])&&(s.add(a[t]),r.push(a),r.length===3))break;_e.opt=Ni([n,...r]).map(a=>[a[t],a===n])}Qd()}var nh=(n,e)=>{let t=Fi(e)[0];if(t==null)return 9;let i=ee.centre(n),s=ee.centre(t);return Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2])},Zx=n=>{let e=Fi(n)[0],t=ee.centre(e),i={mus:1,os:1,ner:1}[n.s],s=t[1];return[t[0]<-.12?-.35:0,.05,s>.012&&i?-1:1]};function Jd(){let n=tr();if(_e.dos){th(n,!0),zt(["ins"]).then(()=>_e&&je());let e=new Set(Fi(n));P.force=(t,i,s)=>e.has(i)?2:t.s!=="ins"&&s===2?1:null,je()}Mt("panneau",Kd("Fiche")+(_e.dos?`<div class="corps"><h2 style="font-size:20px">${ae(n.t)}</h2>${oh(lo(n))}</div><div class="pied"><button class="btn" data-n="0">\xC0 revoir</button><button class="btn" data-n="1">H\xE9sitant</button><button class="btn pr" data-n="2">Je savais</button></div>`:`<div class="corps"><h2 style="font-size:22px;margin-bottom:4px">${ae(n.t)}</h2><p class="gd">${lo(n).slice(0,4).map(e=>e[0]).join(", ")} : essaie de tout dire avant de retourner la carte.</p></div><div class="pied"><button class="btn pr" data-j="retourne">Retourner la carte</button></div>`),_e.dos?.56:"peu"),_e.dos||$("#panneau").style.setProperty("--h","266px")}function Zd(n,e){let t=ls(n),i=bi[t]||{b:0};i.b=e===0?0:e===1?Math.max(1,i.b):Math.min(6,i.b+1),i.d=Date.now()+Yx[i.b]*Xx-(i.b?4*36e5:0),bi[t]=i,At.ecrire("suivi",bi)}function Qx(n){let e=tr();Zd(e,n),n===2?_e.ok++:n===0&&_e.rate.push(e),_e.n++,rh()}function Qd(){Mt("panneau",Kd(_e.mode==="nommer"?"Nommer":"Question")+`<div class="corps"><p class="quest">${ae(_e.q)}</p><div class="choix">${_e.opt.map(([n,e],t)=>`<button data-r="${t}" ${_e.fait?"disabled":""} class="${_e.fait?e?"ok":t===_e.rep?"ko":"":""}">${Et(n)}</button>`).join("")}</div></div>${_e.fait?'<div class="pied"><button class="btn pr" data-j="suite">Continuer</button></div>':""}`,_e.mode==="nommer"?.5:.56)}function e_(n){if(!_e||_e.fait)return;_e.fait=1,_e.rep=n;let e=_e.opt[n][1];e?_e.ok++:_e.rate.push(tr()),_e.mode==="qcm"&&!e&&Zd(tr(),0),Qd()}function ef(){_e.n++,rh()}function Gr(n){if(!_e||_e.mode!=="trouver"||_e.fait||n===-1)return;let e=tr(),t=Fi(e),i=e._i!=null?[n,n-1]:[n],s=n>=0&&(e.k.includes(X[n].k)&&X[n].s===e.s||X[n].s==="ins"&&X[n].mu.some(l=>t.includes(l)));_e.fait=1,s?_e.ok++:_e.rate.push(e);let r=n>=0?X[n].d:"r",a=e._i!=null?[rn.get(e.k[0]+"|os|"+r)??e._i]:sh(e,r||"r"),o=new Set(a);P.force=(l,u,h)=>o.has(u)?2:h===2&&!s?1:null,ee.surligner([...a.map(l=>[l,[40,160,96,220]]),...s||n<0?[]:[[n,[220,70,40,220]]]]),!s&&n>=0&&(P.force=(l,u,h)=>o.has(u)||u===n?2:h===2?1:null),je(),vi([[ee.centre(a[0]),"n",e.t],...s||n<0?[]:[[ee.centre(n),"o",X[n].f]]]),s||ee.viser(n>=0&&nh(n,e)<.35?[...a,n]:a,{marge:2});let c=$("#consigne");c.innerHTML=`${s?"Exact":n<0?"Voici la r\xE9ponse":"Ce n\u2019est pas \xE7a. Tu as touch\xE9 : "+ae(X[n].f)}<b>${ae(e.t)}</b><button class="btn" style="margin-top:8px;color:var(--encre)">Continuer</button>`,c.querySelector("button").onclick=ef}function t_(){$("#consigne").hidden=!0,P.force=null,P.sel=[],ee.surligner([]),vi([]),je(),ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45);let n=[...new Set(_e.rate)];Mt("panneau",`<div class="tete"><div><h2>${_e.ok} sur ${_e.l.length}</h2><p class="gd">${n.length?"\xC0 retravailler :":"Tout est juste. Tu peux \xE9largir la zone."}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${we("x")}</button></div><div class="corps">${n.length?`<ul style="list-style:none">${n.map(e=>`<li style="padding:9px 0;border-top:1px solid var(--trait)"><b>${ae(e.t)}</b>${e.i?`<div class="gd">${ae(e.n||"")}</div>`:""}</li>`).join("")}</ul>`:""}</div><div class="pied"><button class="btn" data-j="fin">Terminer</button><button class="btn pr" data-j="refaire">Nouvelle session</button></div>`,.5)}var us=At.lire("retours",[]),$r=null;async function nf(){try{$r=await window.claude?.use?.("db")||null}catch{$r=null}if($r)for(let n of us)n.envoye||await sf(n)}async function sf(n){if($r)try{await $r.doc("retours/"+n.id).set({texte:n.texte,structure:n.structure||"",piece:n.piece||"",vue:n.vue||"",date:n.date}),n.envoye=1,At.ecrire("retours",us)}catch(e){console.warn("retour gard\xE9 localement",e)}}var tf=()=>`Retours Kin\xE9Atlas
`+us.map((n,e)=>`${e+1}. [${n.structure||"g\xE9n\xE9ral"}${n.piece?" \xB7 "+n.piece:""}] ${n.texte}`).join(`
`);function ch(){let n=X[P.sel[0]];Mt("panneau",`<div class="tete"><div><h2>Retours</h2></div>${us.length?'<button class="btn" id="fCopie">Copier tout</button>':""}<button class="rond" data-a="ferme" aria-label="Fermer les retours">${we("x")}</button></div>
  <div class="corps" id="fl"><div class="msgs"><p class="msg">Dis ce qui va et ce qui ne va pas : forme, position, texte, bouton g\xEAnant. Si une structure est s\xE9lectionn\xE9e, la remarque lui est rattach\xE9e.</p>${us.map(e=>`<p class="msg moi">${ae(e.texte)}<small>${e.structure?ae(e.structure)+" \xB7 ":""}${new Date(e.date).toLocaleDateString("fr-FR")}${e.envoye?" \xB7 transmis":""}</small></p>`).join("")}</div></div>
  <div class="ecrire"><label for="ft">${n?"\xC0 propos de : "+ae(n.f):"Remarque g\xE9n\xE9rale"}</label><div class="l"><textarea id="ft" placeholder="Ex. : le tendon est trop court"></textarea><button class="btn pr" id="fe">Envoyer</button></div></div>`,.55),$("#fl").scrollTop=1e6,$("#fe").onclick=async()=>{let e=$("#ft").value.trim();if(!e)return $("#ft").focus();let t={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),texte:e,structure:n?.f,piece:n?n.k+(n.d?"."+n.d:""):"",vue:ee.cam.position.toArray().map(i=>i.toFixed(2)).join(","),date:new Date().toISOString()};us.push(t),At.ecrire("retours",us),await sf(t),ch(),Pt(t.envoye?"Retour transmis":"Retour enregistr\xE9 sur cet appareil")},$("#fCopie")&&($("#fCopie").onclick=async()=>{try{await navigator.clipboard.writeText(tf()),Pt("Retours copi\xE9s")}catch{$("#ft").value=tf(),$("#ft").select(),Pt("S\xE9lectionne et copie le texte")}})}var Oh={};yr(Oh,{NE:()=>xo,OU:()=>dr,PM:()=>ph,TAILLE:()=>ir,accueil:()=>fs,fermerCoupe:()=>Bi,outils:()=>Lo,ouvrirCoupe:()=>Zr,placer:()=>nr,planche:()=>Jr,pose:()=>sr,pourStructure:()=>Fh,quitterMuscle:()=>xi,rafraichir:()=>Nh,tableauNeuro:()=>xh,zoomer:()=>rr});var ph={};yr(ph,{P:()=>ut,VUES:()=>ho,bascule:()=>po,changer:()=>mo,choisir:()=>uh,clic:()=>fh,court:()=>Tn,dessiner:()=>ds,entree:()=>hh,ficheM:()=>d_,liste:()=>r_,parTitre:()=>u_,pour:()=>dh,preparer:()=>cf,pret:()=>uo});var ho={av:["Ant\xE9rieure",[0,0,1]],ar:["Post\xE9rieure",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Sup\xE9rieure",[0,1,0]],ba:["Inf\xE9rieure",[0,-1,0]],al:["Ant\xE9ro-lat\xE9rale",[-.72,.12,.7]]},i_={av:"Palmaire",ar:"Dorsale"},s_=(n,e)=>e==="o"?"Zoom origine":e==="t"?"Zoom terminaison":n.g==="Main"&&i_[e]||ho[e][0],rf=new Set(["Dos","Cou","T\xEAte","Thorax et abdomen","Bassin","Hanche","Plancher pelvien"]),ut={q:null,v:"av",sans:!1,muet:!1},Bt=null,Wr=null,af=0,uo=xn("planches.json").then(n=>{Bt=n,Wr=new Map(n.map(e=>[e.t,e]))}).catch(()=>{Bt=[],Wr=new Map}),fo=n=>Bn.find(e=>e.s==="mus"&&e.t===n.t),lh=(n,e)=>rn.get(n+"|"+e+"|r")??rn.get(n+"|"+e+"|"),r_=()=>Bt||[],hh=()=>Bt?.length?`<button class="mode grande" data-pm="liste"><div><b>Une planche par muscle</b><small>${Bt.length} muscles : vues, origine, terminaison, nerf, ligaments, action, examen</small></div>${we("suiv")}</button>`:"";async function uh(){await uo,xi(),ut.q=null;let n=[...new Set(Bt.map(e=>e.g))];Mt("grand",`<div class="tete mince"><button class="rond" data-pm="accueil" aria-label="Revenir aux planches">${we("retour")}</button><div><h2>Une planche par muscle</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${we("x")}</button></div>
   <div class="corps">${n.map(e=>{let t=Bt.filter(i=>i.g===e);return`<h3>${ae(e)} (${t.length})</h3><div class="puces">${t.map(i=>`<button class="plein" data-pm="m" data-t="${ae(i.t)}">${ae(i.t)}</button>`).join("")}</div>`}).join("")}</div>`,.86)}function dh(n){let e=X[n],t=e.s==="mus"&&Bn.find(s=>s.s==="mus"&&s.k.includes(e.k)),i=t&&Wr?.get(t.t);return i?(of(i),!0):!1}var of=n=>{ut.q=n,ut.v=n.vu[0],ut.sans=!1,ds()},a_=n=>`<li>${Et(n)}</li>`,$t=(n,e,t="")=>e?`<div><dt class="${t}">${n}</dt><dd>${e}</dd></div>`:"",Tn={on:At.lire("court",1)},po=()=>`<div class="seg court" role="group" aria-label="Niveau de d\xE9tail"><button data-court="1" class="${Tn.on?"on":""}">Essentiel</button><button data-court="0" class="${Tn.on?"":"on"}">Complet</button></div>`,mo=n=>{Tn.on=+n,At.ecrire("court",Tn.on),$("#grand").dataset.pm=""};function o_(n){if(Tn.on){let[t,i,s,r,a]=n.e;return`<dl class="f fm ess">${$t("Origine",ae(t),"o")}${$t("Terminaison",ae(i),"e")}${$t("Nerf",ae(s),"n")}${$t("Action",ae(r))}${$t("\xC0 retenir",ae(a))}</dl>`}let e=fo(n);return`<dl class="f fm">${$t("Origine",Et(e.o),"o")}${$t("Terminaison",Et(e.i),"e")}${$t("Innervation",Et(e.n),"n")}${$t("Actions",`<ul>${n.ac.split(" // ").map(a_).join("")}</ul>`)}${$t("R\xF4le",Et(n.ro))}${$t("Tendons et ligaments",Et(n.te),"l")}${$t("Situation et rapports",Et(n.pl))}${$t("Vascularisation",Et(n.va))}</dl>
   <h3>\xC0 l\u2019examen</h3><dl class="f fm">${$t("Palper",Et(n.pa))}${$t("\xC9valuer",Et(n.ts))}${$t("\xC9tirer",Et(n.et))}${$t("\xC0 savoir",Et(e.c))}</dl>`}async function ds(){let n=ut.q;if(!n)return uh();xi();let e=++af,t=fo(n),i=[...n.vu,"o","t"],s=Bt.indexOf(n),r=X[lh(t.k[0],"mus")]?.l||"",a=$("#grand").dataset.pm!==n.t||!$("#pmT");a&&(Mt("grand",`<div class="tete mince"><button class="rond" data-pm="liste" aria-label="Revenir \xE0 la liste des muscles">${we("retour")}</button><div><h2>${ae(n.t)}</h2>${t.k.length<2?`<p class="la">${ae(r)}</p>`:""}</div><button class="rond" data-p="ferme" aria-label="Fermer">${we("x")}</button></div>
     <div class="rang">${po()}</div><div class="rang"><div class="puces defile" id="pmV">${i.map(o=>`<button data-pm="v" data-vm="${o}">${s_(n,o)}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div><div id="pmT">${o_(n)}</div>
      <div class="suite"><button class="btn" data-pm="m" data-t="${ae(Bt[(s+Bt.length-1)%Bt.length].t)}">${we("retour")}${ae(Bt[(s+Bt.length-1)%Bt.length].t)}</button><button class="btn" data-pm="m" data-t="${ae(Bt[(s+1)%Bt.length].t)}">${ae(Bt[(s+1)%Bt.length].t)}${we("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-pm="muet"></button><button class="btn" data-pm="sans"></button><button class="btn pr" data-pm="3d">Voir en 3D</button></div>`,.9),$("#grand").dataset.pm=n.t),document.querySelectorAll("#pmV button").forEach(o=>{let c=o.dataset.vm===ut.v;o.classList.toggle("on",c),c&&!a&&o.scrollIntoView({block:"nearest",inline:"center"})}),$("#grand [data-pm=muet]").textContent=ut.muet?"Montrer les noms":"Cacher les noms",$("#grand [data-pm=sans]").textContent=ut.sans?"Montrer le muscle":"Os seuls",await zt(["mus","os","lig","ins","ner",...n.L.some(o=>X[o].s==="fas")?["fas"]:[]]).catch(()=>{}),await new Promise(o=>setTimeout(o,30)),!(e!==af||!$("#pmT"))&&h_(n,t)}var c_=n=>n!=="me",l_=()=>ee.sexe==="f"?1:0;function cf(n,e,t,i,s){let r=l_(),a=new Uint8Array(X.length),o=e.k.map(ne=>lh(ne,"mus")).filter(ne=>ne!=null&&!(X[ne].sx&&X[ne].sx!==ee.sexe)),c=ne=>{ne!=null&&!X[ne].nul&&!(X[ne].sx&&X[ne].sx!==ee.sexe)&&(a[ne]=2)};for(let ne of n.os)c(ne),rf.has(n.g)&&X[ne].d==="r"&&c(rn.get(X[ne].k+"|"+X[ne].s+"|l"));n.L.forEach(c),n.N.forEach(c),i||o.forEach(c),!i&&n.g==="Plancher pelvien"&&c_(t)&&o.forEach(ne=>c(rn.get(X[ne].k+"|mus|l"))),o.forEach(ne=>(Jn.get(ne)||[]).forEach(c));let l=n.O.map(([ne,ce])=>({c:"o",n:ne,p:ce.map(V=>V[r])})),u=n.T.map(([ne,ce])=>({c:"e",n:ne,p:ce.map(V=>V[r])})),h=t==="o"?l:t==="t"?u:null,d=h?t==="o"?n.zo:n.zt:t,p=ho[d][1],g=[];for(let ne of h||[...l,...u])g.push(...ne.p);if(!h){let ne=n.bb[r];for(let ce=0;ce<8;ce++)g.push([ne[ce&1?3:0],ne[ce&2?4:1],ne[ce&4?5:2]])}let b=[p[0],-p[2],p[1]],m=Math.hypot(...b),f=b.map(ne=>ne/m),w=Math.abs(f[2])>.95?[0,f[2]>0?-1:1,0]:[0,0,1],S=[w[1]*f[2]-w[2]*f[1],w[2]*f[0]-w[0]*f[2],w[0]*f[1]-w[1]*f[0]],v=Math.hypot(...S),I=S.map(ne=>ne/v),A=[f[1]*I[2]-f[2]*I[1],f[2]*I[0]-f[0]*I[2],f[0]*I[1]-f[1]*I[0]],x=(ne,ce)=>ne[0]*ce[0]+ne[1]*ce[1]+ne[2]*ce[2],C=ne=>{let ce=g.map(V=>x(V,ne));return[Math.min(...ce),Math.max(...ce)]},_=C(I),y=C(A),T=C(f),k=h?.028:.012,L=(_[1]-_[0])/2*1.12+k,B=(y[1]-y[0])/2*1.08+k,G=[0,1,2].map(ne=>(_[0]+_[1])/2*I[ne]+(y[0]+y[1])/2*A[ne]+(T[0]+T[1])/2*f[ne]),H=s||ut.w||(innerWidth<700?900:1100),Q=Math.round(H*Math.min(1.3,Math.max(.72,B/L))),W=[...l,...u],z=W.flatMap(ne=>ne.p),K;ee.pause=!0;try{K=ee.planche({etat:a,dir:p,centre:G,demiL:L,demiH:B,w:H,h:Q,reperes:z,moitie:n.cp?.[d]||(d==="me"&&rf.has(n.g)?[1,0,0,-5e-4]:null)})}finally{ee.pause=!1}let de=0;for(let ne of W){ne.r=ne.p.map(()=>K.rep[de++]);let ce=ne.r.filter(Z=>!Z.dehors&&!Z.cache),V=ce.length?ce:ne.r.filter(Z=>!Z.dehors);if(ne.etat=ce.length?"":V.length?"cache":"dehors",V.length){let Z=[V.reduce((fe,ue)=>fe+ue.x,0)/V.length,V.reduce((fe,ue)=>fe+ue.y,0)/V.length];ne.m=V.slice().sort((fe,ue)=>Math.hypot(fe.x-Z[0],fe.y-Z[1])-Math.hypot(ue.x-Z[0],ue.y-Z[1]))[0]}}return{res:K,W:H,H:Q,O:l,T:u,mus:o,os:new Set(n.os)}}function h_(n,e){let{res:t,W:i,H:s,O:r,T:a,mus:o,os:c}=cf(n,e,ut.v,ut.sans),l=new Map(t.pts.map(x=>[x.i,x])),u=document.createElement("canvas");u.width=i,u.height=s,u.getContext("2d").putImageData(t.im,0,0);let h=[],d=x=>x&&x.x>.015&&x.x<.985&&x.y>.015&&x.y<.985,p=(x,C,_)=>{let y=l.get(C);d(y)&&y.a>_&&h.push({c:x,n:X[C].f,x:y.x,y:y.y,pose:1})};o.length>1&&!Tn.on&&o.forEach(x=>p("m",x,4e-4));for(let x of[...r,...a])h.push(x.m?{...x,x:x.m.x,y:x.m.y}:x);n.N.forEach(x=>p("n",x,3e-5)),Tn.on||n.L.forEach(x=>p("l",x,1e-4));let g=new Set;Tn.on||[...c].filter(x=>X[x].s==="os"&&l.has(x)).sort((x,C)=>l.get(C).a-l.get(x).a).filter(x=>!/Vertebra|rib$/.test(X[x].k)&&!g.has(X[x].f)&&g.add(X[x].f)).slice(0,5).forEach(x=>p("b",x,.003)),h.forEach((x,C)=>{x.no=C+1});let b=$("#toile").clientWidth||360,m=ir*i/Math.min(b,640);for(let x of h)if(x.r&&x.m){let C=x.x-.5,_=x.y-.5,y=Math.hypot(C,_)||1;x.px=x.x+C/y*m*2.7/i,x.py=x.y+_/y*m*2.7/s}let f=nr(h.filter(x=>x.x!=null&&x.etat!=="dehors"),i,s,m),w=$("#toile"),S=document.createElement("div");w.innerHTML="",S.className="zoomable pms",S.append(u),S.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${i} ${s}">${f.map(x=>(x.r||[]).filter(C=>!C.dehors).map(C=>`<circle class="pp ${x.c}${C.cache?" cache":""}" cx="${C.x*i}" cy="${C.y*s}" r="${m*.42}" stroke-width="${m*.16}"/>`).join("")).join("")}${f.map(x=>`<g data-n="${x.no}" class="${x.c}${x.etat==="cache"?" cache":""}">${Math.hypot(x.X-x.bx,x.Y-x.by)>m?`<path d="M${x.X} ${x.Y}L${x.bx} ${x.by}" stroke-width="${m*.15}"/>`:""}<g class="pin" ${sr(x)}><circle class="tch" cx="${x.X}" cy="${x.Y}" r="${m*1.6}"/><circle class="pn" cx="${x.X}" cy="${x.Y}" r="${m}" stroke-width="${m*.16}"/><text x="${x.X}" y="${x.Y}" font-size="${m*1.12}" dy=".36em">${x.no}</text></g></g>`).join("")}</svg>`),w.append(S),rr(w,S);let v=[["m","Parties du muscle"],["o","Origine"],["e","Terminaison"],["n","Nerf"],["l","Ligaments et fascias"],["b","Os"]],I={cache:"non visible ici",dehors:"hors du cadre"};$("#leg").innerHTML=`<div class="lpm ${ut.muet?"muette":""}">${v.map(([x,C])=>{let _=h.filter(y=>y.c===x);return _.length?`<div class="gr ${x}"><h4>${C}</h4>${_.map(y=>`<button data-n="${y.no}"><b>${y.no}</b><span>${ae(y.n)}</span>${y.etat?`<small>${I[y.etat]}</small>`:""}</button>`).join("")}</div>`:""}).join("")}${n.N.length?"":'<p class="gd petit">Nerf trop fin pour \xEAtre dessin\xE9 dans le mod\xE8le : voir Innervation.</p>'}</div>`;let A=x=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(C=>C.classList.remove("on")),$(`#toile g[data-n="${x}"]`)?.classList.add("on"),$(`#leg button[data-n="${x}"]`)?.classList.add("on","vu")};$("#leg").onclick=x=>{let C=x.target.closest("button[data-n]");C&&A(C.dataset.n)},S.querySelector("svg").onclick=x=>{let C=x.target.closest("g[data-n]");if(C){A(C.dataset.n);let _=h[C.dataset.n-1];ut.muet||Pt(_.n)}}}function fh(n,e){if(e.court)return mo(e.court),ds(),!0;switch(e.pm){case"liste":return uh(),!0;case"accueil":return ut.q=null,fs(),!0;case"m":return of(Wr.get(e.t)),!0;case"v":return ut.v=e.vm,ds(),!0;case"sans":return ut.sans=!ut.sans,ds(),!0;case"muet":return ut.muet=!ut.muet,n.textContent=ut.muet?"Montrer les noms":"Cacher les noms",$(".lpm")?.classList.toggle("muette",ut.muet),document.querySelectorAll("#leg .vu").forEach(t=>t.classList.remove("vu")),!0;case"3d":{let t=fo(ut.q),i=t.k.map(r=>lh(r,"mus")).filter(r=>r!=null),s=ut.v==="o"?ut.q.zo:ut.v==="t"?ut.q.zt:ut.v;Tt("grand"),window.__KA.acte();for(let r of["musS","musP","os","lig"])P.couches[r]=2;return P.region=0,P.cote="",P.isole=null,$("#regionT").textContent="Tout le corps",je(),Ht(i,{viser:!0,dir:ho[s][1]}),!0}}return!1}var u_=n=>Wr.get(n),d_=fo;var xo={};yr(xo,{TB:()=>bo,accueil:()=>cr,clic:()=>jr,dessiner:()=>or,liste:()=>bh,ouvrirPage:()=>vo,preparer:()=>ff,pret:()=>go,reglage:()=>p_});var Zt={bleu:"#2f6fc4",vert:"#2e8b57",jaune:"#c99700",rouge:"#c23b2a",violet:"#7a4fb0",orange:"#dd7a1f",rose:"#c2498a"},df={bleu:[47,111,196],vert:[46,139,87],jaune:[226,178,30],rouge:[205,58,40],violet:[122,79,176],orange:[228,126,34],rose:[200,74,142]},gh={ld:["Lat\xE9rale droite",[-1,0,0]],lg:["Lat\xE9rale gauche",[1,0,0]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale (h\xE9misph\xE8re droit)",[1,0,0],"r"],mg:["M\xE9diale (h\xE9misph\xE8re gauche)",[-1,0,0],"l"],av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]],ld45:["Trois quarts",[-.75,.25,.62]]},f_=[["aire","Cerveau : zones et r\xF4les"],["voie","Voies nerveuses"],["maladie","Maladies et syndromes"]],Ut={q:null,v:"",muet:!1},ar=null,lf=0,go=xn("neuro.json").then(n=>{ar=n}).catch(()=>{ar=[]}),p_=Ut,bh=()=>ar||[],m_=/gyrus|gyri|cuneus|lobule|pole|sulc|Lat_Fis|insula|plane|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil/i,g_=/lobule|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil|cerebellar ped|Lingula/i,Hn=/^(Midbrain|Pons|Medulla|Olive|Pyramid of|Base of ped|Superior coll|Inferior coll)/,qr=/^(Caudate|Putamen|Globus|Thalamus|Lateral gen|Medial gen|Red nucleus|Hypothal)/,b_=/parietal lobule|Paracentral/,_n=n=>X.flatMap((e,t)=>e.s==="enc"&&n(e.k)?[t]:[]),ps=(n,e)=>X.flatMap((t,i)=>t.s===e&&n.test(t.k)?[i]:[]),ki=n=>g_.test(n)&&!b_.test(n),hf=n=>m_.test(n)&&!ki(n)&&!/nerve|nucleus/.test(n),vh={cortex:()=>_n(n=>hf(n)||ki(n)||Hn.test(n)),medial:()=>_n(n=>hf(n)||ki(n)||Hn.test(n)||/Corpus callosum|Fornix|Thalamus/.test(n)),limbique:()=>_n(n=>/Corpus callosum|Thalamus/.test(n)||Hn.test(n)),profond:()=>_n(n=>qr.test(n)||Hn.test(n)||ki(n)),cervelet:()=>_n(n=>ki(n)||Hn.test(n)),cervelet2:()=>[..._n(n=>ki(n)||Hn.test(n)||qr.test(n)),..._n(n=>/Spinal dura/.test(n))],tronc:()=>_n(n=>Hn.test(n)||qr.test(n)||/nucle|Vestibular/i.test(n)&&!/Septal|Lentiform/.test(n)),sep:()=>_n(n=>Hn.test(n)||ki(n)||qr.test(n)),vaisseaux:()=>_n(n=>/Corpus callosum/.test(n)||ki(n)||Hn.test(n)),visuel:()=>_n(n=>/Retina|Sclera|Optic|Lateral gen|Thalamus|Calcarine|Lingual|Cuneus|Occipital pole/.test(n)||Hn.test(n)).concat(ps(/^Optic nerve/,"ner")),moelle:()=>[..._n(n=>qr.test(n)||Hn.test(n)||/Spinal dura/.test(n)),...ps(/^(Atlas|Axis|Vertebra (C|T[1-3]$))/,"os")],racines:()=>[..._n(n=>/Spinal dura/.test(n)),...ps(/^(Atlas|Axis|Vertebra|Sacrum|Hip bone)/,"os")],lombaire:()=>ps(/^(Vertebra (L|T12)|Sacrum|Hip bone|Coccyx)/,"os"),nerfs:()=>ps(/^(Humerus|Radius|Ulna|Scapula|Clavicle|.*(phalanx|metacarpal).*(finger|metacarpal).*|.*(Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate) bone)/,"os").filter(n=>X[n].d==="r"),visage:()=>ps(/Mandible|Maxilla|Zygom|Frontal bone|Parietal|Temporal bone|Occipital|Sphenoid|Nasal bone|incisor|molar|canine/,"os"),muscles:()=>ps(/^(Vertebra|Sacrum|Hip bone|Femur|Humerus|Scapula|Clavicle|Sternum|.*rib$|Patella)/,"os")},bo=[["centralperi","Central ou p\xE9riph\xE9rique ?"],["moelle-synd","Syndromes de la moelle"],["avc-territoires","AVC : signes par art\xE8re"],["craniens","Nerfs cr\xE2niens"],["tonus","Spasticit\xE9 ou rigidit\xE9 ?"],["ataxies","Trois ataxies \xE0 distinguer"],["echelles-neuro","\xC9chelles et bilans"],["avc-reeduc","AVC chronique : ce que recommande la HAS"],["racines","Racines : muscle cl\xE9 et sensibilit\xE9 cl\xE9"],["reflexes","R\xE9flexes ost\xE9otendineux"]];async function cr(){await go,xi("neuro"),Ut.q=null,Mt("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${we("retour")}</button><div><h2>Neuro</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la partie neuro">${we("x")}</button></div><div class="corps">
   ${f_.map(([n,e])=>{let t=ar.filter(s=>s.ty===n),i=[...new Set(t.map(s=>s.g))];return`<h3>${e}</h3>${i.map(s=>`${i.length>1?`<p class="gd petit sg">${ae(s)}</p>`:""}<div class="puces">${t.filter(r=>r.g===s).map(r=>`<button class="plein" data-nq="${r.id}">${ae(r.t)}</button>`).join("")}</div>`).join("")}`}).join("")}
   <h3>Tableaux et examen</h3><div class="puces">${bo.map(([n,e])=>`<button class="plein" data-ntb="${n}">${e}</button>`).join("")}</div>
   <p class="gd petit">Rep\xE8res de cours pour r\xE9viser. Ne remplace pas un avis m\xE9dical. En cas de signe d\u2019alerte r\xE9el : le 15 ou le 112.</p></div>`,.86)}function vo(n){let e=ar.find(t=>t.id===n);e&&(Ut.q=e,Ut.v=e.vu[0],or())}function ff(n,e,t){let i=new Uint8Array(X.length),s=z=>!X[z].nul&&!(X[z].sx&&X[z].sx!==ee.sexe),[,r,a]=gh[e],o=ee.sexe==="f"?1:0,c=[];for(let z of vh[n.mo]())s(z)&&!(a&&X[z].d&&X[z].d!==a)&&(i[z]=2);for(let[z,,K]of n.C)for(let de of K)s(de)&&!(a&&X[de].d&&X[de].d!==a)&&(i[de]=2,c.push([de,[...df[z],215]]));n.mo==="nerfs"&&X.forEach((z,K)=>{z.d==="l"&&(i[K]=0)});let l=new Set(c.map(z=>z[0]));X.forEach((z,K)=>{i[K]&&z.s==="enc"&&!l.has(K)&&c.push([K,[226,212,198,235]])}),a&&X.forEach((z,K)=>{i[K]&&!z.d&&/Falx|Tentorium/.test(z.k)&&(i[K]=0)});let u=[],h=n.V.map(([z,K])=>({c:z,p:K.map(de=>de[o])})),d=n.V.length&&n.mo!=="moelle"&&n.mo!=="profond"?[]:n.C.flatMap(z=>z[2]).filter(z=>i[z]),p=["cortex","medial","vaisseaux","sep","cervelet","cervelet2","profond","tronc","limbique"].includes(n.mo)?X.map((z,K)=>K).filter(z=>i[z]&&(K=>K.s==="enc")(X[z])&&!/Spinal dura|Central canal/.test(X[z].k)):d.length?d:[];n.mo==="vaisseaux"&&p.push(...d);for(let z of p){let K=ee.centre(z),de=ee.rayon(z)*(n.mo==="nerfs"?1:.7);for(let ne=0;ne<6;ne++)u.push(K.map((ce,V)=>ce+(V===ne>>1?ne&1?de:-de:0)))}h.forEach(z=>u.push(...z.p));let g=[r[0],-r[2],r[1]],b=Math.hypot(...g);g.forEach((z,K)=>{g[K]=z/b});let m=Math.abs(g[2])>.95?[0,g[2]>0?-1:1,0]:[0,0,1],f=(z,K)=>[z[1]*K[2]-z[2]*K[1],z[2]*K[0]-z[0]*K[2],z[0]*K[1]-z[1]*K[0]],w=f(m,g),S=Math.hypot(...w),v=w.map(z=>z/S),I=f(g,v),A=(z,K)=>z[0]*K[0]+z[1]*K[1]+z[2]*K[2],x=z=>{let K=u.map(de=>A(de,z));return[Math.min(...K),Math.max(...K)]},C=x(v),_=x(I),y=x(g),T=h.length?.016:.01,k=(C[1]-C[0])/2*1.06+T,L=(_[1]-_[0])/2*1.06+T,B=[0,1,2].map(z=>(C[0]+C[1])/2*v[z]+(_[0]+_[1])/2*I[z]+(y[0]+y[1])/2*g[z]),G=t||Ut.w||(innerWidth<700?900:1100),H=Math.round(G*Math.min(1.35,Math.max(.7,L/k))),Q;ee.pause=!0;try{Q=ee.planche({etat:i,dir:r,centre:B,demiL:k,demiH:L,w:G,h:H,teintes:c,reperes:h.flatMap(z=>z.p)})}finally{ee.pause=!1}let W=0;return h.forEach(z=>{z.r=z.p.map(()=>Q.rep[W++])}),{res:Q,W:G,H,voies:h}}var v_=n=>n.length<3?`M${n.map(e=>e.join(" ")).join("L")}`:n.slice(0,-1).map((e,t)=>{let i=n[Math.max(0,t-1)],s=n[t+1],r=n[Math.min(n.length-1,t+2)],a=.16;return`${t?"":`M${e[0]} ${e[1]}`}C${e[0]+(s[0]-i[0])*a} ${e[1]+(s[1]-i[1])*a} ${s[0]-(r[0]-e[0])*a} ${s[1]-(r[1]-e[1])*a} ${s[0]} ${s[1]}`}).join("");async function or(){let n=Ut.q;if(!n)return cr();xi("neuro");let e=++lf,t=ar.filter(c=>c.ty===n.ty),i=t.indexOf(n),s=$("#grand").dataset.pm!=="n-"+n.id||!$("#nT"),[r,a]=[t[(i+t.length-1)%t.length],t[(i+1)%t.length]];s&&(Mt("grand",`<div class="tete mince"><button class="rond" data-n="accueil" aria-label="Revenir \xE0 la partie neuro">${we("retour")}</button><div><h2>${ae(n.t)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${we("x")}</button></div>
     <div class="rang">${po()}</div><div class="rang"><div class="puces defile" id="pmV">${n.vu.map(c=>`<button data-nv="${c}">${gh[c][0]}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div>${!Tn.on&&n.N.length?`<h3>Sch\xE9ma du trajet</h3>${uf(n)}`:""}${n.M.length?`<h3>Coupe de la moelle</h3>${__(n.M)}`:""}</div>
      <div id="nT">${n.al?`<div class="alerte"><b>Alerte</b><p>${ae(n.al)}</p></div>`:""}${Tn.on?`<h3>\xC0 retenir</h3><ul class="ret">${n.e.map(c=>`<li>${ae(c)}</li>`).join("")}</ul>${n.N.length?`<h3>Sch\xE9ma du trajet</h3>${uf(n)}`:""}`:`<dl class="f fm">${n.x.map(([c,l])=>`<div><dt>${ae(c)}</dt><dd>${Et(l[0].toUpperCase()+l.slice(1))}</dd></div>`).join("")}</dl>`}</div>
      <div class="suite"><button class="btn" data-nq="${r.id}">${we("retour")}${ae(r.t)}</button><button class="btn" data-nq="${a.id}">${ae(a.t)}${we("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-n="muet">${Ut.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn pr" data-n="3d">Voir en 3D</button></div>`,.9),$("#grand").dataset.pm="n-"+n.id),document.querySelectorAll("#pmV button").forEach(c=>c.classList.toggle("on",c.dataset.nv===Ut.v));let o=new Set(["enc",...n.C.flatMap(c=>c[2]).map(c=>X[c].s),...vh[n.mo]().map(c=>X[c].s)]);await zt([...o]).catch(()=>{}),await new Promise(c=>setTimeout(c,30)),!(e!==lf||!$("#nT"))&&x_(n)}function x_(n){let{res:e,W:t,H:i,voies:s}=ff(n,Ut.v),r=new Map(e.pts.map(g=>[g.i,g])),a=document.createElement("canvas");a.width=t,a.height=i,a.getContext("2d").putImageData(e.im,0,0);let o=n.C.map(([g,b,m],f)=>{let w=m.map(S=>r.get(S)).filter(S=>S&&S.a>2e-4).sort((S,v)=>v.r-S.r)[0];return{c:g,n:b,no:f+1,...w?{x:w.x,y:w.y}:{cache:1}}}),c=ir*t/Math.min($("#toile").clientWidth||360,640),l=nr(o.filter(g=>g.x!=null),t,i,c),u=$("#toile"),h=document.createElement("div");u.innerHTML="",h.className="zoomable pms",h.append(a),h.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}">${s.map((g,b)=>{let m=(b-(s.length-1)/2)*c*.55,f=g.r.map(C=>[+(C.x*t+m).toFixed(1),+(C.y*i).toFixed(1)]),w=v_(f),[S,v]=[f[f.length-2],f[f.length-1]],I=Math.atan2(v[1]-S[1],v[0]-S[0]),A=c*.95,x=[0,2.5,-2.5].map(C=>`${v[0]+Math.cos(I+C)*A} ${v[1]+Math.sin(I+C)*A}`).join("L");return`<path d="${w}" stroke="#fff" stroke-width="${c*.62}" stroke-linecap="round" opacity=".85"/><path d="${w}" stroke="${Zt[g.c]}" stroke-width="${c*.34}" stroke-linecap="round"/><path d="M${x}Z" fill="${Zt[g.c]}" stroke="#fff" stroke-width="${c*.1}"/><circle cx="${f[0][0]}" cy="${f[0][1]}" r="${c*.42}" fill="${Zt[g.c]}" stroke="#fff" stroke-width="${c*.14}"/>`}).join("")}
   ${l.map(g=>`<g data-n="${g.no}" style="--k:${Zt[g.c]}">${Math.hypot(g.X-g.bx,g.Y-g.by)>c?`<path d="M${g.X} ${g.Y}L${g.bx} ${g.by}" stroke-width="${c*.15}"/>`:""}<g class="pin" ${sr(g)}><circle class="tch" cx="${g.X}" cy="${g.Y}" r="${c*1.6}"/><circle class="pn" cx="${g.X}" cy="${g.Y}" r="${c}" stroke-width="${c*.16}"/><text x="${g.X}" y="${g.Y}" font-size="${c*1.12}" dy=".36em">${g.no}</text></g></g>`).join("")}</svg>`),u.append(h),rr(u,h);let d={av:"Droite du sujet \xE0 gauche de l\u2019image.",ar:"Droite du sujet \xE0 droite de l\u2019image.",ha:"Vue de dessus.",ba:"Vue de dessous."}[Ut.v];$("#leg").innerHTML=`<div class="lpm ${Ut.muet?"muette":""}"><div class="gr">${o.map(g=>`<button data-n="${g.no}"><b style="color:${Zt[g.c]}">${g.no}</b><span>${ae(g.n)}</span>${g.cache?"<small>non visible ici</small>":""}</button>`).join("")}</div>${s.length?`<p class="gd petit">Trait de couleur : trajet simplifi\xE9, du point vers la fl\xE8che.${d?" "+d:""}</p>`:d?`<p class="gd petit">${d}</p>`:""}</div>`;let p=g=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(b=>b.classList.remove("on")),$(`#toile g[data-n="${g}"]`)?.classList.add("on"),$(`#leg button[data-n="${g}"]`)?.classList.add("on","vu")};$("#leg").onclick=g=>{let b=g.target.closest("button[data-n]");b&&(g.stopPropagation(),p(b.dataset.n))},h.querySelector("svg").onclick=g=>{let b=g.target.closest("g[data-n]");b&&(p(b.dataset.n),Ut.muet||Pt(o[b.dataset.n-1].n))}}function uf(n){let t=n.N.length*58+34,i=a=>62+a*-38,s=Zt[n.V[0]?.[0]||"bleu"],r=n.N.map((a,o)=>[i(a[1]),44+o*58]);return`<div class="schema"><svg viewBox="0 0 124 ${t}" width="124" height="${t}" style="width:124px;height:${t}px" role="img" aria-label="Sch\xE9ma du trajet, \xE9tape par \xE9tape"><text x="24" y="14" class="t">Droite</text><text x="100" y="14" class="t">Gauche</text><path d="M62 22V${t-6}" class="md"/><path d="M${r.map(a=>a.join(" ")).join("L")}" stroke="${s}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
  ${n.N.map((a,o)=>`<circle cx="${r[o][0]}" cy="${r[o][1]}" r="${a[3]?8:4.5}" fill="${a[3]?s:"var(--pap)"}" stroke="${a[3]?"var(--pap)":s}" stroke-width="2.500"/>`).join("")}</svg><ol>${n.N.map(a=>`<li class="${a[1]?"":"x"}"><b>${ae(a[0])}</b>${a[2]?`<span>${ae(a[2])}</span>`:""}</li>`).join("")}</ol></div><p class="gd petit">Gros point : corps d\u2019un neurone. Exemple dessin\xE9 pour un seul c\xF4t\xE9.</p>`}var mh={gra:["Faisceau gracile (jambe) : toucher fin, position","M150 34C146 60 144 92 146 112L134 98C126 74 128 50 134 36C140 34 146 33 150 34Z"],cun:["Faisceau cun\xE9iforme (bras) : toucher fin, position","M133 36C126 50 124 76 132 97L122 92C108 76 98 62 100 48C110 41 122 37 133 36Z"],csl:["Corticospinal lat\xE9ral : mouvement volontaire","M66 88C80 82 100 90 108 104C108 120 98 134 82 136C66 134 58 122 58 108C58 100 61 92 66 88Z"],csa:["Corticospinal ant\xE9rieur : tronc","M148 164V216C142 217 136 216 132 214C132 196 136 178 142 164Z"],spt:["Spinothalamique : douleur, temp\xE9rature","M56 158C68 154 82 162 90 176C88 192 80 204 72 206C60 194 50 176 48 164C50 160 53 159 56 158Z"],scp:["Spinoc\xE9r\xE9belleux post\xE9rieur","M62 82C54 92 48 106 46 122L37 122C38 104 46 86 56 76Z"],sca:["Spinoc\xE9r\xE9belleux ant\xE9rieur","M46 126C46 138 48 148 52 156L42 160C38 148 36 138 36 126Z"],vsp:["Vestibulospinal : posture, extenseurs","M94 198C104 194 116 200 126 210C122 214 112 214 104 212C98 209 94 204 94 198Z"],rsp:["R\xE9ticulospinal : tonus, marche","M108 176C116 172 126 178 132 190C130 200 122 200 116 194C110 188 107 182 108 176Z"],rub:["Rubrospinal","M62 140C72 136 86 140 92 148C86 156 72 156 62 152C59 148 59 143 62 140Z"],cpo:["Corne post\xE9rieure : entr\xE9e sensitive","M94 62C100 60 106 66 110 76C118 92 128 104 136 114C128 122 118 122 114 114C108 98 98 80 94 62Z"],can:["Corne ant\xE9rieure : motoneurones","M114 130C124 126 134 130 138 138C138 156 130 174 116 178C102 176 98 162 104 148C107 140 110 134 114 130Z"]};function __(n){let e=n.find(u=>u.startsWith("X:"))?.slice(2),t=n.filter(u=>!u.startsWith("X:")).map(u=>u.split(" ")),i=u=>`<g transform="translate(300 0) scale(-1 1)">${u}</g>`,s="M94 62C104 60 116 92 138 116C146 120 154 120 162 116C184 92 196 60 206 62C202 84 190 108 184 122C190 134 200 146 198 164C194 180 180 180 170 168C164 156 162 142 158 134H142C138 142 136 156 130 168C120 180 106 180 102 164C100 146 110 134 116 122C110 108 98 84 94 62Z",r="M150 30C196 26 262 58 266 122C268 182 212 220 156 220L150 170L144 220C88 220 32 182 34 122C38 58 104 26 150 30Z",a=(u,h,d=.85)=>{let p=`<path d="${mh[u][1]}" fill="${h}" fill-opacity="${d}"/>`;return p+i(p)},o=e?Object.keys(mh).filter(u=>!["cpo","can"].includes(u)).map(u=>a(u,{gra:Zt.bleu,cun:Zt.bleu,csl:Zt.rouge,csa:Zt.rouge,spt:Zt.jaune}[u]||"#9aa8a6",.55)).join(""):t.map(([u,h])=>a(u,Zt[h])).join(""),c=e==="tout"?`<path d="${r}" fill="url(#hac)"/>`:e==="brown"?`<clipPath id="dm"><path d="M150 0H300V240H150Z"/></clipPath><path d="${r}" fill="url(#hac)" clip-path="url(#dm)"/>`:"",l=e?[["Toucher fin et position",Zt.bleu,"m\xEAme c\xF4t\xE9, croise au bulbe"],["Mouvement volontaire",Zt.rouge,"m\xEAme c\xF4t\xE9, d\xE9j\xE0 crois\xE9"],["Douleur et temp\xE9rature",Zt.jaune,"c\xF4t\xE9 oppos\xE9, croise dans la moelle"]]:t.map(([u,h])=>[mh[u][0],Zt[h],""]);return`<svg class="moelle" viewBox="20 8 260 226" role="img" aria-label="Coupe transversale de la moelle"><defs><pattern id="hac" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#17262b" stroke-width="3" opacity=".6"/></pattern></defs><path d="${r}" fill="#f6f1e4" stroke="#6a6256" stroke-width="1.500"/><path d="${s}" fill="#d9cfc0" stroke="#6a6256" stroke-width="1"/>${o}${c}<circle cx="150" cy="126" r="3" fill="#fff" stroke="#6a6256"/><text x="150" y="21">Arri\xE8re</text><text x="150" y="231">Avant</text></svg><ul class="lm">${l.map(([u,h,d])=>`<li><i style="background:${h}"></i><span>${ae(u)}${d?` <small>${d}</small>`:""}</span></li>`).join("")}${e?`<li><i class="hh"></i><span>Zone l\xE9s\xE9e${e==="brown"?" : une moiti\xE9 de la moelle":" : toute la coupe"}</span></li>`:""}</ul>`}function jr(n,e){if(e.court)return mo(e.court),or(),!0;if(e.nq)return vo(e.nq),!0;if(e.nv)return Ut.v=e.nv,or(),!0;if(e.ntb)return xh(e.ntb),!0;if(e.n==="accueil")return cr(),!0;if(e.n==="muet")return Ut.muet=!Ut.muet,n.textContent=Ut.muet?"Montrer les noms":"Cacher les noms",$(".lpm")?.classList.toggle("muette",Ut.muet),!0;if(e.n==="3d"){let t=Ut.q,i=window.__KA,s=t.C.flatMap(c=>c[2]).filter(c=>!X[c].nul&&!(X[c].sx&&X[c].sx!==ee.sexe)),r=vh[t.mo](),a=[...new Set([...r,...s])],o=s.length?s:r;Tt("grand"),i.acte(),P.isole=a,P.region=0,P.cote="";for(let c of new Set(a.map(l=>X[l].s==="mus"?"musS":X[l].s)))P.couches[c]=2;return $("#regionT").textContent="Tout le corps",zt([...new Set(a.map(c=>X[c].s))]).then(()=>{i.rendre(),ee.surligner(t.C.flatMap(([c,,l])=>l.map(u=>[u,[...df[c],200]]))),ee.viser(o.slice(0,60),{dir:gh[Ut.v][1],marge:1.3})}),Pt("Bouton \xAB \xC0 z\xE9ro \xBB pour tout remontrer."),!0}return!1}var dr={};yr(dr,{TUILES:()=>Ah,accueil:()=>Ch,barre:()=>Eo,clic:()=>Rh,etat:()=>P_,ouvrirPage:()=>Mo,pret:()=>wo,pretRecherche:()=>C_,trouver:()=>R_});var dn='<defs><marker id="fbl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pbl"/></marker><marker id="fro" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pro"/></marker><marker id="fgris2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" style="fill:#17262b;stroke:none"/></marker></defs>',un=(n,e,t,i)=>`<svg class="des" viewBox="0 0 ${n} ${e}" role="img" aria-label="${t}">${i}</svg>`,Pe=(n,e,t,i="")=>`<text x="${n}" y="${e}" class="${i}">${t}</text>`,St=(n,e)=>`<path class="${n}" marker-end="url(#f${n})" d="${e}"/>`,lr=(n,e,t,i)=>`<path class="fin" d="M${n} ${t}H${e}M${n} ${t-4}v8M${e} ${t-4}v8"/>${Pe((n+e)/2,t-6,i,"gr")}`,y_=(n,e)=>`<path class="os" d="M${n} ${e}l-9 15h18z"/>`,_h=(n,e,t,i,s)=>`${Pe(12,n-(n<100?48:30),e,"deb gr")}<path class="ba" d="M30 ${n}H290"/>${y_(t,n+3)}${St("bl",`M${i} ${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-26:28)}V${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-4:5)}`)}`,ms=(n,e)=>{let t=(e%100+100)%100;for(let i=1;i<n.length;i++)if(t<=n[i][0]){let[s,r]=[n[i-1],n[i]],a=(t-s[0])/(r[0]-s[0]),o=a*a*(3-2*a);return s[1]+(r[1]-s[1])*o}return n[0][1]},yh=[[0,30],[10,28],[30,2],[50,-20],[60,-6],[73,18],[87,28],[100,30]],pf=[[0,4],[12,18],[30,8],[40,5],[50,18],[60,38],[72,61],[87,24],[100,4]],mf=[[0,0],[7,-7],[30,5],[46,10],[60,-18],[73,-5],[85,0],[100,0]],M_=[[0,"Contact initial"],[2,"Mise en charge"],[10,"Milieu d\u2019appui"],[30,"Fin d\u2019appui"],[50,"Pr\xE9-oscillation"],[60,"D\xE9but d\u2019oscillation"],[73,"Milieu d\u2019oscillation"],[87,"Fin d\u2019oscillation"]],Mh=(n,e,t)=>{let i=Math.round(n);return Math.abs(i)<1?"0\xB0":`${Math.abs(i)}\xB0 ${i>0?e:t}`};function gf(n){let e=d=>{let p=ms(yh,d)*Math.PI/180,g=ms(pf,d)*Math.PI/180,b=ms(mf,d)*Math.PI/180,m=[Math.sin(p)*62,Math.cos(p)*62],f=p-g,w=[m[0]+Math.sin(f)*60,m[1]+Math.cos(f)*60],S=f+b,v=[Math.cos(S),-Math.sin(S)],I=[Math.sin(S),Math.cos(S)],A=[w[0]-v[0]*7+I[0]*9,w[1]-v[1]*7+I[1]*9],x=[w[0]+v[0]*21+I[0]*9,w[1]+v[1]*21+I[1]*9];return{K:m,A:w,ta:A,po:x,bas:Math.max(A[1],x[1])}},t=e(n),i=e(n+50),s=226-Math.max(t.bas,i.bas),r=150,a=d=>`${(r+d[0]).toFixed(1)} ${(s+d[1]).toFixed(1)}`,o=(d,p)=>`<path class="${p}" d="M${r} ${s.toFixed(1)}L${a(d.K)}L${a(d.A)}L${a(d.ta)}L${a(d.po)}L${a(d.A)}"/>`,c=(d,p)=>{let g=d*ms(yh,n)*.7*Math.PI/180,b=[Math.sin(g)*34,-74+Math.cos(g)*34],m=[b[0]+Math.sin(g+.35)*30,b[1]+Math.cos(g+.35)*30];return`<path class="${p}" d="M${a([0,-74])}L${a(b)}L${a(m)}"/>`},l=M_.filter(d=>d[0]<=n).pop()[1],u=n<60,h=n<10||n>=50&&n<60;return{svg:`${c(1,"mb")}${o(i,"mb")}<path class="ma" d="M${a([0,0])}L${a([0,-80])}"/><circle class="mt" cx="${r}" cy="${(s-101).toFixed(1)}" r="13"/>${o(t,"ma")}${c(-1,"ma")}<path class="fin" d="M40 227H260"/>`,txt:`<b>${l}</b> \xB7 ${u?"appui":"oscillation"}${h?", double appui":""}<br>Hanche ${Mh(ms(yh,n),"de flexion","d\u2019extension")} \xB7 Genou ${Mh(ms(pf,n),"de flexion","")} \xB7 Cheville ${Mh(ms(mf,n),"de flexion dorsale","de flexion plantaire")}`}}var bf={leviers:()=>un(320,330,"Les trois types de leviers",`${dn}
   ${_h(62,"1. Inter-appui",130,60,270)}${St("ro","M270 66V94")}${Pe(60,30,"Muscle","cbl")}${Pe(270,110,"R\xE9sistance","cro")}${Pe(130,98,"Appui","gr")}
   ${_h(172,"2. Inter-r\xE9sistant",50,270,150)}${St("ro","M150 176V204")}${Pe(270,216,"Muscle","cbl")}${Pe(150,220,"R\xE9sistance","cro")}${Pe(50,208,"Appui","gr")}<path class="bl" marker-end="url(#fbl)" d="M270 200V177"/>
   ${_h(282,"3. Inter-moteur",50,95,270)}${St("ro","M270 286V312")}${Pe(112,326,"Muscle","cbl")}${Pe(270,327,"R\xE9sistance","cro")}${Pe(50,318,"Appui","gr")}`),hauteurs:()=>un(320,300,"Hauteurs des rep\xE8res du corps en pourcentage de la taille",`<path class="ma" style="fill:none" d="M150 226V282H172M150 148V226M150 148V72M150 72L132 126V176"/><circle class="mt" cx="150" cy="42" r="17"/><path class="fin" d="M60 286H290"/>${[[1,"Taille",100],[.818,"\xC9paule",81.8],[.63,"Coude",63],[.53,"Hanche",53],[.285,"Genou",28.5],[.039,"Cheville",3.9]].map(([n,e,t])=>{let i=286-n*261;return`<path class="fin tir" d="M118 ${i.toFixed(1)}H206"/>${Pe(212,i+4,`${e} ${String(t).replace(".",",")} %`,"deb")}`}).join("")}<path class="bl" d="M84 286V25M76 286h16M76 25h16"/>${Pe(48,160,"Taille","cbl")}${Pe(48,176,"100 %","cbl")}`),cinematique:()=>un(320,232,"Position, vitesse et acc\xE9l\xE9ration au cours du temps",`${[["Position","M44 58C90 58 130 50 170 38C200 28 240 14 296 14","cbl"],["Vitesse","M44 136C90 134 130 94 170 90C210 94 250 134 296 136",""],["Acc\xE9l\xE9ration","M44 186C80 156 110 160 170 186C230 212 260 216 296 186","cro"]].map(([n,e,t],i)=>{let s=[62,138,186][i];return`<path class="fin" d="M44 ${s}H300M44 ${s-50+(i===2?20:0)}V${i===2?214:s}"/><path class="${["bl","gris","ro"][i]}" style="fill:none" d="${e}"/>${Pe(50,[18,88,158][i],n,"deb "+t)}`}).join("")}<path class="fin tir" d="M170 10V214"/>${Pe(170,225,"Vitesse maximale : acc\xE9l\xE9ration nulle","gr pt")}`),pfd:()=>un(320,206,"Forces sur une personne : immobile, elle pousse, elle descend",`${dn}${[[60,44,44,"Immobile","a = 0"],[160,74,44,"Elle remonte","a vers le haut"],[260,24,44,"Elle descend","a vers le bas"]].map(([n,e,t,i,s],r)=>`<path class="ma" style="fill:none" d="M${n} ${r?72:62}V${r?108:104}L${n+(r?14:0)} 128L${n} 154H${n+14}"/><circle class="mt" cx="${n}" cy="${r?54:44}" r="11"/><path class="fin" d="M${n-40} 158H${n+40}"/>${St("ro",`M${n-20} 94V${94+t}`)}${St("bl",`M${n+28} 154V${154-e}`)}${Pe(n,176,i,"gr")}${Pe(n,192,s,"gr pt")}`).join("")}${Pe(26,88,"P","cro")}${Pe(102,108,"R","cbl")}${Pe(8,14,"Rouge : poids. Bleu : force du sol.","deb gr pt")}`),pente:()=>un(320,176,"Forces sur un plan inclin\xE9",`${dn}<path class="os" d="M30 156H296L296 74z"/><g transform="translate(176 111) rotate(-17.100)"><rect class="po" x="-22" y="-34" width="44" height="34" rx="4"/></g>${St("ro","M170 94V152")}${St("bl","M166 78L150 26")}${St("gris2","M150 100L104 114")}<path class="fin" d="M82 156A52 52 0 0 0 79.700 140.700"/>${Pe(182,146,"Poids","cro deb")}${Pe(134,22,"Force de la pente","cbl")}${Pe(74,104,"P \xD7 sin(angle)","")}${Pe(102,151,"angle","gr pt")}`),equilibre:()=>un(320,190,"Centre de gravit\xE9 et polygone de sustentation",`${dn}${[[70,0,"Stable",26],[160,24,"Limite",26],[255,40,"Chute",26]].map(([n,e,t,i])=>`<g><path class="ma" d="M${n} 150L${n+e*.5} 92L${n+e} 44"/><circle class="mt" cx="${n+e*1.16}" cy="29" r="11"/><path class="ma" d="M${n-8} 152H${n+18}"/><path class="po" d="M${n-i/2-3} 158h${i+12}v7h-${i+12}z"/><circle class="cg" cx="${n+e*.55}" cy="86" r="5"/>${St("ro",`M${n+e*.55} 92V156`)}${Pe(n+5,184,t,"gr")}</g>`).join("")}${Pe(8,14,"Point : centre de gravit\xE9. Barre : base d\u2019appui.","deb gr pt")}`),contrainte:()=>un(320,210,"Courbe contrainte et d\xE9formation d\u2019un tendon",`${dn}<path class="fin" d="M40 12V172H306"/><path class="z1" d="M40 172V12H96V172z"/><path class="z2" d="M96 172V12H190V172z"/><path class="z3" d="M190 172V12H268V172z"/><path class="ma" style="fill:none" d="M40 172C70 168 84 160 96 142L190 52C214 32 240 26 262 34L268 74"/>${Pe(68,190,"Tension","gr")}${Pe(143,190,"\xC9lastique","gr")}${Pe(229,190,"Plastique","gr")}${Pe(290,70,"Rupture","cro")}${Pe(170,207,"D\xE9formation \u2192","gr")}<text class="gr" transform="translate(28 96) rotate(-90)">Contrainte \u2192</text>`),muscle:()=>un(320,200,"Relations force-longueur et force-vitesse",`${dn}<path class="fin" d="M20 20V150H145M180 20V150H310"/><path class="ma" style="fill:none" d="M26 148C44 120 58 44 82 40C106 44 122 120 140 148"/><path class="ma" style="fill:none" d="M184 40C208 42 226 48 238 74C250 110 276 132 306 138"/><path class="tir fin" d="M238 20V150"/>${Pe(82,34,"Longueur moyenne","gr pt")}${Pe(82,168,"Force selon la longueur","gr pt")}${Pe(245,168,"Force selon la vitesse","gr pt")}${Pe(208,34,"Excentrique","cbl pt")}${Pe(278,100,"Concentrique","cro pt")}${Pe(238,184,"Isom\xE9trique au milieu","gr pt")}`),glisse:()=>un(320,190,"R\xE8gle convexe et concave",`${dn}<g><path class="os" d="M30 128C44 150 96 150 110 128L116 146C92 172 48 172 24 146z"/><circle class="os" cx="70" cy="98" r="38"/><path class="os" d="M62 62L70 12L86 14L82 62z"/>${St("bl","M96 26C112 34 120 44 124 58")}${St("ro","M96 152H50")}</g><g transform="translate(160 0)"><path class="os" d="M36 172V130C44 108 110 108 118 130V172z"/><path class="os" d="M38 98C60 84 98 84 118 98L112 80L88 70L86 14H68L66 70L42 80z"/>${St("bl","M96 22C112 28 122 40 126 54")}${St("ro","M50 106C70 96 92 96 110 104")}</g>${Pe(70,186,"Convexe mobile : oppos\xE9","gr pt")}${Pe(238,186,"Concave mobile : m\xEAme sens","gr pt")}${Pe(150,24,"Mouvement","cbl pt")}${Pe(150,40,"Glissement","cro pt")}`),coude:()=>un(320,210,"Forces au coude, avant-bras horizontal",`${dn}<path class="os" d="M44 16H64L66 116H42z"/><path class="os" d="M46 116H250V134H46z"/><circle class="os" cx="54" cy="124" r="15"/><path class="os" d="M250 114h24c10 0 12 22 0 22h-24z"/><path class="mu" d="M60 20C92 46 98 78 86 116L80 116C82 80 74 50 58 30z"/>${St("bl","M84 114V52")}${St("ro","M154 128V172")}${St("ro","M262 130V184")}<circle class="cg" cx="54" cy="124" r="3.500"/>${lr(54,84,158,"b")}${lr(54,154,186,"d1")}${lr(54,262,206,"d2")}${Pe(122,62,"Muscle","cbl")}${Pe(172,160,"Avant-bras","cro deb")}${Pe(292,176,"Charge","cro")}`),pauwels:()=>un(320,240,"Balance de Pauwels, appui sur le pied droit",`${dn}<path class="os" d="M92 70C76 40 116 26 134 44C150 58 160 60 176 58C192 60 200 58 218 44C236 26 276 40 260 70C250 92 236 92 224 104H128C116 92 102 92 92 70z"/><circle class="os" cx="116" cy="108" r="17"/><path class="os" d="M106 100L82 96L70 112L78 134L84 226H106L104 146L122 122z"/>${St("bl","M74 102L90 52")}${St("ro","M190 62V150")}<circle class="cg" cx="116" cy="108" r="4"/>${lr(78,116,172,"a")}${lr(116,190,190,"b")}<path class="fin tir" d="M116 112V196M78 112V176M190 152V196"/>${Pe(40,70,"Abducteurs","cbl")}${Pe(216,140,"Poids","cro deb")}${Pe(116,236,"Pied au sol","gr")}${Pe(258,112,"C\xF4t\xE9 lev\xE9","gr")}`),dos:()=>un(320,220,"Charge loin ou pr\xE8s du corps",`${dn}${[[0,66,"Loin : forte charge"],[166,34,"Pr\xE8s : charge r\xE9duite"]].map(([n,e,t])=>`<g transform="translate(${n} 0)"><path class="ma" style="fill:none" d="M36 196L44 146L30 100L78 62"/><circle class="mt" cx="92" cy="47" r="11"/><path class="ma" d="M30 196H54"/><path class="ma" style="fill:none" d="M72 68L${30+e} 108"/><rect class="po" x="${20+e}" y="108" width="22" height="20" rx="3"/><circle class="cg" cx="30" cy="100" r="4.500"/>${St("ro",`M${31+e} 130V160`)}${St("bl","M24 92L52 66")}${lr(30,31+e,178,"d2")}${Pe(76,216,t,"gr pt")}</g>`).join("")}`),marche:()=>'<div class="marche"><svg class="des" viewBox="0 -26 300 258" role="img" aria-label="Silhouette qui marche"></svg><p class="mtx"></p><div class="frise"><i style="width:60%">Appui 60 %</i><i style="width:40%">Oscillation 40 %</i></div><div class="glisse"><input type="range" min="0" max="100" step="1" value="0" aria-label="Moment du cycle de marche"></div><button type="button" class="btn" data-mar="1">Lancer la marche</button></div>',tug:()=>un(320,110,"Timed Up and Go : se lever, marcher trois m\xE8tres, tourner, revenir s\u2019asseoir",`${dn}<path class="os" d="M24 40H32V66H56V92H50V74H32V92H24z"/><path class="fin tir" d="M70 78H266"/>${St("bl","M70 58H262")}${St("ro","M266 92H72")}<path class="ma" d="M280 40V96"/>${Pe(168,48,"3 m\xE8tres","gr")}${Pe(168,108,"demi-tour, retour, assis","gr")}`),rcp:()=>un(320,150,"Massage cardiaque : bras tendus, \xE9paules au-dessus des mains",`${dn}<path class="fin" d="M20 128H300"/><path class="po" d="M70 104C110 96 190 98 236 108L286 116V126H70z"/><circle class="po" cx="54" cy="112" r="14"/><circle class="mt" cx="112" cy="22" r="11"/><path class="ma" style="fill:none" d="M118 38L126 98M118 38L168 74L176 126L206 126"/>${St("ro","M96 60V96")}${Pe(60,58,"5 \xE0 6 cm","cro")}${Pe(240,60,"100 \xE0 120","gr")}${Pe(240,76,"par minute","gr")}`)};var Nt=(n,e)=>n.toLocaleString("fr-FR",{maximumFractionDigits:e}),dt=9.81,Qt=n=>n*Math.PI/180,oe=(n,e=0)=>isFinite(n)?n.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}):"\u2013",vf=[["Bras",.028,.436],["Avant-bras",.016,.43],["Main",.006,.506],["Avant-bras et main",.022,.682],["Membre sup\xE9rieur",.05,.53],["Cuisse",.1,.433],["Jambe",.0465,.433],["Pied",.0145,.5],["Jambe et pied",.061,.606],["Membre inf\xE9rieur",.161,.447]],_o=[["Bras",.186,.028,.436,.542],["Avant-bras",.146,.016,.43,.526],["Main",.108,.006,.506,.587],["Cuisse",.245,.1,.433,.54],["Jambe",.246,.0465,.433,.528],["Pied",.152,.0145,.5,.69]],Sh=[["Sommet de la t\xEAte",1],["Yeux",.936],["Menton",.87],["\xC9paule",.818],["Coude, bras le long du corps",.63],["Hanche (grand trochanter)",.53],["Poignet",.485],["Bout des doigts",.377],["Genou",.285],["Cheville",.039]],wh=["h","Taille","cm",172,80,230,1],yo=(n,e=1)=>oe(n*100,e).replace(/,0+$/,""),Zn=(n=70)=>["m","Masse du corps","kg",n,20,250,1],hr={poids:{t:"Masse et poids",c:[["m","Masse","kg",70,0,500,1]],f:n=>[["Poids",oe(n.m*dt),"N",`${Nt(n.m,0)} \xD7 9,81`]]},pourcent:{t:"Pourcentage : trois questions",c:[["a","Valeur (partie)","",7,0,1e6,.1],["b","Total","",70,.001,1e6,.1],["p","Pourcentage \xE0 appliquer","%",10,0,1e3,.5]],f:n=>[["La partie repr\xE9sente",Nt(n.a/n.b*100,2),"%",`${Nt(n.a,1)} \xF7 ${Nt(n.b,1)} \xD7 100`],[`${Nt(n.p,1)} % du total`,Nt(n.b*n.p/100,2),"",`${Nt(n.b,1)} \xD7 ${Nt(n.p,1)} \xF7 100`],[`Total si la partie vaut ${Nt(n.p,1)} %`,n.p?Nt(n.a/(n.p/100),2):"\u2013","",`${Nt(n.a,1)} \xF7 ${Nt(n.p/100,3)}`]]},anthropo:{t:"Masse et longueur d\u2019un segment",c:[Zn(),wh,["s","Segment",_o.map((n,e)=>[e,n[0]]),3]],f:n=>{let[,e,t,i]=_o[n.s];return[["Masse",oe(n.m*t,2),"kg",`${yo(t,2)} % de ${Nt(n.m,1)} kg`],["Longueur",oe(n.h*e,1),"cm",`${yo(e)} % de ${Nt(n.h)} cm`],["Centre de masse",oe(n.h*e*i,1),"cm depuis le haut",`${yo(i)} % de la longueur`],["Poids",oe(n.m*t*dt,1),"N"]]}},hauteurs:{t:"Hauteur d\u2019un rep\xE8re au-dessus du sol",c:[wh,["s","Rep\xE8re",Sh.map((n,e)=>[e,n[0]]),5]],f:n=>[["Hauteur",oe(n.h*Sh[n.s][1],1),"cm",`${yo(Sh[n.s][1])} % de la taille`]]},cdm:{t:"Centre de masse de trois segments",c:[["a","Masse 1","kg",7,0,300,.1],["x","Position 1","cm",18,-500,500,1],["b","Masse 2","kg",3.3,0,300,.1],["y","Position 2","cm",60,-500,500,1],["c","Masse 3","kg",1,0,300,.1],["z","Position 3","cm",90,-500,500,1]],f:n=>{let e=n.a+n.b+n.c;return[["Masse totale",oe(e,1),"kg"],["Position du centre",oe((n.a*n.x+n.b*n.y+n.c*n.z)/e,1),"cm","moyenne pond\xE9r\xE9e par les masses"]]}},vitesse:{t:"Vitesse moyenne",c:[["d","Distance","m",100,0,1e6,1],["t","Temps","s",12,.01,1e6,.1]],f:n=>[["Vitesse",oe(n.d/n.t,2),"m/s",`${Nt(n.d,1)} \xF7 ${Nt(n.t,2)}`],["Soit",oe(n.d/n.t*3.6,1),"km/h","\xD7 3,6"]]},accel:{t:"Acc\xE9l\xE9ration",c:[["u","Vitesse de d\xE9part","m/s",0,-100,100,.1],["w","Vitesse d\u2019arriv\xE9e","m/s",6,-100,100,.1],["t","Dur\xE9e","s",2,.001,1e5,.1]],f:n=>{let e=(n.w-n.u)/n.t;return[["Acc\xE9l\xE9ration",oe(e,2),"m/s\xB2",e<0?"signe n\xE9gatif : vers l\u2019arri\xE8re":`${oe(e/dt,2)} \xD7 la pesanteur`],["Distance parcourue",oe((n.u+n.w)/2*n.t,2),"m","si l\u2019acc\xE9l\xE9ration est constante"]]}},trois:{t:"\xC0 partir de trois images d\u2019une vid\xE9o",c:[["x","Position 1","cm",10,-1e4,1e4,.1],["y","Position 2","cm",14,-1e4,1e4,.1],["z","Position 3","cm",20,-1e4,1e4,.1],["f","Images par seconde","",50,1,2e3,1]],f:n=>[["Vitesse \xE0 l\u2019image 2",oe((n.z-n.x)/100*n.f/2,2),"m/s","(position 3 \u2212 position 1) \xF7 (2 \xD7 dur\xE9e)"],["Acc\xE9l\xE9ration \xE0 l\u2019image 2",oe((n.z-2*n.y+n.x)/100*n.f**2,1),"m/s\xB2","(P3 \u2212 2 \xD7 P2 + P1) \xF7 dur\xE9e\xB2"]],n:"Une petite erreur de position donne une grosse erreur d\u2019acc\xE9l\xE9ration : en pratique, on lisse les donn\xE9es."},angulaire:{t:"Vitesse d\u2019une articulation",c:[["a","Angle parcouru","\xB0",60,-3600,3600,1],["t","Temps","s",.4,.001,1e4,.05],["r","Rayon (axe \u2192 point)","cm",42,0,300,1]],f:n=>{let e=n.a/n.t,t=Qt(e),i=n.r/100;return[["Vitesse angulaire",oe(e),"\xB0/s",`${oe(t,2)} rad/s`],["Vitesse du point",oe(Math.abs(t)*i,2),"m/s","\u03C9 \xD7 rayon"],["Acc\xE9l\xE9ration vers l\u2019axe",oe(t*t*i,1),"m/s\xB2","\u03C9\xB2 \xD7 rayon"]]}},chute:{t:"Chute libre",c:[["h","Hauteur","m",.4,0,1e3,.05]],f:n=>[["Dur\xE9e",oe(Math.sqrt(2*n.h/dt),2),"s","\u221A(2h \xF7 g)"],["Vitesse \xE0 l\u2019arriv\xE9e",oe(Math.sqrt(2*dt*n.h),2),"m/s","\u221A(2gh)"]],n:"Sans les frottements de l\u2019air. La masse ne change rien."},pfd:{t:"Force du sol sur les pieds",c:[Zn(),["a","Acc\xE9l\xE9ration (+ vers le haut)","m/s\xB2",4,-9.81,100,.5]],f:n=>{let e=n.m*dt,t=n.m*(dt+n.a);return[["Poids",oe(e),"N"],["Force du sol",oe(t),"N",`${Nt(n.m,1)} \xD7 (9,81 ${n.a<0?"\u2212":"+"} ${Nt(Math.abs(n.a),2)})`],["En multiple du poids",e?oe(t/e,2):"\u2013","\xD7 le poids"]]},n:"Une balance affiche cette force, pas le poids : elle varie quand on descend ou remonte d\u2019un squat."},pousser:{t:"Pousser une charge \xE0 l\u2019horizontale",c:[["k","Masse d\xE9plac\xE9e","kg",90,.1,5e3,1],["F","Force de pouss\xE9e","N",60,0,1e4,5],["f","Frottements","N",25,0,1e4,5]],f:n=>{let e=n.F-n.f;return e<=0?[["Acc\xE9l\xE9ration","0","m/s\xB2","la pouss\xE9e ne d\xE9passe pas les frottements : d\xE9part impossible"]]:[["Force r\xE9sultante",oe(e),"N","pouss\xE9e \u2212 frottements"],["Acc\xE9l\xE9ration",oe(e/n.k,2),"m/s\xB2","force r\xE9sultante \xF7 masse"],["Vitesse apr\xE8s 2 s",oe(e/n.k*2,2),"m/s","d\xE9part arr\xEAt\xE9"]]}},pente:{t:"Sur un plan inclin\xE9",c:[["k","Masse","kg",95,.1,5e3,1],["a","Angle de la pente","\xB0",5,0,60,1],["u","Coefficient de frottement","",.02,0,2,.01]],f:n=>{let e=n.k*dt,t=e*Math.sin(Qt(n.a)),i=e*Math.cos(Qt(n.a)),s=n.u*i;return[["Force qui tire vers le bas",oe(t),"N","P \xD7 sin(angle)"],["Force contre la pente",oe(i),"N","P \xD7 cos(angle)"],["Pente",oe(Math.tan(Qt(n.a))*100,1),"%"],["Pour monter \xE0 vitesse constante",oe(t+s),"N"],["Acc\xE9l\xE9ration si on l\xE2che",oe(Math.max(0,(t-s)/n.k),2),"m/s\xB2"]]}},rotation:{t:"Moment pour acc\xE9l\xE9rer un segment",c:[Zn(),wh,["s","Segment",_o.map((n,e)=>[e,n[0]]),4],["q","Acc\xE9l\xE9ration angulaire","rad/s\xB2",40,-1e3,1e3,5],["a","Angle avec la verticale","\xB0",0,0,180,5]],f:n=>{let[,e,t,i,s]=_o[n.s],r=n.m*t,a=n.h*e/100,o=r*(s*a)**2,c=r*dt*i*a*Math.sin(Qt(n.a));return[["Moment d\u2019inertie",oe(o,3),"kg\xB7m\xB2",`masse \xD7 (${oe(s,3)} \xD7 longueur)\xB2`],["Pour l\u2019acc\xE9l\xE9ration",oe(o*n.q,1),"N\xB7m","I \xD7 \u03B1"],["Pour porter le poids",oe(c,1),"N\xB7m"],["Moment total des muscles",oe(o*n.q+c,1),"N\xB7m"]]},n:"Segment seul, tournant autour de l\u2019articulation du haut, mouvement contre la pesanteur."},saut:{t:"Hauteur d\u2019un saut",c:[["t","Temps de vol","s",.5,.05,2,.01]],f:n=>[["Hauteur",oe(dt*n.t**2/8*100,1),"cm","g \xD7 t\xB2 \xF7 8"],["Vitesse au d\xE9collage",oe(dt*n.t/2,2),"m/s","g \xD7 t \xF7 2"]],n:"Valable si l\u2019on retombe dans la m\xEAme position qu\u2019au d\xE9collage."},reception:{t:"Amortir une r\xE9ception",c:[Zn(),["h","Hauteur de chute","cm",30,0,500,5],["d","Distance d\u2019amortissement","cm",20,1,100,1]],f:n=>{let e=n.m*dt*(1+n.h/n.d);return[["Force moyenne du sol",oe(e),"N",`${oe(1+n.h/n.d,1)} \xD7 le poids`],["\xC9nergie \xE0 absorber",oe(n.m*dt*(n.h+n.d)/100),"J"],["Vitesse au contact",oe(Math.sqrt(2*dt*n.h/100),2),"m/s"]]},n:"Force moyenne : le pic r\xE9el est plus \xE9lev\xE9. Fl\xE9chir deux fois plus r\xE9duit nettement la force."},elan:{t:"Quantit\xE9 de mouvement et impulsion",c:[["k","Masse","kg",70,.01,1e4,1],["u","Vitesse avant","m/s",0,-100,100,.1],["w","Vitesse apr\xE8s","m/s",2.5,-100,100,.1],["t","Dur\xE9e de la pouss\xE9e","s",.3,.001,100,.05]],f:n=>{let e=n.k*(n.w-n.u);return[["Impulsion",oe(e),"N\xB7s","masse \xD7 changement de vitesse"],["Force moyenne r\xE9sultante",oe(e/n.t),"N","impulsion \xF7 dur\xE9e"],["\xC9nergie cin\xE9tique finale",oe(n.k*n.w**2/2),"J","\xBD \xD7 m \xD7 v\xB2"]]}},moment:{t:"Calculer un moment",c:[["F","Force","N",50,0,5e3,5],["L","Distance \xE0 l\u2019axe","cm",30,0,200,1],["a","Angle force\u2013segment","\xB0",90,0,180,5]],f:n=>[["Bras de levier",oe(n.L*Math.sin(Qt(n.a)),1),"cm"],["Moment",oe(n.F*n.L/100*Math.sin(Qt(n.a)),1),"N\xB7m"]]},vecteurs:{t:"Additionner deux forces",c:[["A","Force 1","N",300,0,5e3,10],["B","Force 2","N",300,0,5e3,10],["a","Angle entre elles","\xB0",60,0,180,5]],f:n=>{let e=n.A+n.B*Math.cos(Qt(n.a)),t=n.B*Math.sin(Qt(n.a));return[["R\xE9sultante",oe(Math.hypot(e,t)),"N"],["Direction",oe(Math.atan2(t,e)*180/Math.PI),"\xB0 depuis la force 1"]]},d:n=>{let e=n.A,t=n.B*Math.cos(Qt(n.a)),i=n.B*Math.sin(Qt(n.a)),s=[0,e,t,e+t],r=Math.max(...s)-Math.min(...s)||1,a=Math.min(210/r,100/(i||1)),o=30-Math.min(...s)*a,c=122,l=(u,h)=>`${(o+u*a).toFixed(1)} ${(c-h*a).toFixed(1)}`;return`<svg viewBox="0 0 270 135" role="img" aria-label="Addition des deux forces">${dn}<path class="fin tir" d="M${l(e,0)}L${l(e+t,i)}L${l(t,i)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(e,0)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(t,i)}"/><path class="ro" marker-end="url(#fro)" d="M${l(0,0)}L${l(e+t,i)}"/></svg>`}},segment:{t:"Poids d\u2019un segment",c:[Zn(),["s","Segment",vf.map((n,e)=>[e,n[0]]),4],["L","Longueur du segment","cm",60,5,130,1],["a","Angle avec la verticale","\xB0",90,0,180,5]],f:n=>{let e=vf[n.s],t=n.m*e[1],i=n.L*e[2];return[["Masse",oe(t,1),"kg",`${oe(e[1]*100,2).replace(/,?0+$/,"")} % du corps`],["Centre de masse",oe(i,1),"cm depuis le haut"],["Moment \xE0 l\u2019articulation",oe(t*dt*i/100*Math.sin(Qt(n.a)),1),"N\xB7m"]]},n:"Longueur \xE0 mesurer jusqu\u2019au poignet pour le membre sup\xE9rieur, jusqu\u2019\xE0 la cheville pour le membre inf\xE9rieur."},coude:{t:"Force du biceps",c:[Zn(),["c","Charge dans la main","kg",5,0,80,.5],["L","Coude \u2192 main","cm",35,15,50,1],["b","Bras de levier du muscle","cm",4,1,8,.5]],f:n=>{let e=n.m*.022*dt,t=n.L*.49,i=n.c*dt,s=(e*t+i*n.L)/n.b;return[["Force du muscle",oe(s),"N",`comme soulever ${oe(s/dt)} kg`],["Force dans le coude",oe(s-e-i),"N"],["Rapport muscle / charge",n.c?oe(s/i,1):"\u2013","fois la charge"]]}},hanche:{t:"Force sur la hanche, un pied au sol",c:[Zn(),["a","Bras de levier des abducteurs","cm",4,2,8,.5],["b","Hanche \u2192 verticale du poids","cm",11,0,20,.5],["c","Appui sur la canne, c\xF4t\xE9 oppos\xE9","kg",0,0,40,1]],f:n=>{let e=n.m*dt,t=e*.839,i=Math.min(n.c*dt,t*n.b/40),s=Math.max(0,(t*n.b-i*40)/n.a),r=Qt(21),a=Math.hypot(t-i+s*Math.cos(r),s*Math.sin(r));return[["Force des abducteurs",oe(s),"N",`${oe(s/e,1)} \xD7 le poids`],["Force sur la hanche",oe(a),"N",`${oe(a/e,1)} \xD7 le poids`]]},n:"Canne suppos\xE9e \xE0 40 cm de la hanche d\u2019appui. Muscles inclin\xE9s de 21\xB0. Personne immobile : en marchant, la force est plus \xE9lev\xE9e."},dos:{t:"Charge sur le bas du dos",c:[Zn(),["i","Inclinaison du tronc","\xB0",45,0,90,5],["c","Charge port\xE9e","kg",10,0,60,1],["d","Charge \u2192 bas du dos (horizontal)","cm",45,5,90,5]],f:n=>{let e=n.m*.536*dt,t=28*Math.sin(Qt(n.i)),i=n.c*dt,s=(e*t+i*n.d)/5,r=s+(e+i)*Math.cos(Qt(n.i));return[["Force des muscles du dos",oe(s),"N"],["Compression du disque, environ",oe(r),"N",`${oe(r/(n.m*dt),1)} \xD7 le poids`],["M\xEAme charge \xE0 20 cm",oe((e*t+i*20)/5+(e+i)*Math.cos(Qt(n.i))),"N"]]},n:"Hypoth\xE8ses : haut du corps = 53,6 % du poids, son centre \xE0 28 cm de L5-S1, muscles \xE0 5 cm du disque. La pression abdominale et l\u2019\xE9lan ne sont pas compt\xE9s."},marche:{t:"Analyser une marche",c:[["d","Distance","m",10,1,1e3,1],["t","Temps","s",8,.5,3600,.5],["p","Nombre de pas","",15,1,5e3,1]],f:n=>{let e=n.d/n.t;return[["Vitesse",oe(e,2),"m/s",`${Nt(e*3.6,1)} km/h`],["Cadence",oe(n.p/n.t*60),"pas/min"],["Longueur du pas",oe(n.d/n.p*100),"cm"],["Enjamb\xE9e",oe(n.d/n.p*200),"cm"]]},n:"Mesurer apr\xE8s quelques pas de lancement, sans compter le d\xE9marrage ni le freinage."},escalier:{t:"Monter un escalier",c:[Zn(),["h","Hauteur mont\xE9e","m",3,.1,500,.1],["t","Temps","s",12,1,7200,1]],f:n=>[["Travail",oe(n.m*dt*n.h),"J"],["Puissance",oe(n.m*dt*n.h/n.t),"W",`${oe(n.m*dt*n.h/n.t/n.m,1)} W/kg`]]},pression:{t:"Pression sous un appui",c:[["F","Poids support\xE9","kg",35,0,300,1],["S","Surface d\u2019appui","cm\xB2",100,1,3e3,5]],f:n=>{let e=n.F*dt/(n.S/1e4);return[["Pression",oe(e/1e3,1),"kPa"],["Soit",oe(e/133.322),"mmHg"]]},n:"M\xEAme poids, surface deux fois plus grande : pression divis\xE9e par deux. C\u2019est le principe des semelles et des matelas anti-escarres."},imc:{t:"Indice de masse corporelle",c:[Zn(),["h","Taille","cm",172,100,230,1]],f:n=>{let e=n.m/(n.h/100)**2;return[["IMC",oe(e,1),"kg/m\xB2",e<18.5?"sous 18,5 : insuffisance pond\xE9rale":e<25?"18,5 \xE0 24,9 : intervalle de r\xE9f\xE9rence":e<30?"25 \xE0 29,9 : surpoids":"30 ou plus : ob\xE9sit\xE9"]]},n:"Adultes de 18 \xE0 65 ans. L\u2019IMC ne distingue pas muscle et graisse, et ne dit rien \xE0 lui seul de la sant\xE9 d\u2019une personne."},fc:{t:"Fr\xE9quence cardiaque d\u2019entra\xEEnement",c:[["a","\xC2ge","ans",40,18,100,1],["r","FC de repos","/min",65,35,120,1],["i","Intensit\xE9 (r\xE9serve)","%",60,20,95,5]],f:n=>{let e=208-.7*n.a;return[["FC maximale estim\xE9e",oe(e),"/min"],["FC cible (Karvonen)",oe(n.r+(e-n.r)*n.i/100),"/min",n.i<40?"effort l\xE9ger":n.i<60?"effort mod\xE9r\xE9":n.i<90?"effort intense":"effort proche du maximum"]]},n:"Karvonen : FC repos + intensit\xE9 \xD7 (FC max \u2212 FC repos). Chez un patient cardiaque, la cible vient de l\u2019\xE9preuve d\u2019effort."},borg:{t:"\xC9chelle de Borg CR10",c:[["b","Ressenti",[[0,"0"],[.5,"0,5"],...[1,2,3,4,5,6,7,8,9,10].map(n=>[n,String(n)])],3]],f:n=>[[{0:"Rien",.5:"\xC0 peine perceptible",1:"Tr\xE8s l\xE9ger",2:"L\xE9ger",3:"Mod\xE9r\xE9",4:"Assez fort",5:"Fort",6:"Fort",7:"Tr\xE8s fort",8:"Tr\xE8s fort",9:"Presque maximal",10:"Maximal"}[n.b],String(n.b).replace(".",","),"sur 10",n.b>=3&&n.b<=5?"zone souvent vis\xE9e en endurance":""]]},tm6:{t:"Test de marche de 6 minutes",c:[["s","Sexe",[[0,"Femme"],[1,"Homme"]],0],["a","\xC2ge","ans",65,18,100,1],["h","Taille","cm",165,120,220,1],["m","Poids","kg",68,30,200,1],["d","Distance mesur\xE9e","m",420,0,1e3,5]],f:n=>{let e=n.s?7.57*n.h-5.02*n.a-1.76*n.m-309:2.11*n.h-2.29*n.m-5.78*n.a+667,t=218+5.14*n.h-5.32*n.a-1.8*n.m+51.31*n.s;return[["Enright 1998",oe(e),"m",`mesur\xE9 : ${oe(n.d/e*100)} %`],["Troosters 1999",oe(t),"m",`mesur\xE9 : ${oe(n.d/t*100)} %`]]},n:"Les deux \xE9quations donnent des valeurs diff\xE9rentes : garder toujours la m\xEAme pour suivre un patient."},rm:{t:"Charge maximale estim\xE9e (Epley)",c:[["c","Charge soulev\xE9e","kg",40,1,400,1],["r","R\xE9p\xE9titions","",8,1,15,1],["p","Travailler \xE0","%",70,20,100,5]],f:n=>{let e=n.r<=1?n.c:n.c*(1+n.r/30);return[["1 RM estim\xE9e",oe(e,1),"kg"],[`Charge \xE0 ${oe(n.p)} %`,oe(e*n.p/100,1),"kg"]]}},glasgow:{t:"Score de Glasgow",c:[["y","Ouverture des yeux",[[4,"4 \xB7 spontan\xE9e"],[3,"3 \xB7 \xE0 la voix"],[2,"2 \xB7 \xE0 la douleur"],[1,"1 \xB7 aucune"]],4],["v","R\xE9ponse verbale",[[5,"5 \xB7 orient\xE9e"],[4,"4 \xB7 confuse"],[3,"3 \xB7 mots inadapt\xE9s"],[2,"2 \xB7 sons"],[1,"1 \xB7 aucune"]],5],["m","R\xE9ponse motrice",[[6,"6 \xB7 ob\xE9it"],[5,"5 \xB7 localise la douleur"],[4,"4 \xB7 retrait"],[3,"3 \xB7 flexion anormale"],[2,"2 \xB7 extension"],[1,"1 \xB7 aucune"]],6]],f:n=>{let e=n.y+n.v+n.m;return[["Score",String(e),"sur 15",e<=8?"8 ou moins : coma, urgence vitale":e<15?"conscience alt\xE9r\xE9e : alerter":"conscience normale"]]}},test:{t:"Valeur d\u2019un test",c:[["a","Malades, test positif","",80,0,1e5,1],["b","Non malades, test positif","",30,0,1e5,1],["c","Malades, test n\xE9gatif","",20,0,1e5,1],["d","Non malades, test n\xE9gatif","",170,0,1e5,1]],f:n=>{let{a:e,b:t,c:i,d:s}=n,r=e/(e+i),a=s/(t+s),o=c=>oe(c*100,1);return[["Sensibilit\xE9",o(r),"%","malades bien d\xE9tect\xE9s"],["Sp\xE9cificit\xE9",o(a),"%","non malades bien \xE9cart\xE9s"],["Valeur pr\xE9dictive positive",o(e/(e+t)),"%","malade si le test est positif"],["Valeur pr\xE9dictive n\xE9gative",o(s/(i+s)),"%","non malade si le test est n\xE9gatif"],["Rapport de vraisemblance +",oe(r/(1-a),1),"","utile au-dessus de 5, tr\xE8s utile au-dessus de 10"],["Pr\xE9valence",o((e+i)/(e+t+i+s)),"%"]]}},risque:{t:"Comparer deux groupes",c:[["a","\xC9v\xE9nements, groupe trait\xE9","",12,0,1e6,1],["A","Personnes, groupe trait\xE9","",100,1,1e6,1],["b","\xC9v\xE9nements, groupe t\xE9moin","",24,0,1e6,1],["B","Personnes, groupe t\xE9moin","",100,1,1e6,1]],f:n=>{if(n.a>n.A||n.b>n.B)return[["\xC0 corriger","\u2013","","il y a plus d\u2019\xE9v\xE9nements que de personnes"]];let e=n.a/n.A,t=n.b/n.B,i=t-e;return[["Risque trait\xE9 / t\xE9moin",`${oe(e*100,1)} / ${oe(t*100,1)}`,"%"],["Risque relatif",oe(e/t,2),""],["Odds ratio",oe(n.a*(n.B-n.b)/(n.b*(n.A-n.a)),2),""],["Diff\xE9rence de risque",oe(Math.abs(i)*100,1),"points",i>0?"en faveur du traitement":i<0?"en d\xE9faveur du traitement":"aucune diff\xE9rence"],...i?[[i>0?"Personnes \xE0 traiter pour \xE9viter 1 cas":"Personnes trait\xE9es pour 1 cas de plus",oe(Math.ceil(+(1/Math.abs(i)).toFixed(6))),""]]:[]]}}};function xf(n){let e=hr[n];return!e||n==="metronome"?"":`<form class="calc" data-calc="${n}" novalidate><b class="ct">${e.t}</b><div class="chs">${e.c.map(([t,i,s,r,a,o,c])=>Array.isArray(s)?`<label class="ch"><span>${i}</span><select name="${t}">${s.map(([l,u])=>`<option value="${l}"${l===r?" selected":""}>${ae(u)}</option>`).join("")}</select></label>`:`<label class="ch"><span>${i}</span><span class="nb"><input name="${t}" type="text" inputmode="${a<0?"text":"decimal"}" autocomplete="off" value="${String(r).replace(".",",")}" data-min="${a}" data-max="${o}" aria-label="${i}${s?", en "+s:""}">${s?`<i>${s}</i>`:""}</span></label>`).join("")}</div><div class="rs" aria-live="polite"></div>${e.n?`<p class="gd petit">${e.n}</p>`:""}</form>`}function Eh(n){let e=hr[n.dataset.calc],t={},i=null;for(let[s,r,a,,o,c]of e.c){let l=n.elements[s];if(Array.isArray(a)){t[s]=+l.value;continue}let u=l.value.trim().replace(/\s/g,"").replace(",",".").replace("\u2212","-"),h=u===""?NaN:+u,d=isFinite(h)&&h>=o&&h<=c;l.toggleAttribute("aria-invalid",!d),d||(i||=`${r} : entre ${oe(o,o%1?2:0)} et ${oe(c)}${a?" "+a:""}`),t[s]=h}n.querySelector(".rs").innerHTML=i?`<p class="av">${i}</p>`:`<dl>${e.f(t).map(([s,r,a,o])=>`<div><dt>${s}</dt><dd><b>${r}</b> ${a||""}${o?`<small>${o}</small>`:""}</dd></div>`).join("")}</dl>${e.d?e.d(t):""}`}var So={bio:["Biom\xE9canique","Forces, leviers, marche : comprendre et calculer"],sp:["Sant\xE9 publique","Vaccins, hygi\xE8ne, maladies, pr\xE9vention"],urg:["Urgences et signes d\u2019alerte","Quoi faire, quand adresser"],calc:["Calculs et \xE9chelles","Effort, force, conscience, suivi"]},_i=null,Th=null,zi=0,ur=null,wo=()=>_i?Promise.resolve(_i):xn("outils.json").then(n=>_i=n),Ah=Object.entries(So).map(([n,[e,t]])=>[n,n,e,t,()=>Ch(n)]),Xr=()=>{cancelAnimationFrame(zi),zi=0,ur&&(clearInterval(ur.i),ur.c.close().catch(()=>{}),ur=null)};async function Ch(n){Xr(),Th=null,await wo();let e=_i.filter(t=>t.o===n);Mt("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${we("retour")}</button><div><h2>${So[n][0]}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${we("x")}</button></div>
   <div class="corps"><div class="outil">${Eo()}${[...new Set(e.map(t=>t.g))].map(t=>`<h3>${ae(t)}</h3><div class="modes grille">${e.filter(i=>i.g===t).map(i=>`<button class="mode" data-oq="${i.id}"><div><b>${ae(i.t)}</b></div>${i.b.some(s=>s[0]==="c")?`<span class="pc" title="Avec calcul">${we("calc")}</span>`:""}${we("suiv")}</button>`).join("")}</div>`).join("")}
   <p class="gd petit pied-o">Rep\xE8res de cours pour r\xE9viser. Ne remplace ni un enseignant, ni un avis m\xE9dical.${n==="urg"?" Urgence r\xE9elle : 15 ou 112.":""}</p></div></div>`,.86)}var S_=n=>{let[e,...t]=n;return`<div class="tcv"><table class="tc c${e.length}"><thead><tr>${e.map(i=>`<th scope="col">${ae(i)}</th>`).join("")}</tr></thead><tbody>${t.map(i=>`<tr>${i.map((s,r)=>r?`<td${s?"":' class="vide"'} data-l="${ae(e[r])}">${ae(s)||"\u2013"}</td>`:`<th scope="row">${ae(s)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`},w_=([n,e,t,i])=>n==="x"?`<details class="exo"><summary><b>${ae(e)}</b><span>${ae(t)}</span></summary><ol>${i.map(s=>`<li>${ae(s)}</li>`).join("")}</ol></details>`:n==="h"?`<h3>${ae(e)}</h3>`:n==="l"?`<ul class="pts">${e.map(s=>`<li>${ae(s)}</li>`).join("")}</ul>`:n==="t"?S_(e):n==="f"?`<div class="formule"><b>${ae(e)}</b>${t?`<span>${ae(t)}</span>`:""}</div>`:n==="d"?`<div class="dess">${bf[e]()}</div>`:e==="metronome"?`<button type="button" class="btn large" data-met="1">${we("coeur")}<span>Donner le rythme, 110 par minute</span></button>`:xf(e);async function Mo(n,e){Xr(),await wo();let t=_i.find(l=>l.id===n);if(!t)return;Th=t;let i=_i.filter(l=>l.o===t.o),s=i.indexOf(t),r=i[s-1],a=i[s+1];Mt("grand",`<div class="tete mince"><button class="rond" data-ot="${t.o}" aria-label="Revenir \xE0 ${ae(So[t.o][0])}">${we("retour")}</button><div><h2>${ae(t.t)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${we("x")}</button></div>
   <div class="corps"><article class="outil">${t.al?`<div class="alerte"><b>\xC0 faire</b><p>${ae(t.al)}</p></div>`:""}<ul class="cle">${t.e.map(l=>`<li>${ae(l)}</li>`).join("")}</ul>${t.b.map(w_).join("")}
   ${t.s.length?`<h3>Sources</h3><ul class="src">${t.s.map(([l,u])=>`<li><a href="${ae(u)}" target="_blank" rel="noopener noreferrer">${ae(l)}</a></li>`).join("")}</ul><p class="gd petit">Consult\xE9es en d\xE9cembre 2026.</p>`:'<p class="gd petit">Notions classiques de cours, sans source en ligne associ\xE9e. \xC0 comparer avec tes cours.</p>'}
   <div class="suite">${r?`<button class="btn" data-oq="${r.id}">${we("retour")}${ae(r.t)}</button>`:""}${a?`<button class="btn" data-oq="${a.id}">${ae(a.t)}${we("suiv")}</button>`:""}</div></article></div>`,.9);let o=$("#grand .corps");o&&(o.scrollTop=0),document.querySelectorAll("#grand form.calc").forEach(l=>{Eh(l),l.oninput=()=>Eh(l),l.onsubmit=u=>u.preventDefault()}),e&&$(`#grand form[data-calc="${e}"]`)?.scrollIntoView({block:"start"});let c=$("#grand .marche");if(c){let l=c.querySelector("input"),u=h=>{let d=gf(h);c.querySelector("svg").innerHTML=d.svg,c.querySelector(".mtx").innerHTML=d.txt,l.style.setProperty("--p",h)};l.oninput=()=>{yf(c),u(+l.value)},c._pas=u,u(0)}}var yf=n=>{cancelAnimationFrame(zi),zi=0,n.querySelector("[data-mar]").textContent="Lancer la marche"};function E_(n){if(zi)return yf(n);n.querySelector("[data-mar]").textContent="Arr\xEAter";let e=n.querySelector("input"),t=+e.value%100,i=performance.now(),s=r=>{if(!n.isConnected||!n.offsetParent){zi=0;return}t=(t+Math.max(0,r-i)/26)%100,i=r,e.value=t,n._pas(t),zi=requestAnimationFrame(s)};zi=requestAnimationFrame(s)}function T_(n){let e=n.querySelector("span");if(ur){Xr(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let i=new t,s=()=>{if(!n.isConnected||!n.offsetParent||document.hidden){Xr(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let r=i.createOscillator(),a=i.createGain();r.frequency.value=880,a.gain.setValueAtTime(.25,i.currentTime),a.gain.exponentialRampToValueAtTime(.001,i.currentTime+.09),r.connect(a).connect(i.destination),r.start(),r.stop(i.currentTime+.1)};i.resume?.(),ur={c:i,i:setInterval(s,6e4/110)},s(),n.classList.add("bat"),e.textContent="Arr\xEAter le rythme"}function Rh(n,e){return e.cho?(document.dispatchEvent(new CustomEvent("ka:chercher",{detail:"outils"})),!0):e.ot?(Ch(e.ot),!0):e.oq?(Mo(e.oq),!0):e.mar?(E_(n.closest(".marche")),!0):e.met?(T_(n),!0):((e.p==="ferme"||e.p==="outils")&&Xr(),!1)}var _f=null,A_=[["indice de masse corporelle","imc bmi poids"],["calendrier vaccinal","vaccin vaccination rappel"],["arret cardiaque","rcp massage cardiaque defibrillateur dae"],["etouffement","heimlich"],["sang","aes piqure"],["pauwels","canne"],["frequence cardiaque","fc karvonen"],["marche de 6 minutes","tm6 6mwt"],["chutes","tug timed up and go equilibre"],["charge maximale","rm 1rm epley"],["vitesse et acceleration","cinematique mru mrua"],["moment","bras de levier"],["lombalgie","mal de dos drapeaux rouges"]],C_=()=>Promise.all([wo(),go]).catch(()=>{});function R_(n,e){if(!_i)return[];_f||=(()=>{let s=[],r=(a,o,c,l,u)=>{let h=e(a);for(let[d,p]of A_)h.includes(d)&&(h+=" "+p);s.push({t:a,s:o,g:c,ic:l,p:h,x:e(u||"")})};for(let a of _i){r(a.t,`${So[a.o][0]} \xB7 ${a.g}`,()=>Mo(a.id),a.o,[a.al,...a.e,...a.b.flatMap(o=>o.slice(1).flat(3))].join(" "));for(let o of a.b)o[0]==="c"&&hr[o[1]]&&e(hr[o[1]].t)!==e(a.t)&&r(hr[o[1]].t,`Calcul \xB7 ${a.t}`,()=>Mo(a.id,o[1]),"calc")}for(let a of bh())r(a.t,`Neuro \xB7 ${a.g}`,()=>vo(a.id),"neuro",[a.al,...a.e||[]].join(" "));for(let[a,o]of bo)r(o,"Neuro \xB7 Tableau",()=>jr(null,{ntb:a}),"neuro");return s})();let t=e(n).split(/\s+/).filter(Boolean);if(!t.length)return[];let i=new Set;return _f.flatMap(s=>{let r=" "+s.p,a=t.every(o=>r.includes(o));return!a&&!t.every(o=>r.includes(o)||(" "+s.x).includes(" "+o))?[]:[{...s,n:a?r.startsWith(" "+t[0])?0:r.includes(" "+t[0])?1:2:5,fort:a&&r.includes(" "+t[0])}]}).sort((s,r)=>s.n-r.n||s.t.length-r.t.length).filter(s=>!i.has(s.t)&&i.add(s.t))}var Eo=()=>`<button type="button" class="cherO" data-cho="1">${we("loupe")}<span>Chercher un cours, un calcul, une maladie</span></button>`,P_=()=>({page:Th,liste:_i});var Mf={x:[0,1,2],y:[1,0,2],z:[2,0,1]},Co={x:[-.36,.36],y:[-.15,.155],z:[.002,1.72]},I_={fas:{trait:[226,220,200],fil:1.1},mus:{fond:1,trait:[104,34,30],fil:1},lig:{fond:[214,219,212],trait:[150,158,150],fil:.8},vis:{fond:1,trait:[96,50,44],fil:1},coe:{fond:[160,58,52],trait:[84,24,22],fil:1},enc:{fond:1,trait:[150,116,104],fil:.7},os:{fond:[226,203,164],trait:[250,244,226],fil:3.2,bord:[128,104,72]},vei:{fond:[70,104,172],trait:[28,46,92],fil:.9},art:{fond:[206,48,40],trait:[104,14,12],fil:.9},ner:{fond:[240,200,70],trait:[130,96,16],fil:.9},lym:{fond:[120,164,92],trait:[60,90,44],fil:.7}},Ih=["fas","mus","vis","coe","enc","lig","os","vei","art","ner","lym"],To=n=>`rgb(${n[0]|0},${n[1]|0},${n[2]|0})`;function Ao(n,e,t,i,s){let[r,a,o]=Mf[i],c=n.paquets[e];if(!c)return[];let[l,u]=n.positions(e),h=n.base.lo,d=n.base.sc,p=(s-h[r])/d+.137,g=c.J,b=new Map,m=[],f=(v,I)=>{let A=v*u,x=I*u;if(l[A]>l[x]||l[A]===l[x]&&(l[A+1]>l[x+1]||l[A+1]===l[x+1]&&l[A+2]>l[x+2])){let _=A;A=x,x=_}let C=(p-l[A+r])/(l[x+r]-l[A+r]);return[l[A+a]+(l[x+a]-l[A+a])*C,l[A+o]+(l[x+o]-l[A+o])*C]},w=v=>Math.round(v[0]*4)*1048576+Math.round(v[1]*4);for(let[v,I]of t)for(let A=v;A<v+I;A+=3){let x=g[A],C=g[A+1],_=g[A+2],y=l[x*u+r]>p,T=l[C*u+r]>p,k=l[_*u+r]>p;if(y===T&&T===k)continue;let L,B;y!==T&&T!==k?(L=f(x,C),B=f(C,_),T&&([L,B]=[B,L])):T!==k?(L=f(C,_),B=f(_,x),k&&([L,B]=[B,L])):(L=f(_,x),B=f(x,C),y&&([L,B]=[B,L]));let G=w(L),H=w(B);if(G===H)continue;let Q=b.get(G);Q?Q.push([B,H]):b.set(G,[[B,H]])}for(;b.size;){let[v,I]=b.entries().next().value,A=[],x=v,C=I;for(;C;){let[k,L]=C.pop();if(C.length||b.delete(x),A.push(k),x=L,x===v)break;C=b.get(x)}if(A.length<3)continue;let _=A[0],y=A[A.length-1],T=x!==v;m.push({p:A.map(k=>[k[0]*d+h[a],k[1]*d+h[o]]),ouvert:T,ecart:T?Math.hypot(_[0]-y[0],_[1]-y[1])*d:0})}let S=m.filter(v=>v.ouvert&&v.ecart>.0015);for(let v=0;v<200&&S.length;v++){let I=S.pop(),A=null,x=.004,C=I.p[I.p.length-1];for(let _ of S){let y=Math.hypot(_.p[0][0]-C[0],_.p[0][1]-C[1]);y<x&&(x=y,A=_)}if(A){A.p=I.p.concat(A.p),I.p=[];let _=A.p[A.p.length-1];A.ecart=Math.hypot(_[0]-A.p[0][0],_[1]-A.p[0][1])}}return m.filter(v=>v.p.length>2).map(v=>({p:v.p,ferme:!v.ouvert||v.ecart<.012||v.ecart<.25*Sf(v.p)}))}var Sf=n=>{let e=0;for(let t=1;t<n.length;t++)e+=Math.hypot(n[t][0]-n[t-1][0],n[t][1]-n[t-1][1]);return e},Ph=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return e/2};function Ro(n,e,t,i,s,{L:r=1024,filtre:a=()=>!0,fond:o=null,ancres:c=!1,syst:l=Ih}={}){let[u,h,d,p]=s,g=r/(h-u),b=Math.round(r),m=Math.round((p-d)*g);(e.width!==b||e.height!==m)&&(e.width=b,e.height=m);let f=e.getContext("2d",{willReadFrequently:!1});f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,b,m),o&&(f.fillStyle=o,f.fillRect(0,0,b,m));let w=T=>(T-u)*g,S=T=>(p-T)*g,v=n.S,I=Mf[t][0],A=Math.max(.7,Math.min(2.4,g/1900))*(r/1024),x=[],C=(T,k)=>{let L=new Path2D;for(let B of T)k&&!B.ferme||(B.p.forEach((G,H)=>H?L.lineTo(w(G[0]),S(G[1])):L.moveTo(w(G[0]),S(G[1]))),B.ferme&&L.closePath());return L};f.lineJoin="round";let _=n.paquets.peau,y=null;if(_){let T=_.plages.filter(([L])=>v[L].sx===n.sexe).map(([,L,B])=>[L,B]),k=Ao(n,"peau",T,t,i).filter(L=>Sf(L.p)>.015);k.length&&(y=C(k),f.fillStyle="rgb(240,216,150)",f.fill(y,"nonzero"),f.save(),f.clip(y,"nonzero"),f.strokeStyle="rgb(214,160,132)",f.lineWidth=5.5*A,f.stroke(y),f.restore(),f.strokeStyle="rgb(120,74,58)",f.lineWidth=1.1*A,f.stroke(y))}for(let T of l){let k=n.paquets[T],L=I_[T];if(!k)continue;let B=[];for(let[G,H,Q]of k.plages){let W=v[G];if(W.sx&&W.sx!==n.sexe||W.nul||!a(W,G))continue;let z=n.centre(G),K=n.rayon(G);if(Math.abs(z[I]-i)>K+.003)continue;let de=Ao(n,T,[[H,Q]],t,i);if(!de.length)continue;let ne=0;for(let ce of de)ce.ferme&&(ne+=Ph(ce.p));B.push({i:G,l:de,A:Math.abs(ne)})}B.sort((G,H)=>H.A-G.A);for(let G of B){let H=C(G.l),Q=C(G.l,!0),W=L.fond===1?n.coul[G.i]:L.fond;if(W&&(f.fillStyle=To(T==="mus"?W.map((z,K)=>z*[1.02,.98,.98][K]):W),f.fill(Q,"nonzero")),L.bord?(f.save(),f.clip(Q,"nonzero"),f.strokeStyle=To(L.trait),f.lineWidth=L.fil*2*A,f.stroke(H),f.restore(),f.strokeStyle=To(L.bord),f.lineWidth=.9*A,f.stroke(H)):(f.strokeStyle=To(L.trait),f.lineWidth=L.fil*A,f.stroke(H)),c&&W){let z=G.l.filter(K=>K.ferme).sort((K,de)=>Math.abs(Ph(de.p))-Math.abs(Ph(K.p)))[0];if(z){let K=L_(z.p);K&&x.push({i:G.i,sys:T,A:G.A,u:K[0],v:K[1],x:w(K[0])/b,y:S(K[1])/m,q:Q})}}}}return{pts:x,W:b,H:m,vide:!y}}function L_(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let u of n)e=Math.min(e,u[0]),t=Math.max(t,u[0]),i=Math.min(i,u[1]),s=Math.max(s,u[1]);let r=null,a=-1,o=9,c=Math.max(1,n.length/60|0),l=(u,h)=>{let d=!1;for(let p=0,g=n.length-1;p<n.length;g=p++)n[p][1]>h!=n[g][1]>h&&u<(n[g][0]-n[p][0])*(h-n[p][1])/(n[g][1]-n[p][1])+n[p][0]&&(d=!d);return d};for(let u=1;u<o;u++)for(let h=1;h<o;h++){let d=e+(t-e)*u/o,p=i+(s-i)*h/o;if(!l(d,p))continue;let g=1e9;for(let b=0;b<n.length;b+=c)g=Math.min(g,(n[b][0]-d)**2+(n[b][1]-p)**2);g>a&&(a=g,r=[d,p])}return r}var wf=(n,e,t,i)=>{let s=n.getContext("2d");for(let r=e.length-1;r>=0;r--)if(s.isPointInPath(e[r].q,t,i,"nonzero"))return e[r];return null};var pr=!1,Yr=["epaule","bras","avantbras","main","cuisse","jambe","pied"],D_=[["epaule","\xC9paule"],["bras","Bras"],["avantbras","Avant-bras"],["main","Main"],["cuisse","Cuisse"],["jambe","Jambe"],["pied","Pied"]],Pf={epaule:[["Acromion",.86],["T\xEAte hum\xE9rale",.68],["Col chirurgical",.5],["Aisselle",.3]],bras:[["Tiers sup\xE9rieur",.72],["Mi-bras",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du coude",.12]],avantbras:[["Sous le coude",.88],["Tiers sup\xE9rieur",.7],["Mi-avant-bras",.5],["Tiers inf\xE9rieur",.3],["Poignet",.08]],main:[["Carpe",.86],["Base des m\xE9tacarpiens",.72],["M\xE9tacarpiens",.58],["T\xEAtes m\xE9tacarpiennes",.44],["Phalanges proximales",.3],["Doigts",.14]],cuisse:[["Petit trochanter",.88],["Tiers sup\xE9rieur",.72],["Mi-cuisse",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du genou",.1]],jambe:[["Tub\xE9rosit\xE9 tibiale",.88],["Tiers sup\xE9rieur",.72],["Mi-jambe",.5],["Tiers inf\xE9rieur",.3],["Au-dessus des mall\xE9oles",.1]],pied:[["Mall\xE9oles",.9],["Talus",.72],["Calcan\xE9us",.5],["Mi-pied",.3]]},U_={y:[["Avant",-.55],["Milieu",0],["Arri\xE8re",.55]],x:[["Dedans",-.45],["Milieu",0],["Dehors",.45]]},Uh=[["mus","Muscles",["mus","os","lig"]],["musP","Muscles profonds",["mus","os","lig"]],["os","Os",["os"]],["lig","Ligaments",["os","lig"]],["ins","Insertions",["os","ins"]],["ner","Nerfs",["os","ner"]],["vas","Vaisseaux",["os","art","vei","coe"]],["vis","Organes",["os","vis","coe"]],["pp","Plancher pelvien",["mus","os","lig"]]],N_=new Set(["Pubococcygeus muscle","Pubo-analis muscle","Iliococcygeus muscle","Coccygeus muscle","External anal sphincter","Obturator internus","Piriformis muscle","Sacrospinous ligament","Sacrotuberous ligament","Tendinous arch of levator ani","Obturator membrane","Pubic symphysis","Sacrococcygeal symphysis"]),If={av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]]},F_=(n,e)=>e==="pp"?[["ha","Dessus"],["ba","Dessous"],["la","Profil"],["ar","Arri\xE8re"]]:n==="main"?[["av","Palmaire"],["ar","Dorsale"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:n==="pied"?[["ha","Dorsale"],["ba","Plantaire"],["la","Lat\xE9rale"],["me","M\xE9diale"],["ar","Arri\xE8re"]]:Yr.includes(n)?[["av","Avant"],["ar","Arri\xE8re"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:[["av","Avant"],["ar","Arri\xE8re"],["la","Profil"]],Ze={z:4,su:"mus",v:"av",muet:!1},fr=null,Le=null,Wt=null,Kr=()=>en[Ze.z][1][0];async function fs(){Wt="accueil",pr=!1,await uo,fr||=await xn("tableaux.json"),P.region&&(Ze.z=P.region);let n=Kr(),e=fr.filter(i=>i.z.includes(n)),t=fr.filter(i=>i.z.includes("tout"));Mt("grand",`<div class="tete"><div><h2>Planches et tableaux</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les planches">${we("x")}</button></div><div class="corps">
   <div class="puces">${en.slice(1).map((i,s)=>`<button data-z="${s+1}" class="${Ze.z===s+1?"on":""}">${i[0]}</button>`).join("")}</div>
   ${hh()}<h3>Planches par r\xE9gion</h3><div class="puces">${O_(n).map(([i,s])=>`<button class="plein" data-su="${i}">${s}</button>`).join("")}</div>
   <h3>Coupes</h3><div class="puces"><button class="plein" data-cp="z">Coupe axiale</button><button class="plein" data-cp="y">Coupe frontale</button><button class="plein" data-cp="x">Coupe sagittale</button></div>
   <h3>Coupes des membres</h3><div class="puces">${D_.map(([i,s])=>`<button class="plein" data-cpm="${i}">${s}</button>`).join("")}</div>
   <h3>Tableaux : ${en[Ze.z][0].toLowerCase()}</h3><div class="modes"><button class="mode" data-tm="mus"><div><b>Muscles</b><small>Origine, terminaison, innervation, action</small></div>${we("suiv")}</button>${e.map(i=>Ef(i)).join("")}</div>
   <h3>Tableaux g\xE9n\xE9raux</h3><div class="modes"><button class="mode" data-tm="ner"><div><b>Nerfs p\xE9riph\xE9riques</b><small>Racines, territoires, atteintes</small></div>${we("suiv")}</button>${t.map(i=>Ef(i)).join("")}</div></div>`,.86)}var Ef=n=>`<button class="mode" data-tb="${n.id}"><div><b>${ae(n.t)}</b><small>${ae(n.h.slice(1).join(", "))}</small></div>${we("suiv")}</button>`,O_=n=>Uh.filter(([e])=>(e!=="vis"||["tronc","bassin","cou","tete"].includes(n))&&(e!=="pp"||n==="bassin")),Qr=n=>1<<Oi[n];function gs(n,e){if(Ze.su==="pp"&&Wt==="planche")return{c:[0,.025,ee.sexe==="f"?.855:.865],dl:e==="la"?.1:.095,dh:e==="ha"||e==="ba"?.085:.075};let t=Qr(n),i=Yr.includes(n),s=[9,9,9],r=[-9,-9,-9],a=X.filter(h=>h.s==="os"&&h.r===t&&(!i||h.d!=="l"));a.length<2&&(a=X.filter(h=>h.s==="os"&&h.r&t&&(!i||h.d!=="l")));for(let h of a){let d=ee.centre(h.i),p=ee.rayon(h.i),g=[0,1,2].map(b=>a.length<4&&b<2?.055:p*.62);a.length<4&&(g[2]=p*.98);for(let b=0;b<3;b++)s[b]=Math.min(s[b],d[b]-g[b]),r[b]=Math.max(r[b],d[b]+g[b])}let o=s.map((h,d)=>(h+r[d])/2),c=s.map((h,d)=>(r[d]-h)/2),l=e==="la"||e==="me"?c[1]:c[0],u=e==="ha"||e==="ba"?c[1]:c[2];return{c:o,dl:l*1.12+.012,dh:u*1.06+.008}}function k_(n,e){let t=Qr(n),i=Yr.includes(n),s=new Uint8Array(X.length),r=Uh.find(a=>a[0]===e)[2];return X.forEach((a,o)=>{if(e==="pp"){(a.s==="os"&&/Hip bone|Sacrum|Coccyx|Vertebra L5/.test(a.k)||N_.has(a.k))&&!a.nul&&!(a.sx&&a.sx!==ee.sexe)&&(s[o]=2);return}!r.includes(a.s)||!(a.r&t)||a.sx&&a.sx!==ee.sexe||a.nul||i&&a.d==="l"||e==="musP"&&a.s==="mus"&&a.sup||(s[o]=2)}),s}async function Jr(){Wt="planche";let n=Kr(),e=F_(n,Ze.su);e.some(d=>d[0]===Ze.v)||(Ze.v=e[0][0]);let t=Uh.find(d=>d[0]===Ze.su);if(Mt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${we("retour")}</button><div><h2>${en[Ze.z][0]} : ${t[1].toLowerCase()}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${we("x")}</button></div>
   <div class="rang"><div class="seg">${e.map(([d,p])=>`<button data-v="${d}" class="${Ze.v===d?"on":""}">${p}</button>`).join("")}</div></div>
   <div class="corps deux"><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muet">${Ze.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn" data-p="tt">Tableau</button><button class="btn pr" data-p="3d">Voir en 3D</button></div>`,.9),await zt(t[2]),await new Promise(d=>setTimeout(d,30)),Wt!=="planche")return;let i=gs(n,Ze.v),s=innerWidth<700?900:1200,r=Math.round(s*Math.min(1.45,Math.max(.8,i.dh/i.dl))),a;ee.pause=!0;try{a=ee.planche({etat:k_(n,Ze.su),dir:If[Ze.v][1],centre:i.c,demiL:i.dl,demiH:i.dh,w:s,h:r})}finally{ee.pause=!1}let o=document.createElement("canvas");o.width=s,o.height=r,o.getContext("2d").putImageData(a.im,0,0);let c={pp:["mus","lig"],mus:["mus"],musP:["mus"],os:["os"],lig:["lig"],ins:["ins"],ner:["ner"],vas:["art","vei","coe"],vis:["vis","coe"]}[Ze.su],l={ner:4e-5,vas:4e-5,ins:2e-4,lig:2e-4}[Ze.su]||5e-4,u=a.pts.filter(d=>c.includes(X[d.i].s)&&d.a>l&&d.x>.02&&d.x<.98&&d.y>.02&&d.y<.98&&(Ze.su!=="ins"||X[d.i].mu.length)),h=new Set;u=u.sort((d,p)=>Tf(p)-Tf(d)).filter(d=>{let p=Df(d.i);return h.has(p)?!1:(h.add(p),!0)}).slice(0,24),Uf(o,u,s,r)}var xi=(n="muscle")=>{Wt=n,pr=n==="neuro"},Lf=[["neuro","neuro","Neuro","Cerveau, voies nerveuses, maladies et examen",()=>cr()],...Ah];function Lo(){Wt="outils",pr=!1,Mt("grand",`<div class="tete"><div><h2>Outils</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les outils">${we("x")}</button></div><div class="corps">${Eo()}<div class="modes">${Lf.map(([n,e,t,i])=>`<button class="mode outil" data-outil="${n}"><span class="pic">${we(e)}</span><div><b>${t}</b><small>${i}</small></div>${we("suiv")}</button>`).join("")}</div></div>`,.86)}var xh=async n=>{fr||=await xn("tableaux.json");let e=fr.find(t=>t.id===n);e&&(Io(e.t,e.h,e.l,e.n),pr=!0)},Tf=n=>Math.sqrt(n.a)*(Qn.get(X[n.i].k+"|"+X[n.i].s)?1.7:1),Df=n=>{let e=X[n];return e.s==="ins"?`${X[e.mu[0]].f}${e.mu.length>1&&Qn.get(X[e.mu[0]].k+"|mus"),""} (${e.ty==="o"?"origine":"terminaison"})`:e.f};function nr(n,e,t,i){let s=n.map(r=>({...r,X:(r.px??r.x)*e,Y:(r.py??r.y)*t,bx:r.x*e,by:r.y*t}));for(let r=0;r<160;r++){let a=!1;for(let o=0;o<s.length;o++){for(let c=o+1;c<s.length;c++){let l=s[c].X-s[o].X,u=s[c].Y-s[o].Y,h=Math.hypot(l,u);if(h<.5&&(l=1,u=.3,h=1.044),h<i*2.25){let d=(i*2.25-h)/h/2;s[o].X-=l*d,s[o].Y-=u*d,s[c].X+=l*d,s[c].Y+=u*d,a=!0}}s[o].X=Math.max(i+2,Math.min(e-i-2,s[o].X)),s[o].Y=Math.max(i+2,Math.min(t-i-2,s[o].Y))}if(!a)break}return s.sort((r,a)=>Math.round(r.Y/(i*3))-Math.round(a.Y/(i*3))||r.X-a.X)}function z_(n,e,t,i){let s=n.map(o=>({...o,bx:o.x*e,by:o.y*t})).sort((o,c)=>o.bx-c.bx),r=Math.ceil(s.length/2),a=(o,c)=>{o.sort((u,h)=>u.by-h.by);let l=Math.min(i*2.5,(t-i*2.4)/Math.max(1,o.length-1));o.forEach((u,h)=>{u.X=c,u.Y=Math.max(u.by,h?o[h-1].Y+l:i*1.2)});for(let u=o.length-1;u>=0;u--)o[u].Y=Math.min(o[u].Y,u===o.length-1?t-i*1.2:o[u+1].Y-l);return o};return[...a(s.slice(0,r),i*1.5),...a(s.slice(r),e-i*1.5)]}var ir=7.6,sr=n=>`style="transform-origin:${n.X.toFixed(1)}px ${n.Y.toFixed(1)}px"`;function Uf(n,e,t,i,s){let r=$("#toile").clientWidth||360,a=ir*t/Math.min(r,640),o=s?z_(e,t,i,a):nr(e,t,i,a),c=$("#toile");c.innerHTML="";let l=document.createElement("div");l.className="zoomable",l.append(n),l.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}" style="stroke-width:0">${o.map((h,d)=>`<g data-n="${d}">${Math.hypot(h.X-h.bx,h.Y-h.by)>a*.8?`<path d="M${h.X} ${h.Y}L${h.bx} ${h.by}" stroke="#17262b" stroke-width="${a*.13}"/><circle cx="${h.bx}" cy="${h.by}" r="${a*.24}" fill="#17262b" stroke="#fff" stroke-width="${a*.08}"/>`:""}<g class="pin" ${sr(h)}><circle class="tch" cx="${h.X}" cy="${h.Y}" r="${a*1.6}"/><circle class="pn" cx="${h.X}" cy="${h.Y}" r="${a}" stroke-width="${a*.14}"/><text x="${h.X}" y="${h.Y}" font-size="${a*1.15}" dy=".36em">${d+1}</text></g></g>`).join("")}</svg>`),c.append(l),rr(c,l),$("#leg").innerHTML=`<ol class="legende ${Ze.muet?"muette":""}">${o.map((h,d)=>`<li><button data-n="${d}" data-i="${h.i}"><b>${d+1}</b><span>${ae(Df(h.i))}</span></button></li>`).join("")}</ol>${e.length?"":'<p class="gd">Aucune structure visible pour ce choix. Change de vue ou de sujet.</p>'}`;let u=h=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(p=>p.classList.remove("on")),$(`#toile g[data-n="${h}"]`)?.classList.add("on");let d=$(`#leg button[data-n="${h}"]`);d?.classList.add("on","vu"),d?.scrollIntoView({block:"nearest"})};$("#leg").onclick=h=>{let d=h.target.closest("button[data-n]");d&&u(d.dataset.n)},l.querySelector("svg").onclick=h=>{let d=h.target.closest("g[data-n]");d?u(d.dataset.n):s?.(h,l)}}var Lh=5;function rr(n,e){n._fin?.abort();let t=n._fin=new AbortController,i={signal:t.signal},s={signal:t.signal,passive:!1},r=1,a=0,o=0,c=null,l=0,u=null,h=0,d=document.createElement("button");d.className="reduire",d.type="button",d.textContent="Revenir",d.hidden=!0,n.querySelector(".reduire")?.remove(),n.append(d);let p=()=>{l=0,r=Math.max(1,Math.min(Lh,r));let x=n.clientWidth,C=e.offsetHeight;a=Math.min(0,Math.max(x-x*r,a)),o=Math.min(0,Math.max(C-C*r,o)),e.style.transform=r>1.001?`translate3d(${a.toFixed(1)}px,${o.toFixed(1)}px,0) scale(${r.toFixed(4)})`:""},g=()=>{l||=requestAnimationFrame(p)},b=()=>{c=null,l&&(cancelAnimationFrame(l),p()),r<1.03&&(r=1,a=o=0,p()),e.classList.remove("geste"),e.style.setProperty("--iz",(r**-.75).toFixed(3)),n.style.touchAction=r>1?"none":"pan-y",d.hidden=r===1},m=x=>{let C=n.getBoundingClientRect();return[x.clientX-C.left,x.clientY-C.top]},f=(x,C,_)=>{_=Math.max(1,Math.min(Lh,_)),a=x-(x-a)*_/r,o=C-(C-o)*_/r,r=_,g()},w=x=>{if(e.classList.add("geste"),x.length>1){let[C,_]=x;c={n:2,d:Math.max(20,Math.hypot(C[0]-_[0],C[1]-_[1])),k:r,u:((C[0]+_[0])/2-a)/r,v:((C[1]+_[1])/2-o)/r}}else c={n:1,x:a-x[0][0],y:o-x[0][1]}},S=x=>{if(x.length>1){if(c?.n!==2)return w(x);let[C,_]=x;r=Math.max(1,Math.min(Lh,c.k*Math.hypot(C[0]-_[0],C[1]-_[1])/c.d)),a=(C[0]+_[0])/2-c.u*r,o=(C[1]+_[1])/2-c.v*r}else{if(c?.n!==1)return w(x);a=c.x+x[0][0],o=c.y+x[0][1]}h=1,g()},v=x=>[...x.touches].slice(0,2).map(m);n.addEventListener("touchstart",x=>{let C=v(x);C.length===1&&(h=0),(C.length>1||r>1)&&(C.length>1&&x.cancelable&&x.preventDefault(),w(C))},s),n.addEventListener("touchmove",x=>{let C=v(x);if(C.length<2&&r===1){h=1;return}x.cancelable&&x.preventDefault(),S(C)},s);let I=x=>{if(x.touches.length){c&&w(v(x));return}let C=x.changedTouches[0],_=performance.now();if(c&&b(),!h&&C&&x.type==="touchend"){let y=m(C);u&&_-u.t<320&&Math.hypot(y[0]-u.q[0],y[1]-u.q[1])<30?(u=null,x.cancelable&&x.preventDefault(),r>1.05?r=1:f(...y,2.6),b()):u={t:_,q:y}}else u=null};n.addEventListener("touchend",I,s),n.addEventListener("touchcancel",I,s);let A;n.addEventListener("wheel",x=>{x.preventDefault(),f(...m(x),r*Math.exp(-x.deltaY*(x.ctrlKey?.01:.0016))),clearTimeout(A),A=setTimeout(b,140)},s),n.addEventListener("mousedown",x=>{h=0,r>1&&!x.target.closest(".reduire")&&(w([m(x)]),x.preventDefault())},i),addEventListener("mousemove",x=>{c&&x.buttons?S([m(x)]):c&&!x.buttons&&b()},i),addEventListener("mouseup",()=>{c&&b()},i),n.addEventListener("dblclick",x=>{x.target.closest(".reduire")||(r>1.05?r=1:f(...m(x),2.6),b())},i),n.addEventListener("click",x=>{x.target===d?(r=1,b()):h&&(x.stopPropagation(),x.preventDefault(),h=0)},{signal:t.signal,capture:!0})}var Nf={z:["Axiale","Vue de dessous, droite du sujet \xE0 gauche de l\u2019image"],y:["Frontale","Vue de face, droite du sujet \xE0 gauche de l\u2019image"],x:["Sagittale","Vue du c\xF4t\xE9 gauche, avant du sujet \xE0 gauche de l\u2019image"]},B_={z:[["Cerveau",.957],["Bouche",.893],["Cou",.845],["\xC9paules",.8],["C\u0153ur",.735],["Foie",.675],["Reins",.635],["Bassin",.56],["Hanches",.515],["Mi-cuisse",.4],["Genoux",.275],["Mi-jambe",.19],["Chevilles",.055]],y:[["Visage",.24],["C\u0153ur",.36],["Milieu",.52],["Rachis",.66],["Dos",.78]],x:[["Main droite",.06],["Bras droit",.17],["Jambe droite",.33],["M\xE9dian",.5],["Jambe gauche",.67]]},Dh,Po;async function Zr(n,e){if(Le||={axe:"z",k:{z:1.262,y:.01,x:0},muet:!1},n&&(Le.axe=n),e!=null){let t=gs(e,"av");Le.k={z:t.c[2],y:t.c[1],x:t.c[0]},["tete","cou","tronc","bassin"].includes(e)&&(Le.k.x=0),Le.z=e}else n==null&&(Le.z=null);Wt="coupe",Le.actif=!0,P.sel.length&&Ht([],{montrer:!1}),Mt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${we("retour")}</button><div><h2>Coupe</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la coupe">${we("x")}</button></div>
   <div class="rang"><div class="seg">${Object.entries(Nf).map(([t,i])=>`<button data-axe="${t}" class="${Le.axe===t?"on":""}">${i[0]}</button>`).join("")}</div></div>
   <div class="rang glisse"><button class="rond" data-pas="-1" aria-label="Coupe pr\xE9c\xE9dente">${we("moins")}</button><input type="range" id="kC" min="0" max="1" step=".001" aria-label="Position de la coupe"><button class="rond" data-pas="1" aria-label="Coupe suivante">${we("plus")}</button></div>
   <div class="rang" id="niv"></div><div class="corps deux"><div class="toile" id="toile"></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muetC">${Ze.muet?"Montrer les noms":"Cacher les noms"}</button></div>`,.7),P.force=t=>t.s==="peau"?null:0,Le.av||={...P.couches},Object.keys(P.couches).forEach(t=>P.couches[t]=t==="peau"?2:0),je(),await zt(["peau",...Ih.map(t=>t==="mus"?"musS":t)]).catch(()=>{}),Wt==="coupe"&&(je(),$("#kC").oninput=t=>{let[i,s]=Co[Le.axe];Le.k[Le.axe]=i+(s-i)*t.target.value,Vn(!0)},$("#kC").onchange=()=>Vn(!1),Ff())}function H_(n){let e=Le.z,t=gs(e,"av"),i={x:0,y:1,z:2}[n];if(n==="z")return Pf[e].map(([a,o])=>[a,t.c[2]-t.dh+2*t.dh*o]);let s=n==="y"?gs(e,"la").dl:t.dl,r=n==="x"&&t.c[0]<0?-1:1;return U_[n].map(([a,o])=>[a,t.c[i]+o*s*(n==="x"?-r:1)])}function Ff(){let n=Le.axe;document.querySelectorAll("[data-axe]").forEach(s=>s.classList.toggle("on",s.dataset.axe===n)),$("#niv").innerHTML=Le.z&&Pf[Le.z]?`<div class="puces defile">${H_(n).map(([s,r])=>`<button data-nivm="${r.toFixed(4)}">${s}</button>`).join("")}</div>`:`<div class="puces defile">${B_[n].map(([s,r])=>`<button data-niv="${r}">${s}</button>`).join("")}</div>`;let e={z:[0,.95,1],y:[.45,.2,1],x:[1,.15,.45]}[n];Vn(!1);let t=[0,0,.865],i=Le.z?gs(Le.z,"av"):null;ee.aller(ee.monde(i?i.c:t),i?Math.max(i.dh,i.dl)*1.5:.92,e,i?void 0:.45)}function V_(){let n=Le.axe,e={x:[-.37,.37],y:[-.19,.2],z:[-.01,1.73]},[t,i]={z:["x","y"],y:["x","z"],x:["y","z"]}[n];if(!Le.z)return[...e[t],...e[i]];if(n==="z"&&Yr.includes(Le.z)){let h=Le.k.z,d=Qr(Le.z),p=X.filter(b=>b.s==="os"&&b.r&d&&b.d!=="l"&&!b.nul&&!(b.sx&&b.sx!==ee.sexe)),g=p.filter(b=>Math.abs(ee.centre(b.i)[2]-h)<ee.rayon(b.i)*.9);if(g.length||(g=p.sort((b,m)=>Math.abs(ee.centre(b.i)[2]-h)-Math.abs(ee.centre(m.i)[2]-h)).slice(0,2)),g.length){let b=0,m=0;g.forEach(w=>{let S=ee.centre(w.i);b+=S[0],m+=S[1]}),b/=g.length,m/=g.length;let f={cuisse:.115,epaule:.13,pied:.1,jambe:.085,main:.075}[Le.z]||.08;return[b-f,b+f,m-f,m+f]}}let s=gs(Le.z,"av"),r={x:s.dl,y:gs(Le.z,"la").dl,z:s.dh},a={x:0,y:1,z:2},o=.03,c=h=>{let d=r[h]+o;return h!=="z"&&Yr.includes(Le.z)&&(d=Math.max(d,Le.z==="cuisse"?.1:.075)),[s.c[a[h]]-d,s.c[a[h]]+d]},l=c(t),u=c(i);return[...l,...u]}function Af(){let n=Le.axe,e=V_();if(!Le.z){let c=ee.paquets.peau,l=c?Ao(ee,"peau",c.plages.filter(([u])=>X[u].sx===ee.sexe).map(([,u,h])=>[u,h]),n,Le.k[n]).flatMap(u=>u.p):[];if(l.length>8){let[u,h,d,p]=[9,-9,9,-9];for(let[b,m]of l)u=Math.min(u,b),h=Math.max(h,b),d=Math.min(d,m),p=Math.max(p,m);let g=.006;e=[u-g,h+g,d-g,p+g]}}let t=e[1]-e[0],i=e[3]-e[2],s=Math.max(t/.76,i/1.9),r=Math.max(i*1.03,s*.6),a=(e[0]+e[1])/2,o=(e[2]+e[3])/2;return{D:e,F:[a-s/2,a+s/2,o-r/2,o+r/2]}}function Vn(n){if(!Le?.actif)return;let e=Le.axe,t=Le.k[e],[i,s]=Co[e];$("#kC").value=(t-i)/(s-i),ee.coupe(e,t),Dh||=document.createElement("canvas");let r={z:[-.37,.37,-.19,.2],y:[-.37,.37,0,1.73],x:[-.19,.2,0,1.73]}[e],a=()=>{if(n?ee.plan&&(ee.plan.visible=!1):(Ro(ee,Dh,e,t,r,{L:e==="z"?1400:e==="y"?900:480}),ee.poserCoupe(Dh,e,t,r)),n){let v=$("#toile");v.querySelector("canvas.viv")||(v.innerHTML='<div class="zoomable"><canvas class="viv"></canvas></div>');let{D:I,F:A}=Af(),x=v.querySelector("canvas"),C=Ro(ee,x,e,t,A,{L:520,fond:"#fff"});Cf(x.getContext("2d"),I,A,C.W,C.H),G_(v.querySelector("canvas"),e)}};if(n){Vn.p||(Vn.p=!0,requestAnimationFrame(()=>{Vn.p=!1,a()})),clearTimeout(Po),Po=setTimeout(()=>Vn(!1),260);return}clearTimeout(Po),a();let{D:o,F:c}=Af(),l=document.createElement("canvas"),u=Math.min(2e3,Math.round(1600*Math.max(1,(c[1]-c[0])/(c[3]-c[2])))),h=Ro(ee,l,e,t,c,{L:e==="z"||Le.z?u:e==="y"?1200:640,fond:"#fff",ancres:!0});Cf(l.getContext("2d"),o,c,h.W,h.H);let d=v=>v.u>o[0]&&v.u<o[1]&&v.v>o[2]&&v.v<o[3],p=document.createElement("canvas");p.width=h.W,p.height=h.H;let g=p.getContext("2d"),b=e==="z";b&&(g.translate(0,h.H),g.scale(1,-1)),g.drawImage(l,0,0);let m=(o[1]-o[0])*(o[3]-o[2])*1.3,f=new Set,w={os:2.2,mus:1.6,vis:1.6,coe:1.4,enc:.9,art:3,vei:2.2,ner:3.4,lig:.8},S=h.pts.filter(v=>w[v.sys]&&X[v.i].f&&d(v)).map(v=>({...v,y:b?1-v.y:v.y,a:v.A/m,w:Math.sqrt(v.A/m)*w[v.sys]*(Qn.get(X[v.i].k+"|"+X[v.i].s)?1.6:1)})).sort((v,I)=>I.w-v.w).filter(v=>{let I=X[v.i].f+(Le.z,"");return f.has(I)?!1:(f.add(I),v.w>.012)}).slice(0,26);Uf(p,S,h.W,h.H,(v,I)=>{let A=I.getBoundingClientRect(),x=(v.clientX-A.left)/A.width*h.W,C=(v.clientY-A.top)/A.height*h.H,_=wf(l,h.pts,x,b?h.H-C:C);_&&Pt(X[_.i].f+(X[_.i].d?X[_.i].d==="r"?" (droit)":" (gauche)":""))}),$("#leg").insertAdjacentHTML("afterbegin",`<p class="gd petit">${Nf[e][1]}. Touche une partie pour son nom, \xE9carte deux doigts pour agrandir.</p>`)}var Cf=(n,e,t,i,s)=>{let r=i/(t[1]-t[0]),a=(e[0]-t[0])*r,o=(t[3]-e[3])*r,c=(e[1]-e[0])*r,l=(e[3]-e[2])*r;n.fillStyle="#fff",n.fillRect(0,0,a,s),n.fillRect(a+c,0,i,s),n.fillRect(0,0,i,o),n.fillRect(0,o+l,i,s)},G_=(n,e)=>{n.style.transform=e==="z"?"scaleY(-1)":""};function Bi(){Le?.actif&&(Le.actif=!1,Wt=null,clearTimeout(Po),ee.coupe(null),P.force=null,Le.av&&(P.couches=Le.av,Le.av=null),je())}function Nh(){Wt==="coupe"?(P.force=n=>n.s==="peau"?null:0,Vn(!1)):Wt==="planche"?Jr():Wt==="muscle"?ds():Wt==="neuro"&&or()}function Io(n,e,t,i,s){Wt="tableau",Mt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${we("retour")}</button><div><h2>${ae(n)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${we("x")}</button></div><p class="gd petit" style="padding:0 18px 8px">${i?ae(i)+" ":""}Touche un titre de colonne pour la cacher, puis chaque case pour v\xE9rifier.</p>
   <div class="corps tab"><table><thead><tr>${e.map((r,a)=>`<th scope="col">${a?`<button data-col="${a}">${ae(r)}${we("oeil")}</button>`:ae(r)}</th>`).join("")}</tr></thead><tbody>${t.map(r=>`<tr>${r.map((a,o)=>o?`<td data-c="${o}"><span>${Et(a)}</span></td>`:`<th scope="row">${ae(a)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`,.9)}function Rf(n){if(n==="ner")return Io("Nerfs p\xE9riph\xE9riques",["Nerf","Racines","Moteur","Sensitif","Atteinte"],Bn.filter(i=>i.s==="ner").map(i=>[i.t,i.r,i.mo,i.se,i.c]));let e=Qr(Kr()),t=Bn.filter(i=>i.s==="mus"&&X.some(s=>s.s==="mus"&&s.r&e&&i.k.includes(s.k)));Io(`Muscles : ${en[Ze.z][0].toLowerCase()}`,["Muscle","Origine","Terminaison","Innervation","Action"],t.map(i=>[i.t,i.o,i.i,i.n,i.a]),`${t.length} muscles.`)}$("#grand").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset,i=n.target.closest("td");if(i?.classList.contains("masque"))return i.classList.toggle("montre");if(e&&!Rh(e,t)){if(t.outil)return Lf.find(s=>s[0]===t.outil)[4]();if(t.p==="outils")return Lo();if(Wt==="neuro"||pr&&!t.col){if(jr(e,t))return;if(t.p==="retour")return cr()}if(!((Wt==="muscle"||"pm"in t)&&fh(e,t))){if(t.z)return Ze.z=+t.z,fs();if(t.su)return Ze.su=t.su,Jr();if(t.v)return Ze.v=t.v,Jr();if(t.cp)return Zr(t.cp,Kr());if(t.tm)return Rf(t.tm);if(t.tb){let s=fr.find(r=>r.id===t.tb);return Io(s.t,s.h,s.l,s.n)}if(t.axe)return Le.axe=t.axe,Ff();if(t.niv){let[s,r]=Co[Le.axe];return Le.z=null,Le.k[Le.axe]=Le.axe==="z"?t.niv*(ee.sexe==="f"?1.667:1.71):s+(r-s)*t.niv,Vn(!1)}if(t.nivm)return Le.k[Le.axe]=+t.nivm,Vn(!1);if(t.cpm){let s=en.findIndex(r=>r[1]?.[0]===t.cpm);return s>0&&(Ze.z=s),Zr("z",t.cpm)}if(t.pas)return Le.k[Le.axe]+=t.pas*.004,Vn(!1);if(t.col){let s=e.classList.toggle("cache");document.querySelectorAll(`#grand td[data-c="${t.col}"]`).forEach(r=>{r.classList.toggle("masque",s),r.classList.remove("montre")});return}switch(t.p){case"ferme":return Wt=null,pr=!1,Bi(),Tt("grand");case"retour":return Bi(),fs();case"tt":return Rf("mus");case"muet":case"muetC":Ze.muet=!Ze.muet,e.textContent=Ze.muet?"Montrer les noms":"Cacher les noms",$("#leg ol")?.classList.toggle("muette",Ze.muet),document.querySelectorAll("#leg .vu").forEach(s=>s.classList.remove("vu"));return;case"3d":{Tt("grand");let s=Kr(),r=Ze.su;return window.__KA.acte(),Object.keys(P.couches).forEach(o=>P.couches[o]=0),{pp:["musP","os","lig"],mus:["musS","musP","os","lig"],musP:["musP","os","lig"],os:["os"],lig:["os","lig"],ins:["os","ins"],ner:["os","ner"],vas:["os","art","vei","coe"],vis:["os","vis","coe"]}[r].forEach(o=>P.couches[o]=2),P.cote="",window.__KA.choisirRegion(Ze.z,!0,If[Ze.v][1]),zt(ea()).then(je)}}}}});function Fh(n,e){let t=X[n];if(!e&&dh(n))return;let i=en.findIndex((s,r)=>r&&t.r&Qr(s[1][0]));Ze.z=i>0?i:1,Ze.su=t.s==="mus"?t.sup?"mus":"musP":{os:"os",lig:"lig",ner:"ner",art:"vas",vei:"vas",coe:"vas",vis:"vis"}[t.s]||"mus",Jr()}var kf=matchMedia("(min-width:700px),(min-width:560px) and (max-height:480px)"),sa=()=>!kf.matches,zo=()=>innerWidth<1100,Hh=[["peau","Peau","#d6a488"],["fas","Fascias, gaines et bourses","#d9cdb6"],["musS","Muscles superficiels","#a9463b"],["musP","Muscles profonds","#8a352c"],["lig","Ligaments et disques","#b9c4ae"],["os","Os et cartilages","#d8c59c"],["ins","Zones d\u2019insertion","#1e5fb4"],["ner","Nerfs","#e3b437"],["art","Art\xE8res","#c42c26"],["vei","Veines","#4262a0"],["coe","C\u0153ur","#ac423a"],["vis","Organes","#c98a7c"],["enc","Enc\xE9phale et \u0153il","#d3a99a"],["lym","Syst\xE8me lymphatique","#709854"]],kh=[["Peau",["peau"],"#d6a488"],["Muscles",["musS","musP"],"#a9463b"],["Muscles profonds",["musP"],"#8a352c",1],["Os",["os"],"#d8c59c"],["Ligaments",["lig"],"#b9c4ae"],["Nerfs",["ner"],"#e3b437"],["Vaisseaux",["art","vei","coe"],"#c42c26"],["Organes",["vis","coe"],"#c98a7c"],["Insertions",["ins"],"#1e5fb4"]],en=[["Tout le corps",null],["T\xEAte",["tete"]],["Cou",["cou"]],["Thorax et dos",["tronc"]],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Bassin et hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]]],$_={r:"droit",l:"gauche","":""},P={couches:{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0},retire:new Set,passe:[],futur:[],toucheCache:!1,isole:null,sel:[],fantome:!1,region:0,vue:0,cote:"",force:null,jeu:null},ee,X,Bn,rn=new Map,Qn=new Map,Jn=new Map,Oi,zf=()=>({c:{...P.couches},r:[...P.retire],iso:P.isole,reg:P.region,cote:P.cote,f:P.fantome});function qt(){P.passe.push(zf()),P.passe.length>60&&P.passe.shift(),P.futur=[],Bf()}function Bf(){let[n,e]=document.querySelectorAll("#histo button");n.disabled=!P.passe.length,e.disabled=!P.futur.length,$("#histo").classList.toggle("vu",!!(P.passe.length||P.futur.length))}function Hf(n){let[e,t]=n<0?[P.passe,P.futur]:[P.futur,P.passe],i=e.pop();i&&(t.push(zf()),P.couches={...P.couches,...i.c},P.retire=new Set(i.r),P.isole=i.iso,P.region=i.reg,P.cote=i.cote,P.fantome=i.f,$("#regionT").textContent=en[P.region][0],Bf(),zt(ea()).then(je).catch(()=>{}),je(),An==="couches"&&yn("panneau")&&Oo(),P.sel.length&&(P.retire.has(P.sel[0])?Ht([]):Fo()))}var ea=()=>Object.keys(P.couches).filter(n=>P.couches[n]),W_=/^(Anterior|Posterior) segment of eyeball$|^(Anterior|Posterior) chamber of eyeball$/,Bo=n=>n.s==="mus"?n.sup?"musS":"musP":n.s,q_=n=>n.startsWith("mus")?"mus":n;async function zt(n){let e=[...new Set(n.map(q_))].filter(t=>!ee.paquets[t]);if(e.length)try{await Promise.all(e.map(t=>ee.charger(t)))}catch(t){throw Pt("Impossible de charger cette couche. V\xE9rifie la connexion puis r\xE9essaie."),t}}function je(){let n=new Set(P.sel),e=new Set(P.sel.flatMap(s=>Jn.get(s)||[])),t=en[P.region][1]?.reduce((s,r)=>s|1<<Oi[r],0),i=P.isole&&new Set(P.isole);for(let s=0;s<X.length;s++){let r=X[s],a=P.couches[Bo(r)];if(r.s==="ins"&&(e.has(s)?a=2:P.jeu&&(a=0)),P.retire.has(s)||r.nul||r.sx&&r.sx!==ee.sexe){ee.etat[s]=0;continue}if(t&&!(r.r&t)&&!n.has(s)&&!e.has(s)&&(a=0),P.cote&&r.d&&r.d!==P.cote&&(a=0),i?a=i.has(s)||e.has(s)?2:r.s==="os"&&a?1:0:P.fantome&&P.sel.length&&a===2&&!n.has(s)&&!e.has(s)&&(a=1),P.force){let o=P.force(r,s,a);o!=null&&(a=o)}a&&!i&&!n.has(s)&&W_.test(r.k)&&["Sclera","Cornea"].some(o=>!P.retire.has(rn.get(o+"|enc|"+r.d)))&&(a=0),n.has(s)&&!P.retire.has(s)&&!P.jeu&&(a=i&&P.insMode?1:2),ee.etat[s]=a}ee.appliquer(),Q_()}var Vf=[22,146,158,215];function Ht(n,{viser:e=!1,dir:t,montrer:i=!0}={}){P.sel=n,P.insMode=!1;let s=X[n[0]];ee.surligner(n.map(a=>[a,s?.s==="mus"?[16,142,156,215]:Vf]));let r=[...new Set(n.map(a=>X[a].s))];if(n.some(a=>Jn.has(a))&&r.push("ins"),n.length)for(let a of n)P.retire.delete(a);je(),vi(),i&&(n.length?Fo():Tt("info")),zt(r).then(()=>{je()}).catch(()=>{}),e&&n.length&&ee.viser(n,{dir:t,marge:1.5})}var Gf=[],$f={};function Wf(n){let e=X[P.sel[0]],t=e?.s==="mus"&&Qn.get(e.k+"|mus"),i=t&&$f[t.t]?.[n]||[];return e?.d==="l"?i.map(s=>[s[0],s[1]].map(r=>[-r[0],r[1],r[2]]).concat(rn.get(X[s[2]].k+"|"+X[s[2]].s+"|l")??s[2])):i}function vi(n){let e=n||[];if(!n){let t={};for(let s of P.sel)for(let r of Jn.get(s)||[]){let a=X[r].ty;(t[a]||=[]).push(r)}let i=ee.sexe==="f"?1:0;for(let s of["o","e"]){let r=s==="o"?"Origine":"Terminaison";if(t[s]){let a=t[s].sort((o,c)=>ee.rayon(c)-ee.rayon(o))[0];e.push([ee.centre(a),s,r])}else{let a=Wf(s);if(a.length&&e.push([a[a.length>>1][i],s,r]),P.insMode)for(let o of a)e.push([o[i],s+" pt3",""])}}}$("#etiq").innerHTML=e.map(t=>`<span class="${t[1]}">${ae(t[2])}</span>`).join(""),Gf=e.map((t,i)=>[t[0],$("#etiq").children[i]]),ee.sale()}function j_(){for(let[n,e]of Gf){let[t,i,s]=ee.ecran(n);e.style.opacity=s<1?1:0,e.style.transform=e.classList.contains("pt3")?`translate(${t-6}px,${i-6}px)`:`translate(${Math.max(4,Math.min(ee.L-96,t+8))}px,${i-26}px)`}}var Do={peu:186,mi:.46,plein:.86};function Mt(n,e,t="mi"){let i=$("#"+n);i.innerHTML='<div class="poignee"></div>'+e,i.classList.add("ouvre");for(let s of["info","panneau","grand"])s!==n&&(sa()||zo()||n==="grand"||s==="grand")&&$("#"+s).classList.remove("ouvre");n!=="grand"&&Bi(),i.style.setProperty("--h",typeof Do[t]=="number"&&Do[t]>1?Do[t]+"px":(Do[t]??t)*100+"dvh"),X_(i,n),Vh(),yi()}function Tt(n){$("#"+n).classList.remove("ouvre"),n==="grand"&&Bi(),Vh(),yi()}var yn=n=>$("#"+n).classList.contains("ouvre");function yi(){if(!ee)return;let n=document.body,e=yn("grand"),t=yn("panneau"),i=yn("info");if(sa()){let o=e?$("#grand"):i?$("#info"):t?$("#panneau"):null,c=o?Math.min(o.offsetHeight,ee.H*.62):0;ee.marges({l:0,r:0,t:56,b:c?56+c:112}),n.classList.toggle("feuilleO",!!o),n.classList.toggle("feuilleH",!!o&&o.offsetHeight>innerHeight*.62),n.style.removeProperty("--g"),n.style.removeProperty("--d");return}let s=$("#onglets").getBoundingClientRect().right+12,r=e?zo()?s:$("#grand").offsetWidth+s+12:t?$("#panneau").offsetWidth+s+12:s,a=i?$("#info").offsetWidth+24:12;n.classList.remove("feuilleO","feuilleH"),n.style.setProperty("--g",r+"px"),n.style.setProperty("--d",a+"px"),ee.marges({l:r,r:a+60,t:64,b:innerHeight<480?50:64})}kf.addEventListener("change",()=>{let n=["grand","info","panneau"].filter(yn);(sa()||zo())&&n.slice(1).forEach(e=>$("#"+e).classList.remove("ouvre")),yi()});addEventListener("resize",()=>{clearTimeout(yi.t),yi.t=setTimeout(()=>{zo()&&yn("info")&&$("#panneau").classList.remove("ouvre"),yi()},120)});function X_(n,e){let t=n.querySelector(".poignee"),i,s,r,a,o=0;t.onpointerdown=c=>{t.setPointerCapture(c.pointerId),i=c.clientY,s=n.offsetHeight,r=0,o=0,a=[c.timeStamp,c.clientY],n.classList.add("tire")},t.onpointermove=c=>{i!=null&&(r=i-c.clientY,c.timeStamp-a[0]>30&&(o=(c.clientY-a[1])/(c.timeStamp-a[0]),a=[c.timeStamp,c.clientY]),n.style.setProperty("--h",Math.max(80,s+r)+"px"))},t.onpointerup=t.onpointercancel=()=>{n.classList.remove("tire");let c=n.offsetHeight,l=innerHeight;i=null,Math.abs(r)<5?n.style.setProperty("--h",c<l*.6?"86dvh":"46dvh"):c<130||o>.7&&r<-30?e==="info"&&!P.jeu?Ht([]):P.jeu?n.style.setProperty("--h","186px"):Tt(e):n.style.setProperty("--h",c<l*.33?"186px":c<l*.66?"46dvh":"86dvh"),setTimeout(yi,230)}}var An=null;function Vh(){document.querySelectorAll("#onglets button").forEach(n=>n.classList.toggle("on",(yn("panneau")||yn("grand"))&&n.dataset.v===An))}function Pt(n,e){let t=$("#note");if(t.textContent=n,e){let i=document.createElement("button");i.textContent=e[0],i.onclick=()=>{t.classList.remove("vu"),e[1]()},t.append(i)}t.classList.add("vu"),clearTimeout(Pt.t),Pt.t=setTimeout(()=>t.classList.remove("vu"),e?4200:2600)}var lo=n=>n.s==="mus"?[["Origine",n.o,"o"],["Terminaison",n.i,"e"],["Innervation",n.n],["Action",n.a],["\xC0 savoir",n.c]]:n.s==="ner"?[["Racines",n.r],["Trajet",n.tj],["Territoire moteur",n.mo],["Territoire sensitif",n.se],["Clinique",n.c]]:[["Description",n.de],["Rep\xE8res palpables",n.rp],["Clinique",n.c]],oh=n=>`<dl class="f">${n.filter(e=>e[1]).map(([e,t,i])=>`<div><dt class="${i||""}">${e}</dt><dd>${Et(t)}</dd></div>`).join("")}</dl>`,Y_=n=>Hh.find(e=>e[0]===Bo(n))[1],qf=n=>n.d?` (${$_[n.d]})`:"";function jf(n){let e=Qn.get(X[n].k+"|"+X[n].s);if(!e)return[n];let t=e.k.map(i=>rn.get(i+"|"+e.s+"|"+X[n].d)).filter(i=>i!=null);return t.length?t:[n]}var K_=n=>n.match(/\(?([CTL]\d+)\)?$/)?.[1];function ta(n){let e=X[n],t=e?.s==="mus"&&Qn.get(e.k+"|mus"),i=o=>(o||[]).map(c=>rn.get(c+"|os|"+e.d)??rn.get(c+"|os|")).filter(c=>c!=null),s=P.sel.length<2&&t?.vp?.[e.k],r=o=>Wf(o).map(c=>c[2]).filter(c=>X[c].s==="os"),a=(o,c)=>[...new Set([...o,...r(c)])];return t?{o:a(i(s?s[0]:t.vo),"o"),e:a(i(s?s[1]:t.ve),"e")}:{o:[],e:[]}}function Xf(){let n=new Map(P.sel.map(e=>[e,Vf]));if(P.insMode&&P.sel.length){let e=ta(P.sel[0]);for(let t of e.o)n.set(t,[208,60,40,205]);for(let t of e.e)n.set(t,n.has(t)?[132,60,168,205]:[36,96,205,205])}ee.surligner([...n])}var mr=(n,e,t,i,s)=>`<button class="tuile${i?" on":""}" data-a="${n}"${i==null?"":` aria-pressed="${!!i}"`}${s?` aria-label="${s}"`:""}>${we(e)}<span>${t}</span></button>`;function Fo(n){let e=P.sel[0],t=X[e],i=Qn.get(t.k+"|"+t.s),s=i?jf(e):[e],r=P.sel.length>1,a=r?i.t:t.f,o="";i&&(o+=(!r&&s.length>1?`<p class="gd">Fait partie de l\u2019ensemble : ${ae(i.t)}.</p>`:"")+oh(lo(i)));let c=[...new Set(P.sel.flatMap(u=>Jn.get(u)||[]))];if(t.s==="mus"){let u={};for(let g of c){let b=X[g].ty+X[g].b;u[b]||=g}let h=Object.values(u).sort((g,b)=>(X[g].ty==="e")-(X[b].ty==="e"));h.length&&(o+=`<h3>Insertions sur le mod\xE8le</h3><div class="liens">${h.map(g=>`<button class="lien" data-ins="${g}"><i class="pt ${X[g].ty}"></i>${ae(X[X[g].b].f)}</button>`).join("")}</div>`);let d=ta(e),p=(g,b)=>g.map(m=>`<button class="lien niv" data-niv="${m}"><i class="pt ${b}"></i>${K_(X[m].k)||ae(X[m].f)}</button>`).join("");d.o.length+d.e.length&&(o+=`<h3>Niveaux sur le mod\xE8le</h3>${d.o.length?`<p class="gd">Origine</p><div class="liens">${p(d.o,"o")}</div>`:""}${d.e.length?`<p class="gd">Terminaison</p><div class="liens">${p(d.e,"e")}</div>`:""}`),t.nv!=null&&(o+=`<h3>Nerf sur le mod\xE8le</h3><div class="liens"><button class="lien" data-va="${t.nv}">${ae(X[t.nv].f)}</button></div>`)}if(t.s==="os"){let u={};X.forEach((d,p)=>{if(d.s==="ins"&&d.b===e&&!d.nul)for(let g of d.mu)u[d.ty+X[g].f]||=[d.ty,g]});let h=Object.values(u).sort((d,p)=>d[0]===p[0]?X[d[1]].f.localeCompare(X[p[1]].f,"fr"):d[0]==="o"?-1:1);h.length&&(o+=`<h3>Muscles qui s\u2019y attachent (${h.length})</h3><p class="gd">Rouge : origine. Bleu : terminaison.</p><div class="liens">${h.map(([d,p])=>`<button class="lien" data-va="${p}"><i class="pt ${d}"></i>${ae(X[p].f)}</button>`).join("")}</div>`)}if(t.s==="ner"){let u=X.flatMap((h,d)=>h.nv===e?[d]:[]);u.length&&(o+=`<h3>Muscles innerv\xE9s sur le mod\xE8le</h3><div class="liens">${u.map(h=>`<button class="lien" data-va="${h}">${ae(X[h].f)}</button>`).join("")}</div>`)}o||(o=`<dl class="f"><div><dt>Syst\xE8me</dt><dd>${ae(Y_(t))}</dd></div>${t.g&&t.g!==t.f?`<div><dt>Groupe</dt><dd>${ae(t.g)}</dd></div>`:""}</dl><p class="gd">Pas encore de fiche d\xE9taill\xE9e pour cette structure.</p>`);let l=!!P.isole;Mt("info",`<div class="tete"><div><h2>${ae(a)}${t.d?`<span class="gd" style="font-weight:400;font-size:15px">${qf(t)}</span>`:""}</h2><p class="la">${ae(r?t.l.replace(/^Caput \w+ |^Pars \w+ /,""):t.l)}</p></div><button class="rond" data-a="ferme" aria-label="Fermer la fiche">${we("x")}</button></div>
   <div class="tuiles">${mr("retire","oeilx","Cacher")}${mr("isole","isoler",l?"Revenir":"Isoler",l)}${mr("autour","fantome","Estomper",P.fantome,"Rendre le reste transparent")}${c.length||ta(e).o.length+ta(e).e.length?mr("insertions","insert","Insertions",P.insMode):mr("zoom","zoom","Zoomer")}${["mus","os","lig","ner","art","vei","vis"].includes(t.s)?mr("planche","planche","Planche"):""}</div><div class="corps">${o}<div class="bas">${s.length>1&&!r?`<button class="btn" data-a="entier">Voir ${t.s==="mus"?"le muscle entier":"l\u2019ensemble"}</button>`:""}<button class="btn" data-a="zoom">${we("zoom")}Zoomer</button><button class="btn" data-a="signale">${we("bulle")}Signaler une erreur</button></div></div>`,n||(sa()?.46:"mi"))}$("#info").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=P.sel[0];if(e.dataset.va){let i=+e.dataset.va;return qt(),P.isole=null,Yf(i),Ht([i],{viser:!0})}if(e.dataset.niv)return zh(),ee.viser([+e.dataset.niv],{marge:3.4});if(e.dataset.ins){let i=X[e.dataset.ins];return zh(),ee.viser([+e.dataset.ins],{marge:3.2,min:.03,dir:J_(i)})}switch(e.dataset.a){case"ferme":return P.isole=null,Ht([]);case"autour":return qt(),P.fantome=!P.fantome,je(),Fo();case"zoom":return ee.viser(P.sel,{marge:1.25});case"isole":return qt(),P.insMode=!1,Xf(),P.isole=P.isole?null:[...P.sel],je(),Fo(),ee.viser(P.sel,{marge:1.4});case"retire":return Gh(P.sel);case"entier":return Ht(jf(t),{viser:!0});case"insertions":return qt(),zh(),ee.viser(P.sel,{marge:1.25});case"planche":return An="planches",Fh(t);case"signale":return ra("retours")}});var J_=n=>{let e=X[n.b],t=ee.monde(ee.centre(n.i)),i=ee.monde(ee.centre(e.i)),s=t.sub(i);return s.y*=.15,s.z+=Math.sign(s.z||1)*.01,s.lengthSq()>1e-6?s.toArray():void 0};function zh(){let n=ta(P.sel[0]);P.isole=[...new Set([...P.sel.flatMap(t=>Jn.get(t)||[]).map(t=>X[t].b),...n.o,...n.e])],P.insMode=!0,Xf(),zt(["ins"]).then(je).catch(()=>{}),je(),vi();let e=$("#info [data-a=isole]");e&&(e.querySelector("span").textContent="Revenir",e.classList.add("on")),$("#info [data-a=insertions]")?.classList.add("on")}function Yf(n){let e=Bo(X[n]);P.couches[e]!==2&&!["ins"].includes(e)&&(P.couches[e]=2);let t=en[P.region][1]?.reduce((i,s)=>i|1<<Oi[s],0);t&&!(X[n].r&t)&&aa(0,!1)}function Gh(n){n=[...n],P.sel=[],ee.surligner([]),qt(),n.forEach(e=>P.retire.add(e)),je(),vi(),Tt("info"),Pt(n.length>1?`${n.length} parties cach\xE9es`:`${X[n[0]].f} : cach\xE9`,["Annuler",()=>Hf(-1)])}function ra(n){if(An===n&&yn("panneau")&&!P.jeu)return Tt("panneau");if(P.jeu&&n!=="reviser"&&hs(),(n==="planches"||n==="outils")&&An===n&&yn("grand"))return An=null,Tt("grand");An=n,n==="planches"&&fs(),n==="outils"&&Lo(),n==="couches"&&Oo(),n==="reviser"&&er(),n==="retours"&&ch(),Vh()}var gr=[["Peau",["peau"]],["Fascias",["fas"]],["Muscles superficiels",["musS"]],["Muscles profonds",["musP"]],["Ligaments",["lig"]],["Squelette",["os"]]];function Z_(){for(let n=0;n<gr.length;n++)if(P.couches[gr[n][1][0]]===2)return n;return gr.length-1}function Oo(){let n=Z_(),e=[...P.retire];Mt("panneau",`<div class="tete"><div><h2>Couches</h2></div><button class="btn" data-tout>Tout r\xE9afficher</button><button class="rond" data-a="ferme" aria-label="Fermer les couches">${we("x")}</button></div><div class="corps">
   <div class="peau"><label for="diss">Dissection : <b id="dissT">${gr[n][0]}</b></label><input id="diss" type="range" min="0" max="5" step="1" value="${n}"><div class="ech"><span>Surface</span><span>Squelette</span></div></div>
   ${e.length?`<h3>Parties cach\xE9es (${e.length})</h3><div class="liens" style="padding-bottom:14px">${e.slice(-24).reverse().map(i=>`<button class="lien" data-rendre="${i}">${we("oeil")}${ae(X[i].f)}${X[i].d?qf(X[i]):""}</button>`).join("")}</div>`:""}
   ${Hh.map(([i,s,r])=>`<div class="couche" data-l="${i}"><label class="inter"><input type="checkbox" data-c="${i}" ${P.couches[i]?"checked":""}><i style="--c:${r}"></i><span>${s}</span></label><button class="btn ${P.couches[i]===1?"on":""}" data-transp="${i}" aria-pressed="${P.couches[i]===1}" aria-label="Transparent : ${s}" title="Transparent" ${P.couches[i]?"":"hidden"}>${we("fantome")}</button><button class="btn" data-seul="${i}" aria-label="Afficher seulement : ${s}">Seul</button></div>`).join("")}
   <h3>C\xF4t\xE9 affich\xE9</h3><div class="seg">${[["","Les deux"],["r","Droit"],["l","Gauche"]].map(([i,s])=>`<button data-cote="${i}" class="${P.cote===i?"on":""}">${s}</button>`).join("")}</div></div>`),$("#diss").onchange=()=>{};let t=!1;$("#diss").oninput=i=>{t||(qt(),t=!0);let s=+i.target.value;$("#dissT").textContent=gr[s][0],gr.forEach(([,r],a)=>r.forEach(o=>P.couches[o]=a>=s?2:0)),s<=1&&(P.couches.fas=s<=1?2:0),P.isole=null,na()}}function na(){document.querySelectorAll("[data-l]").forEach(n=>{let e=P.couches[n.dataset.l];n.querySelector("input").checked=!!e;let t=n.querySelector("[data-transp]");t.hidden=!e,t.classList.toggle("on",e===1),t.setAttribute("aria-pressed",e===1)}),je(),zt(ea()).then(je).catch(()=>{})}document.querySelectorAll("#onglets button").forEach(n=>n.onclick=()=>ra(n.dataset.v));$("#panneau").addEventListener("change",n=>{let e=n.target.dataset.c;e&&(qt(),P.couches[e]=n.target.checked?2:0,P.isole=null,na())});$("#panneau").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=e.dataset;if(t.a==="ferme")return Tt("panneau");if(t.transp)return qt(),P.couches[t.transp]=P.couches[t.transp]===1?2:1,na();if(t.seul){qt();for(let i in P.couches)P.couches[i]=i===t.seul?2:0;return P.isole=null,na()}if(t.rendre)return qt(),P.retire.delete(+t.rendre),je(),Oo();if("tout"in t)return qt(),P.retire.clear(),P.isole=null,P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),je(),Oo();if(t.cote!=null)return qt(),P.cote=t.cote,document.querySelectorAll("[data-cote]").forEach(i=>i.classList.toggle("on",i===e)),je()});function Q_(){let n=$("#rapide");n.children.length||(n.innerHTML=kh.map(([e,,t],i)=>`<button data-q="${i}" style="--c:${t}"><i></i>${e}</button>`).join(""),n.onclick=e=>{let t=e.target.closest("button");if(!t)return;qt();let[,i,,s]=kh[t.dataset.q],r=t.classList.contains("on");if(s){let a=!P.couches.musS&&P.couches.musP;P.couches.musP=2,P.couches.musS=a?2:0}else for(let a of i)P.couches[a]=r?0:2;P.isole=null,je(),zt(ea()).then(je).catch(()=>{}),An==="couches"&&yn("panneau")&&na()}),kh.forEach(([,e,,t],i)=>{let s=n.children[i],r=t?!!P.couches.musP&&!P.couches.musS:e.some(a=>P.couches[a]);s.classList.toggle("on",r),s.setAttribute("aria-pressed",r)})}function aa(n,e=!0,t){if(P.region=n,P.isole=null,$("#regionT").textContent=en[n][0],je(),!e)return;if(!n)return ia(P.vue);let i=1<<Oi[en[n][1][0]],s=X.flatMap((r,a)=>r.s==="os"&&r.r===i&&(!r.d||r.d===(P.cote||"r")||["tete","cou","tronc","bassin"].includes(en[n][1][0]))?[a]:[]);ee.viser(s.length?s:X.flatMap((r,a)=>r.s==="os"&&r.r&i&&r.d!=="l"?[a]:[]),{marge:.82,dir:t||$h[P.vue][1]})}var $h=[["Face",[0,0,1]],["Dos",[0,0,-1]],["C\xF4t\xE9 droit",[-1,0,.02]],["C\xF4t\xE9 gauche",[1,0,.02]],["Dessus",[0,1,.02]],["Dessous",[0,-1,.02]]];function ia(n){P.vue=n;let e=$h[n][1];if(P.sel.length)return ee.viser(P.sel,{dir:e,marge:1.6});if(P.region)return aa(P.region);ee.aller(ee.monde([0,0,.865]),.92,e,.45)}function Wh(n,e){let t=$("#menu");t.innerHTML=e.map((r,a)=>r?`<button role="menuitem" data-i="${a}" class="${r[2]?"on":""}">${ae(r[0])}${r[2]?we("ok"):""}</button>`:"<hr>").join(""),t.hidden=!1;let i=n.getBoundingClientRect(),s=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-s-8,i.left<innerWidth/2?i.left:i.right-s))+"px",t.style.top=Math.min(i.bottom+6,innerHeight-t.offsetHeight-8)+"px",t.onclick=r=>{let a=r.target.closest("button");a&&(t.hidden=!0,e[a.dataset.i][1]())},setTimeout(()=>addEventListener("pointerdown",function r(a){t.contains(a.target)||(t.hidden=!0),removeEventListener("pointerdown",r,!0)},!0))}$("#region").onclick=n=>Wh(n.currentTarget,[...en.map((e,t)=>[e[0],()=>{qt(),aa(t)},t===P.region])]);var No=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),No=n});var Uo=matchMedia("(pointer:fine)").matches,Kf=n=>{let e=$("#aide");return e.innerHTML=n,e.open||e.showModal(),e.onclick=t=>{(t.target===e||t.target.closest("[data-f]"))&&e.close()},e};function Jf(n){let e=[["tourner",Uo?"Glisser":"Un doigt","Tourner autour du corps"],["zoom",Uo?"Molette":"Deux doigts",Uo?"Zoomer. Clic droit pour d\xE9placer":"Zoomer et d\xE9placer"],["doigt",Uo?"Cliquer":"Toucher","Ouvrir la fiche de cette partie"],["couches","Couches","De la peau au squelette, afficher ou cacher"],["fiches","R\xE9viser","Fiches, quiz et questions sur le mod\xE8le"]],t=Kf(`<div class="logo">${$("#marque").innerHTML}</div><h2 id="aideT">${n?"Bienvenue dans Kin\xE9Atlas 3D":"Comment \xE7a marche"}</h2><ul>${e.map(([i,s,r])=>`<li>${we(i)}<div><b>${s}</b><span>${r}</span></div></li>`).join("")}</ul><div class="pied"><button class="btn" data-f data-rev>R\xE9viser</button><button class="btn pr" data-f autofocus>Explorer le mod\xE8le</button></div>`);t.querySelector("[data-rev]").onclick=()=>{An==="reviser"&&yn("panneau")||ra("reviser")}}var ey="Mod\xE8les : Z-Anatomy (CC BY-SA 4.0), d\u2019apr\xE8s BodyParts3D, \xA9 The Database Center for Life Science. Peau : BodyParts3D. Corps f\xE9minin : peau et visage Human Base Meshes de Blender Studio (CC0, issus de scans), mains de BodyParts3D adapt\xE9es ; bassin, os des jambes, ut\xE9rus, ovaires, trompes et glandes mammaires du Visible Human (HuBMAP, CC BY 4.0) ; muscles, vaisseaux et nerfs adapt\xE9s de l\u2019homme ; vagin sch\xE9matique. Maillages all\xE9g\xE9s et modifi\xE9s pour Kin\xE9Atlas. Fiches \xE0 v\xE9rifier avec tes cours.",ty=()=>Kf(`<div class="logo">${$("#marque").innerHTML}</div><h2 id="aideT">Kin\xE9Atlas 3D</h2><p>Atlas d\u2019anatomie et r\xE9visions pour \xE9tudiants en kin\xE9sith\xE9rapie. Les fiches sont \xE0 v\xE9rifier avec tes cours.</p><p class="credit">${ey}</p><div class="pied"><button class="btn pr" data-f autofocus>Fermer</button></div>`);$("#marque").onclick=n=>{let e=document.documentElement.dataset.theme==="sombre";Wh(n.currentTarget,[["Comment \xE7a marche",()=>Jf()],["Donner un retour",()=>ra("retours")],[e?"Passer en fond clair":"Passer en fond sombre",()=>Zf(e?"clair":"sombre")],...No?[["Installer l\u2019appli",()=>{No.prompt(),No=null}]]:[],["\xC0 propos et cr\xE9dits",ty]])};function Zf(n){document.documentElement.dataset.theme=n,At.ecrire("theme",n),ee?.sale()}$("#outils").onclick=n=>{let e=n.target.closest("button");if(e)switch(e.dataset.o){case"vue":return Wh(e,$h.map((t,i)=>[t[0],()=>ia(i),i===P.vue]));case"cacher":return P.toucheCache=!P.toucheCache,e.setAttribute("aria-pressed",P.toucheCache),Pt(P.toucheCache?"Touche chaque partie \xE0 cacher. Retouche l\u2019\u0153il pour arr\xEAter.":"Le toucher s\xE9lectionne \xE0 nouveau");case"coupe":return P.jeu&&hs(),An="planches",Zr();case"raz":return qt(),P.retire.clear(),P.isole=null,P.fantome=!1,P.toucheCache=!1,$("[data-o=cacher]").setAttribute("aria-pressed",!1),P.jeu||(Ht([]),P.region=0,$("#regionT").textContent=en[0][0]),Bi(),Tt("grand"),ia(0),je()}};$("#histo").onclick=n=>{let e=n.target.closest("button");e&&Hf(+e.dataset.h)};$("#corps").onclick=async n=>{let e=n.target.closest("button");if(!e||e.dataset.x===ee.sexe)return;let t=i=>document.querySelectorAll("#corps button").forEach(s=>{s.classList.toggle("on",s.dataset.x===i),s.setAttribute("aria-pressed",s.dataset.x===i)});t(e.dataset.x);try{await ee.changerCorps(e.dataset.x),At.ecrire("corps",e.dataset.x)}catch{return t(ee.sexe),Pt("Impossible de charger ce corps. V\xE9rifie la connexion puis r\xE9essaie.")}P.sel.some(i=>X[i].sx&&X[i].sx!==ee.sexe)&&Ht([]),je(),Nh(),P.sel.length?ee.viser(P.sel,{marge:1.5}):P.jeu||(P.region?aa(P.region):ia(P.vue))};var br=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’\-()]/g," "),ny=[["ulnaire","cubital"],["ulna","cubitus"],["fibula","perone"],["fibulaire","peronier sciatique poplite externe"],["scapula","omoplate"],["patella","rotule"],["axillaire","circonflexe"],["supra epineux","sus epineux"],["infra epineux","sous epineux"],["subscapulaire","sous scapulaire"],["brachioradial","long supinateur"],["supinateur","court supinateur"],["tibial anterieur","jambier anterieur"],["tibial posterieur","jambier posterieur"],["nerf tibial","sciatique poplite interne"],["gastrocnemien","jumeau jumeaux mollet triceps sural"],["soleaire","triceps sural mollet"],["piriforme","pyramidal du bassin"],["gracile","droit interne"],["sartorius","couturier"],["sterno cleido","scom sternocleidomastoidien"],["quadriceps","droit anterieur vaste crural"],["talus","astragale"],["naviculaire","scaphoide tarsien"],["fessier","gluteal"],["dentele anterieur","grand dentele"],["carpe","palmaire radial cubital"],["elevateur de la scapula","angulaire de l omoplate"],["ischio","ischiojambier"],["biceps femoral","ischio jambier"],["semi tendineux","demi tendineux ischio jambier"],["semi membraneux","demi membraneux ischio jambier"],["calcaneen","achille"],["calcaneus","calcaneum"],["glutealis","fessier"],["coxal","iliaque bassin"],["tenseur du fascia","tfl"],["croise","lca lcp"]],Of;function iy(n){Of||=(()=>{let i=new Map;return X.forEach((s,r)=>{if(s.s==="ins"||s.d==="l"||s.s==="peau"&&s.sx==="f"&&!/areola/.test(s.k))return;let a=Qn.get(s.k+"|"+s.s),o=br(`${s.f} ${s.l} ${a?a.t:""}`).replace(/\s+/g," ");for(let[c,l]of ny)o.includes(c)&&(o+=" "+l);i.set(r,o)}),i})();let e=br(n).split(/\s+/).filter(Boolean);if(!e.length)return[];let t=[];for(let[i,s]of Of){if(!e.every(a=>s.includes(a)))continue;let r=br(X[i].f);t.push([(r.startsWith(e[0])?0:(" "+r).includes(" "+e[0])?1:3)+({mus:0,os:.1,ner:.3}[X[i].s]??.8)+r.length/200,i])}return t.sort((i,s)=>i[0]-s[0]).slice(0,40).map(i=>i[1])}var Hi="",Qf=[],qh=n=>{Hi=n==="outils"?n:"",$("#recherche").hidden=!1;let e=$("#q");e.value="",e.placeholder=Hi?"Ex. : PFD, vaccin, IMC, AVC":"Ex. : delto\xEFde, radius, vaccin, PFD",Bh(),e.focus(),dr.pretRecherche().then(Bh)},Ho=()=>$("#recherche").hidden=!0;$("#cherche").onclick=()=>qh(An==="outils"&&yn("grand")?"outils":"");document.addEventListener("ka:chercher",n=>qh(n.detail));$("#rFerme").onclick=Ho;$("#recherche").onclick=n=>{n.target.id==="recherche"&&Ho()};function Bh(){let n=$("#q").value,e=iy(n),t=dr.trouver(n,br),i=g=>`<p class="rt">${g}</p>`,s=t.filter(g=>g.fort),r=Hi?t.slice(0,30):s.slice(0,5),a=Hi?[]:t.filter(g=>!r.includes(g)).slice(0,e.length?5:15);Qf=[...r,...a];let o=(g,b)=>`<button data-o="${b}"><span class="ro-i">${we(g.ic)}</span><div>${ae(g.t)}<div class="so">${ae(g.s)}</div></div></button>`,c=g=>{let b=X[g],m=Hh.find(f=>f[0]===Bo(b));return`<button data-i="${g}"><i class="pt" style="background:${m[2]}"></i><div>${ae(b.f)}<div class="la">${ae(b.l)}</div></div><small>${m[1].split(",")[0]}</small></button>`},l=e.slice(0,Hi?8:40),u=!Hi&&l.length&&br(X[l[0]].f).startsWith(br(n).trim()),h=l.length?i("Anatomie")+l.map(c).join(""):"",d=r.length?i("Cours et calculs")+r.map((g,b)=>o(g,b)).join(""):"",p=a.length?i(r.length?"Aussi dans les cours":"Dans les cours")+a.map((g,b)=>o(g,b+r.length)).join(""):"";$("#res").innerHTML=n.trim()?!e.length&&!t.length?`<p class="gd" style="padding:12px 8px">Rien ne correspond \xE0 \xAB ${ae(n)} \xBB. Essaie un seul mot, ou le nom latin pour l\u2019anatomie.</p>`:u?h+d+p:d+h+p:`<p class="gd" style="padding:12px 8px">${Hi?"Cherche un cours, un calcul, une \xE9chelle ou une maladie.":"Cherche un muscle, un os, un nerf, un cours ou un calcul."}</p>`}$("#q").oninput=Bh;$("#q").onkeydown=n=>{n.key==="Escape"&&Ho(),n.key==="Enter"&&$("#res button")?.click()};$("#res").onclick=n=>{let e=n.target.closest("button");if(!e)return;if(Ho(),P.jeu&&hs(),e.dataset.o){let i=Qf[+e.dataset.o];Tt("info"),Tt("panneau"),Bi(),xi("outils"),An="outils",i.g();return}Hi&&Tt("grand");let t=+e.dataset.i;qt(),P.isole=null,X[t].sx&&X[t].sx!==ee.sexe&&$(`#corps [data-x=${X[t].sx}]`).click(),Yf(t),P.fantome=X[t].s!=="peau",Ht([t],{viser:!0})};addEventListener("keydown",n=>{n.target.matches("input,textarea")||(n.key==="/"&&(n.preventDefault(),qh()),n.key==="Escape"&&(P.jeu?hs():(P.isole=null,Ht([]))),(n.key==="Delete"||n.key==="Backspace")&&P.sel.length&&!P.jeu&&Gh(P.sel))});iu({fermer:Tt,jeu:()=>!!P.jeu,deselectionner:()=>{P.isole=null,Ht([])},grandir:n=>{sa()&&($("#"+n).style.setProperty("--h","86dvh"),setTimeout(yi,230))}});Zf(At.lire("theme",matchMedia("(prefers-color-scheme: dark)").matches?"sombre":"clair"));(async()=>{let n=(e,t)=>{$("#chargeT").textContent=e,$("#chargeB").style.width=t+"%"};try{let[e,t,i]=await Promise.all([xn("structures.json"),xn("fiches.json"),xn("reperes.json").catch(()=>({}))]);$f=i,n("Chargement du squelette\u2026",25),X=e.S,Bn=t,Oi=Object.fromEntries(e.regions.map((s,r)=>[s,r])),X.forEach((s,r)=>{if(rn.set(s.k+"|"+s.s+"|"+s.d,r),s.s==="ins")for(let a of s.mu)Jn.has(a)||Jn.set(a,[]),Jn.get(a).push(r)}),Bn.forEach(s=>s.k.forEach(r=>Qn.set(r+"|"+s.s,s))),ee=new co($("#c"),e),ee.enImage.push(j_);for(let s of["selectstart","contextmenu","dragstart"])$("#scene").addEventListener(s,r=>r.preventDefault());window.__KA={M:ee,E:P,S:X,R:ah,P:Oh,acte:qt,selectionner:Ht,rendre:je,assurer:zt,montrer:ra,choisirRegion:aa,vue:ia},je(),yi(),ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45),await ee.charger("os"),n("Chargement des muscles\u2026",60),await Promise.all(["mus","lig","enc"].map(s=>ee.charger(s))),je(),$("#charge").remove(),$("#charge")?.remove(),At.lire("vu",0)||(At.ecrire("vu",1),Jf(!0)),nf(),At.lire("corps","h")==="f"&&$("#corps [data-x=f]").click();for(let s of["peau","ins","ner","art","vei","fas","vis","coe","lym"])await ee.charger(s).catch(()=>{})}catch(e){console.error(e),n("Le mod\xE8le n\u2019a pas pu se charger. V\xE9rifie la connexion, puis recharge la page.",0)}})();var vr=null,ko=$("#c");ko.addEventListener("pointerdown",n=>{vr=vr?{n:9}:{x:n.clientX,y:n.clientY,t:performance.now(),n:1}});ko.addEventListener("pointerup",n=>{let e=vr;if(vr=null,!e||e.n>1||!ee||Math.hypot(n.clientX-e.x,n.clientY-e.y)>7||performance.now()-e.t>600)return;let t=ko.getBoundingClientRect(),i=ee.pointer(n.clientX-t.left,n.clientY-t.top);if(P.jeu)return Gr(i);if(P.toucheCache){i>=0&&Gh([i]);return}if(i<0){P.sel.length&&(P.isole=null,Ht([]));return}if(X[i].s==="ins")return Ht(X[i].mu.length?X[i].mu:[X[i].b]);Ht([i])});ko.addEventListener("pointercancel",()=>vr=null);addEventListener("pointerdown",n=>{n.isPrimary&&(vr=null)},!0);for(let n of["gesturestart","gesturechange"])document.addEventListener(n,e=>e.preventDefault(),{passive:!1});if("serviceWorker"in navigator&&window.__KA_PWA){let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(e=>e.update()).catch(()=>{}),navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&location.reload()})}export{Hh as COUCHES,P as E,Bn as FI,ee as M,en as REGIONS,X as S,qt as acte,ea as actives,Jf as aide,zt as assurer,lo as champs,aa as choisirRegion,oh as dl,vi as etiqueter,Tt as fermer,Qn as ficheDe,jf as freres,Jn as insDe,yi as marges,ra as montrer,ta as niveaux,Pt as noter,Mt as ouvrir,rn as parCle,Oi as regBit,je as rendre,Gh as retirer,Ht as selectionner};
