var Vf=Object.defineProperty;var mr=(n,e)=>{for(var t in e)Vf(n,t,{get:e[t],enumerable:!0})};var Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gf=0,zh=1,Wf=2;var Vu=1,$f=2,ri=3,Wn=0,Xt=1,dn=2,Ln=0,Ps=1,Bh=2,Hh=3,Vh=4,qf=5,Wi=100,jf=101,Xf=102,Yf=103,Kf=104,Jf=200,Zf=201,Qf=202,ep=203,nc=204,ic=205,tp=206,np=207,ip=208,sp=209,rp=210,ap=211,op=212,cp=213,lp=214,sc=0,rc=1,ac=2,Us=3,oc=4,cc=5,lc=6,hc=7,Gu=0,hp=1,up=2,Gn=0,dp=1,fp=2,pp=3,mp=4,gp=5,vp=6,bp=7;var Wu=300,Ns=301,Fs=302,uc=303,dc=304,Xa=306,fc=1e3,ji=1001,pc=1002,Ut=1003,xp=1004;var ta=1005;var Vn=1006,To=1007;var Xi=1008;var hi=1009,$u=1010,qu=1011,Tr=1012,vl=1013,ui=1014,ai=1015,ts=1016,bl=1017,xl=1018,Os=1020,ju=35902,Xu=1021,Yu=1022,In=1023,Ku=1024,Ju=1025,Is=1026,ks=1027,Zu=1028,_l=1029,Qu=1030,yl=1031;var Ml=1033,Sa=33776,wa=33777,Ea=33778,Ta=33779,mc=35840,gc=35841,vc=35842,bc=35843,xc=36196,_c=37492,yc=37496,Mc=37808,Sc=37809,wc=37810,Ec=37811,Tc=37812,Ac=37813,Cc=37814,Rc=37815,Pc=37816,Ic=37817,Lc=37818,Dc=37819,Uc=37820,Nc=37821,Aa=36492,Fc=36494,Oc=36495,ed=36283,kc=36284,zc=36285,Bc=36286;var Ca=2300,Hc=2301,Ao=2302,Gh=2400,Wh=2401,$h=2402;var _p=3200,yp=3201;var td=0,Mp=1,Ei="",nn="srgb",qs="srgb-linear",Ya="linear",lt="srgb";var ms=7680;var qh=519,Sp=512,wp=513,Ep=514,nd=515,Tp=516,Ap=517,Cp=518,Rp=519,Vc=35044,id=35048;var jh="300 es",oi=2e3,Ra=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Sr=Math.PI/180,Ar=180/Math.PI;function ci(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function Sl(n,e){return(n%e+e)%e}function Pp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ip(n,e,t){return n!==e?(t-n)/(e-n):0}function wr(n,e,t){return(1-t)*n+t*e}function Lp(n,e,t,i){return wr(n,e,1-Math.exp(-t*i))}function Dp(n,e=1){return e-Math.abs(Sl(n,e*2)-e)}function Up(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Np(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Fp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Op(n,e){return n+Math.random()*(e-n)}function kp(n){return n*(.5-Math.random())}function zp(n){n!==void 0&&(Xh=n);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bp(n){return n*Sr}function Hp(n){return n*Ar}function Vp(n){return(n&n-1)===0&&n!==0}function Gp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $p(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var sd={DEG2RAD:Sr,RAD2DEG:Ar,generateUUID:ci,clamp:kt,euclideanModulo:Sl,mapLinear:Pp,inverseLerp:Ip,lerp:wr,damp:Lp,pingpong:Dp,smoothstep:Up,smootherstep:Np,randInt:Fp,randFloat:Op,randFloatSpread:kp,seededRandom:zp,degToRad:Bp,radToDeg:Hp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:$p,normalize:ot,denormalize:Pn},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],E=s[1],S=s[4],b=s[7],I=s[2],A=s[5],x=s[8];return r[0]=a*v+o*E+c*I,r[3]=a*m+o*S+c*A,r[6]=a*f+o*b+c*x,r[1]=l*v+u*E+h*I,r[4]=l*m+u*S+h*A,r[7]=l*f+u*b+h*x,r[2]=d*v+p*E+g*I,r[5]=d*m+p*S+g*A,r[8]=d*f+p*b+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Co.makeScale(e,t)),this}rotate(e){return this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Co=new He;function rd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qp(){let n=Pa("canvas");return n.style.display="block",n}var Yh={};function yr(n){n in Yh||(Yh[n]=!0,console.warn(n))}function jp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Xp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Yp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(n.r=li(n.r),n.g=li(n.g),n.b=li(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(n.r=Ls(n.r),n.g=Ls(n.g),n.b=Ls(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ei?Ya:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kh=[.64,.33,.3,.6,.15,.06],Jh=[.2126,.7152,.0722],Zh=[.3127,.329],Qh=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[qs]:{primaries:Kh,whitePoint:Zh,transfer:Ya,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:Jh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:Kh,whitePoint:Zh,transfer:lt,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:Jh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var gs,Gc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=Pa("canvas")),gs.width=e.width,gs.height=e.height;let i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(li(t[i]/255)*255):t[i]=li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kp=0,Ia=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ro(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,sn=class n extends di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ji,s=ji,r=Vn,a=Xi,o=In,c=hi,l=n.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ci(),this.name="",this.source=new Ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fc:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fc:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Wu;sn.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,b=(p+1)/2,I=(f+1)/2,A=(u+d)/4,x=(h+v)/4,C=(g+m)/4;return S>b&&S>I?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=x/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=C/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=x/r,s=C/r),this.set(i,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-v)/E,this.z=(d-u)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wc=class extends di{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ia(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends Wc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||l!==p||u!==g){let m=1-o,f=c*d+l*p+u*g+h*v,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let I=Math.sqrt(S),A=Math.atan2(I,f*E);m=Math.sin(m*A)/I,o=Math.sin(o*A)/I}let b=o*E;if(c=c*m+d*b,l=l*m+p*b,u=u*m+g*b,h=h*m+v*b,m===1-o){let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-o*p,e[t+2]=l*g+u*p+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new U,tu=new fn,$n=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),ia.subVectors(this.max,gr),vs.subVectors(e.a,gr),bs.subVectors(e.b,gr),xs.subVectors(e.c,gr),xi.subVectors(bs,vs),_i.subVectors(xs,bs),Oi.subVectors(vs,xs);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Oi.z,Oi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Oi.z,0,-Oi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Oi.y,Oi.x,0];return!Io(t,vs,bs,xs,ia)||(t=[1,0,0,0,1,0,0,0,1],!Io(t,vs,bs,xs,ia))?!1:(sa.crossVectors(xi,_i),t=[sa.x,sa.y,sa.z],Io(t,vs,bs,xs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new U,new U,new U,new U,new U,new U,new U,new U],Tn=new U,na=new $n,vs=new U,bs=new U,xs=new U,xi=new U,_i=new U,Oi=new U,gr=new U,ia=new U,sa=new U,ki=new U;function Io(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ki.fromArray(n,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=e.dot(ki),l=t.dot(ki),u=i.dot(ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Zp=new $n,vr=new U,Lo=new U,Cr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(vr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(Lo)),this.expandByPoint(vr.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new U,Do=new U,ra=new U,yi=new U,Uo=new U,aa=new U,No=new U,Rr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Do.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(Do);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=yi.dot(this.direction),c=-yi.dot(ra),l=yi.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Do).addScaledVector(ra,d),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,s,r){Uo.subVectors(t,e),aa.subVectors(i,e),No.crossVectors(Uo,aa);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let c=o*this.direction.dot(aa.crossVectors(yi,aa));if(c<0)return null;let l=o*this.direction.dot(Uo.cross(yi));if(l<0||c+l>a)return null;let u=-o*yi.dot(No);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,s,r,a,o,c,l,u,h,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,p,g,v,m)}set(e,t,i,s,r,a,o,c,l,u,h,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d-v*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Mi.crossVectors(i,hn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Mi.crossVectors(i,hn)),Mi.normalize(),oa.crossVectors(hn,Mi),s[0]=Mi.x,s[4]=oa.x,s[8]=hn.x,s[1]=Mi.y,s[5]=oa.y,s[9]=hn.y,s[2]=Mi.z,s[6]=oa.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],E=i[3],S=i[7],b=i[11],I=i[15],A=s[0],x=s[4],C=s[8],_=s[12],y=s[1],T=s[5],k=s[9],L=s[13],B=s[2],G=s[6],H=s[10],Q=s[14],W=s[3],z=s[7],Y=s[11],ue=s[15];return r[0]=a*A+o*y+c*B+l*W,r[4]=a*x+o*T+c*G+l*z,r[8]=a*C+o*k+c*H+l*Y,r[12]=a*_+o*L+c*Q+l*ue,r[1]=u*A+h*y+d*B+p*W,r[5]=u*x+h*T+d*G+p*z,r[9]=u*C+h*k+d*H+p*Y,r[13]=u*_+h*L+d*Q+p*ue,r[2]=g*A+v*y+m*B+f*W,r[6]=g*x+v*T+m*G+f*z,r[10]=g*C+v*k+m*H+f*Y,r[14]=g*_+v*L+m*Q+f*ue,r[3]=E*A+S*y+b*B+I*W,r[7]=E*x+S*T+b*G+I*z,r[11]=E*C+S*k+b*H+I*Y,r[15]=E*_+S*L+b*Q+I*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*o*d+i*l*d+s*o*p-i*c*p)+v*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+i*a*p+r*o*u-i*l*u)+f*(-s*o*u-t*c*h+t*o*d+s*a*h-i*a*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],E=h*m*l-v*d*l+v*c*p-o*m*p-h*c*f+o*d*f,S=g*d*l-u*m*l-g*c*p+a*m*p+u*c*f-a*d*f,b=u*v*l-g*h*l+g*o*p-a*v*p-u*o*f+a*h*f,I=g*h*c-u*v*c-g*o*d+a*v*d+u*o*m-a*h*m,A=t*E+i*S+s*b+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/A;return e[0]=E*x,e[1]=(v*d*r-h*m*r-v*s*p+i*m*p+h*s*f-i*d*f)*x,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*f+i*c*f)*x,e[3]=(h*c*r-o*d*r-h*s*l+i*d*l+o*s*p-i*c*p)*x,e[4]=S*x,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*x,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*x,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*p+t*c*p)*x,e[8]=b*x,e[9]=(g*h*r-u*v*r-g*i*p+t*v*p+u*i*f-t*h*f)*x,e[10]=(a*v*r-g*o*r+g*i*l-t*v*l-a*i*f+t*o*f)*x,e[11]=(u*o*r-a*h*r-u*i*l+t*h*l+a*i*p-t*o*p)*x,e[12]=I*x,e[13]=(u*v*s-g*h*s+g*i*d-t*v*d-u*i*m+t*h*m)*x,e[14]=(g*o*s-a*v*s-g*i*c+t*v*c+a*i*m-t*o*m)*x,e[15]=(a*h*s-u*o*s+u*i*c-t*h*c-a*i*d+t*o*d)*x,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,g=r*h,v=a*u,m=a*h,f=o*h,E=c*l,S=c*u,b=c*h,I=i.x,A=i.y,x=i.z;return s[0]=(1-(v+f))*I,s[1]=(p+b)*I,s[2]=(g-S)*I,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(d+f))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+S)*x,s[9]=(m-E)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let l=1/r,u=1/a,h=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=oi){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===oi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ra)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=oi){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*l,p=(i+s)*u,g,v;if(o===oi)g=(a+r)*h,v=-2*h;else if(o===Ra)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_s=new U,An=new bt,Qp=new U(0,0,0),em=new U(1,1,1),Mi=new U,oa=new U,hn=new U,nu=new bt,iu=new fn,qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,su=new U,ys=new fn,ni=new bt,ca=new U,br=new U,nm=new U,im=new fn,ru=new U(1,0,0),au=new U(0,1,0),ou=new U(0,0,1),cu={type:"added"},sm={type:"removed"},Ms={type:"childadded",child:null},Fo={type:"childremoved",child:null},rn=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new qn,i=new fn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new He}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ca.copy(e):ca.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(br,ca,this.up):ni.lookAt(ca,br,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ni),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new U(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new U,ii=new U,Oo=new U,si=new U,Ss=new U,ws=new U,lu=new U,ko=new U,zo=new U,Bo=new U,Ho=new rt,Vo=new rt,Go=new rt,$i=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),ii.subVectors(i,t),Oo.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(ii),c=Cn.dot(Oo),l=ii.dot(ii),u=ii.dot(Oo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,i),Go.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Vo,r.y),a.addScaledVector(Go,r.z),a}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),ii.subVectors(e,t),Cn.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Cn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,i),ws.subVectors(r,i),ko.subVectors(e,i);let c=Ss.dot(ko),l=ws.dot(ko);if(c<=0&&l<=0)return t.copy(i);zo.subVectors(e,s);let u=Ss.dot(zo),h=ws.dot(zo);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Ss,a);Bo.subVectors(e,r);let p=Ss.dot(Bo),g=ws.dot(Bo);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ws,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return lu.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(lu,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(i).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},la={h:0,s:0,l:0};function Wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Sl(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wo(a,r,e+1/3),this.g=Wo(a,r,e),this.b=Wo(a,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=ad[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return et.fromWorkingColorSpace(jt.copy(this),e),Math.round(kt(jt.r*255,0,255))*65536+Math.round(kt(jt.g*255,0,255))*256+Math.round(kt(jt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(jt.copy(this),t);let i=jt.r,s=jt.g,r=jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=nn){et.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,s=jt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(la);let i=wr(Si.h,la.h,t),s=wr(Si.s,la.s,t),r=wr(Si.l,la.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new qe;qe.NAMES=ad;var rm=0,Yi=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ci(),this.name="",this.blending=Ps,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Wn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ai=class extends Yi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new U,ha=new Ne,en=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var Ua=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _n=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},am=0,xn=new bt,$o=new rn,Es=new U,un=new $n,xr=new $n,Dt=new U,jn=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?Na:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _n(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(un.min,xr.min),un.expandByPoint(Dt),Dt.addVectors(un.max,xr.max),un.expandByPoint(Dt)):(un.expandByPoint(xr.min),un.expandByPoint(xr.max))}un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Dt.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(e,l),Dt.add(Es)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;let l=new U,u=new U,h=new U,d=new Ne,p=new Ne,g=new Ne,v=new U,m=new U;function f(C,_,y){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,y),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(T),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(T),o[C].add(v),o[_].add(v),o[y].add(v),c[C].add(m),c[_].add(m),c[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,_=E.length;C<_;++C){let y=E[C],T=y.start,k=y.count;for(let L=T,B=T+k;L<B;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new U,b=new U,I=new U,A=new U;function x(C){I.fromBufferAttribute(s,C),A.copy(I);let _=o[C];S.copy(_),S.sub(I.multiplyScalar(I.dot(_))).normalize(),b.crossVectors(A,_);let T=b.dot(c[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,T)}for(let C=0,_=E.length;C<_;++C){let y=E[C],T=y.start,k=y.count;for(let L=T,B=T+k;L<B;L+=3)x(e.getX(L+0)),x(e.getX(L+1)),x(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new en(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new bt,zi=new Rr,ua=new Cr,uu=new U,da=new U,fa=new U,pa=new U,qo=new U,ma=new U,du=new U,ga=new U,ct=class extends rn{constructor(e=new jn,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(qo.fromBufferAttribute(h,e),a?ma.addScaledVector(qo,u):ma.addScaledVector(qo.sub(t),u))}t.add(ma)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(ua.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ua,uu)===null||zi.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),zi.copy(e.ray).applyMatrix4(hu),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=E,I=S;b<I;b+=3){let A=o.getX(b),x=o.getX(b+1),C=o.getX(b+2);s=va(this,f,e,i,l,u,h,A,x,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);s=va(this,a,e,i,l,u,h,E,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=E,I=S;b<I;b+=3){let A=b,x=b+1,C=b+2;s=va(this,f,e,i,l,u,h,A,x,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=m,S=m+1,b=m+2;s=va(this,a,e,i,l,u,h,E,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function om(n,e,t,i,s,r,a,o){let c;if(e.side===Xt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Wn,o),c===null)return null;ga.copy(o),ga.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:n}}function va(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,da),n.getVertexPosition(c,fa),n.getVertexPosition(l,pa);let u=om(n,e,t,i,da,fa,pa,du);if(u){let h=new U;$i.getBarycoord(du,da,fa,pa,h),s&&(u.uv=$i.getInterpolatedAttribute(s,o,c,l,h,new Ne)),r&&(u.uv1=$i.getInterpolatedAttribute(r,o,c,l,h,new Ne)),a&&(u.normal=$i.getInterpolatedAttribute(a,o,c,l,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};$i.getNormal(da,fa,pa,d.normal),u.face=d,u.barycoord=h}return u}var Ki=class n extends jn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _n(l,3)),this.setAttribute("normal",new _n(u,3)),this.setAttribute("uv",new _n(h,2));function g(v,m,f,E,S,b,I,A,x,C,_){let y=b/x,T=I/C,k=b/2,L=I/2,B=A/2,G=x+1,H=C+1,Q=0,W=0,z=new U;for(let Y=0;Y<H;Y++){let ue=Y*T-L;for(let ne=0;ne<G;ne++){let oe=ne*y-k;z[v]=oe*E,z[m]=ue*S,z[f]=B,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[f]=A>0?1:-1,u.push(z.x,z.y,z.z),h.push(ne/x),h.push(1-Y/C),Q+=1}}for(let Y=0;Y<C;Y++)for(let ue=0;ue<x;ue++){let ne=d+ue+G*Y,oe=d+ue+G*(Y+1),V=d+(ue+1)+G*(Y+1),Z=d+(ue+1)+G*Y;c.push(ne,oe,Z),c.push(oe,V,Z),W+=6}o.addGroup(p,W,_),p+=W,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=zs(n[t]);for(let s in i)e[s]=i[s]}return e}function cm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function od(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var lm={clone:zs,merge:Qt},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Yi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Fa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new U,fu=new Ne,pu=new Ne,zt=class extends Fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,fu,pu),t.subVectors(pu,fu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,As=1,qc=class extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Ts,As,e,t);s.layers=this.layers,this.add(s);let r=new zt(Ts,As,e,t);r.layers=this.layers,this.add(r);let a=new zt(Ts,As,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ts,As,e,t);o.layers=this.layers,this.add(o);let c=new zt(Ts,As,e,t);c.layers=this.layers,this.add(c);let l=new zt(Ts,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oa=class extends sn{constructor(e,t,i,s,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Ns,super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jc=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Ln});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Vn),new qc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},jo=new U,dm=new U,fm=new He,Rn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=jo.subVectors(i,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(jo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fm.getNormalMatrix(e),s=this.coplanarPoint(jo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bi=new Cr,ba=new U,Pr=class{constructor(e=new Rn,t=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],E=s[13],S=s[14],b=s[15];if(i[0].setComponents(c-r,d-l,m-p,b-f).normalize(),i[1].setComponents(c+r,d+l,m+p,b+f).normalize(),i[2].setComponents(c+a,d+u,m+g,b+E).normalize(),i[3].setComponents(c-a,d-u,m-g,b-E).normalize(),i[4].setComponents(c-o,d-h,m-v,b-S).normalize(),t===oi)i[5].setComponents(c+o,d+h,m+v,b+S).normalize();else if(t===Ra)i[5].setComponents(o,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function pm(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bs=class n extends jn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let E=f*d-a;for(let S=0;S<l;S++){let b=S*h-r;g.push(b,-E,0),v.push(0,0,1),m.push(S/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<o;E++){let S=E+l*f,b=E+l*(f+1),I=E+1+l*(f+1),A=E+1+l*f;p.push(S,b,A),p.push(b,I,A)}this.setIndex(p),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(v,3)),this.setAttribute("uv",new _n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,fg=`struct PhysicalMaterial {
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
}`,pg=`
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:vm,alphamap_pars_fragment:bm,alphatest_fragment:xm,alphatest_pars_fragment:_m,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:wm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Cm,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Nm,color_pars_vertex:Fm,color_vertex:Om,common:km,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Wm,colorspace_fragment:$m,colorspace_pars_fragment:qm,envmap_fragment:jm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:Km,envmap_physical_pars_fragment:og,envmap_vertex:Jm,fog_vertex:Zm,fog_pars_vertex:Qm,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:lg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:dg,lights_physical_pars_fragment:fg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:_g,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:wg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Cg,morphnormal_vertex:Rg,morphtarget_pars_vertex:Pg,morphtarget_vertex:Ig,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Ug,normal_pars_vertex:Ng,normal_vertex:Fg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:Hg,opaque_fragment:Vg,packing:Gg,premultiplied_alpha_fragment:Wg,project_vertex:$g,dithering_fragment:qg,dithering_pars_fragment:jg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Qg,skinbase_vertex:e0,skinning_pars_vertex:t0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:c0,transmission_pars_fragment:l0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:f0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:v0,cube_vert:b0,cube_frag:x0,depth_vert:_0,depth_frag:y0,distanceRGBA_vert:M0,distanceRGBA_frag:S0,equirect_vert:w0,equirect_frag:E0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:C0,meshbasic_frag:R0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:U0,meshnormal_frag:N0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:k0,meshphysical_frag:z0,meshtoon_vert:B0,meshtoon_frag:H0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:$0,sprite_vert:q0,sprite_frag:j0},fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Hn={basic:{uniforms:Qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Qt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Qt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Qt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Qt([fe.points,fe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Qt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Qt([fe.common,fe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Qt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Qt([fe.sprite,fe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Qt([fe.common,fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Qt([fe.lights,fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Hn.physical={uniforms:Qt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var xa={r:0,b:0,g:0},Hi=new qn,X0=new bt;function Y0(n,e,t,i,s,r,a){let o=new qe(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1,b=g(E);b===null?f(o,c):b&&b.isColor&&(f(b,1),S=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===Xa)?(u===void 0&&(u=new ct(new Ki(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:zs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Hi.copy(S.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(Hi)),u.material.toneMapped=et.getTransfer(b.colorSpace)!==lt,(h!==b||d!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ct(new Bs(2,2),new Yt({name:"BackgroundMaterial",uniforms:zs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=et.getTransfer(b.colorSpace)!==lt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,S){E.getRGB(xa,od(n)),i.buffers.color.setClear(xa.r,xa.g,xa.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),c=S,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(o,c)},render:v,addToRenderList:m}}function K0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,T,k,L,B){let G=!1,H=h(L,k,T);r!==H&&(r=H,l(r.object)),G=p(y,L,k,B),G&&g(y,L,k,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(y,T,k,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,T,k){let L=k.wireframe===!0,B=i[y.id];B===void 0&&(B={},i[y.id]=B);let G=B[T.id];G===void 0&&(G={},B[T.id]=G);let H=G[L];return H===void 0&&(H=d(c()),G[L]=H),H}function d(y){let T=[],k=[],L=[];for(let B=0;B<t;B++)T[B]=0,k[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:k,attributeDivisors:L,object:y,attributes:{},index:null}}function p(y,T,k,L){let B=r.attributes,G=T.attributes,H=0,Q=k.getAttributes();for(let W in Q)if(Q[W].location>=0){let Y=B[W],ue=G[W];if(ue===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),Y===void 0||Y.attribute!==ue||ue&&Y.data!==ue.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(y,T,k,L){let B={},G=T.attributes,H=0,Q=k.getAttributes();for(let W in Q)if(Q[W].location>=0){let Y=G[W];Y===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));let ue={};ue.attribute=Y,Y&&Y.data&&(ue.data=Y.data),B[W]=ue,H++}r.attributes=B,r.attributesNum=H,r.index=L}function v(){let y=r.newAttributes;for(let T=0,k=y.length;T<k;T++)y[T]=0}function m(y){f(y,0)}function f(y,T){let k=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;k[y]=1,L[y]===0&&(n.enableVertexAttribArray(y),L[y]=1),B[y]!==T&&(n.vertexAttribDivisor(y,T),B[y]=T)}function E(){let y=r.newAttributes,T=r.enabledAttributes;for(let k=0,L=T.length;k<L;k++)T[k]!==y[k]&&(n.disableVertexAttribArray(k),T[k]=0)}function S(y,T,k,L,B,G,H){H===!0?n.vertexAttribIPointer(y,T,k,B,G):n.vertexAttribPointer(y,T,k,L,B,G)}function b(y,T,k,L){v();let B=L.attributes,G=k.getAttributes(),H=T.defaultAttributeValues;for(let Q in G){let W=G[Q];if(W.location>=0){let z=B[Q];if(z===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let Y=z.normalized,ue=z.itemSize,ne=e.get(z);if(ne===void 0)continue;let oe=ne.buffer,V=ne.type,Z=ne.bytesPerElement,de=V===n.INT||V===n.UNSIGNED_INT||z.gpuType===vl;if(z.isInterleavedBufferAttribute){let he=z.data,Re=he.stride,Fe=z.offset;if(he.isInstancedInterleavedBuffer){for(let $e=0;$e<W.locationSize;$e++)f(W.location+$e,he.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let $e=0;$e<W.locationSize;$e++)m(W.location+$e);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let $e=0;$e<W.locationSize;$e++)S(W.location+$e,ue/W.locationSize,V,Y,Re*Z,(Fe+ue/W.locationSize*$e)*Z,de)}else{if(z.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)f(W.location+he,z.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let he=0;he<W.locationSize;he++)m(W.location+he);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let he=0;he<W.locationSize;he++)S(W.location+he,ue/W.locationSize,V,Y,ue*Z,ue/W.locationSize*he*Z,de)}}else if(H!==void 0){let Y=H[Q];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(W.location,Y);break;case 3:n.vertexAttrib3fv(W.location,Y);break;case 4:n.vertexAttrib4fv(W.location,Y);break;default:n.vertexAttrib1fv(W.location,Y)}}}}E()}function I(){C();for(let y in i){let T=i[y];for(let k in T){let L=T[k];for(let B in L)u(L[B].object),delete L[B];delete T[k]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let T=i[y.id];for(let k in T){let L=T[k];for(let B in L)u(L[B].object),delete L[B];delete T[k]}delete i[y.id]}function x(y){for(let T in i){let k=i[T];if(k[y.id]===void 0)continue;let L=k[y.id];for(let B in L)u(L[B].object),delete L[B];delete k[y.id]}}function C(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function J0(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Z0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==In&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let C=x===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==ai&&!C)}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:I,maxSamples:A}}function Q0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Rn,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let E=r?0:i,S=E*4,b=f.clippingState||null;c.value=b,b=u(g,d,S,p);for(let I=0;I!==S;++I)b[I]=t[I];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,b=p;S!==v;++S,b+=4)a.copy(h[S]).applyMatrix4(E,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ev(n){let e=new WeakMap;function t(a,o){return o===uc?a.mapping=Ns:o===dc&&(a.mapping=Fs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===uc||o===dc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new jc(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Hs=class extends Fa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,mu=[.125,.215,.35,.446,.526,.582],qi=20,Xo=new Hs,gu=new qe,Yo=null,Ko=0,Jo=0,Zo=!1,Gi=(1+Math.sqrt(5))/2,Cs=1/Gi,vu=[new U(-Gi,Cs,0),new U(Gi,Cs,0),new U(-Cs,0,Gi),new U(Cs,0,Gi),new U(0,Gi,-Cs),new U(0,Gi,Cs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Yo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yo,Ko,Jo),this._renderer.xr.enabled=Zo,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:ts,format:In,colorSpace:qs,depthBuffer:!1},s=bu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(r)),this._blurMaterial=nv(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Xo)}_sceneToCubeUV(e,t,i,s){let o=new zt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(gu),u.toneMapping=Gn,u.autoClear=!1;let p=new Ai({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new ct(new Ki,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(gu),v=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):E===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let S=this._cubeSize;_a(s,E*S,f>2?S:0,S,S),u.setRenderTarget(s),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ns||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;_a(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Xo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vu[(s-r-1)%vu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);let f=[],E=0;for(let x=0;x<qi;++x){let C=x/v,_=Math.exp(-C*C/2);f.push(_),x===0?E+=_:x<m&&(E+=2*_)}for(let x=0;x<f.length;x++)f[x]=f[x]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let b=this._sizeLods[s],I=3*b*(s>S-Rs?s-S+Rs:0),A=4*(this._cubeSize-b);_a(t,I,A,3*b,2*b),c.setRenderTarget(t),c.render(h,Xo)}};function tv(n){let e=[],t=[],i=[],s=n,r=n-Rs+1+mu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Rs?c=mu[a-n+Rs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,f=1,E=new Float32Array(v*g*p),S=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let A=0;A<p;A++){let x=A%3*2/3-1,C=A>2?0:-1,_=[x,C,0,x+2/3,C,0,x+2/3,C+1,0,x,C,0,x+2/3,C+1,0,x,C+1,0];E.set(_,v*g*A),S.set(d,m*g*A);let y=[A,A,A,A,A,A];b.set(y,f*g*A)}let I=new jn;I.setAttribute("position",new en(E,v)),I.setAttribute("uv",new en(S,m)),I.setAttribute("faceIndex",new en(b,f)),e.push(I),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bu(n,e,t){let i=new Nt(n,e,t);return i.texture.mapping=Xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _a(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function nv(n,e,t){let i=new Float32Array(qi),s=new U(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function xu(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function _u(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function iv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===uc||c===dc,u=c===Ns||c===Fs;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Vs(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Vs(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function sv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rv(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(h){let d=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let S=0,b=E.length;S<b;S+=3){let I=E[S+0],A=E[S+1],x=E[S+2];d.push(I,A,A,x,x,I)}}else if(g!==void 0){let E=g.array;v=g.version;for(let S=0,b=E.length/3-1;S<b;S+=3){let I=S+0,A=S+1,x=S+2;d.push(I,A,A,x,x,I)}}else return;let m=new(rd(d)?Na:Ua)(d,1);m.version=v;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function av(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*v[E];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ov(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function cv(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let _=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let b=o.attributes.position.count*S,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*I*4*h),x=new La(A,b,I,h);x.type=ai,x.needsUpdate=!0;let C=S*4;for(let y=0;y<h;y++){let T=m[y],k=f[y],L=E[y],B=b*I*4*y;for(let G=0;G<T.count;G++){let H=G*C;p===!0&&(s.fromBufferAttribute(T,G),A[B+H+0]=s.x,A[B+H+1]=s.y,A[B+H+2]=s.z,A[B+H+3]=0),g===!0&&(s.fromBufferAttribute(k,G),A[B+H+4]=s.x,A[B+H+5]=s.y,A[B+H+6]=s.z,A[B+H+7]=0),v===!0&&(s.fromBufferAttribute(L,G),A[B+H+8]=s.x,A[B+H+9]=s.y,A[B+H+10]=s.z,A[B+H+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Ne(b,I)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function lv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Gs=class extends sn{constructor(e,t,i,s,r,a,o,c,l,u=Is){if(u!==Is&&u!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Is&&(i=ui),i===void 0&&u===ks&&(i=Os),super(null,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ut,this.minFilter=c!==void 0?c:Ut,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ld=new sn,yu=new Gs(1,1),hd=new La,ud=new $c,dd=new Oa,Mu=[],Su=[],wu=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ka(n,e){let t=Su[e];t===void 0&&(t=new Int32Array(e),Su[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Tu.set(i),n.uniformMatrix2fv(this.addr,!1,Tu),Rt(t,i)}}function mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Eu.set(i),n.uniformMatrix3fv(this.addr,!1,Eu),Rt(t,i)}}function gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;wu.set(i),n.uniformMatrix4fv(this.addr,!1,wu),Rt(t,i)}}function vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function Ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yu.compareFunction=nd,r=yu):r=ld,t.setTexture2D(e||r,s)}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ud,s)}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||dd,s)}function Cv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hd,s)}function Rv(n){switch(n){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return bv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return Mv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(n,e){n.uniform1fv(this.addr,e)}function Iv(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function Lv(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function Dv(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function Uv(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nv(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fv(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ov(n,e){n.uniform1iv(this.addr,e)}function kv(n,e){n.uniform2iv(this.addr,e)}function zv(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function Hv(n,e){n.uniform1uiv(this.addr,e)}function Vv(n,e){n.uniform2uiv(this.addr,e)}function Gv(n,e){n.uniform3uiv(this.addr,e)}function Wv(n,e){n.uniform4uiv(this.addr,e)}function $v(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ld,r[a])}function qv(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ud,r[a])}function jv(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||dd,r[a])}function Xv(n,e,t){let i=this.cache,s=e.length,r=Ka(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hd,r[a])}function Yv(n){switch(n){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Bv;case 5125:return Hv;case 36294:return Vv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Xv}}var Xc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}},Yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Qo=/(\w+)(\])?(\[|\.)?/g;function Au(n,e){n.seq.push(e),n.map[e.id]=e}function Kv(n,e,t){let i=n.name,s=i.length;for(Qo.lastIndex=0;;){let r=Qo.exec(i),a=Qo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Au(t,l===void 0?new Xc(o,n,e):new Yc(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Kc(o),Au(t,h)),t=h}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Kv(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Cu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Jv=37297,Zv=0;function Qv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ru=new He;function eb(n){et._getMatrix(Ru,et.workingColorSpace,n);let e=`mat3( ${Ru.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Ya:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Qv(n.getShaderSource(e),a)}else return s}function tb(n,e){let t=eb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nb(n,e){let t;switch(e){case dp:t="Linear";break;case fp:t="Reinhard";break;case pp:t="Cineon";break;case mp:t="ACESFilmic";break;case vp:t="AgX";break;case bp:t="Neutral";break;case gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new U;function ib(){et.getLuminanceCoefficients(ya);let n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function rb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ab(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Mr(n){return n!==""}function Iu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(n){return n.replace(ob,lb)}var cb=new Map;function lb(n,e){let t=We[e];if(t===void 0){let i=cb.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jc(t)}var hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(n){return n.replace(hb,ub)}function ub(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function db(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$f?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function fb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case Fs:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pb(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function mb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gu:e="ENVMAP_BLENDING_MULTIPLY";break;case hp:e="ENVMAP_BLENDING_MIX";break;case up:e="ENVMAP_BLENDING_ADD";break}return e}function gb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=db(t),l=fb(t),u=pb(t),h=mb(t),d=gb(t),p=sb(t),g=rb(r),v=s.createProgram(),m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),f.length>0&&(f+=`
`)):(m=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),f=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?We.tonemapping_pars_fragment:"",t.toneMapping!==Gn?nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,tb("linearToOutputTexel",t.outputColorSpace),ib(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=Jc(a),a=Iu(a,t),a=Lu(a,t),o=Jc(o),o=Iu(o,t),o=Lu(o,t),a=Du(a),o=Du(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=E+m+a,b=E+f+o,I=Cu(s,s.VERTEX_SHADER,S),A=Cu(s,s.FRAGMENT_SHADER,b);s.attachShader(v,I),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function x(T){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(I).trim(),B=s.getShaderInfoLog(A).trim(),G=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,A);else{let Q=Pu(s,I,"vertex"),W=Pu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+Q+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||B==="")&&(H=!1);H&&(T.diagnostics={runnable:G,programLog:k,vertexShader:{log:L,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(I),s.deleteShader(A),C=new Ds(s,v),_=ab(s,v)}let C;this.getUniforms=function(){return C===void 0&&x(this),C};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Jv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=A,this}var bb=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qc(e),t.set(e,i)),i}},Qc=class{constructor(e){this.id=bb++,this.code=e,this.usedTimes=0}};function xb(n,e,t,i,s,r,a){let o=new Da,c=new Zc,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,T,k,L){let B=k.fog,G=L.geometry,H=_.isMeshStandardMaterial?k.environment:null,Q=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),W=Q&&Q.mapping===Xa?Q.image.height:null,z=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ue=Y!==void 0?Y.length:0,ne=0;G.morphAttributes.position!==void 0&&(ne=1),G.morphAttributes.normal!==void 0&&(ne=2),G.morphAttributes.color!==void 0&&(ne=3);let oe,V,Z,de;if(z){let at=Hn[z];oe=at.vertexShader,V=at.fragmentShader}else oe=_.vertexShader,V=_.fragmentShader,c.update(_),Z=c.getVertexShaderID(_),de=c.getFragmentShaderID(_);let he=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),Fe=L.isInstancedMesh===!0,$e=L.isBatchedMesh===!0,dt=!!_.map,Xe=!!_.matcap,xt=!!Q,O=!!_.aoMap,vn=!!_.lightMap,Ye=!!_.bumpMap,Ke=!!_.normalMap,De=!!_.displacementMap,mt=!!_.emissiveMap,Le=!!_.metalnessMap,R=!!_.roughnessMap,M=_.anisotropy>0,$=_.clearcoat>0,ie=_.dispersion>0,re=_.iridescence>0,te=_.sheen>0,Ae=_.transmission>0,me=M&&!!_.anisotropyMap,_e=$&&!!_.clearcoatMap,Qe=$&&!!_.clearcoatNormalMap,ce=$&&!!_.clearcoatRoughnessMap,ye=re&&!!_.iridescenceMap,Ue=re&&!!_.iridescenceThicknessMap,Oe=te&&!!_.sheenColorMap,Me=te&&!!_.sheenRoughnessMap,Je=!!_.specularMap,Ge=!!_.specularColorMap,ft=!!_.specularIntensityMap,D=Ae&&!!_.transmissionMap,pe=Ae&&!!_.thicknessMap,K=!!_.gradientMap,se=!!_.alphaMap,be=_.alphaTest>0,ge=!!_.alphaHash,ze=!!_.extensions,Mt=Gn;_.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let $t={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:V,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:$e,batchingColor:$e&&L._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&L.instanceColor!==null,instancingMorph:Fe&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:qs,alphaToCoverage:!!_.alphaToCoverage,map:dt,matcap:Xe,envMap:xt,envMapMode:xt&&Q.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:vn,bumpMap:Ye,normalMap:Ke,displacementMap:d&&De,emissiveMap:mt,normalMapObjectSpace:Ke&&_.normalMapType===Mp,normalMapTangentSpace:Ke&&_.normalMapType===td,metalnessMap:Le,roughnessMap:R,anisotropy:M,anisotropyMap:me,clearcoat:$,clearcoatMap:_e,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ce,dispersion:ie,iridescence:re,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:te,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:Je,specularColorMap:Ge,specularIntensityMap:ft,transmission:Ae,transmissionMap:D,thicknessMap:pe,gradientMap:K,opaque:_.transparent===!1&&_.blending===Ps&&_.alphaToCoverage===!1,alphaMap:se,alphaTest:be,alphaHash:ge,combine:_.combine,mapUv:dt&&v(_.map.channel),aoMapUv:O&&v(_.aoMap.channel),lightMapUv:vn&&v(_.lightMap.channel),bumpMapUv:Ye&&v(_.bumpMap.channel),normalMapUv:Ke&&v(_.normalMap.channel),displacementMapUv:De&&v(_.displacementMap.channel),emissiveMapUv:mt&&v(_.emissiveMap.channel),metalnessMapUv:Le&&v(_.metalnessMap.channel),roughnessMapUv:R&&v(_.roughnessMap.channel),anisotropyMapUv:me&&v(_.anisotropyMap.channel),clearcoatMapUv:_e&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(_.sheenRoughnessMap.channel),specularMapUv:Je&&v(_.specularMap.channel),specularColorMapUv:Ge&&v(_.specularColorMap.channel),specularIntensityMapUv:ft&&v(_.specularIntensityMap.channel),transmissionMapUv:D&&v(_.transmissionMap.channel),thicknessMapUv:pe&&v(_.thicknessMap.channel),alphaMapUv:se&&v(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ke||M),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(dt||se),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Re,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:dt&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:mt&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dn,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ze&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&_.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function f(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)y.push(T),y.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(E(y,_),S(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function E(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function S(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let y=g[_.type],T;if(y){let k=Hn[y];T=lm.clone(k.uniforms)}else T=_.uniforms;return T}function I(_,y){let T;for(let k=0,L=u.length;k<L;k++){let B=u[k];if(B.cacheKey===y){T=B,++T.usedTimes;break}}return T===void 0&&(T=new vb(n,y,_,r),u.push(T)),T}function A(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function x(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:I,releaseProgram:A,releaseShaderCache:x,programs:u,dispose:C}}function _b(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,g,v,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),e++,f}function o(h,d,p,g,v,m){let f=a(h,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,v,m){let f=a(h,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||yb),i.length>1&&i.sort(d||Nu),s.length>1&&s.sort(d||Nu)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Mb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Fu,n.set(i,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function wb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Eb=0;function Tb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ab(n){let e=new Sb,t=wb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new bt,a=new bt;function o(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,E=0,S=0,b=0,I=0,A=0,x=0;l.sort(Tb);for(let _=0,y=l.length;_<y;_++){let T=l[_],k=T.color,L=T.intensity,B=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=k.r*L,h+=k.g*L,d+=k.b*L;else if(T.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(T.sh.coefficients[H],L);x++}else if(T.isDirectionalLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,W=t.get(T);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=T.shadow.matrix,E++}i.directional[p]=H,p++}else if(T.isSpotLight){let H=e.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(k).multiplyScalar(L),H.distance=B,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,i.spot[v]=H;let Q=T.shadow;if(T.map&&(i.spotLightMap[I]=T.map,I++,Q.updateMatrices(T),T.castShadow&&A++),i.spotLightMatrix[v]=Q.matrix,T.castShadow){let W=t.get(T);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=G,b++}v++}else if(T.isRectAreaLight){let H=e.get(T);H.color.copy(k).multiplyScalar(L),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=H,m++}else if(T.isPointLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let Q=T.shadow,W=t.get(T);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=H,g++}else if(T.isHemisphereLight){let H=e.get(T);H.skyColor.copy(T.color).multiplyScalar(L),H.groundColor.copy(T.groundColor).multiplyScalar(L),i.hemi[f]=H,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==b||C.numSpotMaps!==I||C.numLightProbes!==x)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=b+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=x,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=b,C.numSpotMaps=I,C.numLightProbes=x,i.version=Eb++)}function c(l,u){let h=0,d=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,E=l.length;f<E;f++){let S=l[f];if(S.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(S.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let b=i.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Ou(n){let e=new Ab(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Cb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ou(n),e.set(s,[o])):r>=a.length?(o=new Ou(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var el=class extends Yi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Yi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pb=`uniform sampler2D shadow_pass;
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
}`;function Ib(n,e,t){let i=new Pr,s=new Ne,r=new Ne,a=new rt,o=new el({depthPacking:yp}),c=new tl,l={},u=t.maxTextureSize,h={[Wn]:Xt,[Xt]:Wn,[dn]:dn},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Rb,fragmentShader:Pb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new jn;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let f=this.type;this.render=function(A,x,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ln),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=f!==ri&&this.type===ri,B=f===ri&&this.type!==ri;for(let G=0,H=A.length;G<H;G++){let Q=A[G],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let z=W.getFrameExtents();if(s.multiply(z),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,W.mapSize.y=r.y)),W.map===null||L===!0||B===!0){let ue=this.type!==ri?{minFilter:Ut,magFilter:Ut}:{};W.map!==null&&W.map.dispose(),W.map=new Nt(s.x,s.y,ue),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let Y=W.getViewportCount();for(let ue=0;ue<Y;ue++){let ne=W.getViewport(ue);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),k.viewport(a),W.updateMatrices(Q,ue),i=W.getFrustum(),b(x,C,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===ri&&E(W,C),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,T)};function E(A,x){let C=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Nt(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,C,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,C,p,v,null)}function S(A,x,C,_){let y=null,T=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)y=T;else if(y=C.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let k=y.uuid,L=x.uuid,B=l[k];B===void 0&&(B={},l[k]=B);let G=B[L];G===void 0&&(G=y.clone(),B[L]=G,x.addEventListener("dispose",I)),y=G}if(y.visible=x.visible,y.wireframe=x.wireframe,_===ri?y.side=x.shadowSide!==null?x.shadowSide:x.side:y.side=x.shadowSide!==null?x.shadowSide:h[x.side],y.alphaMap=x.alphaMap,y.alphaTest=x.alphaTest,y.map=x.map,y.clipShadows=x.clipShadows,y.clippingPlanes=x.clippingPlanes,y.clipIntersection=x.clipIntersection,y.displacementMap=x.displacementMap,y.displacementScale=x.displacementScale,y.displacementBias=x.displacementBias,y.wireframeLinewidth=x.wireframeLinewidth,y.linewidth=x.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=n.properties.get(y);k.light=C}return y}function b(A,x,C,_,y){if(A.visible===!1)return;if(A.layers.test(x.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let L=e.update(A),B=A.material;if(Array.isArray(B)){let G=L.groups;for(let H=0,Q=G.length;H<Q;H++){let W=G[H],z=B[W.materialIndex];if(z&&z.visible){let Y=S(A,z,_,y);A.onBeforeShadow(n,A,x,C,L,Y,W),n.renderBufferDirect(C,null,L,Y,A,W),A.onAfterShadow(n,A,x,C,L,Y,W)}}}else if(B.visible){let G=S(A,B,_,y);A.onBeforeShadow(n,A,x,C,L,G,null),n.renderBufferDirect(C,null,L,G,A,null),A.onAfterShadow(n,A,x,C,L,G,null)}}let k=A.children;for(let L=0,B=k.length;L<B;L++)b(k[L],x,C,_,y)}function I(A){A.target.removeEventListener("dispose",I);for(let C in l){let _=l[C],y=A.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Lb={[sc]:rc,[ac]:lc,[oc]:hc,[Us]:cc,[rc]:sc,[lc]:ac,[hc]:oc,[cc]:Us};function Db(n,e){function t(){let D=!1,pe=new rt,K=null,se=new rt(0,0,0,0);return{setMask:function(be){K!==be&&!D&&(n.colorMask(be,be,be,be),K=be)},setLocked:function(be){D=be},setClear:function(be,ge,ze,Mt,$t){$t===!0&&(be*=Mt,ge*=Mt,ze*=Mt),pe.set(be,ge,ze,Mt),se.equals(pe)===!1&&(n.clearColor(be,ge,ze,Mt),se.copy(pe))},reset:function(){D=!1,K=null,se.set(-1,0,0,0)}}}function i(){let D=!1,pe=!1,K=null,se=null,be=null;return{setReversed:function(ge){if(pe!==ge){let ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let Mt=be;be=null,this.setClear(Mt)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?he(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(ge){K!==ge&&!D&&(n.depthMask(ge),K=ge)},setFunc:function(ge){if(pe&&(ge=Lb[ge]),se!==ge){switch(ge){case sc:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ge}},setLocked:function(ge){D=ge},setClear:function(ge){be!==ge&&(pe&&(ge=1-ge),n.clearDepth(ge),be=ge)},reset:function(){D=!1,K=null,se=null,be=null,pe=!1}}}function s(){let D=!1,pe=null,K=null,se=null,be=null,ge=null,ze=null,Mt=null,$t=null;return{setTest:function(at){D||(at?he(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(at){pe!==at&&!D&&(n.stencilMask(at),pe=at)},setFunc:function(at,wn,Zn){(K!==at||se!==wn||be!==Zn)&&(n.stencilFunc(at,wn,Zn),K=at,se=wn,be=Zn)},setOp:function(at,wn,Zn){(ge!==at||ze!==wn||Mt!==Zn)&&(n.stencilOp(at,wn,Zn),ge=at,ze=wn,Mt=Zn)},setLocked:function(at){D=at},setClear:function(at){$t!==at&&(n.clearStencil(at),$t=at)},reset:function(){D=!1,pe=null,K=null,se=null,be=null,ge=null,ze=null,Mt=null,$t=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,S=null,b=null,I=null,A=null,x=new qe(0,0,0),C=0,_=!1,y=null,T=null,k=null,L=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let z=null,Y={},ue=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),oe=new rt().fromArray(ue),V=new rt().fromArray(ne);function Z(D,pe,K,se){let be=new Uint8Array(4),ge=n.createTexture();n.bindTexture(D,ge),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<K;ze++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(pe+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return ge}let de={};de[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(Us),Ye(!1),Ke(zh),he(n.CULL_FACE),O(Ln);function he(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Re(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Fe(D,pe){return h[D]!==pe?(n.bindFramebuffer(D,pe),h[D]=pe,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function $e(D,pe){let K=p,se=!1;if(D){K=d.get(pe),K===void 0&&(K=[],d.set(pe,K));let be=D.textures;if(K.length!==be.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,ze=be.length;ge<ze;ge++)K[ge]=n.COLOR_ATTACHMENT0+ge;K.length=be.length,se=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,se=!0);se&&n.drawBuffers(K)}function dt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Xe={[Wi]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};Xe[Yf]=n.MIN,Xe[Kf]=n.MAX;let xt={[Jf]:n.ZERO,[Zf]:n.ONE,[Qf]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[rp]:n.SRC_ALPHA_SATURATE,[ip]:n.DST_COLOR,[tp]:n.DST_ALPHA,[ep]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[sp]:n.ONE_MINUS_DST_COLOR,[np]:n.ONE_MINUS_DST_ALPHA,[ap]:n.CONSTANT_COLOR,[op]:n.ONE_MINUS_CONSTANT_COLOR,[cp]:n.CONSTANT_ALPHA,[lp]:n.ONE_MINUS_CONSTANT_ALPHA};function O(D,pe,K,se,be,ge,ze,Mt,$t,at){if(D===Ln){v===!0&&(Re(n.BLEND),v=!1);return}if(v===!1&&(he(n.BLEND),v=!0),D!==qf){if(D!==m||at!==_){if((f!==Wi||b!==Wi)&&(n.blendEquation(n.FUNC_ADD),f=Wi,b=Wi),at)switch(D){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,S=null,I=null,A=null,x.set(0,0,0),C=0,m=D,_=at}return}be=be||pe,ge=ge||K,ze=ze||se,(pe!==f||be!==b)&&(n.blendEquationSeparate(Xe[pe],Xe[be]),f=pe,b=be),(K!==E||se!==S||ge!==I||ze!==A)&&(n.blendFuncSeparate(xt[K],xt[se],xt[ge],xt[ze]),E=K,S=se,I=ge,A=ze),(Mt.equals(x)===!1||$t!==C)&&(n.blendColor(Mt.r,Mt.g,Mt.b,$t),x.copy(Mt),C=$t),m=D,_=!1}function vn(D,pe){D.side===dn?Re(n.CULL_FACE):he(n.CULL_FACE);let K=D.side===Xt;pe&&(K=!K),Ye(K),D.blending===Ps&&D.transparent===!1?O(Ln):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let se=D.stencilWrite;o.setTest(se),se&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),mt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function Ke(D){D!==Gf?(he(n.CULL_FACE),D!==T&&(D===zh?n.cullFace(n.BACK):D===Wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),T=D}function De(D){D!==k&&(H&&n.lineWidth(D),k=D)}function mt(D,pe,K){D?(he(n.POLYGON_OFFSET_FILL),(L!==pe||B!==K)&&(n.polygonOffset(pe,K),L=pe,B=K)):Re(n.POLYGON_OFFSET_FILL)}function Le(D){D?he(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function R(D){D===void 0&&(D=n.TEXTURE0+G-1),z!==D&&(n.activeTexture(D),z=D)}function M(D,pe,K){K===void 0&&(z===null?K=n.TEXTURE0+G-1:K=z);let se=Y[K];se===void 0&&(se={type:void 0,texture:void 0},Y[K]=se),(se.type!==D||se.texture!==pe)&&(z!==K&&(n.activeTexture(K),z=K),n.bindTexture(D,pe||de[D]),se.type=D,se.texture=pe)}function $(){let D=Y[z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){oe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),oe.copy(D))}function Me(D){V.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),V.copy(D))}function Je(D,pe){let K=l.get(pe);K===void 0&&(K=new WeakMap,l.set(pe,K));let se=K.get(D);se===void 0&&(se=n.getUniformBlockIndex(pe,D.name),K.set(D,se))}function Ge(D,pe){let se=l.get(pe).get(D);c.get(pe)!==se&&(n.uniformBlockBinding(pe,se,D.__bindingPointIndex),c.set(pe,se))}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},z=null,Y={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,S=null,b=null,I=null,A=null,x=new qe(0,0,0),C=0,_=!1,y=null,T=null,k=null,L=null,B=null,oe.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Re,bindFramebuffer:Fe,drawBuffers:$e,useProgram:dt,setBlending:O,setMaterial:vn,setFlipSided:Ye,setCullFace:Ke,setLineWidth:De,setPolygonOffset:mt,setScissorTest:Le,activeTexture:R,bindTexture:M,unbindTexture:$,compressedTexImage2D:ie,compressedTexImage3D:re,texImage2D:ye,texImage3D:Ue,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:Qe,texStorage3D:ce,texSubImage2D:te,texSubImage3D:Ae,compressedTexSubImage2D:me,compressedTexSubImage3D:_e,scissor:Oe,viewport:Me,reset:ft}}function ku(n,e,t,i){let s=Ub(i);switch(t){case Xu:return n*e;case Ku:return n*e;case Ju:return n*e*2;case Zu:return n*e/s.components*s.byteLength;case _l:return n*e/s.components*s.byteLength;case Qu:return n*e*2/s.components*s.byteLength;case yl:return n*e*2/s.components*s.byteLength;case Yu:return n*e*3/s.components*s.byteLength;case In:return n*e*4/s.components*s.byteLength;case Ml:return n*e*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:case bc:return Math.max(n,16)*Math.max(e,8)/4;case mc:case vc:return Math.max(n,8)*Math.max(e,8)/2;case xc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ed:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ub(n){switch(n){case hi:case $u:return{byteLength:1,components:1};case Tr:case qu:case ts:return{byteLength:2,components:1};case bl:case xl:return{byteLength:2,components:4};case ui:case vl:case ai:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Nb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):Pa("canvas")}function v(R,M,$){let ie=1,re=Le(R);if((re.width>$||re.height>$)&&(ie=$/Math.max(re.width,re.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let te=Math.floor(ie*re.width),Ae=Math.floor(ie*re.height);h===void 0&&(h=g(te,Ae));let me=M?g(te,Ae):h;return me.width=te,me.height=Ae,me.getContext("2d").drawImage(R,0,0,te,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+Ae+")."),me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,M,$,ie,re=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te=M;if(M===n.RED&&($===n.FLOAT&&(te=n.R32F),$===n.HALF_FLOAT&&(te=n.R16F),$===n.UNSIGNED_BYTE&&(te=n.R8)),M===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.R8UI),$===n.UNSIGNED_SHORT&&(te=n.R16UI),$===n.UNSIGNED_INT&&(te=n.R32UI),$===n.BYTE&&(te=n.R8I),$===n.SHORT&&(te=n.R16I),$===n.INT&&(te=n.R32I)),M===n.RG&&($===n.FLOAT&&(te=n.RG32F),$===n.HALF_FLOAT&&(te=n.RG16F),$===n.UNSIGNED_BYTE&&(te=n.RG8)),M===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.RG8UI),$===n.UNSIGNED_SHORT&&(te=n.RG16UI),$===n.UNSIGNED_INT&&(te=n.RG32UI),$===n.BYTE&&(te=n.RG8I),$===n.SHORT&&(te=n.RG16I),$===n.INT&&(te=n.RG32I)),M===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.RGB8UI),$===n.UNSIGNED_SHORT&&(te=n.RGB16UI),$===n.UNSIGNED_INT&&(te=n.RGB32UI),$===n.BYTE&&(te=n.RGB8I),$===n.SHORT&&(te=n.RGB16I),$===n.INT&&(te=n.RGB32I)),M===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),$===n.UNSIGNED_INT&&(te=n.RGBA32UI),$===n.BYTE&&(te=n.RGBA8I),$===n.SHORT&&(te=n.RGBA16I),$===n.INT&&(te=n.RGBA32I)),M===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),M===n.RGBA){let Ae=re?Ya:et.getTransfer(ie);$===n.FLOAT&&(te=n.RGBA32F),$===n.HALF_FLOAT&&(te=n.RGBA16F),$===n.UNSIGNED_BYTE&&(te=Ae===lt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(R,M){let $;return R?M===null||M===ui||M===Os?$=n.DEPTH24_STENCIL8:M===ai?$=n.DEPTH32F_STENCIL8:M===Tr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ui||M===Os?$=n.DEPTH_COMPONENT24:M===ai?$=n.DEPTH_COMPONENT32F:M===Tr&&($=n.DEPTH_COMPONENT16),$}function I(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ut&&R.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),C(M),M.isVideoTexture&&u.delete(M)}function x(R){let M=R.target;M.removeEventListener("dispose",x),y(M)}function C(R){let M=i.get(R);if(M.__webglInit===void 0)return;let $=R.source,ie=d.get($);if(ie){let re=ie[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&_(R),Object.keys(ie).length===0&&d.delete($)}i.remove(R)}function _(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let $=R.source,ie=d.get($);delete ie[M.__cacheKey],a.memory.textures--}function y(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let re=0;re<M.__webglFramebuffer[ie].length;re++)n.deleteFramebuffer(M.__webglFramebuffer[ie][re]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let $=R.textures;for(let ie=0,re=$.length;ie<re;ie++){let te=i.get($[ie]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove($[ie])}i.remove(R)}let T=0;function k(){T=0}function L(){let R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function B(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function G(R,M){let $=i.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){let ie=R.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V($,R,M);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+M)}function H(R,M){let $=i.get(R);if(R.version>0&&$.__version!==R.version){V($,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+M)}function Q(R,M){let $=i.get(R);if(R.version>0&&$.__version!==R.version){V($,R,M);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+M)}function W(R,M){let $=i.get(R);if(R.version>0&&$.__version!==R.version){Z($,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+M)}let z={[fc]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},Y={[Ut]:n.NEAREST,[xp]:n.NEAREST_MIPMAP_NEAREST,[ta]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[To]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},ue={[Sp]:n.NEVER,[Rp]:n.ALWAYS,[wp]:n.LESS,[nd]:n.LEQUAL,[Ep]:n.EQUAL,[Cp]:n.GEQUAL,[Tp]:n.GREATER,[Ap]:n.NOTEQUAL};function ne(R,M){if(M.type===ai&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===To||M.magFilter===ta||M.magFilter===Xi||M.minFilter===Vn||M.minFilter===To||M.minFilter===ta||M.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,z[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,z[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,z[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Y[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Y[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ut||M.minFilter!==ta&&M.minFilter!==Xi||M.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function oe(R,M){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let ie=M.source,re=d.get(ie);re===void 0&&(re={},d.set(ie,re));let te=B(M);if(te!==R.__cacheKey){re[te]===void 0&&(re[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),re[te].usedTimes++;let Ae=re[R.__cacheKey];Ae!==void 0&&(re[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&_(M)),R.__cacheKey=te,R.__webglTexture=re[te].texture}return $}function V(R,M,$){let ie=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=n.TEXTURE_3D);let re=oe(R,M),te=M.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+$);let Ae=i.get(te);if(te.version!==Ae.__version||re===!0){t.activeTexture(n.TEXTURE0+$);let me=et.getPrimaries(et.workingColorSpace),_e=M.colorSpace===Ei?null:et.getPrimaries(M.colorSpace),Qe=M.colorSpace===Ei||me===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ce=v(M.image,!1,s.maxTextureSize);ce=mt(M,ce);let ye=r.convert(M.format,M.colorSpace),Ue=r.convert(M.type),Oe=S(M.internalFormat,ye,Ue,M.colorSpace,M.isVideoTexture);ne(ie,M);let Me,Je=M.mipmaps,Ge=M.isVideoTexture!==!0,ft=Ae.__version===void 0||re===!0,D=te.dataReady,pe=I(M,ce);if(M.isDepthTexture)Oe=b(M.format===ks,M.type),ft&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Oe,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ce.width,ce.height,0,ye,Ue,null));else if(M.isDataTexture)if(Je.length>0){Ge&&ft&&t.texStorage2D(n.TEXTURE_2D,pe,Oe,Je[0].width,Je[0].height);for(let K=0,se=Je.length;K<se;K++)Me=Je[K],Ge?D&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Me.width,Me.height,ye,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,K,Oe,Me.width,Me.height,0,ye,Ue,Me.data);M.generateMipmaps=!1}else Ge?(ft&&t.texStorage2D(n.TEXTURE_2D,pe,Oe,ce.width,ce.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce.width,ce.height,ye,Ue,ce.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,ce.width,ce.height,0,ye,Ue,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ge&&ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Oe,Je[0].width,Je[0].height,ce.depth);for(let K=0,se=Je.length;K<se;K++)if(Me=Je[K],M.format!==In)if(ye!==null)if(Ge){if(D)if(M.layerUpdates.size>0){let be=ku(Me.width,Me.height,M.format,M.type);for(let ge of M.layerUpdates){let ze=Me.data.subarray(ge*be/Me.data.BYTES_PER_ELEMENT,(ge+1)*be/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,ge,Me.width,Me.height,1,ye,ze)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Me.width,Me.height,ce.depth,ye,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Oe,Me.width,Me.height,ce.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Me.width,Me.height,ce.depth,ye,Ue,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Oe,Me.width,Me.height,ce.depth,0,ye,Ue,Me.data)}else{Ge&&ft&&t.texStorage2D(n.TEXTURE_2D,pe,Oe,Je[0].width,Je[0].height);for(let K=0,se=Je.length;K<se;K++)Me=Je[K],M.format!==In?ye!==null?Ge?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?D&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Me.width,Me.height,ye,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,K,Oe,Me.width,Me.height,0,ye,Ue,Me.data)}else if(M.isDataArrayTexture)if(Ge){if(ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Oe,ce.width,ce.height,ce.depth),D)if(M.layerUpdates.size>0){let K=ku(ce.width,ce.height,M.format,M.type);for(let se of M.layerUpdates){let be=ce.data.subarray(se*K/ce.data.BYTES_PER_ELEMENT,(se+1)*K/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,ye,Ue,be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,Ue,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ce.width,ce.height,ce.depth,0,ye,Ue,ce.data);else if(M.isData3DTexture)Ge?(ft&&t.texStorage3D(n.TEXTURE_3D,pe,Oe,ce.width,ce.height,ce.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,Ue,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ce.width,ce.height,ce.depth,0,ye,Ue,ce.data);else if(M.isFramebufferTexture){if(ft)if(Ge)t.texStorage2D(n.TEXTURE_2D,pe,Oe,ce.width,ce.height);else{let K=ce.width,se=ce.height;for(let be=0;be<pe;be++)t.texImage2D(n.TEXTURE_2D,be,Oe,K,se,0,ye,Ue,null),K>>=1,se>>=1}}else if(Je.length>0){if(Ge&&ft){let K=Le(Je[0]);t.texStorage2D(n.TEXTURE_2D,pe,Oe,K.width,K.height)}for(let K=0,se=Je.length;K<se;K++)Me=Je[K],Ge?D&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ye,Ue,Me):t.texImage2D(n.TEXTURE_2D,K,Oe,ye,Ue,Me);M.generateMipmaps=!1}else if(Ge){if(ft){let K=Le(ce);t.texStorage2D(n.TEXTURE_2D,pe,Oe,K.width,K.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ue,ce)}else t.texImage2D(n.TEXTURE_2D,0,Oe,ye,Ue,ce);m(M)&&f(ie),Ae.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Z(R,M,$){if(M.image.length!==6)return;let ie=oe(R,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);let te=i.get(re);if(re.version!==te.__version||ie===!0){t.activeTexture(n.TEXTURE0+$);let Ae=et.getPrimaries(et.workingColorSpace),me=M.colorSpace===Ei?null:et.getPrimaries(M.colorSpace),_e=M.colorSpace===Ei||Ae===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let se=0;se<6;se++)!Qe&&!ce?ye[se]=v(M.image[se],!0,s.maxCubemapSize):ye[se]=ce?M.image[se].image:M.image[se],ye[se]=mt(M,ye[se]);let Ue=ye[0],Oe=r.convert(M.format,M.colorSpace),Me=r.convert(M.type),Je=S(M.internalFormat,Oe,Me,M.colorSpace),Ge=M.isVideoTexture!==!0,ft=te.__version===void 0||ie===!0,D=re.dataReady,pe=I(M,Ue);ne(n.TEXTURE_CUBE_MAP,M);let K;if(Qe){Ge&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Je,Ue.width,Ue.height);for(let se=0;se<6;se++){K=ye[se].mipmaps;for(let be=0;be<K.length;be++){let ge=K[be];M.format!==In?Oe!==null?Ge?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,0,0,ge.width,ge.height,Oe,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,Je,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,0,0,ge.width,ge.height,Oe,Me,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,Je,ge.width,ge.height,0,Oe,Me,ge.data)}}}else{if(K=M.mipmaps,Ge&&ft){K.length>0&&pe++;let se=Le(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Je,se.width,se.height)}for(let se=0;se<6;se++)if(ce){Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ye[se].width,ye[se].height,Oe,Me,ye[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,ye[se].width,ye[se].height,0,Oe,Me,ye[se].data);for(let be=0;be<K.length;be++){let ze=K[be].image[se].image;Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,0,0,ze.width,ze.height,Oe,Me,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,Je,ze.width,ze.height,0,Oe,Me,ze.data)}}else{Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Oe,Me,ye[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Je,Oe,Me,ye[se]);for(let be=0;be<K.length;be++){let ge=K[be];Ge?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,0,0,Oe,Me,ge.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,Je,Oe,Me,ge.image[se])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),te.__version=re.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function de(R,M,$,ie,re,te){let Ae=r.convert($.format,$.colorSpace),me=r.convert($.type),_e=S($.internalFormat,Ae,me,$.colorSpace),Qe=i.get(M),ce=i.get($);if(ce.__renderTarget=M,!Qe.__hasExternalTextures){let ye=Math.max(1,M.width>>te),Ue=Math.max(1,M.height>>te);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,te,_e,ye,Ue,M.depth,0,Ae,me,null):t.texImage2D(re,te,_e,ye,Ue,0,Ae,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,re,ce.__webglTexture,0,Ye(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,re,ce.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(R,M,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let ie=M.depthTexture,re=ie&&ie.isDepthTexture?ie.type:null,te=b(M.stencilBuffer,re),Ae=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=Ye(M);Ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,te,M.width,M.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,te,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,te,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,R)}else{let ie=M.textures;for(let re=0;re<ie.length;re++){let te=ie[re],Ae=r.convert(te.format,te.colorSpace),me=r.convert(te.type),_e=S(te.internalFormat,Ae,me,te.colorSpace),Qe=Ye(M);$&&Ke(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,_e,M.width,M.height):Ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,_e,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,_e,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(M.depthTexture);ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let re=ie.__webglTexture,te=Ye(M);if(M.depthTexture.format===Is)Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(M.depthTexture.format===ks)Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Fe(R){let M=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",re)};ie.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ie}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Re(M.__webglFramebuffer,R)}else if($){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=n.createRenderbuffer(),he(M.__webglDepthbuffer[ie],R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),he(M.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,M,$){let ie=i.get(R);M!==void 0&&de(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Fe(R)}function dt(R){let M=R.texture,$=i.get(R),ie=i.get(M);R.addEventListener("dispose",x);let re=R.textures,te=R.isWebGLCubeRenderTarget===!0,Ae=re.length>1;if(Ae||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=M.version,a.memory.textures++),te){$.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer[me]=[];for(let _e=0;_e<M.mipmaps.length;_e++)$.__webglFramebuffer[me][_e]=n.createFramebuffer()}else $.__webglFramebuffer[me]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){$.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)$.__webglFramebuffer[me]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let me=0,_e=re.length;me<_e;me++){let Qe=i.get(re[me]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ke(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let me=0;me<re.length;me++){let _e=re[me];$.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[me]);let Qe=r.convert(_e.format,_e.colorSpace),ce=r.convert(_e.type),ye=S(_e.internalFormat,Qe,ce,_e.colorSpace,R.isXRRenderTarget===!0),Ue=Ye(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,ye,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,$.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),he($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ne(n.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)de($.__webglFramebuffer[me][_e],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,_e);else de($.__webglFramebuffer[me],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let me=0,_e=re.length;me<_e;me++){let Qe=re[me],ce=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture),ne(n.TEXTURE_2D,Qe),de($.__webglFramebuffer,R,Qe,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),m(Qe)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),ne(me,M),M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)de($.__webglFramebuffer[_e],R,M,n.COLOR_ATTACHMENT0,me,_e);else de($.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,me,0);m(M)&&f(me),t.unbindTexture()}R.depthBuffer&&Fe(R)}function Xe(R){let M=R.textures;for(let $=0,ie=M.length;$<ie;$++){let re=M[$];if(m(re)){let te=E(R),Ae=i.get(re).__webglTexture;t.bindTexture(te,Ae),f(te),t.unbindTexture()}}}let xt=[],O=[];function vn(R){if(R.samples>0){if(Ke(R)===!1){let M=R.textures,$=R.width,ie=R.height,re=n.COLOR_BUFFER_BIT,te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(R),me=M.length>1;if(me)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);let Qe=i.get(M[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,$,ie,0,0,$,ie,re,n.NEAREST),c===!0&&(xt.length=0,O.length=0,xt.push(n.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(xt.push(te),O.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);let Qe=i.get(M[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ye(R){return Math.min(s.maxSamples,R.samples)}function Ke(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function mt(R,M){let $=R.colorSpace,ie=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==qs&&$!==Ei&&(et.getTransfer($)===lt?(ie!==In||re!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),M}function Le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=$e,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=vn,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ke}function Fb(n,e){function t(i,s=Ei){let r,a=et.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.BYTE;if(i===qu)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===ts)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===Yu)return n.RGB;if(i===In)return n.RGBA;if(i===Ku)return n.LUMINANCE;if(i===Ju)return n.LUMINANCE_ALPHA;if(i===Is)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===Zu)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===Qu)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ea||i===Ta)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===vc||i===bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xc||i===_c||i===yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xc||i===_c)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ic)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Aa||i===Fc||i===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Aa)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ed||i===kc||i===zc||i===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var nl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ti=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ob={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ob)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zb=`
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

}`,il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yt({vertexShader:kb,fragmentShader:zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sl=class extends di{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,v=new il,m=t.getContextAttributes(),f=null,E=null,S=[],b=[],I=new Ne,A=null,x=new zt;x.viewport=new rt;let C=new zt;C.viewport=new rt;let _=[x,C],y=new nl,T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Z=S[V];return Z===void 0&&(Z=new Er,S[V]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(V){let Z=S[V];return Z===void 0&&(Z=new Er,S[V]=Z),Z.getGripSpace()},this.getHand=function(V){let Z=S[V];return Z===void 0&&(Z=new Er,S[V]=Z),Z.getHandSpace()};function L(V){let Z=b.indexOf(V.inputSource);if(Z===-1)return;let de=S[Z];de!==void 0&&(de.update(V.inputSource,V.frame,l||a),de.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let V=0;V<S.length;V++){let Z=b[V];Z!==null&&(b[V]=null,S[V].disconnect(Z))}T=null,k=null,v.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,E=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Nt(p.framebufferWidth,p.framebufferHeight,{format:In,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,de=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?ks:Is,de=m.stencil?Os:ui);let Re={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Nt(d.textureWidth,d.textureHeight,{format:In,type:hi,depthTexture:new Gs(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(V){for(let Z=0;Z<V.removed.length;Z++){let de=V.removed[Z],he=b.indexOf(de);he>=0&&(b[he]=null,S[he].disconnect(de))}for(let Z=0;Z<V.added.length;Z++){let de=V.added[Z],he=b.indexOf(de);if(he===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=b.length){b.push(de),he=Fe;break}else if(b[Fe]===null){b[Fe]=de,he=Fe;break}if(he===-1)break}let Re=S[he];Re&&Re.connect(de)}}let H=new U,Q=new U;function W(V,Z,de){H.setFromMatrixPosition(Z.matrixWorld),Q.setFromMatrixPosition(de.matrixWorld);let he=H.distanceTo(Q),Re=Z.projectionMatrix.elements,Fe=de.projectionMatrix.elements,$e=Re[14]/(Re[10]-1),dt=Re[14]/(Re[10]+1),Xe=(Re[9]+1)/Re[5],xt=(Re[9]-1)/Re[5],O=(Re[8]-1)/Re[0],vn=(Fe[8]+1)/Fe[0],Ye=$e*O,Ke=$e*vn,De=he/(-O+vn),mt=De*-O;if(Z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(mt),V.translateZ(De),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Re[10]===-1)V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Le=$e+De,R=dt+De,M=Ye-mt,$=Ke+(he-mt),ie=Xe*dt/R*Le,re=xt*dt/R*Le;V.projectionMatrix.makePerspective(M,$,ie,re,Le,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function z(V,Z){Z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Z=V.near,de=V.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(de=v.depthFar)),y.near=C.near=x.near=Z,y.far=C.far=x.far=de,(T!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,k=y.far),x.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,y.layers.mask=x.layers.mask|C.layers.mask;let he=V.parent,Re=y.cameras;z(y,he);for(let Fe=0;Fe<Re.length;Fe++)z(Re[Fe],he);Re.length===2?W(y,x,C):y.projectionMatrix.copy(x.projectionMatrix),Y(V,y,he)};function Y(V,Z,de){de===null?V.matrix.copy(Z.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(Z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Z.projectionMatrix),V.projectionMatrixInverse.copy(Z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ar*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ue=null;function ne(V,Z){if(u=Z.getViewerPose(l||a),g=Z,u!==null){let de=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let he=!1;de.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let Fe=0;Fe<de.length;Fe++){let $e=de[Fe],dt=null;if(p!==null)dt=p.getViewport($e);else{let xt=h.getViewSubImage(d,$e);dt=xt.viewport,Fe===0&&(e.setRenderTargetTextures(E,xt.colorTexture,d.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(E))}let Xe=_[Fe];Xe===void 0&&(Xe=new zt,Xe.layers.enable(Fe),Xe.viewport=new rt,_[Fe]=Xe),Xe.matrix.fromArray($e.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray($e.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(dt.x,dt.y,dt.width,dt.height),Fe===0&&(y.matrix.copy(Xe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(Xe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Fe=h.getDepthInformation(de[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(e,Fe,s.renderState)}}for(let de=0;de<S.length;de++){let he=b[de],Re=S[de];he!==null&&Re!==void 0&&Re.update(he,Z,l||a)}ue&&ue(V,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let oe=new cd;oe.setAnimationLoop(ne),this.setAnimationLoop=function(V){ue=V},this.dispose=function(){}}},Vi=new qn,Bb=new bt;function Hb(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,od(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,S,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,E,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Xt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Xt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),S=E.envMap,b=E.envMapRotation;S&&(m.envMap.value=S,Vi.copy(b),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(Vi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,E,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vb(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let b=S.program;i.uniformBlockBinding(E,b)}function l(E,S){let b=s[E.id];b===void 0&&(g(E),b=u(E),s[E.id]=b,E.addEventListener("dispose",m));let I=S.program;i.updateUBOMapping(E,I);let A=e.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function u(E){let S=h();E.__bindingPointIndex=S;let b=n.createBuffer(),I=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let S=s[E.id],b=E.uniforms,I=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,x=b.length;A<x;A++){let C=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,y=C.length;_<y;_++){let T=C[_];if(p(T,A,_,I)===!0){let k=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],B=0;for(let G=0;G<L.length;G++){let H=L[G],Q=v(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+B,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,S,b,I){let A=E.value,x=S+"_"+b;if(I[x]===void 0)return typeof A=="number"||typeof A=="boolean"?I[x]=A:I[x]=A.clone(),!0;{let C=I[x];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return I[x]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(E){let S=E.uniforms,b=0,I=16;for(let x=0,C=S.length;x<C;x++){let _=Array.isArray(S[x])?S[x]:[S[x]];for(let y=0,T=_.length;y<T;y++){let k=_[y],L=Array.isArray(k.value)?k.value:[k.value];for(let B=0,G=L.length;B<G;B++){let H=L[B],Q=v(H),W=b%I,z=W%Q.boundary,Y=W+z;b+=z,Y!==0&&I-Y<Q.storage&&(b+=I-Y),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=Q.storage}}}let A=b%I;return A>0&&(b+=I-A),E.__size=b,E.__cache={},this}function v(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ka=class{constructor(e={}){let{canvas:t=qp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Gn,this.toneMappingExposure=1;let b=this,I=!1,A=0,x=0,C=null,_=-1,y=null,T=new rt,k=new rt,L=null,B=new qe(0),G=0,H=t.width,Q=t.height,W=1,z=null,Y=null,ue=new rt(0,0,H,Q),ne=new rt(0,0,H,Q),oe=!1,V=new Pr,Z=!1,de=!1,he=new bt,Re=new bt,Fe=new U,$e=new rt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function xt(){return C===null?W:1}let O=i;function vn(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let N="webgl2";if(O=vn(N,w),O===null)throw vn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ye,Ke,De,mt,Le,R,M,$,ie,re,te,Ae,me,_e,Qe,ce,ye,Ue,Oe,Me,Je,Ge,ft,D;function pe(){Ye=new sv(O),Ye.init(),Ge=new Fb(O,Ye),Ke=new Z0(O,Ye,e,Ge),De=new Db(O,Ye),Ke.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),mt=new ov(O),Le=new _b,R=new Nb(O,Ye,De,Le,Ke,Ge,mt),M=new ev(b),$=new iv(b),ie=new pm(O),ft=new K0(O,ie),re=new rv(O,ie,mt,ft),te=new lv(O,re,ie,mt),Oe=new cv(O,Ke,R),ce=new Q0(Le),Ae=new xb(b,M,$,Ye,Ke,ft,ce),me=new Hb(b,Le),_e=new Mb,Qe=new Cb(Ye),Ue=new Y0(b,M,$,De,te,p,c),ye=new Ib(b,te,Ke),D=new Vb(O,mt,Ke,De),Me=new J0(O,Ye,mt),Je=new av(O,Ye,mt),mt.programs=Ae.programs,b.capabilities=Ke,b.extensions=Ye,b.properties=Le,b.renderLists=_e,b.shadowMap=ye,b.state=De,b.info=mt}pe();let K=new sl(b,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(H,Q,!1))},this.getSize=function(w){return w.set(H,Q)},this.setSize=function(w,N,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,Q=N,t.width=Math.floor(w*W),t.height=Math.floor(N*W),q===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(H*W,Q*W).floor()},this.setDrawingBufferSize=function(w,N,q){H=w,Q=N,W=q,t.width=Math.floor(w*q),t.height=Math.floor(N*q),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(ue)},this.setViewport=function(w,N,q,j){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,N,q,j),De.viewport(T.copy(ue).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,N,q,j){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,N,q,j),De.scissor(k.copy(ne).multiplyScalar(W).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(w){De.setScissorTest(oe=w)},this.setOpaqueSort=function(w){z=w},this.setTransparentSort=function(w){Y=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(w=!0,N=!0,q=!0){let j=0;if(w){let F=!1;if(C!==null){let le=C.texture.format;F=le===Ml||le===yl||le===_l}if(F){let le=C.texture.type,ve=le===hi||le===ui||le===Tr||le===Os||le===bl||le===xl,we=Ue.getClearColor(),Ee=Ue.getClearAlpha(),ke=we.r,Be=we.g,Te=we.b;ve?(g[0]=ke,g[1]=Be,g[2]=Te,g[3]=Ee,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=ke,v[1]=Be,v[2]=Te,v[3]=Ee,O.clearBufferiv(O.COLOR,0,v))}else j|=O.COLOR_BUFFER_BIT}N&&(j|=O.DEPTH_BUFFER_BIT),q&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),_e.dispose(),Qe.dispose(),Le.dispose(),M.dispose(),$.dispose(),te.dispose(),ft.dispose(),D.dispose(),Ae.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ih),K.removeEventListener("sessionend",Lh),Fi.stop()};function se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=mt.autoReset,N=ye.enabled,q=ye.autoUpdate,j=ye.needsUpdate,F=ye.type;pe(),mt.autoReset=w,ye.enabled=N,ye.autoUpdate=q,ye.needsUpdate=j,ye.type=F}function ge(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ze(w){let N=w.target;N.removeEventListener("dispose",ze),Mt(N)}function Mt(w){$t(w),Le.remove(w)}function $t(w){let N=Le.get(w).programs;N!==void 0&&(N.forEach(function(q){Ae.releaseProgram(q)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,j,F,le){N===null&&(N=dt);let ve=F.isMesh&&F.matrixWorld.determinant()<0,we=zf(w,N,q,j,F);De.setMaterial(j,ve);let Ee=q.index,ke=1;if(j.wireframe===!0){if(Ee=re.getWireframeAttribute(q),Ee===void 0)return;ke=2}let Be=q.drawRange,Te=q.attributes.position,tt=Be.start*ke,pt=(Be.start+Be.count)*ke;le!==null&&(tt=Math.max(tt,le.start*ke),pt=Math.min(pt,(le.start+le.count)*ke)),Ee!==null?(tt=Math.max(tt,0),pt=Math.min(pt,Ee.count)):Te!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,Te.count));let gt=pt-tt;if(gt<0||gt===1/0)return;ft.setup(F,j,we,q,Ee);let tn,it=Me;if(Ee!==null&&(tn=ie.get(Ee),it=Je,it.setIndex(tn)),F.isMesh)j.wireframe===!0?(De.setLineWidth(j.wireframeLinewidth*xt()),it.setMode(O.LINES)):it.setMode(O.TRIANGLES);else if(F.isLine){let Ce=j.linewidth;Ce===void 0&&(Ce=1),De.setLineWidth(Ce*xt()),F.isLineSegments?it.setMode(O.LINES):F.isLineLoop?it.setMode(O.LINE_LOOP):it.setMode(O.LINE_STRIP)}else F.isPoints?it.setMode(O.POINTS):F.isSprite&&it.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ce=F._multiDrawStarts,Qn=F._multiDrawCounts,st=F._multiDrawCount,En=Ee?ie.get(Ee).bytesPerElement:1,ps=Le.get(j).currentProgram.getUniforms();for(let ln=0;ln<st;ln++)ps.setValue(O,"_gl_DrawID",ln),it.render(Ce[ln]/En,Qn[ln])}else if(F.isInstancedMesh)it.renderInstances(tt,gt,F.count);else if(q.isInstancedBufferGeometry){let Ce=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Qn=Math.min(q.instanceCount,Ce);it.renderInstances(tt,gt,Qn)}else it.render(tt,gt)};function at(w,N,q){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,ea(w,N,q),w.side=Wn,w.needsUpdate=!0,ea(w,N,q),w.side=dn):ea(w,N,q)}this.compile=function(w,N,q=null){q===null&&(q=w),f=Qe.get(q),f.init(N),S.push(f),q.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),w!==q&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let j=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let le=F.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let we=le[ve];at(we,q,F),j.add(we)}else at(le,q,F),j.add(le)}),S.pop(),f=null,j},this.compileAsync=function(w,N,q=null){let j=this.compile(w,N,q);return new Promise(F=>{function le(){if(j.forEach(function(ve){Le.get(ve).currentProgram.isReady()&&j.delete(ve)}),j.size===0){F(w);return}setTimeout(le,10)}Ye.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let wn=null;function Zn(w){wn&&wn(w)}function Ih(){Fi.stop()}function Lh(){Fi.start()}let Fi=new cd;Fi.setAnimationLoop(Zn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(w){wn=w,K.setAnimationLoop(w),w===null?Fi.stop():Fi.start()},K.addEventListener("sessionstart",Ih),K.addEventListener("sessionend",Lh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(N),N=K.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,N,C),f=Qe.get(w,S.length),f.init(N),S.push(f),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V.setFromProjectionMatrix(Re),de=this.localClippingEnabled,Z=ce.init(this.clippingPlanes,de),m=_e.get(w,E.length),m.init(),E.push(m),K.enabled===!0&&K.isPresenting===!0){let le=b.xr.getDepthSensingMesh();le!==null&&Eo(le,N,-1/0,b.sortObjects)}Eo(w,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(z,Y),Xe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Xe&&Ue.addToRenderList(m,w),this.info.render.frame++,Z===!0&&ce.beginShadows();let q=f.state.shadowsArray;ye.render(q,w,N),Z===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let le=N.cameras;if(F.length>0)for(let ve=0,we=le.length;ve<we;ve++){let Ee=le[ve];Uh(j,F,w,Ee)}Xe&&Ue.render(w);for(let ve=0,we=le.length;ve<we;ve++){let Ee=le[ve];Dh(m,w,Ee,Ee.viewport)}}else F.length>0&&Uh(j,F,w,N),Xe&&Ue.render(w),Dh(m,w,N);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(b,w,N),ft.resetDefaultState(),_=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],Z===!0&&ce.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Eo(w,N,q,j){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){j&&$e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Re);let ve=te.update(w),we=w.material;we.visible&&m.push(w,ve,we,q,$e.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){let ve=te.update(w),we=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$e.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),$e.copy(ve.boundingSphere.center)),$e.applyMatrix4(w.matrixWorld).applyMatrix4(Re)),Array.isArray(we)){let Ee=ve.groups;for(let ke=0,Be=Ee.length;ke<Be;ke++){let Te=Ee[ke],tt=we[Te.materialIndex];tt&&tt.visible&&m.push(w,ve,tt,q,$e.z,Te)}}else we.visible&&m.push(w,ve,we,q,$e.z,null)}}let le=w.children;for(let ve=0,we=le.length;ve<we;ve++)Eo(le[ve],N,q,j)}function Dh(w,N,q,j){let F=w.opaque,le=w.transmissive,ve=w.transparent;f.setupLightsView(q),Z===!0&&ce.setGlobalState(b.clippingPlanes,q),j&&De.viewport(T.copy(j)),F.length>0&&Qr(F,N,q),le.length>0&&Qr(le,N,q),ve.length>0&&Qr(ve,N,q),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Uh(w,N,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Nt(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?ts:hi,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let le=f.state.transmissionRenderTarget[j.id],ve=j.viewport||T;le.setSize(ve.z,ve.w);let we=b.getRenderTarget();b.setRenderTarget(le),b.getClearColor(B),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),Xe&&Ue.render(q);let Ee=b.toneMapping;b.toneMapping=Gn;let ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),Z===!0&&ce.setGlobalState(b.clippingPlanes,j),Qr(w,q,j),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Te=0,tt=N.length;Te<tt;Te++){let pt=N[Te],gt=pt.object,tn=pt.geometry,it=pt.material,Ce=pt.group;if(it.side===dn&&gt.layers.test(j.layers)){let Qn=it.side;it.side=Xt,it.needsUpdate=!0,Nh(gt,q,j,tn,it,Ce),it.side=Qn,it.needsUpdate=!0,Be=!0}}Be===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}b.setRenderTarget(we),b.setClearColor(B,G),ke!==void 0&&(j.viewport=ke),b.toneMapping=Ee}function Qr(w,N,q){let j=N.isScene===!0?N.overrideMaterial:null;for(let F=0,le=w.length;F<le;F++){let ve=w[F],we=ve.object,Ee=ve.geometry,ke=j===null?ve.material:j,Be=ve.group;we.layers.test(q.layers)&&Nh(we,N,q,Ee,ke,Be)}}function Nh(w,N,q,j,F,le){w.onBeforeRender(b,N,q,j,F,le),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(b,N,q,j,w,le),F.transparent===!0&&F.side===dn&&F.forceSinglePass===!1?(F.side=Xt,F.needsUpdate=!0,b.renderBufferDirect(q,N,j,F,w,le),F.side=Wn,F.needsUpdate=!0,b.renderBufferDirect(q,N,j,F,w,le),F.side=dn):b.renderBufferDirect(q,N,j,F,w,le),w.onAfterRender(b,N,q,j,F,le)}function ea(w,N,q){N.isScene!==!0&&(N=dt);let j=Le.get(w),F=f.state.lights,le=f.state.shadowsArray,ve=F.state.version,we=Ae.getParameters(w,F.state,le,N,q),Ee=Ae.getProgramCacheKey(we),ke=j.programs;j.environment=w.isMeshStandardMaterial?N.environment:null,j.fog=N.fog,j.envMap=(w.isMeshStandardMaterial?$:M).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",ze),ke=new Map,j.programs=ke);let Be=ke.get(Ee);if(Be!==void 0){if(j.currentProgram===Be&&j.lightsStateVersion===ve)return Oh(w,we),Be}else we.uniforms=Ae.getUniforms(w),w.onBeforeCompile(we,b),Be=Ae.acquireProgram(we,Ee),ke.set(Ee,Be),j.uniforms=we.uniforms;let Te=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Te.clippingPlanes=ce.uniform),Oh(w,we),j.needsLights=Hf(w),j.lightsStateVersion=ve,j.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),j.currentProgram=Be,j.uniformsList=null,Be}function Fh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Ds.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Oh(w,N){let q=Le.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function zf(w,N,q,j,F){N.isScene!==!0&&(N=dt),R.resetTextureUnits();let le=N.fog,ve=j.isMeshStandardMaterial?N.environment:null,we=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qs,Ee=(j.isMeshStandardMaterial?$:M).get(j.envMap||ve),ke=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Be=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Te=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color,gt=Gn;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(gt=b.toneMapping);let tn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,it=tn!==void 0?tn.length:0,Ce=Le.get(j),Qn=f.state.lights;if(Z===!0&&(de===!0||w!==y)){let bn=w===y&&j.id===_;ce.setState(j,w,bn)}let st=!1;j.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Qn.state.version||Ce.outputColorSpace!==we||F.isBatchedMesh&&Ce.batching===!1||!F.isBatchedMesh&&Ce.batching===!0||F.isBatchedMesh&&Ce.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ce.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ce.instancing===!1||!F.isInstancedMesh&&Ce.instancing===!0||F.isSkinnedMesh&&Ce.skinning===!1||!F.isSkinnedMesh&&Ce.skinning===!0||F.isInstancedMesh&&Ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ce.instancingMorph===!1&&F.morphTexture!==null||Ce.envMap!==Ee||j.fog===!0&&Ce.fog!==le||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ce.numPlanes||Ce.numIntersection!==ce.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==Be||Ce.morphTargets!==Te||Ce.morphNormals!==tt||Ce.morphColors!==pt||Ce.toneMapping!==gt||Ce.morphTargetsCount!==it)&&(st=!0):(st=!0,Ce.__version=j.version);let En=Ce.currentProgram;st===!0&&(En=ea(j,N,F));let ps=!1,ln=!1,fr=!1,vt=En.getUniforms(),Bn=Ce.uniforms;if(De.useProgram(En.program)&&(ps=!0,ln=!0,fr=!0),j.id!==_&&(_=j.id,ln=!0),ps||y!==w){De.buffers.depth.getReversed()?(he.copy(w.projectionMatrix),Xp(he),Yp(he),vt.setValue(O,"projectionMatrix",he)):vt.setValue(O,"projectionMatrix",w.projectionMatrix),vt.setValue(O,"viewMatrix",w.matrixWorldInverse);let vi=vt.map.cameraPosition;vi!==void 0&&vi.setValue(O,Fe.setFromMatrixPosition(w.matrixWorld)),Ke.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,ln=!0,fr=!0)}if(F.isSkinnedMesh){vt.setOptional(O,F,"bindMatrix"),vt.setOptional(O,F,"bindMatrixInverse");let bn=F.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),vt.setValue(O,"boneTexture",bn.boneTexture,R))}F.isBatchedMesh&&(vt.setOptional(O,F,"batchingTexture"),vt.setValue(O,"batchingTexture",F._matricesTexture,R),vt.setOptional(O,F,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",F._indirectTexture,R),vt.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",F._colorsTexture,R));let pr=q.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&Oe.update(F,q,En),(ln||Ce.receiveShadow!==F.receiveShadow)&&(Ce.receiveShadow=F.receiveShadow,vt.setValue(O,"receiveShadow",F.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Bn.envMap.value=Ee,Bn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&N.environment!==null&&(Bn.envMapIntensity.value=N.environmentIntensity),ln&&(vt.setValue(O,"toneMappingExposure",b.toneMappingExposure),Ce.needsLights&&Bf(Bn,fr),le&&j.fog===!0&&me.refreshFogUniforms(Bn,le),me.refreshMaterialUniforms(Bn,j,W,Q,f.state.transmissionRenderTarget[w.id]),Ds.upload(O,Fh(Ce),Bn,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ds.upload(O,Fh(Ce),Bn,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(O,"center",F.center),vt.setValue(O,"modelViewMatrix",F.modelViewMatrix),vt.setValue(O,"normalMatrix",F.normalMatrix),vt.setValue(O,"modelMatrix",F.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let bn=j.uniformsGroups;for(let vi=0,bi=bn.length;vi<bi;vi++){let kh=bn[vi];D.update(kh,En),D.bind(kh,En)}}return En}function Bf(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Hf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,q){Le.get(w.texture).__webglTexture=N,Le.get(w.depthTexture).__webglTexture=q;let j=Le.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let q=Le.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){C=w,A=N,x=q;let j=!0,F=null,le=!1,ve=!1;if(w){let Ee=Le.get(w);if(Ee.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Ee.__hasExternalTextures)R.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Te=w.depthTexture;if(Ee.__boundDepthTexture!==Te){if(Te!==null&&Le.has(Te)&&(w.width!==Te.image.width||w.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ve=!0);let Be=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?F=Be[N][q]:F=Be[N],le=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?F=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[q]:F=Be,T.copy(w.viewport),k.copy(w.scissor),L=w.scissorTest}else T.copy(ue).multiplyScalar(W).floor(),k.copy(ne).multiplyScalar(W).floor(),L=oe;if(De.bindFramebuffer(O.FRAMEBUFFER,F)&&j&&De.drawBuffers(w,F),De.viewport(T),De.scissor(k),De.setScissorTest(L),le){let Ee=Le.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ee.__webglTexture,q)}else if(ve){let Ee=Le.get(w.texture),ke=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.__webglTexture,q||0,ke)}_=-1},this.readRenderTargetPixels=function(w,N,q,j,F,le,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){De.bindFramebuffer(O.FRAMEBUFFER,we);try{let Ee=w.texture,ke=Ee.format,Be=Ee.type;if(!Ke.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-j&&q>=0&&q<=w.height-F&&O.readPixels(N,q,j,F,Ge.convert(ke),Ge.convert(Be),le)}finally{let Ee=C!==null?Le.get(C).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,j,F,le,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){let Ee=w.texture,ke=Ee.format,Be=Ee.type;if(!Ke.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-j&&q>=0&&q<=w.height-F){De.bindFramebuffer(O.FRAMEBUFFER,we);let Te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.bufferData(O.PIXEL_PACK_BUFFER,le.byteLength,O.STREAM_READ),O.readPixels(N,q,j,F,Ge.convert(ke),Ge.convert(Be),0);let tt=C!==null?Le.get(C).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,tt);let pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await jp(O,pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,le),O.deleteBuffer(Te),O.deleteSync(pt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,q=0){w.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let j=Math.pow(2,-q),F=Math.floor(w.image.width*j),le=Math.floor(w.image.height*j),ve=N!==null?N.x:0,we=N!==null?N.y:0;R.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,ve,we,F,le),De.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,j=null,F=0){w.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,q=null);let le,ve,we,Ee,ke,Be,Te,tt,pt,gt=w.isCompressedTexture?w.mipmaps[F]:w.image;q!==null?(le=q.max.x-q.min.x,ve=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,Ee=q.min.x,ke=q.min.y,Be=q.isBox3?q.min.z:0):(le=gt.width,ve=gt.height,we=gt.depth||1,Ee=0,ke=0,Be=0),j!==null?(Te=j.x,tt=j.y,pt=j.z):(Te=0,tt=0,pt=0);let tn=Ge.convert(N.format),it=Ge.convert(N.type),Ce;N.isData3DTexture?(R.setTexture3D(N,0),Ce=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Ce=O.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Ce=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Qn=O.getParameter(O.UNPACK_ROW_LENGTH),st=O.getParameter(O.UNPACK_IMAGE_HEIGHT),En=O.getParameter(O.UNPACK_SKIP_PIXELS),ps=O.getParameter(O.UNPACK_SKIP_ROWS),ln=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,gt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ee),O.pixelStorei(O.UNPACK_SKIP_ROWS,ke),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Be);let fr=w.isDataArrayTexture||w.isData3DTexture,vt=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Bn=Le.get(w),pr=Le.get(N),bn=Le.get(Bn.__renderTarget),vi=Le.get(pr.__renderTarget);De.bindFramebuffer(O.READ_FRAMEBUFFER,bn.__webglFramebuffer),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let bi=0;bi<we;bi++)fr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,F,Be+bi),w.isDepthTexture?(vt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(N).__webglTexture,F,pt+bi),O.blitFramebuffer(Ee,ke,le,ve,Te,tt,le,ve,O.DEPTH_BUFFER_BIT,O.NEAREST)):vt?O.copyTexSubImage3D(Ce,F,Te,tt,pt+bi,Ee,ke,le,ve):O.copyTexSubImage2D(Ce,F,Te,tt,pt+bi,Ee,ke,le,ve);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else vt?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ce,F,Te,tt,pt,le,ve,we,tn,it,gt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,F,Te,tt,pt,le,ve,we,tn,gt.data):O.texSubImage3D(Ce,F,Te,tt,pt,le,ve,we,tn,it,gt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,Te,tt,le,ve,tn,it,gt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,Te,tt,gt.width,gt.height,tn,gt.data):O.texSubImage2D(O.TEXTURE_2D,F,Te,tt,le,ve,tn,it,gt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Qn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),O.pixelStorei(O.UNPACK_SKIP_PIXELS,En),O.pixelStorei(O.UNPACK_SKIP_ROWS,ps),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ln),F===0&&N.generateMipmaps&&O.generateMipmap(Ce),De.unbindTexture()},this.copyTextureToTexture3D=function(w,N,q=null,j=null,F=0){return w.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,q,j,F)},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),De.unbindTexture()},this.resetState=function(){A=0,x=0,C=null,De.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Ci=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new U,fi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Pn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var za=class extends sn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ut,u=Ut,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ba=class extends sn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ws=class extends Yi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=td,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends Ws{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ma(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,o=2*t-i;break;case $h:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wh:a=e,c=2*i-t;break;case $h:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,E=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let I=0;I!==o;++I)r[I]=f*a[u+I]+E*a[l+I]+S*a[c+I]+b*a[h+I];return r}},al=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},ol=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case Hc:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Gb(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ao,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Hc;var Ji=class extends Dn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ca;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Dn{};cl.prototype.ValueTypeName="color";var ll=class extends Dn{};ll.prototype.ValueTypeName="number";var hl=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)fn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Va=class extends Dn{InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Dn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ca;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Dn{};ul.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Wb=new dl,fl=class{constructor(e){this.manager=e!==void 0?e:Wb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ec=new bt,zu=new U,Bu=new U,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(zu),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Hu=new bt,_r=new U,tc=new U,pl=class extends Wa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),i.position.copy(_r),tc.copy(i.position),tc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(tc),i.updateMatrixWorld(),s.makeTranslation(-_r.x,-_r.y,-_r.z),Hu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu)}},$a=class extends Ga{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ml=class extends Wa{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends Ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var El="\\[\\]\\.:\\/",$b=new RegExp("["+El+"]","g"),Tl="[^"+El+"]",qb="[^"+El.replace("\\.","")+"]",jb=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Xb=/(WCOD+)?/.source.replace("WCOD",qb),Yb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Kb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Jb=new RegExp("^"+jb+Xb+Yb+Kb+"$"),Zb=["material","materials","bones","map"],gl=class{constructor(e,t,i){let s=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($b,"")}static parseTrackName(e){let t=Jb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=gl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Ir=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ja=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var fd={type:"change"},Cl={type:"start"},md={type:"end"},Ja=new Rr,pd=new Rn,ex=Math.cos(70*sd.DEG2RAD),Pt=new U,an=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Al=1e-6,Za=class extends ja{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new fn,this._lastTargetPosition=new U,this._quat=new fn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ir,this._sphericalDelta=new Ir,this._scale=1,this._panOffset=new U,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new U,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nx.bind(this),this._onPointerDown=tx.bind(this),this._onPointerUp=ix.bind(this),this._onContextMenu=hx.bind(this),this._onMouseWheel=ax.bind(this),this._onKeyDown=ox.bind(this),this._onTouchStart=cx.bind(this),this._onTouchMove=lx.bind(this),this._onMouseDown=sx.bind(this),this._onMouseMove=rx.bind(this),this._interceptControlDown=ux.bind(this),this._interceptControlUp=dx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=an:i>Math.PI&&(i-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Pt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ja.origin.copy(this.object.position),Ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ja.direction))<ex?this.object.lookAt(this.target):(pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ja.intersectPlane(pd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Al||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Al||this._lastTargetPosition.distanceToSquared(this.target)>Al?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(an*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-an*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function tx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function nx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function ix(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(md),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function sx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ht.DOLLY;break;case Qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}break;case Qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Cl)}function rx(n){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ax(n){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(n.preventDefault(),this.dispatchEvent(Cl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(md))}function ox(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function cx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ht.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ht.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Cl)}function lx(n){switch(this._trackPointer(n),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ht.NONE}}function hx(n){this.enabled!==!1&&n.preventDefault()}function ux(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qa=class extends Ci{constructor(){super();let e=new Ki;e.deleteAttribute("uv");let t=new Ws({side:Xt}),i=new Ws,s=new $a(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ct(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ct(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new ct(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ct(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new ct(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new ct(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new ct(e,Xs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ct(e,Xs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ct(e,Xs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new ct(e,Xs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new ct(e,Xs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new ct(e,Xs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Xs(n){let e=new Ai;return e.color.setScalar(n),e}var pn=Uint8Array,Ys=Uint16Array,fx=Int32Array,gd=new pn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vd=new pn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),px=new pn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),bd=function(n,e){for(var t=new Ys(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new fx(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},xd=bd(gd,2),_d=xd.b,mx=xd.r;_d[28]=258,mx[258]=28;var yd=bd(vd,0),gx=yd.b,$_=yd.r,Il=new Ys(32768);for(nt=0;nt<32768;++nt)pi=(nt&43690)>>1|(nt&21845)<<1,pi=(pi&52428)>>2|(pi&13107)<<2,pi=(pi&61680)>>4|(pi&3855)<<4,Il[nt]=((pi&65280)>>8|(pi&255)<<8)>>1;var pi,nt,Lr=(function(n,e,t){for(var i=n.length,s=0,r=new Ys(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Ys(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ys(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],h=a[n[s]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[Il[h]>>c]=l}else for(o=new Ys(i),s=0;s<i;++s)n[s]&&(o[s]=Il[a[n[s]-1]++]>>15-n[s]);return o}),Dr=new pn(288);for(nt=0;nt<144;++nt)Dr[nt]=8;var nt;for(nt=144;nt<256;++nt)Dr[nt]=9;var nt;for(nt=256;nt<280;++nt)Dr[nt]=7;var nt;for(nt=280;nt<288;++nt)Dr[nt]=8;var nt,Md=new pn(32);for(nt=0;nt<32;++nt)Md[nt]=5;var nt;var vx=Lr(Dr,9,1);var bx=Lr(Md,5,1),Rl=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Un=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Pl=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},xx=function(n){return(n+7)/8|0},_x=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new pn(n.subarray(e,t))};var yx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Nn=function(n,e,t){var i=new Error(e||yx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Nn),!t)throw i;return i},Mx=function(n,e,t,i){var s=n.length,r=i?i.length:0;if(!s||e.f&&!e.l)return t||new pn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new pn(s*3));var l=function(dt){var Xe=t.length;if(dt>Xe){var xt=new pn(Math.max(Xe*2,dt));xt.set(t),t=xt}},u=e.f||0,h=e.p||0,d=e.b||0,p=e.l,g=e.d,v=e.m,m=e.n,f=s*8;do{if(!p){u=Un(n,h,1);var E=Un(n,h+1,3);if(h+=3,E)if(E==1)p=vx,g=bx,v=9,m=5;else if(E==2){var A=Un(n,h,31)+257,x=Un(n,h+10,15)+4,C=A+Un(n,h+5,31)+1;h+=14;for(var _=new pn(C),y=new pn(19),T=0;T<x;++T)y[px[T]]=Un(n,h+T*3,7);h+=x*3;for(var k=Rl(y),L=(1<<k)-1,B=Lr(y,k,1),T=0;T<C;){var G=B[Un(n,h,L)];h+=G&15;var S=G>>4;if(S<16)_[T++]=S;else{var H=0,Q=0;for(S==16?(Q=3+Un(n,h,3),h+=2,H=_[T-1]):S==17?(Q=3+Un(n,h,7),h+=3):S==18&&(Q=11+Un(n,h,127),h+=7);Q--;)_[T++]=H}}var W=_.subarray(0,A),z=_.subarray(A);v=Rl(W),m=Rl(z),p=Lr(W,v,1),g=Lr(z,m,1)}else Nn(1);else{var S=xx(h)+4,b=n[S-4]|n[S-3]<<8,I=S+b;if(I>s){c&&Nn(0);break}o&&l(d+b),t.set(n.subarray(S,I),d),e.b=d+=b,e.p=h=I*8,e.f=u;continue}if(h>f){c&&Nn(0);break}}o&&l(d+131072);for(var Y=(1<<v)-1,ue=(1<<m)-1,ne=h;;ne=h){var H=p[Pl(n,h)&Y],oe=H>>4;if(h+=H&15,h>f){c&&Nn(0);break}if(H||Nn(2),oe<256)t[d++]=oe;else if(oe==256){ne=h,p=null;break}else{var V=oe-254;if(oe>264){var T=oe-257,Z=gd[T];V=Un(n,h,(1<<Z)-1)+_d[T],h+=Z}var de=g[Pl(n,h)&ue],he=de>>4;de||Nn(3),h+=de&15;var z=gx[he];if(he>3){var Z=vd[he];z+=Pl(n,h)&(1<<Z)-1,h+=Z}if(h>f){c&&Nn(0);break}o&&l(d+131072);var Re=d+V;if(d<z){var Fe=r-z,$e=Math.min(z,Re);for(Fe+d<0&&Nn(3);d<$e;++d)t[d]=i[Fe+d]}for(;d<Re;++d)t[d]=t[d-z]}}e.l=p,e.p=ne,e.b=d,e.f=u,p&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u);return d!=t.length&&a?_x(t,0,d):t.subarray(0,d)};var Sx=new pn(0);var wx=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Nn(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Ex=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Sd(n,e){var t=wx(n);return t+8>n.length&&Nn(6,"invalid gzip data"),Mx(n.subarray(t,-8),{i:2},e&&e.out||new pn(Ex(n)),e&&e.dictionary)}var Tx=typeof TextDecoder<"u"&&new TextDecoder,Ax=0;try{Tx.decode(Sx,{stream:!0}),Ax=1}catch{}var Ur=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var E=new Uint8Array(f.length),S=0;S<f.length;++S){var b=f.charCodeAt(S);E[S]=b>96?b-97:b>64?b-39:b+4}for(var I=0,S=0;S<f.length;++S)E[I++]=E[S]<60?i[E[S]]:(E[S]-60)*64+E[++S];return E.buffer.slice(0,I)}function c(f,E,S,b,I,A,x){var C=f.exports.sbrk,_=b+3&-4,y=C(_*I),T=C(A.length),k=new Uint8Array(f.exports.memory.buffer);k.set(A,T);var L=E(y,b,I,T,A.length);if(L==0&&x&&x(y,_,I),S.set(k.subarray(y,y+b*I)),C(y-C(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(f){var E={object:new Worker(f),pending:0,requests:{}};return E.object.onmessage=function(S){var b=S.data;E.pending-=b.count,E.requests[b.id][b.action](b.value),delete E.requests[b.id]},E}function g(f){for(var E="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([E],{type:"text/javascript"}),b=URL.createObjectURL(S),I=h.length;I<f;++I)h[I]=p(b);for(var I=f;I<h.length;++I)h[I].object.postMessage({});h.length=f,URL.revokeObjectURL(b)}function v(f,E,S,b,I){for(var A=h[0],x=1;x<h.length;++x)h[x].pending<A.pending&&(A=h[x]);return new Promise(function(C,_){var y=new Uint8Array(S),T=++d;A.pending+=f,A.requests[T]={resolve:C,reject:_},A.object.postMessage({id:T,count:f,size:E,source:y,mode:b,filter:I},[y.buffer])})}function m(f){var E=f.data;self.ready.then(function(S){if(!E.id)return self.close();try{var b=new Uint8Array(E.count*E.size);c(S,S.exports[E.mode],b,E.count,E.size,E.source,S.exports[E.filter]),self.postMessage({id:E.id,count:E.count,action:"resolve",value:b},[b.buffer])}catch(I){self.postMessage({id:E.id,count:E.count,action:"reject",value:I})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,E,S,b,I){c(r,r.exports.meshopt_decodeVertexBuffer,f,E,S,b,r.exports[l[I]])},decodeIndexBuffer:function(f,E,S,b){c(r,r.exports.meshopt_decodeIndexBuffer,f,E,S,b)},decodeIndexSequence:function(f,E,S,b){c(r,r.exports.meshopt_decodeIndexSequence,f,E,S,b)},decodeGltfBuffer:function(f,E,S,b,I,A){c(r,r.exports[u[I]],f,E,S,b,r.exports[l[A]])},decodeGltfBufferAsync:function(f,E,S,b,I){return h.length>0?v(f,E,S,u[b],l[I]):a.then(function(){var A=new Uint8Array(f*E);return c(r,r.exports[u[b]],A,f,E,S,r.exports[l[I]]),A})}}})();var Cx=n=>{let e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)},Rx=[[/mammary/i,[232,200,158]],[/uterus/i,[186,96,92]],[/ovary/i,[226,194,176]],[/uterine tube/i,[208,132,122]],[/vagina/i,[196,110,112]],[/poumon|lung|lobe/i,[206,150,146]],[/liver|foie/i,[138,66,52]],[/gallbladder|bile/i,[96,128,70]],[/kidney/i,[148,70,58]],[/suprarenal/i,[206,164,92]],[/pancrea/i,[214,172,118]],[/stomach|oesoph/i,[204,136,120]],[/duoden|jejun/i,[212,150,128]],[/colon|appendix|taenia/i,[196,140,122]],[/oment/i,[226,196,128]],[/bladder|ureter|urethra/i,[214,178,128]],[/trachea|bronch|epiglott/i,[198,206,204]],[/thyroid gland|parathy/i,[170,82,74]],[/gingiva|tongue|palate|uvula|pharyn|mucosa/i,[204,118,116]],[/gland|parotid/i,[214,176,130]]],Px={"Frontal lobe":[222,176,160],"Parietal lobe":[214,186,140],"Temporal lobe":[186,194,150],"Occipital lobe":[168,184,200],"Limbic lobe":[206,160,184],Insula:[200,150,130],Cerebellum:[196,150,142],"White matter":[232,226,212],"Interlobar sulci":[170,128,120],Eye:[240,238,232],Cornea:[210,226,232],Iris:[92,116,104],LCR:[150,186,206]};function wd(n,e){let t=Cx(e-(n.m?1:0)),i=(s,r=8)=>s.map(a=>Math.max(0,Math.min(255,Math.round(a+(t-.5)*2*r))));switch(n.s){case"os":return/incisor|canine|premolar|molar/i.test(n.k)?[244,240,228]:i([222,205,172],4);case"mus":return i([158,72,62],9);case"fas":return/bursa/i.test(n.k)?[150,190,206]:i([222,214,196],5);case"lig":return/disc|menisc|labrum|pulposus/i.test(n.k)?[176,200,204]:i([216,208,182],6);case"art":return/pulmonary/i.test(n.k)?[72,96,160]:i([196,44,38],8);case"vei":return/pulmonary/i.test(n.k)?[190,60,54]:i([66,98,160],8);case"coe":return/leaflet/i.test(n.k)?[232,214,190]:i([172,66,58],10);case"ner":return i([236,192,62],8);case"enc":return Px[n.mt]||i([216,180,160],12);case"vis":return Rx.find(s=>s[0].test(n.k))?.[1]||[206,146,126];case"lym":return i([112,152,84],8);case"ins":return n.ty==="o"?[206,58,44]:[38,104,196];default:return[214,164,136]}}var Nr=64,Ll=`uniform sampler2D tBase, tHi, tAxe; ivec2 tc(float id){ int i=int(id+.5); return ivec2(i%${Nr}, i/${Nr}); }`,Dl="vec3 oct(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v);} ",Ul="vec3 zhaut(vec4 w){ return vec3(w.x,-w.z,w.y); }",Nl="if(uCoupeOn>.5 && dot(vP,uCoupe.xyz)>uCoupe.w) discard;",Ed="if(b.a<.35&&b.a>.1){ float dv=-(modelViewMatrix*vec4(position,1.)).z; transformed+=objectNormal*min(b.a>.2?.0014:.0007,dv*(b.a>.2?.00042:.0002))/length(modelMatrix[0].xyz); }";async function Ad(n){let e=window.__KA_DONNEES?.[n],t=r=>{let a=atob(r),o=new Uint8Array(a.length);for(let c=0;c<a.length;c++)o[c]=a.charCodeAt(c);return o};if(e)return t(e);let i=window.__KA_TEXTE&&n.endsWith(".bin"),s=await fetch("data/"+(i?n.replace(".bin",".json"):n));if(!s.ok)throw new Error("Fichier introuvable : "+n);return i?t(await s.json()):new Uint8Array(await s.arrayBuffer())}var mn=async n=>JSON.parse(new TextDecoder().decode(await Ad(n)));async function Td(n){let e=await Ad(n);return e[0]!==31||e[1]!==139?e:window.DecompressionStream?new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):Sd(e)}var eo=class{constructor(e,t){this.canvas=e,this.S=t.S,this.base=t,this.paquets={},this.attente={},this.sexe="h";let i=this.S.length,s=Math.ceil(i/Nr),r=()=>{let d=new za(new Uint8Array(Nr*s*4),Nr,s);return d.needsUpdate=!0,d};this.tBase=r(),this.tHi=r(),this.tAxe=r(),this.coul=[];let a={mus:255,peau:200,os:128,ner:70,art:35,vei:35};this.S.forEach((d,p)=>{d.i=p;let g=this.coul[p]=wd(d,p);this.tBase.image.data.set([g[0],g[1],g[2],a[d.s]??0],p*4),this.tAxe.image.data.set(d.a.map(v=>Math.round((v+1)*127.5)),p*4)}),this.etat=new Uint8Array(i),this.u={tBase:{value:this.tBase},tHi:{value:this.tHi},tAxe:{value:this.tAxe},uCoupe:{value:new rt},uCoupeOn:{value:0},uFantome:{value:new qe(7176076)},uOeil:{value:new U},uGlobe:{value:new U}},this.yeux();let o=this.renderer=new ka({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"});o.toneMapping=Gn,o.autoClear=!0,this.scene=new Ci,this.pickScene=new Ci;let c=new Vs(o);this.scene.environment=c.fromScene(new Qa,.04).texture,this.scene.environmentIntensity=.5,this.cam=new zt(28,1,.02,30),this.scene.add(this.cam);let l=(d,p,g,v,m)=>{let f=new qa(d,p);f.position.set(g,v,m),this.cam.add(f),this.cam.add(f.target),f.target.position.set(0,0,-2)};l(16773860,2.3,-1.5,1.9,1.1),l(14674687,.6,2.2,-.3,.4),l(16777215,1.1,.6,1.6,-4.5);let u=d=>{let p=new Ti;return p.rotation.x=-Math.PI/2,d.add(p),p.updateMatrixWorld(!0),p};this.racine=u(this.scene),this.racineP=u(this.pickScene),this.ctl=new Za(this.cam,e),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.1,minDistance:.085,maxDistance:7,zoomToCursor:!0,rotateSpeed:.8,screenSpacePanning:!0}),this.ctl._clampDistance=d=>d>7+1e-5?7:d<.085-1e-5?.085:d,this.ctl.addEventListener("change",()=>this.sale()),this.ctl.addEventListener("start",()=>{this.anim=null}),this.ctl.addEventListener("end",()=>{this.ancre=1,this.finGeste?.()}),this.garder(e),this.inset={l:0,r:0,t:0,b:0},this.materiaux(),this.post(),this.cible=new Nt(15,15),this.enImage=[],this.calme=matchMedia("(prefers-reduced-motion: reduce)").matches,this.dpr=Math.min(devicePixelRatio||1,2),new ResizeObserver(()=>{this.taille(),this.rt&&this.image(performance.now())}).observe(e.parentElement),this.taille(),this.cam.position.set(0,.9,4.4),this.ctl.target.set(0,.87,0),this._sale=3;let h=d=>{requestAnimationFrame(h),this.image(d)};requestAnimationFrame(h)}yeux(){let e=this.sexe==="f";this.u.uOeil.value.set(...e?[.0326,-.0873,1.5257]:[.0298,-.0535,1.5909]),this.u.uGlobe.value.set(...e?[.0324,-.0895,1.5241]:[.0312,-.0633,1.5912])}garder(e){let t=()=>{let s=this.ctl;s._pointers.length&&(s._pointers.length=0,s._pointerPositions={},s.state=-1)};addEventListener("pointerdown",s=>{s.isPrimary&&t()},!0),addEventListener("blur",t),document.addEventListener("visibilitychange",()=>{t(),document.hidden||this.sale()});let i=()=>{let s=0;try{s=+sessionStorage.getItem("ka.gl")||0,sessionStorage.setItem("ka.gl",Date.now())}catch{}Date.now()-s>2e4&&location.reload()};e.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.pause=!0,setTimeout(i,1500)})}borner(){let e=this.ctl.target,t=this._b||=new U;t.set(Math.max(-.5,Math.min(.5,e.x)),Math.max(-.02,Math.min(1.8,e.y)),Math.max(-.3,Math.min(.3,e.z))).sub(e),t.lengthSq()>1e-12&&(e.add(t),this.cam.position.add(t),this.sale())}ancrer(){let e=this.cam,t=this.ctl.target,i=e.position.distanceTo(t);if(i>.9||!this.rt?.c)return;let s=this.rt.w,r=this.rt.h,a=t.clone().project(e),o=this.lireProfondeur([[a.x*.5+.5,a.y*.5+.5]],s,r)[0];if(!(o>.02)||o>2)return;let c=Math.max(.09,o+Math.min(.03,o*.12));Math.abs(c-i)<.004||t.copy(e.position).add(e.getWorldDirection(new U).multiplyScalar(c))}lireProfondeur(e,t,i){this.matZ();let s=this.rtZ||=new Nt(1,1,{depthBuffer:!1}),r=new Uint8Array(4),a=this.cam.near,o=this.cam.far;s.setSize(t,i),this.mZ.uniforms.tD.value=this.rt.c.depthTexture,this.passe(this.mZ,s);let c=e.map(([l,u])=>{let h=Math.round(l*t),d=Math.round(u*i);if(h<0||d<0||h>=t||d>=i)return NaN;this.renderer.readRenderTargetPixels(s,h,d,1,1,r);let p=r[0]/255+r[1]/65025+r[2]/16581375;return p>.99999?NaN:a*o/(o-p*(o-a))});return this.renderer.setRenderTarget(null),c}sale(){this._sale=Math.max(this._sale,2)}centre(e){let t=this.S[e];return this.sexe==="f"?t.cf:t.c}rayon(e){let t=this.S[e];return this.sexe==="f"?t.ef:t.e}materiaux(){let e=()=>{let i=new Ha({roughness:.5,metalness:0,side:dn,clearcoat:0});return i.onBeforeCompile=t,i},t=i=>{Object.assign(i.uniforms,this.u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec2 aN; attribute vec2 aF; attribute float aI; attribute vec4 aG; vec2 finN(float w){ vec2 l=vec2(mod(w,256.),floor(w/256.)); return (l-step(127.5,l)*256.)/32512.; } // suite des normales, 8 bits de plus
        ${Ll} ${Dl} ${Ul}
        varying vec3 vCol; varying vec4 vHi; varying vec3 vP; varying vec3 vG; varying vec2 vF; flat varying float vT;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = oct(aN+finN(aG.w));").replace("#include <begin_vertex>",`vec3 transformed = position; ivec2 q=tc(aI); vec4 b=texelFetch(tBase,q,0);
          vCol=pow(b.rgb,vec3(2.2)); vT=b.a; vHi=texelFetch(tHi,q,0); vHi.rgb=pow(vHi.rgb,vec3(2.2)); vF=aF; vP=zhaut(modelMatrix*vec4(position,1.)); vG=zhaut(modelMatrix*vec4(aG.xyz,1.)); ${Ed}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCol; varying vec4 vHi; varying vec3 vP; varying vec3 vG; varying vec2 vF; flat varying float vT; uniform vec4 uCoupe; uniform float uCoupeOn;
        // hasard entier : identique sur toutes les cartes graphiques, sans bandes ni scintillement
        float h3(vec3 p){ uvec3 q=uvec3(ivec3(p))*uvec3(1597334673u,3812015801u,2798796415u); uint n=q.x^q.y^q.z; n=(n^(n>>15u))*2246822519u; n^=n>>13u; return float(n>>8u)/16777215.; }
        float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
        vec3 bosse(vec3 N, float h, float k){ vec3 vp=-vViewPosition, sx=dFdx(vp), sy=dFdy(vp), r1=cross(sy,N), r2=cross(N,sx); float det=dot(sx,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(det)*N-k*g); }
        float relief=0., kR=0.; float rug=.55, vern=0.; uniform vec3 uOeil, uGlobe; vec3 nOeil=vec3(0.);
        // \u0153il : blanc, iris, pupille, peints selon l'angle autour de l'axe du regard (vers l'avant, y n\xE9gatif)
        const float PH[12]=float[](1.5904,1.5919,1.5932,1.5942,1.5947,1.5948,1.5948,1.5946,1.5941,1.5934,1.5928,1.5919), PB[12]=float[](1.5905,1.5897,1.5888,1.5878,1.5870,1.58665,1.5866,1.5869,1.5877,1.5887,1.5900,1.5916);
        float paupiere(float u, out float bord){ float k=clamp((u-.0186)/.00204,0.,10.999); int i=int(k); float f=k-float(i); float h=mix(PH[i],PH[i+1],f), b=mix(PB[i],PB[i+1],f); bord=min(h-vP.z,vP.z-b); return h-vP.z; }
        vec3 oeil(vec3 d, vec3 teinte, float aI_, float aP){ vec3 e=normalize(d); float a=degrees(acos(clamp(-e.y,-1.,1.))), th=atan(e.z,e.x), w=max(fwidth(a),.4);
          vec3 bl=mix(vec3(.80,.77,.74),vec3(.66,.47,.41),smoothstep(38.,78.,a)*.55); float st=vn(vec3(cos(th)*9.,sin(th)*9.,a*.16))*.6+vn(vec3(cos(th)*26.,sin(th)*26.,a*.1+4.))*.4;
          vec3 ir=teinte*(.62+.85*st)*mix(1.35,.75,smoothstep(aP,aI_,a)); ir=mix(ir,teinte*vec3(1.7,1.25,.7),(1.-smoothstep(aP+1.,aP+5.,a))*.4); ir*=1.-.72*smoothstep(aI_-4.5,aI_,a);
          vec3 c=mix(ir,bl,smoothstep(aI_-w,aI_+w+.6,a)); return mix(vec3(.006),c,smoothstep(aP-w,aP+w,a)); }`).replace("#include <clipping_planes_fragment>",Nl).replace("#include <color_fragment>",`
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
            if(pe&&vF.x>.5){ vec3 d=vP-co; col=oeil(d,vec3(.13,.085,.032),25.,9.5)*mix(.62,1.,smoothstep(.0055,.0030,d.z)); nOeil=normalize(d); kR=0.; rug=.12; vern=1.; }
            else if(!pe&&abs(vP.z-1.591)<.006&&vP.y<-.045&&abs(vP.x)>.0186&&abs(vP.x)<.0410){ float b, h=paupiere(abs(vP.x),b), k=smoothstep(-px*.7,px*.7+.00012,b);
              if(k>0.){ vec3 d=vec3(vP.x-co.x,0.,vP.z-co.z); d.y=-sqrt(max(1e-6,.000144-dot(d,d))); vec3 o=oeil(d,vec3(.105,.048,.018),26.5,9.5)*mix(.5,1.,smoothstep(0.,.0021,h)); col=mix(col,o,k); if(k>.5){ nOeil=normalize(d); kR=0.; rug=.12; vern=1.; } } } }
          else if(vT>.4){ float g=vn(vP*260.)*.6+vn(vP*70.)*.4, po=vn(vP*1500.); float k=1.-smoothstep(.0003,.0012,px); col*=.88+.24*mix(.5,g,1.-smoothstep(.001,.006,px)); col*=1.-.22*smoothstep(.66,.9,po)*k; relief=(g*.0002-po*.00008*k)*(1.-smoothstep(.001,.004,px)); kR=1.;
            float ca=smoothstep(.4,.7,vF.x); col=mix(col,vec3(.52,.62,.65),ca*.8); rug=mix(.62,.3,ca); }
          else if(vT>.1){ rug=.34; vern=.4; } else { float g=vn(vP*160.); col*=.92+.16*g; rug=.45; vern=.25; vec3 d=vP-vec3(sign(vP.x)*uGlobe.x,uGlobe.yz); float l=length(d); if(l>.0098&&l<.0165&&-d.y>l*.35){ col=oeil(d,uGlobe.z>1.55?vec3(.105,.048,.018):vec3(.13,.085,.032),25.,9.5); rug=.12; vern=1.; } }
          col=mix(col,vHi.rgb,vHi.a*.8); diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rug;").replace("#include <normal_fragment_maps>","if(kR>.5) normal=bosse(normal,relief,1.); if(dot(nOeil,nOeil)>.5) normal=normalize((viewMatrix*vec4(nOeil.x,nOeil.z,-nOeil.y,0.)).xyz);").replace("#include <opaque_fragment>",`
          float nv=abs(dot(normal,normalize(vViewPosition))); float ao=mix(.5,1.,vF.y); outgoingLight*=mix(.70,1.,smoothstep(0.,.55,nv))*ao;
          if(vT>.7&&vT<.9) outgoingLight+=col*vec3(.30,.075,.04)*pow(1.-nv,2.2)*ao; // diffusion sous la peau
          #include <opaque_fragment>`)};this.mk=e,this.mat=e(),this.matF=new Yt({uniforms:this.u,transparent:!0,depthWrite:!1,side:Wn,vertexShader:`attribute vec2 aN; attribute float aI; ${Ll} ${Dl} ${Ul} varying vec3 vN,vV,vC,vP; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*oct(aN); vV=-mv.xyz; vC=pow(texelFetch(tBase,tc(aI),0).rgb,vec3(2.2)); vP=zhaut(modelMatrix*vec4(position,1.)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec3 vN,vV,vC,vP; uniform vec3 uFantome; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${Nl} float nv=abs(dot(normalize(vN),normalize(vV))); float f=pow(1.-nv,2.6); gl_FragColor=vec4(mix(vC,uFantome,.4),.03+.30*f); }`}),this.matP=new Yt({uniforms:this.u,side:dn,vertexShader:`attribute vec2 aN; attribute float aI; ${Ll} ${Dl} ${Ul} flat varying float vI; varying vec3 vP; void main(){ vI=aI; vP=zhaut(modelMatrix*vec4(position,1.)); vec3 transformed=position, objectNormal=oct(aN); vec4 b=texelFetch(tBase,tc(aI),0); ${Ed} gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.); }`,fragmentShader:`flat varying float vI; varying vec3 vP; uniform vec4 uCoupe; uniform float uCoupeOn; void main(){ ${Nl} float i=floor(vI+1.5); gl_FragColor=vec4(mod(i,256.)/255.,floor(i/256.)/255.,0.,1.); }`})}post(){this.quad=new ct(new Bs(2,2)),this.qs=new Ci,this.qs.add(this.quad),this.quad.frustumCulled=!1,this.qc=new Hs(-1,1,1,-1,0,1);let e="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }";this.uA={tD:{value:null},uPi:{value:new bt},uP:{value:new bt},uR:{value:.01},uT:{value:new Ne}};let t="uniform sampler2D tD; uniform mat4 uPi; vec3 vpos(vec2 u){ ivec2 s=textureSize(tD,0), q=clamp(ivec2(floor(u*vec2(s)+.25)),ivec2(0),s-1); float d=texelFetch(tD,q,0).x; u=(vec2(q)+.5)/vec2(s); vec4 p=uPi*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }";this.mA=new Yt({uniforms:this.uA,depthTest:!1,depthWrite:!1,vertexShader:e,fragmentShader:`varying vec2 vU; ${t} uniform mat4 uP; uniform float uR; uniform vec2 uT;
      void main(){ float d=texelFetch(tD,ivec2(floor(vU*vec2(textureSize(tD,0))+.25)),0).x; if(d>=1.){ gl_FragColor=vec4(1.); return; } vec3 p=vpos(vU); vec2 e=uT;
        vec3 r=vpos(vU+vec2(e.x,0.))-p,l=p-vpos(vU-vec2(e.x,0.)),t=vpos(vU+vec2(0.,e.y))-p,b=p-vpos(vU-vec2(0.,e.y)); bool dr=vU.x+e.x*1.5>1., ga=vU.x-e.x*1.5<0., hau=vU.y+e.y*1.5>1., ba=vU.y-e.y*1.5<0.; vec3 n=normalize(cross(ga||(!dr&&abs(r.z)<abs(l.z))?r:l,ba||(!hau&&abs(t.z)<abs(b.z))?t:b)); // au bord de l'image, le voisin qui existe
        float s=uP[0][0]*uR/-p.z*.5, sy=uP[1][1]*uR/-p.z*.5, o=0.; vec2 m4=mod(floor(gl_FragCoord.xy),4.), mb=mod(m4,2.), mh=floor(m4*.5); float a=(4.*(abs(mb.x-mb.y)*2.+mb.y)+abs(mh.x-mh.y)*2.+mh.y)/16.*6.2832; // motif 4 x 4, effac\xE9 exactement par le flou 4 x 4
        for(int i=0;i<12;i++){ float k=(float(i)+.6)/12.; float q=a+float(i)*2.39996; vec2 w=vU+vec2(cos(q)*s,sin(q)*sy)*k; if(any(lessThan(w,vec2(0.)))||any(greaterThan(w,vec2(1.)))) continue; vec3 v=vpos(w)-p; float vv=dot(v,v); o+=max(0.,dot(v,n)-uR*.025)/(sqrt(vv)+uR*.06)*max(0.,1.-vv/(uR*uR*1.4)); }
        gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.1,0.,1.)),1.); }`}),this.uC={tC:{value:null},tD:this.uA.tD,tA:{value:null},tI:{value:null},uT:{value:new Ne},uTA:{value:new Ne},uPi:this.uA.uPi,uAO:{value:1},uDes:{value:0},uExp:{value:.84}},this.mC=new Yt({uniforms:this.uC,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ln,vertexShader:e,fragmentShader:`varying vec2 vU; uniform sampler2D tC,tA,tI; ${t} uniform vec2 uT,uTA; uniform float uAO,uDes,uExp;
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
        gl_FragColor=vec4(o*c.a,c.a); }`})}cibles(e,t){let i=e+"x"+t;if(this.rt?.k===i)return this.rt;let s=this.rt;s&&(s.c.dispose(),s.a.dispose(),s.i?.dispose());let r=new Nt(e,t,{type:ts,samples:4});r.depthTexture=new Gs(e,t,ui);let a=new Nt(Math.ceil(e/2),Math.ceil(t/2),{depthBuffer:!1});return this.rt={k:i,c:r,a,w:e,h:t}}passe(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.qs,this.qc)}rendre3(e,t,i,s,{ao:r=!0,dessin:a=!1}={}){let o=this.renderer,c=this.cibles(e,t);o.setRenderTarget(c.c),o.setClearColor(0,0),o.clear(),o.render(this.scene,i),this.uA.tD.value=c.c.depthTexture,this.uA.uPi.value.copy(i.projectionMatrixInverse),this.uA.uP.value.copy(i.projectionMatrix),this.uA.uT.value.set(1/e,1/t);let l=i.position.distanceTo(this.ctl.target);this.uA.uR.value=Math.min(.03,Math.max(.0025,l*.016)),r&&this.passe(this.mA,c.a),a&&(c.i||=new Nt(e,t,{minFilter:Ut,magFilter:Ut}),o.setRenderTarget(c.i),o.setClearColor(0,0),o.clear(),o.render(this.pickScene,i),this.uC.tI.value=c.i.texture),this.uC.tC.value=c.c.texture,this.uC.tA.value=c.a.texture,this.uC.uT.value.set(1/e,1/t),this.uC.uTA.value.set(2/e,2/t),this.uC.uAO.value=r?1:0,this.uC.uDes.value=a?1:0,this.passe(this.mC,s),o.setRenderTarget(null)}charger(e){return this.attente[e]??=this._charger(e).catch(t=>{throw delete this.attente[e],t})}async lire(e,t,i){let s=await Td(t),r=new Uint8Array(i.v*8);return Ur.decodeVertexBuffer(r,i.v,8,s),new Uint16Array(r.buffer)}async _charger(e){let t=this.base.chunks[e],i=await Td(e+".bin");await Ur.ready;let s=new Uint8Array(t.v*12),r=new Uint32Array(t.t);Ur.decodeVertexBuffer(s,t.v,12,i.subarray(0,t.vb)),Ur.decodeIndexBuffer(new Uint8Array(r.buffer),t.t,4,i.subarray(t.vb,t.vb+t.ib));let a=e==="mus"||e==="peau"?await this.lire(e,e==="mus"?"fibres.bin":"teinte.bin",t):null,o=new Uint16Array(s.buffer),c=this.S,l=T=>c[T+1]?.m===1,u=0;for(let T=0;T<t.v;T++)l(o[T*6+3])&&u++;let h=t.v+u,d=new Uint8Array(h*12);d.set(s);let p=new Uint16Array(d.buffer),g=new Int8Array(d.buffer),v=new Uint32Array(t.v),m=new Uint32Array(u),f=t.v;for(let T=0;T<t.v;T++){let k=o[T*6+3];l(k)&&(d.copyWithin(f*12,T*12,T*12+12),p[f*6]=65535-p[T*6],p[f*6+3]=k+1,g[f*12+8]=-g[T*12+8],m[f-t.v]=T,v[T]=f++)}let E=[],S=t.t;c.forEach((T,k)=>{T.s===e&&T.q&&(E.push([k,T.q[0],T.q[1]]),l(k)&&(E.push([k+1,S,T.q[1]]),S+=T.q[1]))});let b=new Uint32Array(S);b.set(r);for(let[T,k,L]of E)if(c[T].m){let B=c[T-1].q[0];for(let G=0;G<L;G+=3)b[k+G]=v[r[B+G]],b[k+G+1]=v[r[B+G+2]],b[k+G+2]=v[r[B+G+1]]}let I=new Ri(p,6),A=new Ri(g,12),x=new Ri(d,12),C=T=>{let k=new Uint16Array(h*4);k.set(T);for(let L=0;L<u;L++){let B=m[L]*4,G=(t.v+L)*4;k[G]=65535-T[B],k[G+1]=T[B+1],k[G+2]=T[B+2];let H=T[B+3];k[G+3]=H&65280|-(H&255)&255}return k},_=this.paquets[e]={J:b,plages:E,info:t,etendre:C,H:p,posH:new fi(I,3,0),geos:[]},y=a&&new fi(new Ri(C(a),4),4,0);_.geo=()=>{let T=new jn;T.setAttribute("position",this.sexe==="f"&&_.posF||_.posH),T.setAttribute("aI",new fi(I,1,3)),T.setAttribute("aN",new fi(A,2,8,!0)),T.setAttribute("aF",new fi(x,2,10,!0)),y&&T.setAttribute("aG",y);let k=new en(new Uint32Array(S),1);return k.setUsage(id),T.setIndex(k),T.setDrawRange(0,0),_.geos.push(T),T},this.sexe==="f"&&await this.positionsF(e),_.plein=_.geo(),_.pose=(T,k,L,B=0)=>{let G=new ct(T,k);return G.scale.setScalar(this.base.sc),G.position.fromArray(this.base.lo),G.frustumCulled=!1,G.renderOrder=B,L.add(G),G.updateMatrixWorld(!0),G},e==="ins"&&(_.mat=this.mk(),_.mat.polygonOffset=!0,_.mat.polygonOffsetFactor=-3,_.mat.polygonOffsetUnits=-12),_.pose(_.plein,_.mat||this.mat,this.racine),_.pick=_.pose(_.plein,this.matP,this.racineP),this.appliquer(e)}async positionsF(e){let t=this.paquets[e];if(e==="peau"||t.posF)return;let i=t.etendre(await this.lire(e,"f_"+e+".bin",t.info));t.F=i,t.posF=new fi(new Ri(i,4),3,0);for(let s of t.geos)s.setAttribute("position",t.posF)}async changerCorps(e){if(e==="f"){let t=this.sexe;this.sexe="f";try{await Promise.all(Object.keys(this.paquets).map(i=>this.positionsF(i)))}catch(i){throw this.sexe=t,i}}else this.sexe="h";this.yeux();for(let t of Object.values(this.paquets))for(let i of t.geos)i.setAttribute("position",e==="f"&&t.posF||t.posH);this.sale()}positions(e){let t=this.paquets[e];return this.sexe==="f"&&t.F?[t.F,4]:[t.H,6]}peauEntiere(){if(this.u.uCoupeOn.value)return!1;let e=this.paquets.peau;if(!e)return!1;let t=0;for(let[i]of e.plages){let s=this.S[i];if(!(s.sx&&s.sx!==this.sexe)){if(this.etat[i]!==2)return!1;t++}}return t>0}appliquer(e){let t=this.peauEntiere();e&&t!==this._pl&&(e=null),this._pl=t;for(let i of e?[e]:Object.keys(this.paquets)){let s=this.paquets[i],r=0,a=0;if(!s.plein)continue;!s.fantome&&s.plages.some(u=>this.etat[u[0]]===1)&&(s.fantome=s.geo(),s.pose(s.fantome,this.matF,this.racine,5));let o=s.plein.index.array,c=s.fantome?.index.array;for(let[u,h,d]of s.plages){let p=t&&i!=="peau"?0:this.etat[u];p===2?(o.set(s.J.subarray(h,h+d),r),r+=d):p===1&&(c.set(s.J.subarray(h,h+d),a),a+=d)}let l=(u,h)=>{u.index.clearUpdateRanges(),h&&(u.index.addUpdateRange(0,h),u.index.needsUpdate=!0),u.setDrawRange(0,h)};l(s.plein,r),s.fantome&&l(s.fantome,a)}this.sale()}surligner(e){let t=this.tHi.image.data;t.fill(0);for(let[i,s]of e)t.set(s,i*4);this.tHi.needsUpdate=!0,this.sale()}pointer(e,t){let i=this.L,s=this.H,r=this.renderer,a=this.cam,o=15,c=a.view?{...a.view}:null,l=c?.enabled?c.offsetX:0,u=c?.enabled?c.offsetY:0;a.setViewOffset(i,s,l+e-o/2,u+t-o/2,o,o),r.setRenderTarget(this.cible),r.setClearColor(0,0),r.clear(),r.render(this.pickScene,a);let h=new Uint8Array(o*o*4);r.readRenderTargetPixels(this.cible,0,0,o,o,h),r.setRenderTarget(null),this.cadre();let d=-1,p=1e9;for(let g=0;g<o;g++)for(let v=0;v<o;v++){let m=(g*o+v)*4,f=h[m]+h[m+1]*256;if(!f)continue;let E=(v-7)**2+(g-7)**2;E<p&&(p=E,d=f-1)}return d}planche({etat:e,dir:t,centre:i,demiH:s,demiL:r,w:a,h:o,dessin:c=!0,reperes:l,moitie:u,teintes:h=[]}){let d=this.etat,p=this.tHi.image.data.slice(),g=this.u.uCoupeOn.value;this.etat=e,this.tHi.image.data.fill(0);for(let[oe,V]of h)this.tHi.image.data.set(V,oe*4);this.tHi.needsUpdate=!0;let v=this.u.uCoupe.value.clone();this.u.uCoupeOn.value=u?1:0,u&&this.u.uCoupe.value.set(...u),this.plan&&(this.plan.visible=!1),this.appliquer();let m=this.camP||=new zt(12,1,.05,30);m.aspect=a/o;let f=Math.tan(m.fov*Math.PI/360),E=Math.max(s/f,r/(f*m.aspect)),S=this.monde(i),b=new U(...t).normalize();m.position.copy(S).addScaledVector(b,E),m.up.set(0,Math.abs(b.y)>.95?0:1,Math.abs(b.y)>.95?-Math.sign(b.y):0),m.lookAt(S),m.near=Math.max(.02,E-1),m.far=E+1,m.updateProjectionMatrix(),m.updateMatrixWorld(!0);let I=this.cam.position.clone(),A=this.cam.quaternion.clone(),x=this.ctl.target.clone();this.cam.position.copy(m.position),this.cam.quaternion.copy(m.quaternion),this.cam.updateMatrixWorld(!0),this.ctl.target.copy(S);let C=new Nt(a,o,{depthBuffer:!1}),_=this.renderer,y=new Uint8Array(a*o*4),T=new Uint8Array(a*o*4),k=this.rt;if(this.rt=null,this.rendre3(a,o,m,C,{ao:!0,dessin:c}),!c){let oe=this.rt;oe.i=new Nt(a,o,{minFilter:Ut,magFilter:Ut}),_.setRenderTarget(oe.i),_.setClearColor(0,0),_.clear(),_.render(this.pickScene,m)}_.readRenderTargetPixels(C,0,0,a,o,y),_.readRenderTargetPixels(this.rt.i,0,0,a,o,T);let L=l&&this.sonder(l,m,a,o);_.setRenderTarget(null),C.dispose();let B=this.rt;B.c.dispose(),B.a.dispose(),B.i.dispose(),this.rt=k,this.cam.position.copy(I),this.cam.quaternion.copy(A),this.ctl.target.copy(x),this.cam.updateMatrixWorld(!0),this.etat=d,this.tHi.image.data.set(p),this.tHi.needsUpdate=!0,this.u.uCoupe.value.copy(v),this.u.uCoupeOn.value=g,this.plan&&(this.plan.visible=!!g),this.appliquer();let G=new ImageData(a,o);for(let oe=0;oe<o;oe++)G.data.set(y.subarray((o-1-oe)*a*4,(o-oe)*a*4),oe*a*4);let H=3,Q=Math.floor(a/H),W=Math.floor(o/H),z=new Int32Array(Q*W),Y=new Uint16Array(Q*W);for(let oe=0;oe<W;oe++)for(let V=0;V<Q;V++){let Z=((o-1-oe*H)*a+V*H)*4;z[oe*Q+V]=T[Z]+T[Z+1]*256}for(let oe=0;oe<W;oe++)for(let V=0;V<Q;V++){let Z=oe*Q+V;Y[Z]=!z[Z]||!V||!oe||z[Z-1]!==z[Z]||z[Z-Q]!==z[Z]?1:Math.min(Y[Z-1],Y[Z-Q])+1}let ue=new Map,ne=new Map;for(let oe=W-1;oe>=0;oe--)for(let V=Q-1;V>=0;V--){let Z=oe*Q+V,de=z[Z],he=V===Q-1||oe===W-1||z[Z+1]!==de||z[Z+Q]!==de?1:Math.min(Y[Z+1],Y[Z+Q])+1;if(Y[Z]=Math.min(Y[Z],he),!de)continue;ne.set(de,(ne.get(de)||0)+1);let Re=ue.get(de);(!Re||Y[Z]>Re[2])&&ue.set(de,[V*H,oe*H,Y[Z]])}return{im:G,rep:L,pts:[...ue].map(([oe,V])=>({i:oe-1,x:V[0]/a,y:V[1]/o,r:V[2]*H/a,a:ne.get(oe)/(Q*W)}))}}matZ(){this.mZ||=new Yt({uniforms:{tD:{value:null}},depthTest:!1,depthWrite:!1,blending:Ln,vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 vU; uniform sampler2D tD; void main(){ float d=min(texelFetch(tD,ivec2(gl_FragCoord.xy),0).x,.9999999); vec3 e=fract(d*vec3(1.,255.,65025.)); e.xy-=e.yz/255.; gl_FragColor=vec4(e,1.); }"})}sonder(e,t,i,s){this.matZ(),this.mZ.uniforms.tD.value=this.uA.tD.value;let r=new Nt(i,s,{depthBuffer:!1}),a=new Uint8Array(100),o=new U,c=t.near,l=t.far,u=d=>c*l/(l-d*(l-c));this.passe(this.mZ,r);let h=e.map(d=>{o.copy(this.monde(d));let p=-o.clone().applyMatrix4(t.matrixWorldInverse).z;o.project(t);let g=o.x*.5+.5,v=.5-o.y*.5,m=Math.round(g*i),f=Math.round((1-v)*s);if(m<3||f<3||m>i-4||f>s-4)return{x:g,y:v,dehors:!0};this.renderer.readRenderTargetPixels(r,m-2,f-2,5,5,a);let E=0;for(let S=0;S<100;S+=4)E=Math.max(E,u(a[S]/255+a[S+1]/65025+a[S+2]/16581375));return{x:g,y:v,cache:p-E>.006}});return r.dispose(),h}monde(e){return new U(e[0],e[2],-e[1])}viser(e,{dir:t,marge:i=1.25,min:s=.035}={}){let r=new $n,a=new U;for(let o of e){let c=this.monde(this.centre(o)),l=this.rayon(o);r.union(new $n(a.copy(c).subScalar(l*.6),c.clone().addScalar(l*.6)))}r.isEmpty()||this.aller(r.getCenter(new U),Math.max(s,e.length===1?this.rayon(e[0]):r.getSize(a).length()/2)*i,t)}aller(e,t,i,s=t){let r=this.insetC||this.inset,a=(this.H-r.t-r.b)/this.H,o=(this.L-r.l-r.r)/this.L,c=Math.tan(this.cam.fov*Math.PI/360),l=Math.min(6.5,Math.max(t/(c*a),s/(c*this.cam.aspect*o))),u=i?new U(...i).normalize():this.cam.position.clone().sub(this.ctl.target).normalize(),h=e.clone().addScaledVector(u,l);if(this.calme){this.cam.position.copy(h),this.ctl.target.copy(e),this.sale();return}this.anim={t0:performance.now(),p0:this.cam.position.clone().sub(this.ctl.target),c0:this.ctl.target.clone(),v:u,d:l,c:e}}coupe(e,t){this.u.uCoupeOn.value=e?1:0,e&&this.u.uCoupe.value.set(...{x:[1,0,0],y:[0,-1,0],z:[0,0,1]}[e],e==="y"?-t:t),this.plan&&(this.plan.visible=!!e),!e==!!this._cp&&(this._cp=!!e,this.appliquer()),this.sale()}poserCoupe(e,t,i,[s,r,a,o]){this.plan||(this.texC=new Ba(e),this.texC.colorSpace=nn,this.texC.anisotropy=4,this.plan=new ct(new jn,new Ai({map:this.texC,side:dn,alphaTest:.5,color:new qe(1.22,1.22,1.22)})),this.plan.frustumCulled=!1,this.racine.add(this.plan)),(this.texC.image!==e||this.texC.w!==e.width||this.texC.h!==e.height)&&(this.texC.dispose(),this.texC.image=e,this.texC.w=e.width,this.texC.h=e.height),this.texC.needsUpdate=!0;let c=4e-4,l={z:(h,d)=>[h,d,i+c],y:(h,d)=>[h,i-c,d],x:(h,d)=>[i+c,h,d]}[t],u=this.plan.geometry;u.setAttribute("position",new _n([...l(s,a),...l(r,a),...l(r,o),...l(s,o)],3)),u.setAttribute("uv",new _n([0,0,1,0,1,1,0,1],2)),u.setIndex([0,1,2,0,2,3]),this.plan.updateMatrixWorld(!0),this.plan.visible=!0,this.sale()}taille(){let e=this.canvas.parentElement;this.L=e.clientWidth||1,this.H=e.clientHeight||1,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.L,this.H,!1),this.cam.aspect=this.L/this.H,this.cadre()}marges(e){this.insetC={...this.inset,...e},this.sale()}cadre(){let e=this.inset,t=(e.r-e.l)/2,i=(e.b-e.t)/2;t||i?this.cam.setViewOffset(this.L,this.H,t,i,this.L,this.H):this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.sale()}ecran(e){let t=this.monde(e).project(this.cam);return[(t.x*.5+.5)*this.L,(-t.y*.5+.5)*this.H,t.z]}image(e){if(this.pause)return;let t=this.insetC;if(t){let a=!0;for(let o in t){let c=t[o]-this.inset[o];Math.abs(c)>.6&&!this.calme?(this.inset[o]+=c*.22,a=!1):this.inset[o]=t[o]}a&&(this.insetC=null),this.cadre()}let i=this.anim;if(i){let a=Math.max(0,Math.min(1,(e-i.t0)/620)),o=a<.5?4*a**3:1-(-2*a+2)**3/2,c=i.p0.clone().normalize(),l=c.angleTo(i.v),u=new fn,h=c;l>3.1?(u.setFromAxisAngle(new U(0,1,0),Math.PI*o),h=c.applyQuaternion(u)):l>.001&&(h=c.applyAxisAngle(new U().crossVectors(c,i.v).normalize(),l*o));let d=Math.log(i.p0.length()),p=Math.exp(d+(Math.log(i.d)-d)*o);this.ctl.target.lerpVectors(i.c0,i.c,o),this.cam.position.copy(this.ctl.target).addScaledVector(h,p),this.sale(),a>=1&&(this.anim=null,this.finGeste?.())}if(this.ancre&&!i&&!this.ctl._pointers.length&&(this.ancre=0,this.ancrer()),this.ctl.update(),this.borner(),this._sale<=0)if(this.der=0,this.veut&&this.veut!==this.dpr)this.dpr=this.veut,this.taille(),this._sale=1;else return;this._sale--,this.nImg=(this.nImg||0)+1,this.cam.near=Math.max(.004,this.cam.position.distanceTo(this.ctl.target)*.08),this.cam.updateProjectionMatrix();let s=this.canvas.width,r=this.canvas.height;this.rendre3(s,r,this.cam,null,{ao:!0});for(let a of this.enImage)a();if(this.der&&(this.moy=(this.moy??16)*.92+(e-this.der)*.08,this.moy>34&&!this.fige)){let a=this.veut||this.dpr;a>1&&(this.veut=Math.max(1,a-.35)),this.moy=20}this.der=e}};var J=n=>document.querySelector(n),ae=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Se=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`,Et={lire(n,e){try{return JSON.parse(localStorage.getItem("ka."+n))??e}catch{return e}},ecrire(n,e){try{localStorage.setItem("ka."+n,JSON.stringify(e))}catch{}}},St=n=>{let e=String(n??"").split(" // ");return e.length===1?ae(n):e.map(t=>{let i=t.match(/^([^:]{2,60}) : (.*)$/);return`<span class="pz">${i?`<b>${ae(i[1])}</b> ${ae(i[2])}`:ae(t)}</span>`}).join("")};var Gl={};mr(Gl,{accueil:()=>Ks,quitter:()=>ss,toucher:()=>Or});var Ix=864e5,Lx=[0,1,3,7,16,35,70],Bl=[["Tout",null],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]],["Tronc",["tronc"]],["Cou et t\xEAte",["cou","tete"]]],Dx=[["mus","Muscles"],["os","Os"],["ner","Nerfs"]],mi=Et.lire("suivi",{}),Tt=Et.lire("reglages",{z:0,t:"mus"}),xe=null,ns=null,Pi=n=>{n=[...n];for(let e=n.length;e>1;){let t=Math.random()*e--|0;[n[e],n[t]]=[n[t],n[e]]}return n},is=n=>n.s+":"+n.k[0],Hl=(n,e="r")=>n.k.map(t=>on.get(t+"|"+n.s+"|"+e)??on.get(t+"|"+n.s+"|")).filter(t=>t!=null),Fr=n=>Bl[n][1]?.reduce((e,t)=>e|1<<Li[t],0),Fl=()=>Fn.filter(n=>n.s===Tt.t&&(!Fr(Tt.z)||Hl(n).some(e=>X[e].r&Fr(Tt.z)))),Cd=()=>X.flatMap((n,e)=>n.s==="os"&&n.d!=="l"&&(!Fr(Tt.z)||n.r&Fr(Tt.z))&&!/cartilage|cells|sinus|concha/i.test(n.k)?[{s:"os",k:[n.k],t:n.f,_i:e}]:[]),Ol=n=>{let e=mi[is(n)];return!e||e.d<=Date.now()};function Ks(){xe=null,P.jeu=null;let n=Fl(),e=n.filter(s=>mi[is(s)]),t=e.filter(s=>mi[is(s)].b>=3).length,i=e.filter(Ol).length;yt("panneau",`<div class="tete"><div><h2>R\xE9viser</h2></div><button class="rond" data-a="ferme" aria-label="Fermer la r\xE9vision">${Se("x")}</button></div><div class="corps">
   <div class="bilan"><div><b>${i}</b><span>\xE0 revoir aujourd\u2019hui</span></div><div><b>${n.length-e.length}</b><span>nouvelles</span></div><div><b>${t}<small style="font-size:15px;font-weight:500"> / ${n.length}</small></b><span>acquises</span></div></div>
   <h3>Quoi</h3><div class="puces">${Dx.map(([s,r])=>`<button data-t="${s}" class="${Tt.t===s?"on":""}">${r}</button>`).join("")}</div>
   <h3>O\xF9</h3><div class="puces">${Bl.map((s,r)=>`<button data-z="${r}" class="${Tt.z===r?"on":""}">${s[0]}</button>`).join("")}</div>
   <h3>Comment</h3><div class="modes">${[["cartes","Fiches","R\xE9ponds de t\xEAte, retourne la carte, note-toi"],["nommer","Nommer","Une structure est color\xE9e : trouve son nom"],["trouver","Trouver","On te donne le nom : touche-la sur le mod\xE8le"],...Tt.t==="os"?[]:[["qcm","Questions",Tt.t==="mus"?"Origine, terminaison, innervation, action":"Racines, territoires, clinique"]]].map(([s,r,a])=>`<button class="mode" data-m="${s}"><div><b>${r}</b><small>${a}</small></div>${Se("suiv")}</button>`).join("")}</div></div>`,.7)}J("#panneau").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset;e&&(t.t&&(Tt.t=t.t,Et.ecrire("reglages",Tt),Ks()),t.z&&(Tt.z=+t.z,Et.ecrire("reglages",Tt),Ks()),t.m&&Rd(t.m),t.j==="fin"&&(ss(),Ks()),t.j==="retourne"&&(xe.dos=1,Ld()),t.n&&Fx(+t.n),t.j==="suite"&&Nd(),t.j==="refaire"&&Rd(xe?.mode||Pd),t.r!=null&&Ox(+t.r),t.j==="passe"&&Or(-2))});var Pd="cartes";async function Rd(n){Pd=n;let e=n==="cartes"||n==="qcm"||Tt.t!=="os"?Fl():Cd();if(e.length<4&&n!=="cartes")return At("Pas assez de structures ici. Choisis une zone plus large.");if(!e.length)return At("Aucune fiche pour ce choix.");if(n==="cartes"){let t=Pi(e.filter(r=>mi[is(r)]&&Ol(r))),i=Pi(e.filter(r=>!mi[is(r)])),s=Pi(e.filter(r=>mi[is(r)]&&!Ol(r)));e=[...t,...i,...s].slice(0,12)}else e=Pi(e).slice(0,10);ns||={c:{...P.couches},z:P.region,cote:P.cote,f:P.fantome},P.isole=null,P.region=0,P.retire.clear(),P.cote="",P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),Tt.t==="ner"&&(P.couches.ner=2,P.couches.musS=P.couches.musP=0,await Ft(["ner"])),(Tt.t==="os"||n==="trouver"&&Tt.t==="ner")&&(P.couches.musS=P.couches.musP=0),P.jeu=n,xe={mode:n,l:e,n:0,ok:0,tout:n==="cartes"||n==="qcm"||Tt.t!=="os"?Fl():Cd(),rate:[]},Vl()}function ss(){P.jeu=null,P.force=null,xe=null,J("#consigne").hidden=!0,ns&&(P.couches=ns.c,P.region=ns.z,P.cote=ns.cote,P.fantome=ns.f,ns=null),P.sel=[],ee.surligner([]),gi([]),je(),Bt("panneau")}var Js=()=>xe.l[xe.n],Ii=n=>n._i!=null?[n._i]:Hl(n),Ux=()=>`<div class="prog"><i style="width:${100*xe.n/xe.l.length}%"></i></div>`,Id=n=>`<div class="tete mince"><div><p class="gd">${n} \xB7 ${xe.n+1} sur ${xe.l.length}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${Se("x")}</button></div>${Ux()}`;function kl(n,e){let t=new Set(Ii(n));P.sel=[...t],P.force=e?null:(i,s,r)=>t.has(s)?2:i.s==="ins"?0:r===2?1:r,ee.surligner([...t].map(i=>[i,X[i].s==="mus"?[16,142,156,215]:[22,146,158,235]])),je(),gi(e?null:[])}function Vl(){if(J("#consigne").hidden=!0,xe.n>=xe.l.length)return kx();let n=Js();if(xe.dos=0,xe.fait=0,xe.mode==="trouver"){P.sel=[],P.force=null,ee.surligner([]),gi([]),je(),Bt("panneau");let e=Bl[Tt.z][1],t=xe.tout.flatMap(Ii);xe.n||ee.viser(e?t.filter(s=>X[s].r&Fr(Tt.z)):[0],e?{marge:.8,dir:[0,0,1]}:{marge:1,min:.92,dir:[0,0,1]}),!e&&!xe.n&&ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45);let i=J("#consigne");i.innerHTML=`Touche sur le mod\xE8le (${xe.n+1}/${xe.l.length})<b>${ae(n.t)}</b><button data-p class="btn" style="margin-top:8px;color:var(--encre)">Montrer la r\xE9ponse</button>`,i.hidden=!1,i.querySelector("[data-p]").onclick=()=>Or(-2);return}if(xe.mode,kl(n),ee.viser(Ii(n),{marge:1.7,dir:Nx(n)}),xe.mode==="cartes")return Ld();if(xe.mode==="nommer"){let e=Ii(n)[0];xe.q="Quelle est cette structure ?",xe.opt=Pi([n,...Pi(xe.tout.filter(t=>t!==n&&t.t!==n.t)).sort((t,i)=>zl(e,t)-zl(e,i)).slice(0,6).sort(()=>Math.random()-.5).slice(0,3)]).map(t=>[t.t,t===n])}else{let e=n.s==="mus"?[["o","Quelle est l\u2019origine"],["i","Quelle est la terminaison"],["n","Quelle est l\u2019innervation"],["a","Quelle est l\u2019action principale"]]:[["r","Quelles sont les racines"],["mo","Quel est le territoire moteur"],["c","Quelle atteinte ou quel signe clinique est typique"]],[t,i]=e[Math.random()*e.length|0],s=new Set([n[t]]);xe.q=`${n.t}\xA0: ${i[0].toLowerCase()+i.slice(1)}\xA0?`;let r=[];for(let a of Pi(xe.tout.length>8?xe.tout:Fn.filter(o=>o.s===n.s)))if(a[t]&&!s.has(a[t])&&(s.add(a[t]),r.push(a),r.length===3))break;xe.opt=Pi([n,...r]).map(a=>[a[t],a===n])}Ud()}var zl=(n,e)=>{let t=Ii(e)[0];if(t==null)return 9;let i=ee.centre(n),s=ee.centre(t);return Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2])},Nx=n=>{let e=Ii(n)[0],t=ee.centre(e),i={mus:1,os:1,ner:1}[n.s],s=t[1];return[t[0]<-.12?-.35:0,.05,s>.012&&i?-1:1]};function Ld(){let n=Js();if(xe.dos){kl(n,!0),Ft(["ins"]).then(()=>xe&&je());let e=new Set(Ii(n));P.force=(t,i,s)=>e.has(i)?2:t.s!=="ins"&&s===2?1:null,je()}yt("panneau",Id("Fiche")+(xe.dos?`<div class="corps"><h2 style="font-size:20px">${ae(n.t)}</h2>${Wl(to(n))}</div><div class="pied"><button class="btn" data-n="0">\xC0 revoir</button><button class="btn" data-n="1">H\xE9sitant</button><button class="btn pr" data-n="2">Je savais</button></div>`:`<div class="corps"><h2 style="font-size:22px;margin-bottom:4px">${ae(n.t)}</h2><p class="gd">${to(n).slice(0,4).map(e=>e[0]).join(", ")} : essaie de tout dire avant de retourner la carte.</p></div><div class="pied"><button class="btn pr" data-j="retourne">Retourner la carte</button></div>`),xe.dos?.56:"peu"),xe.dos||J("#panneau").style.setProperty("--h","266px")}function Dd(n,e){let t=is(n),i=mi[t]||{b:0};i.b=e===0?0:e===1?Math.max(1,i.b):Math.min(6,i.b+1),i.d=Date.now()+Lx[i.b]*Ix-(i.b?4*36e5:0),mi[t]=i,Et.ecrire("suivi",mi)}function Fx(n){let e=Js();Dd(e,n),n===2?xe.ok++:n===0&&xe.rate.push(e),xe.n++,Vl()}function Ud(){yt("panneau",Id(xe.mode==="nommer"?"Nommer":"Question")+`<div class="corps"><p class="quest">${ae(xe.q)}</p><div class="choix">${xe.opt.map(([n,e],t)=>`<button data-r="${t}" ${xe.fait?"disabled":""} class="${xe.fait?e?"ok":t===xe.rep?"ko":"":""}">${St(n)}</button>`).join("")}</div></div>${xe.fait?'<div class="pied"><button class="btn pr" data-j="suite">Continuer</button></div>':""}`,xe.mode==="nommer"?.5:.56)}function Ox(n){if(!xe||xe.fait)return;xe.fait=1,xe.rep=n;let e=xe.opt[n][1];e?xe.ok++:xe.rate.push(Js()),xe.mode==="qcm"&&!e&&Dd(Js(),0),Ud()}function Nd(){xe.n++,Vl()}function Or(n){if(!xe||xe.mode!=="trouver"||xe.fait||n===-1)return;let e=Js(),t=Ii(e),i=e._i!=null?[n,n-1]:[n],s=n>=0&&(e.k.includes(X[n].k)&&X[n].s===e.s||X[n].s==="ins"&&X[n].mu.some(l=>t.includes(l)));xe.fait=1,s?xe.ok++:xe.rate.push(e);let r=n>=0?X[n].d:"r",a=e._i!=null?[on.get(e.k[0]+"|os|"+r)??e._i]:Hl(e,r||"r"),o=new Set(a);P.force=(l,u,h)=>o.has(u)?2:h===2&&!s?1:null,ee.surligner([...a.map(l=>[l,[40,160,96,220]]),...s||n<0?[]:[[n,[220,70,40,220]]]]),!s&&n>=0&&(P.force=(l,u,h)=>o.has(u)||u===n?2:h===2?1:null),je(),gi([[ee.centre(a[0]),"n",e.t],...s||n<0?[]:[[ee.centre(n),"o",X[n].f]]]),s||ee.viser(n>=0&&zl(n,e)<.35?[...a,n]:a,{marge:2});let c=J("#consigne");c.innerHTML=`${s?"Exact":n<0?"Voici la r\xE9ponse":"Ce n\u2019est pas \xE7a. Tu as touch\xE9 : "+ae(X[n].f)}<b>${ae(e.t)}</b><button class="btn" style="margin-top:8px;color:var(--encre)">Continuer</button>`,c.querySelector("button").onclick=Nd}function kx(){J("#consigne").hidden=!0,P.force=null,P.sel=[],ee.surligner([]),gi([]),je(),ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45);let n=[...new Set(xe.rate)];yt("panneau",`<div class="tete"><div><h2>${xe.ok} sur ${xe.l.length}</h2><p class="gd">${n.length?"\xC0 retravailler :":"Tout est juste. Tu peux \xE9largir la zone."}</p></div><button class="rond" data-j="fin" aria-label="Quitter la session">${Se("x")}</button></div><div class="corps">${n.length?`<ul style="list-style:none">${n.map(e=>`<li style="padding:9px 0;border-top:1px solid var(--trait)"><b>${ae(e.t)}</b>${e.i?`<div class="gd">${ae(e.n||"")}</div>`:""}</li>`).join("")}</ul>`:""}</div><div class="pied"><button class="btn" data-j="fin">Terminer</button><button class="btn pr" data-j="refaire">Nouvelle session</button></div>`,.5)}var rs=Et.lire("retours",[]),kr=null;async function Od(){try{kr=await window.claude?.use?.("db")||null}catch{kr=null}if(kr)for(let n of rs)n.envoye||await kd(n)}async function kd(n){if(kr)try{await kr.doc("retours/"+n.id).set({texte:n.texte,structure:n.structure||"",piece:n.piece||"",vue:n.vue||"",date:n.date}),n.envoye=1,Et.ecrire("retours",rs)}catch(e){console.warn("retour gard\xE9 localement",e)}}var Fd=()=>`Retours Kin\xE9Atlas
`+rs.map((n,e)=>`${e+1}. [${n.structure||"g\xE9n\xE9ral"}${n.piece?" \xB7 "+n.piece:""}] ${n.texte}`).join(`
`);function $l(){let n=X[P.sel[0]];yt("panneau",`<div class="tete"><div><h2>Retours</h2></div>${rs.length?'<button class="btn" id="fCopie">Copier tout</button>':""}<button class="rond" data-a="ferme" aria-label="Fermer les retours">${Se("x")}</button></div>
  <div class="corps" id="fl"><div class="msgs"><p class="msg">Dis ce qui va et ce qui ne va pas : forme, position, texte, bouton g\xEAnant. Si une structure est s\xE9lectionn\xE9e, la remarque lui est rattach\xE9e.</p>${rs.map(e=>`<p class="msg moi">${ae(e.texte)}<small>${e.structure?ae(e.structure)+" \xB7 ":""}${new Date(e.date).toLocaleDateString("fr-FR")}${e.envoye?" \xB7 transmis":""}</small></p>`).join("")}</div></div>
  <div class="ecrire"><label for="ft">${n?"\xC0 propos de : "+ae(n.f):"Remarque g\xE9n\xE9rale"}</label><div class="l"><textarea id="ft" placeholder="Ex. : le tendon est trop court"></textarea><button class="btn pr" id="fe">Envoyer</button></div></div>`,.55),J("#fl").scrollTop=1e6,J("#fe").onclick=async()=>{let e=J("#ft").value.trim();if(!e)return J("#ft").focus();let t={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),texte:e,structure:n?.f,piece:n?n.k+(n.d?"."+n.d:""):"",vue:ee.cam.position.toArray().map(i=>i.toFixed(2)).join(","),date:new Date().toISOString()};rs.push(t),Et.ecrire("retours",rs),await kd(t),$l(),At(t.envoye?"Retour transmis":"Retour enregistr\xE9 sur cet appareil")},J("#fCopie")&&(J("#fCopie").onclick=async()=>{try{await navigator.clipboard.writeText(Fd()),At("Retours copi\xE9s")}catch{J("#ft").value=Fd(),J("#ft").select(),At("S\xE9lectionne et copie le texte")}})}var Mh={};mr(Mh,{NE:()=>nh,OU:()=>ph,PM:()=>Jl,TAILLE:()=>Qs,accueil:()=>os,fermerCoupe:()=>fs,outils:()=>po,ouvrirCoupe:()=>$r,placer:()=>Zs,planche:()=>Wr,pose:()=>er,pourStructure:()=>yh,quitterMuscle:()=>cs,rafraichir:()=>_h,tableauNeuro:()=>ih,zoomer:()=>tr});var Jl={};mr(Jl,{P:()=>ut,VUES:()=>no,bascule:()=>ro,changer:()=>ao,choisir:()=>Xl,clic:()=>Kl,court:()=>yn,dessiner:()=>as,entree:()=>jl,ficheM:()=>Yx,liste:()=>Vx,parTitre:()=>Xx,pour:()=>Yl,preparer:()=>Vd,pret:()=>io});var no={av:["Ant\xE9rieure",[0,0,1]],ar:["Post\xE9rieure",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Sup\xE9rieure",[0,1,0]],ba:["Inf\xE9rieure",[0,-1,0]],al:["Ant\xE9ro-lat\xE9rale",[-.72,.12,.7]]},Bx={av:"Palmaire",ar:"Dorsale"},Hx=(n,e)=>e==="o"?"Zoom origine":e==="t"?"Zoom terminaison":n.g==="Main"&&Bx[e]||no[e][0],zd=new Set(["Dos","Cou","T\xEAte","Thorax et abdomen","Bassin","Hanche","Plancher pelvien"]),ut={q:null,v:"av",sans:!1,muet:!1},Ot=null,zr=null,Bd=0,io=mn("planches.json").then(n=>{Ot=n,zr=new Map(n.map(e=>[e.t,e]))}).catch(()=>{Ot=[],zr=new Map}),so=n=>Fn.find(e=>e.s==="mus"&&e.t===n.t),ql=(n,e)=>on.get(n+"|"+e+"|r")??on.get(n+"|"+e+"|"),Vx=()=>Ot||[],jl=()=>Ot?.length?`<button class="mode grande" data-pm="liste"><div><b>Une planche par muscle</b><small>${Ot.length} muscles : vues, origine, terminaison, nerf, ligaments, action, examen</small></div>${Se("suiv")}</button>`:"";async function Xl(){await io,cs(),ut.q=null;let n=[...new Set(Ot.map(e=>e.g))];yt("grand",`<div class="tete mince"><button class="rond" data-pm="accueil" aria-label="Revenir aux planches">${Se("retour")}</button><div><h2>Une planche par muscle</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${Se("x")}</button></div>
   <div class="corps">${n.map(e=>{let t=Ot.filter(i=>i.g===e);return`<h3>${ae(e)} (${t.length})</h3><div class="puces">${t.map(i=>`<button class="plein" data-pm="m" data-t="${ae(i.t)}">${ae(i.t)}</button>`).join("")}</div>`}).join("")}</div>`,.86)}function Yl(n){let e=X[n],t=e.s==="mus"&&Fn.find(s=>s.s==="mus"&&s.k.includes(e.k)),i=t&&zr?.get(t.t);return i?(Hd(i),!0):!1}var Hd=n=>{ut.q=n,ut.v=n.vu[0],ut.sans=!1,as()},Gx=n=>`<li>${St(n)}</li>`,Ht=(n,e,t="")=>e?`<div><dt class="${t}">${n}</dt><dd>${e}</dd></div>`:"",yn={on:Et.lire("court",1)},ro=()=>`<div class="seg court" role="group" aria-label="Niveau de d\xE9tail"><button data-court="1" class="${yn.on?"on":""}">Essentiel</button><button data-court="0" class="${yn.on?"":"on"}">Complet</button></div>`,ao=n=>{yn.on=+n,Et.ecrire("court",yn.on),J("#grand").dataset.pm=""};function Wx(n){if(yn.on){let[t,i,s,r,a]=n.e;return`<dl class="f fm ess">${Ht("Origine",ae(t),"o")}${Ht("Terminaison",ae(i),"e")}${Ht("Nerf",ae(s),"n")}${Ht("Action",ae(r))}${Ht("\xC0 retenir",ae(a))}</dl>`}let e=so(n);return`<dl class="f fm">${Ht("Origine",St(e.o),"o")}${Ht("Terminaison",St(e.i),"e")}${Ht("Innervation",St(e.n),"n")}${Ht("Actions",`<ul>${n.ac.split(" // ").map(Gx).join("")}</ul>`)}${Ht("R\xF4le",St(n.ro))}${Ht("Tendons et ligaments",St(n.te),"l")}${Ht("Situation et rapports",St(n.pl))}${Ht("Vascularisation",St(n.va))}</dl>
   <h3>\xC0 l\u2019examen</h3><dl class="f fm">${Ht("Palper",St(n.pa))}${Ht("\xC9valuer",St(n.ts))}${Ht("\xC9tirer",St(n.et))}${Ht("\xC0 savoir",St(e.c))}</dl>`}async function as(){let n=ut.q;if(!n)return Xl();cs();let e=++Bd,t=so(n),i=[...n.vu,"o","t"],s=Ot.indexOf(n),r=X[ql(t.k[0],"mus")]?.l||"",a=J("#grand").dataset.pm!==n.t||!J("#pmT");a&&(yt("grand",`<div class="tete mince"><button class="rond" data-pm="liste" aria-label="Revenir \xE0 la liste des muscles">${Se("retour")}</button><div><h2>${ae(n.t)}</h2>${t.k.length<2?`<p class="la">${ae(r)}</p>`:""}</div><button class="rond" data-p="ferme" aria-label="Fermer">${Se("x")}</button></div>
     <div class="rang">${ro()}</div><div class="rang"><div class="puces defile" id="pmV">${i.map(o=>`<button data-pm="v" data-vm="${o}">${Hx(n,o)}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div><div id="pmT">${Wx(n)}</div>
      <div class="suite"><button class="btn" data-pm="m" data-t="${ae(Ot[(s+Ot.length-1)%Ot.length].t)}">${Se("retour")}${ae(Ot[(s+Ot.length-1)%Ot.length].t)}</button><button class="btn" data-pm="m" data-t="${ae(Ot[(s+1)%Ot.length].t)}">${ae(Ot[(s+1)%Ot.length].t)}${Se("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-pm="muet"></button><button class="btn" data-pm="sans"></button><button class="btn pr" data-pm="3d">Voir en 3D</button></div>`,.9),J("#grand").dataset.pm=n.t),document.querySelectorAll("#pmV button").forEach(o=>{let c=o.dataset.vm===ut.v;o.classList.toggle("on",c),c&&!a&&o.scrollIntoView({block:"nearest",inline:"center"})}),J("#grand [data-pm=muet]").textContent=ut.muet?"Montrer les noms":"Cacher les noms",J("#grand [data-pm=sans]").textContent=ut.sans?"Montrer le muscle":"Os seuls",await Ft(["mus","os","lig","ins","ner",...n.L.some(o=>X[o].s==="fas")?["fas"]:[]]).catch(()=>{}),await new Promise(o=>setTimeout(o,30)),!(e!==Bd||!J("#pmT"))&&jx(n,t)}var $x=n=>n!=="me",qx=()=>ee.sexe==="f"?1:0;function Vd(n,e,t,i,s){let r=qx(),a=new Uint8Array(X.length),o=e.k.map(ne=>ql(ne,"mus")).filter(ne=>ne!=null&&!(X[ne].sx&&X[ne].sx!==ee.sexe)),c=ne=>{ne!=null&&!X[ne].nul&&!(X[ne].sx&&X[ne].sx!==ee.sexe)&&(a[ne]=2)};for(let ne of n.os)c(ne),zd.has(n.g)&&X[ne].d==="r"&&c(on.get(X[ne].k+"|"+X[ne].s+"|l"));n.L.forEach(c),n.N.forEach(c),i||o.forEach(c),!i&&n.g==="Plancher pelvien"&&$x(t)&&o.forEach(ne=>c(on.get(X[ne].k+"|mus|l"))),o.forEach(ne=>(Xn.get(ne)||[]).forEach(c));let l=n.O.map(([ne,oe])=>({c:"o",n:ne,p:oe.map(V=>V[r])})),u=n.T.map(([ne,oe])=>({c:"e",n:ne,p:oe.map(V=>V[r])})),h=t==="o"?l:t==="t"?u:null,d=h?t==="o"?n.zo:n.zt:t,p=no[d][1],g=[];for(let ne of h||[...l,...u])g.push(...ne.p);if(!h){let ne=n.bb[r];for(let oe=0;oe<8;oe++)g.push([ne[oe&1?3:0],ne[oe&2?4:1],ne[oe&4?5:2]])}let v=[p[0],-p[2],p[1]],m=Math.hypot(...v),f=v.map(ne=>ne/m),E=Math.abs(f[2])>.95?[0,f[2]>0?-1:1,0]:[0,0,1],S=[E[1]*f[2]-E[2]*f[1],E[2]*f[0]-E[0]*f[2],E[0]*f[1]-E[1]*f[0]],b=Math.hypot(...S),I=S.map(ne=>ne/b),A=[f[1]*I[2]-f[2]*I[1],f[2]*I[0]-f[0]*I[2],f[0]*I[1]-f[1]*I[0]],x=(ne,oe)=>ne[0]*oe[0]+ne[1]*oe[1]+ne[2]*oe[2],C=ne=>{let oe=g.map(V=>x(V,ne));return[Math.min(...oe),Math.max(...oe)]},_=C(I),y=C(A),T=C(f),k=h?.028:.012,L=(_[1]-_[0])/2*1.12+k,B=(y[1]-y[0])/2*1.08+k,G=[0,1,2].map(ne=>(_[0]+_[1])/2*I[ne]+(y[0]+y[1])/2*A[ne]+(T[0]+T[1])/2*f[ne]),H=s||ut.w||(innerWidth<700?900:1100),Q=Math.round(H*Math.min(1.3,Math.max(.72,B/L))),W=[...l,...u],z=W.flatMap(ne=>ne.p),Y;ee.pause=!0;try{Y=ee.planche({etat:a,dir:p,centre:G,demiL:L,demiH:B,w:H,h:Q,reperes:z,moitie:n.cp?.[d]||(d==="me"&&zd.has(n.g)?[1,0,0,-5e-4]:null)})}finally{ee.pause=!1}let ue=0;for(let ne of W){ne.r=ne.p.map(()=>Y.rep[ue++]);let oe=ne.r.filter(Z=>!Z.dehors&&!Z.cache),V=oe.length?oe:ne.r.filter(Z=>!Z.dehors);if(ne.etat=oe.length?"":V.length?"cache":"dehors",V.length){let Z=[V.reduce((de,he)=>de+he.x,0)/V.length,V.reduce((de,he)=>de+he.y,0)/V.length];ne.m=V.slice().sort((de,he)=>Math.hypot(de.x-Z[0],de.y-Z[1])-Math.hypot(he.x-Z[0],he.y-Z[1]))[0]}}return{res:Y,W:H,H:Q,O:l,T:u,mus:o,os:new Set(n.os)}}function jx(n,e){let{res:t,W:i,H:s,O:r,T:a,mus:o,os:c}=Vd(n,e,ut.v,ut.sans),l=new Map(t.pts.map(x=>[x.i,x])),u=document.createElement("canvas");u.width=i,u.height=s,u.getContext("2d").putImageData(t.im,0,0);let h=[],d=x=>x&&x.x>.015&&x.x<.985&&x.y>.015&&x.y<.985,p=(x,C,_)=>{let y=l.get(C);d(y)&&y.a>_&&h.push({c:x,n:X[C].f,x:y.x,y:y.y,pose:1})};o.length>1&&!yn.on&&o.forEach(x=>p("m",x,4e-4));for(let x of[...r,...a])h.push(x.m?{...x,x:x.m.x,y:x.m.y}:x);n.N.forEach(x=>p("n",x,3e-5)),yn.on||n.L.forEach(x=>p("l",x,1e-4));let g=new Set;yn.on||[...c].filter(x=>X[x].s==="os"&&l.has(x)).sort((x,C)=>l.get(C).a-l.get(x).a).filter(x=>!/Vertebra|rib$/.test(X[x].k)&&!g.has(X[x].f)&&g.add(X[x].f)).slice(0,5).forEach(x=>p("b",x,.003)),h.forEach((x,C)=>{x.no=C+1});let v=J("#toile").clientWidth||360,m=Qs*i/Math.min(v,640);for(let x of h)if(x.r&&x.m){let C=x.x-.5,_=x.y-.5,y=Math.hypot(C,_)||1;x.px=x.x+C/y*m*2.7/i,x.py=x.y+_/y*m*2.7/s}let f=Zs(h.filter(x=>x.x!=null&&x.etat!=="dehors"),i,s,m),E=J("#toile"),S=document.createElement("div");E.innerHTML="",S.className="zoomable pms",S.append(u),S.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${i} ${s}">${f.map(x=>(x.r||[]).filter(C=>!C.dehors).map(C=>`<circle class="pp ${x.c}${C.cache?" cache":""}" cx="${C.x*i}" cy="${C.y*s}" r="${m*.42}" stroke-width="${m*.16}"/>`).join("")).join("")}${f.map(x=>`<g data-n="${x.no}" class="${x.c}${x.etat==="cache"?" cache":""}">${Math.hypot(x.X-x.bx,x.Y-x.by)>m?`<path d="M${x.X} ${x.Y}L${x.bx} ${x.by}" stroke-width="${m*.15}"/>`:""}<g class="pin" ${er(x)}><circle class="tch" cx="${x.X}" cy="${x.Y}" r="${m*1.6}"/><circle class="pn" cx="${x.X}" cy="${x.Y}" r="${m}" stroke-width="${m*.16}"/><text x="${x.X}" y="${x.Y}" font-size="${m*1.12}" dy=".36em">${x.no}</text></g></g>`).join("")}</svg>`),E.append(S),tr(E,S);let b=[["m","Parties du muscle"],["o","Origine"],["e","Terminaison"],["n","Nerf"],["l","Ligaments et fascias"],["b","Os"]],I={cache:"non visible ici",dehors:"hors du cadre"};J("#leg").innerHTML=`<div class="lpm ${ut.muet?"muette":""}">${b.map(([x,C])=>{let _=h.filter(y=>y.c===x);return _.length?`<div class="gr ${x}"><h4>${C}</h4>${_.map(y=>`<button data-n="${y.no}"><b>${y.no}</b><span>${ae(y.n)}</span>${y.etat?`<small>${I[y.etat]}</small>`:""}</button>`).join("")}</div>`:""}).join("")}${n.N.length?"":'<p class="gd petit">Nerf trop fin pour \xEAtre dessin\xE9 dans le mod\xE8le : voir Innervation.</p>'}</div>`;let A=x=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(C=>C.classList.remove("on")),J(`#toile g[data-n="${x}"]`)?.classList.add("on"),J(`#leg button[data-n="${x}"]`)?.classList.add("on","vu")};J("#leg").onclick=x=>{let C=x.target.closest("button[data-n]");C&&A(C.dataset.n)},S.querySelector("svg").onclick=x=>{let C=x.target.closest("g[data-n]");if(C){A(C.dataset.n);let _=h[C.dataset.n-1];ut.muet||At(_.n)}}}function Kl(n,e){if(e.court)return ao(e.court),as(),!0;switch(e.pm){case"liste":return Xl(),!0;case"accueil":return ut.q=null,os(),!0;case"m":return Hd(zr.get(e.t)),!0;case"v":return ut.v=e.vm,as(),!0;case"sans":return ut.sans=!ut.sans,as(),!0;case"muet":return ut.muet=!ut.muet,n.textContent=ut.muet?"Montrer les noms":"Cacher les noms",J(".lpm")?.classList.toggle("muette",ut.muet),document.querySelectorAll("#leg .vu").forEach(t=>t.classList.remove("vu")),!0;case"3d":{let t=so(ut.q),i=t.k.map(r=>ql(r,"mus")).filter(r=>r!=null),s=ut.v==="o"?ut.q.zo:ut.v==="t"?ut.q.zt:ut.v;Bt("grand"),window.__KA.acte();for(let r of["musS","musP","os","lig"])P.couches[r]=2;return P.region=0,P.cote="",P.isole=null,J("#regionT").textContent="Tout le corps",je(),Vt(i,{viser:!0,dir:no[s][1]}),!0}}return!1}var Xx=n=>zr.get(n),Yx=so;var nh={};mr(nh,{accueil:()=>sr,clic:()=>th,dessiner:()=>ir,liste:()=>Zx,ouvrirPage:()=>Xd,preparer:()=>Yd,pret:()=>jd,reglage:()=>Jx});var Kt={bleu:"#2f6fc4",vert:"#2e8b57",jaune:"#c99700",rouge:"#c23b2a",violet:"#7a4fb0",orange:"#dd7a1f",rose:"#c2498a"},qd={bleu:[47,111,196],vert:[46,139,87],jaune:[226,178,30],rouge:[205,58,40],violet:[122,79,176],orange:[228,126,34],rose:[200,74,142]},Ql={ld:["Lat\xE9rale droite",[-1,0,0]],lg:["Lat\xE9rale gauche",[1,0,0]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale (h\xE9misph\xE8re droit)",[1,0,0],"r"],mg:["M\xE9diale (h\xE9misph\xE8re gauche)",[-1,0,0],"l"],av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]],ld45:["Trois quarts",[-.75,.25,.62]]},Kx=[["aire","Cerveau : zones et r\xF4les"],["voie","Voies nerveuses"],["maladie","Maladies et syndromes"]],It={q:null,v:"",muet:!1},nr=null,Gd=0,jd=mn("neuro.json").then(n=>{nr=n}).catch(()=>{nr=[]}),Jx=It,Zx=()=>nr||[],Qx=/gyrus|gyri|cuneus|lobule|pole|sulc|Lat_Fis|insula|plane|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil/i,e_=/lobule|Folium|Declive|Culmen|Tuber of|vermis|Flocculus|Tonsil|cerebellar ped|Lingula/i,On=/^(Midbrain|Pons|Medulla|Olive|Pyramid of|Base of ped|Superior coll|Inferior coll)/,Br=/^(Caudate|Putamen|Globus|Thalamus|Lateral gen|Medial gen|Red nucleus|Hypothal)/,t_=/parietal lobule|Paracentral/,gn=n=>X.flatMap((e,t)=>e.s==="enc"&&n(e.k)?[t]:[]),ls=(n,e)=>X.flatMap((t,i)=>t.s===e&&n.test(t.k)?[i]:[]),Di=n=>e_.test(n)&&!t_.test(n),Wd=n=>Qx.test(n)&&!Di(n)&&!/nerve|nucleus/.test(n),eh={cortex:()=>gn(n=>Wd(n)||Di(n)||On.test(n)),medial:()=>gn(n=>Wd(n)||Di(n)||On.test(n)||/Corpus callosum|Fornix|Thalamus/.test(n)),limbique:()=>gn(n=>/Corpus callosum|Thalamus/.test(n)||On.test(n)),profond:()=>gn(n=>Br.test(n)||On.test(n)||Di(n)),cervelet:()=>gn(n=>Di(n)||On.test(n)),cervelet2:()=>[...gn(n=>Di(n)||On.test(n)||Br.test(n)),...gn(n=>/Spinal dura/.test(n))],tronc:()=>gn(n=>On.test(n)||Br.test(n)||/nucle|Vestibular/i.test(n)&&!/Septal|Lentiform/.test(n)),sep:()=>gn(n=>On.test(n)||Di(n)||Br.test(n)),vaisseaux:()=>gn(n=>/Corpus callosum/.test(n)||Di(n)||On.test(n)),visuel:()=>gn(n=>/Retina|Sclera|Optic|Lateral gen|Thalamus|Calcarine|Lingual|Cuneus|Occipital pole/.test(n)||On.test(n)).concat(ls(/^Optic nerve/,"ner")),moelle:()=>[...gn(n=>Br.test(n)||On.test(n)||/Spinal dura/.test(n)),...ls(/^(Atlas|Axis|Vertebra (C|T[1-3]$))/,"os")],racines:()=>[...gn(n=>/Spinal dura/.test(n)),...ls(/^(Atlas|Axis|Vertebra|Sacrum|Hip bone)/,"os")],lombaire:()=>ls(/^(Vertebra (L|T12)|Sacrum|Hip bone|Coccyx)/,"os"),nerfs:()=>ls(/^(Humerus|Radius|Ulna|Scapula|Clavicle|.*(phalanx|metacarpal).*(finger|metacarpal).*|.*(Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate) bone)/,"os").filter(n=>X[n].d==="r"),visage:()=>ls(/Mandible|Maxilla|Zygom|Frontal bone|Parietal|Temporal bone|Occipital|Sphenoid|Nasal bone|incisor|molar|canine/,"os"),muscles:()=>ls(/^(Vertebra|Sacrum|Hip bone|Femur|Humerus|Scapula|Clavicle|Sternum|.*rib$|Patella)/,"os")},n_=[["centralperi","Central ou p\xE9riph\xE9rique ?"],["moelle-synd","Syndromes de la moelle"],["avc-territoires","AVC : signes par art\xE8re"],["craniens","Nerfs cr\xE2niens"],["tonus","Spasticit\xE9 ou rigidit\xE9 ?"],["ataxies","Trois ataxies \xE0 distinguer"],["echelles-neuro","\xC9chelles et bilans"],["avc-reeduc","AVC chronique : ce que recommande la HAS"],["racines","Racines : muscle cl\xE9 et sensibilit\xE9 cl\xE9"],["reflexes","R\xE9flexes ost\xE9otendineux"]];async function sr(){await jd,cs("neuro"),It.q=null,yt("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${Se("retour")}</button><div><h2>Neuro</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la partie neuro">${Se("x")}</button></div><div class="corps">
   ${Kx.map(([n,e])=>{let t=nr.filter(s=>s.ty===n),i=[...new Set(t.map(s=>s.g))];return`<h3>${e}</h3>${i.map(s=>`${i.length>1?`<p class="gd petit sg">${ae(s)}</p>`:""}<div class="puces">${t.filter(r=>r.g===s).map(r=>`<button class="plein" data-nq="${r.id}">${ae(r.t)}</button>`).join("")}</div>`).join("")}`}).join("")}
   <h3>Tableaux et examen</h3><div class="puces">${n_.map(([n,e])=>`<button class="plein" data-ntb="${n}">${e}</button>`).join("")}</div>
   <p class="gd petit">Rep\xE8res de cours pour r\xE9viser. Ne remplace pas un avis m\xE9dical. En cas de signe d\u2019alerte r\xE9el : le 15 ou le 112.</p></div>`,.86)}function Xd(n){let e=nr.find(t=>t.id===n);e&&(It.q=e,It.v=e.vu[0],ir())}function Yd(n,e,t){let i=new Uint8Array(X.length),s=z=>!X[z].nul&&!(X[z].sx&&X[z].sx!==ee.sexe),[,r,a]=Ql[e],o=ee.sexe==="f"?1:0,c=[];for(let z of eh[n.mo]())s(z)&&!(a&&X[z].d&&X[z].d!==a)&&(i[z]=2);for(let[z,,Y]of n.C)for(let ue of Y)s(ue)&&!(a&&X[ue].d&&X[ue].d!==a)&&(i[ue]=2,c.push([ue,[...qd[z],215]]));n.mo==="nerfs"&&X.forEach((z,Y)=>{z.d==="l"&&(i[Y]=0)});let l=new Set(c.map(z=>z[0]));X.forEach((z,Y)=>{i[Y]&&z.s==="enc"&&!l.has(Y)&&c.push([Y,[226,212,198,235]])}),a&&X.forEach((z,Y)=>{i[Y]&&!z.d&&/Falx|Tentorium/.test(z.k)&&(i[Y]=0)});let u=[],h=n.V.map(([z,Y])=>({c:z,p:Y.map(ue=>ue[o])})),d=n.V.length&&n.mo!=="moelle"&&n.mo!=="profond"?[]:n.C.flatMap(z=>z[2]).filter(z=>i[z]),p=["cortex","medial","vaisseaux","sep","cervelet","cervelet2","profond","tronc","limbique"].includes(n.mo)?X.map((z,Y)=>Y).filter(z=>i[z]&&(Y=>Y.s==="enc")(X[z])&&!/Spinal dura|Central canal/.test(X[z].k)):d.length?d:[];n.mo==="vaisseaux"&&p.push(...d);for(let z of p){let Y=ee.centre(z),ue=ee.rayon(z)*(n.mo==="nerfs"?1:.7);for(let ne=0;ne<6;ne++)u.push(Y.map((oe,V)=>oe+(V===ne>>1?ne&1?ue:-ue:0)))}h.forEach(z=>u.push(...z.p));let g=[r[0],-r[2],r[1]],v=Math.hypot(...g);g.forEach((z,Y)=>{g[Y]=z/v});let m=Math.abs(g[2])>.95?[0,g[2]>0?-1:1,0]:[0,0,1],f=(z,Y)=>[z[1]*Y[2]-z[2]*Y[1],z[2]*Y[0]-z[0]*Y[2],z[0]*Y[1]-z[1]*Y[0]],E=f(m,g),S=Math.hypot(...E),b=E.map(z=>z/S),I=f(g,b),A=(z,Y)=>z[0]*Y[0]+z[1]*Y[1]+z[2]*Y[2],x=z=>{let Y=u.map(ue=>A(ue,z));return[Math.min(...Y),Math.max(...Y)]},C=x(b),_=x(I),y=x(g),T=h.length?.016:.01,k=(C[1]-C[0])/2*1.06+T,L=(_[1]-_[0])/2*1.06+T,B=[0,1,2].map(z=>(C[0]+C[1])/2*b[z]+(_[0]+_[1])/2*I[z]+(y[0]+y[1])/2*g[z]),G=t||It.w||(innerWidth<700?900:1100),H=Math.round(G*Math.min(1.35,Math.max(.7,L/k))),Q;ee.pause=!0;try{Q=ee.planche({etat:i,dir:r,centre:B,demiL:k,demiH:L,w:G,h:H,teintes:c,reperes:h.flatMap(z=>z.p)})}finally{ee.pause=!1}let W=0;return h.forEach(z=>{z.r=z.p.map(()=>Q.rep[W++])}),{res:Q,W:G,H,voies:h}}var i_=n=>n.length<3?`M${n.map(e=>e.join(" ")).join("L")}`:n.slice(0,-1).map((e,t)=>{let i=n[Math.max(0,t-1)],s=n[t+1],r=n[Math.min(n.length-1,t+2)],a=.16;return`${t?"":`M${e[0]} ${e[1]}`}C${e[0]+(s[0]-i[0])*a} ${e[1]+(s[1]-i[1])*a} ${s[0]-(r[0]-e[0])*a} ${s[1]-(r[1]-e[1])*a} ${s[0]} ${s[1]}`}).join("");async function ir(){let n=It.q;if(!n)return sr();cs("neuro");let e=++Gd,t=nr.filter(c=>c.ty===n.ty),i=t.indexOf(n),s=J("#grand").dataset.pm!=="n-"+n.id||!J("#nT"),[r,a]=[t[(i+t.length-1)%t.length],t[(i+1)%t.length]];s&&(yt("grand",`<div class="tete mince"><button class="rond" data-n="accueil" aria-label="Revenir \xE0 la partie neuro">${Se("retour")}</button><div><h2>${ae(n.t)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${Se("x")}</button></div>
     <div class="rang">${ro()}</div><div class="rang"><div class="puces defile" id="pmV">${n.vu.map(c=>`<button data-nv="${c}">${Ql[c][0]}</button>`).join("")}</div></div>
     <div class="corps deux pm"><div><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div>${!yn.on&&n.N.length?`<h3>Sch\xE9ma du trajet</h3>${$d(n)}`:""}${n.M.length?`<h3>Coupe de la moelle</h3>${r_(n.M)}`:""}</div>
      <div id="nT">${n.al?`<div class="alerte"><b>Alerte</b><p>${ae(n.al)}</p></div>`:""}${yn.on?`<h3>\xC0 retenir</h3><ul class="ret">${n.e.map(c=>`<li>${ae(c)}</li>`).join("")}</ul>${n.N.length?`<h3>Sch\xE9ma du trajet</h3>${$d(n)}`:""}`:`<dl class="f fm">${n.x.map(([c,l])=>`<div><dt>${ae(c)}</dt><dd>${St(l[0].toUpperCase()+l.slice(1))}</dd></div>`).join("")}</dl>`}</div>
      <div class="suite"><button class="btn" data-nq="${r.id}">${Se("retour")}${ae(r.t)}</button><button class="btn" data-nq="${a.id}">${ae(a.t)}${Se("suiv")}</button></div></div>
     <div class="pied"><button class="btn" data-n="muet">${It.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn pr" data-n="3d">Voir en 3D</button></div>`,.9),J("#grand").dataset.pm="n-"+n.id),document.querySelectorAll("#pmV button").forEach(c=>c.classList.toggle("on",c.dataset.nv===It.v));let o=new Set(["enc",...n.C.flatMap(c=>c[2]).map(c=>X[c].s),...eh[n.mo]().map(c=>X[c].s)]);await Ft([...o]).catch(()=>{}),await new Promise(c=>setTimeout(c,30)),!(e!==Gd||!J("#nT"))&&s_(n)}function s_(n){let{res:e,W:t,H:i,voies:s}=Yd(n,It.v),r=new Map(e.pts.map(g=>[g.i,g])),a=document.createElement("canvas");a.width=t,a.height=i,a.getContext("2d").putImageData(e.im,0,0);let o=n.C.map(([g,v,m],f)=>{let E=m.map(S=>r.get(S)).filter(S=>S&&S.a>2e-4).sort((S,b)=>b.r-S.r)[0];return{c:g,n:v,no:f+1,...E?{x:E.x,y:E.y}:{cache:1}}}),c=Qs*t/Math.min(J("#toile").clientWidth||360,640),l=Zs(o.filter(g=>g.x!=null),t,i,c),u=J("#toile"),h=document.createElement("div");u.innerHTML="",h.className="zoomable pms",h.append(a),h.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}">${s.map((g,v)=>{let m=(v-(s.length-1)/2)*c*.55,f=g.r.map(C=>[+(C.x*t+m).toFixed(1),+(C.y*i).toFixed(1)]),E=i_(f),[S,b]=[f[f.length-2],f[f.length-1]],I=Math.atan2(b[1]-S[1],b[0]-S[0]),A=c*.95,x=[0,2.5,-2.5].map(C=>`${b[0]+Math.cos(I+C)*A} ${b[1]+Math.sin(I+C)*A}`).join("L");return`<path d="${E}" stroke="#fff" stroke-width="${c*.62}" stroke-linecap="round" opacity=".85"/><path d="${E}" stroke="${Kt[g.c]}" stroke-width="${c*.34}" stroke-linecap="round"/><path d="M${x}Z" fill="${Kt[g.c]}" stroke="#fff" stroke-width="${c*.1}"/><circle cx="${f[0][0]}" cy="${f[0][1]}" r="${c*.42}" fill="${Kt[g.c]}" stroke="#fff" stroke-width="${c*.14}"/>`}).join("")}
   ${l.map(g=>`<g data-n="${g.no}" style="--k:${Kt[g.c]}">${Math.hypot(g.X-g.bx,g.Y-g.by)>c?`<path d="M${g.X} ${g.Y}L${g.bx} ${g.by}" stroke-width="${c*.15}"/>`:""}<g class="pin" ${er(g)}><circle class="tch" cx="${g.X}" cy="${g.Y}" r="${c*1.6}"/><circle class="pn" cx="${g.X}" cy="${g.Y}" r="${c}" stroke-width="${c*.16}"/><text x="${g.X}" y="${g.Y}" font-size="${c*1.12}" dy=".36em">${g.no}</text></g></g>`).join("")}</svg>`),u.append(h),tr(u,h);let d={av:"Droite du sujet \xE0 gauche de l\u2019image.",ar:"Droite du sujet \xE0 droite de l\u2019image.",ha:"Vue de dessus.",ba:"Vue de dessous."}[It.v];J("#leg").innerHTML=`<div class="lpm ${It.muet?"muette":""}"><div class="gr">${o.map(g=>`<button data-n="${g.no}"><b style="color:${Kt[g.c]}">${g.no}</b><span>${ae(g.n)}</span>${g.cache?"<small>non visible ici</small>":""}</button>`).join("")}</div>${s.length?`<p class="gd petit">Trait de couleur : trajet simplifi\xE9, du point vers la fl\xE8che.${d?" "+d:""}</p>`:d?`<p class="gd petit">${d}</p>`:""}</div>`;let p=g=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(v=>v.classList.remove("on")),J(`#toile g[data-n="${g}"]`)?.classList.add("on"),J(`#leg button[data-n="${g}"]`)?.classList.add("on","vu")};J("#leg").onclick=g=>{let v=g.target.closest("button[data-n]");v&&(g.stopPropagation(),p(v.dataset.n))},h.querySelector("svg").onclick=g=>{let v=g.target.closest("g[data-n]");v&&(p(v.dataset.n),It.muet||At(o[v.dataset.n-1].n))}}function $d(n){let t=n.N.length*58+34,i=a=>62+a*-38,s=Kt[n.V[0]?.[0]||"bleu"],r=n.N.map((a,o)=>[i(a[1]),44+o*58]);return`<div class="schema"><svg viewBox="0 0 124 ${t}" width="124" height="${t}" style="width:124px;height:${t}px" role="img" aria-label="Sch\xE9ma du trajet, \xE9tape par \xE9tape"><text x="24" y="14" class="t">Droite</text><text x="100" y="14" class="t">Gauche</text><path d="M62 22V${t-6}" class="md"/><path d="M${r.map(a=>a.join(" ")).join("L")}" stroke="${s}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
  ${n.N.map((a,o)=>`<circle cx="${r[o][0]}" cy="${r[o][1]}" r="${a[3]?8:4.5}" fill="${a[3]?s:"var(--pap)"}" stroke="${a[3]?"var(--pap)":s}" stroke-width="2.500"/>`).join("")}</svg><ol>${n.N.map(a=>`<li class="${a[1]?"":"x"}"><b>${ae(a[0])}</b>${a[2]?`<span>${ae(a[2])}</span>`:""}</li>`).join("")}</ol></div><p class="gd petit">Gros point : corps d\u2019un neurone. Exemple dessin\xE9 pour un seul c\xF4t\xE9.</p>`}var Zl={gra:["Faisceau gracile (jambe) : toucher fin, position","M150 34C146 60 144 92 146 112L134 98C126 74 128 50 134 36C140 34 146 33 150 34Z"],cun:["Faisceau cun\xE9iforme (bras) : toucher fin, position","M133 36C126 50 124 76 132 97L122 92C108 76 98 62 100 48C110 41 122 37 133 36Z"],csl:["Corticospinal lat\xE9ral : mouvement volontaire","M66 88C80 82 100 90 108 104C108 120 98 134 82 136C66 134 58 122 58 108C58 100 61 92 66 88Z"],csa:["Corticospinal ant\xE9rieur : tronc","M148 164V216C142 217 136 216 132 214C132 196 136 178 142 164Z"],spt:["Spinothalamique : douleur, temp\xE9rature","M56 158C68 154 82 162 90 176C88 192 80 204 72 206C60 194 50 176 48 164C50 160 53 159 56 158Z"],scp:["Spinoc\xE9r\xE9belleux post\xE9rieur","M62 82C54 92 48 106 46 122L37 122C38 104 46 86 56 76Z"],sca:["Spinoc\xE9r\xE9belleux ant\xE9rieur","M46 126C46 138 48 148 52 156L42 160C38 148 36 138 36 126Z"],vsp:["Vestibulospinal : posture, extenseurs","M94 198C104 194 116 200 126 210C122 214 112 214 104 212C98 209 94 204 94 198Z"],rsp:["R\xE9ticulospinal : tonus, marche","M108 176C116 172 126 178 132 190C130 200 122 200 116 194C110 188 107 182 108 176Z"],rub:["Rubrospinal","M62 140C72 136 86 140 92 148C86 156 72 156 62 152C59 148 59 143 62 140Z"],cpo:["Corne post\xE9rieure : entr\xE9e sensitive","M94 62C100 60 106 66 110 76C118 92 128 104 136 114C128 122 118 122 114 114C108 98 98 80 94 62Z"],can:["Corne ant\xE9rieure : motoneurones","M114 130C124 126 134 130 138 138C138 156 130 174 116 178C102 176 98 162 104 148C107 140 110 134 114 130Z"]};function r_(n){let e=n.find(u=>u.startsWith("X:"))?.slice(2),t=n.filter(u=>!u.startsWith("X:")).map(u=>u.split(" ")),i=u=>`<g transform="translate(300 0) scale(-1 1)">${u}</g>`,s="M94 62C104 60 116 92 138 116C146 120 154 120 162 116C184 92 196 60 206 62C202 84 190 108 184 122C190 134 200 146 198 164C194 180 180 180 170 168C164 156 162 142 158 134H142C138 142 136 156 130 168C120 180 106 180 102 164C100 146 110 134 116 122C110 108 98 84 94 62Z",r="M150 30C196 26 262 58 266 122C268 182 212 220 156 220L150 170L144 220C88 220 32 182 34 122C38 58 104 26 150 30Z",a=(u,h,d=.85)=>{let p=`<path d="${Zl[u][1]}" fill="${h}" fill-opacity="${d}"/>`;return p+i(p)},o=e?Object.keys(Zl).filter(u=>!["cpo","can"].includes(u)).map(u=>a(u,{gra:Kt.bleu,cun:Kt.bleu,csl:Kt.rouge,csa:Kt.rouge,spt:Kt.jaune}[u]||"#9aa8a6",.55)).join(""):t.map(([u,h])=>a(u,Kt[h])).join(""),c=e==="tout"?`<path d="${r}" fill="url(#hac)"/>`:e==="brown"?`<clipPath id="dm"><path d="M150 0H300V240H150Z"/></clipPath><path d="${r}" fill="url(#hac)" clip-path="url(#dm)"/>`:"",l=e?[["Toucher fin et position",Kt.bleu,"m\xEAme c\xF4t\xE9, croise au bulbe"],["Mouvement volontaire",Kt.rouge,"m\xEAme c\xF4t\xE9, d\xE9j\xE0 crois\xE9"],["Douleur et temp\xE9rature",Kt.jaune,"c\xF4t\xE9 oppos\xE9, croise dans la moelle"]]:t.map(([u,h])=>[Zl[u][0],Kt[h],""]);return`<svg class="moelle" viewBox="20 8 260 226" role="img" aria-label="Coupe transversale de la moelle"><defs><pattern id="hac" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#17262b" stroke-width="3" opacity=".6"/></pattern></defs><path d="${r}" fill="#f6f1e4" stroke="#6a6256" stroke-width="1.500"/><path d="${s}" fill="#d9cfc0" stroke="#6a6256" stroke-width="1"/>${o}${c}<circle cx="150" cy="126" r="3" fill="#fff" stroke="#6a6256"/><text x="150" y="21">Arri\xE8re</text><text x="150" y="231">Avant</text></svg><ul class="lm">${l.map(([u,h,d])=>`<li><i style="background:${h}"></i><span>${ae(u)}${d?` <small>${d}</small>`:""}</span></li>`).join("")}${e?`<li><i class="hh"></i><span>Zone l\xE9s\xE9e${e==="brown"?" : une moiti\xE9 de la moelle":" : toute la coupe"}</span></li>`:""}</ul>`}function th(n,e){if(e.court)return ao(e.court),ir(),!0;if(e.nq)return Xd(e.nq),!0;if(e.nv)return It.v=e.nv,ir(),!0;if(e.ntb)return ih(e.ntb),!0;if(e.n==="accueil")return sr(),!0;if(e.n==="muet")return It.muet=!It.muet,n.textContent=It.muet?"Montrer les noms":"Cacher les noms",J(".lpm")?.classList.toggle("muette",It.muet),!0;if(e.n==="3d"){let t=It.q,i=window.__KA,s=t.C.flatMap(c=>c[2]).filter(c=>!X[c].nul&&!(X[c].sx&&X[c].sx!==ee.sexe)),r=eh[t.mo](),a=[...new Set([...r,...s])],o=s.length?s:r;Bt("grand"),i.acte(),P.isole=a,P.region=0,P.cote="";for(let c of new Set(a.map(l=>X[l].s==="mus"?"musS":X[l].s)))P.couches[c]=2;return J("#regionT").textContent="Tout le corps",Ft([...new Set(a.map(c=>X[c].s))]).then(()=>{i.rendre(),ee.surligner(t.C.flatMap(([c,,l])=>l.map(u=>[u,[...qd[c],200]]))),ee.viser(o.slice(0,60),{dir:Ql[It.v][1],marge:1.3})}),At("Bouton \xAB \xC0 z\xE9ro \xBB pour tout remontrer."),!0}return!1}var ph={};mr(ph,{TUILES:()=>uh,accueil:()=>dh,clic:()=>fh,etat:()=>d_,ouvrirPage:()=>sf,pret:()=>hh});var Mn='<defs><marker id="fbl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pbl"/></marker><marker id="fro" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="pro"/></marker></defs>',Yn=(n,e,t,i)=>`<svg class="des" viewBox="0 0 ${n} ${e}" role="img" aria-label="${t}">${i}</svg>`,Ve=(n,e,t,i="")=>`<text x="${n}" y="${e}" class="${i}">${t}</text>`,Lt=(n,e)=>`<path class="${n}" marker-end="url(#f${n})" d="${e}"/>`,rr=(n,e,t,i)=>`<path class="fin" d="M${n} ${t}H${e}M${n} ${t-4}v8M${e} ${t-4}v8"/>${Ve((n+e)/2,t-6,i,"gr")}`,a_=(n,e)=>`<path class="os" d="M${n} ${e}l-9 15h18z"/>`,sh=(n,e,t,i,s)=>`${Ve(12,n-(n<100?48:30),e,"deb gr")}<path class="ba" d="M30 ${n}H290"/>${a_(t,n+3)}${Lt("bl",`M${i} ${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-26:28)}V${n+(t>Math.min(i,s)&&t<Math.max(i,s)?-4:5)}`)}`,hs=(n,e)=>{let t=(e%100+100)%100;for(let i=1;i<n.length;i++)if(t<=n[i][0]){let[s,r]=[n[i-1],n[i]],a=(t-s[0])/(r[0]-s[0]),o=a*a*(3-2*a);return s[1]+(r[1]-s[1])*o}return n[0][1]},rh=[[0,30],[10,28],[30,2],[50,-20],[60,-6],[73,18],[87,28],[100,30]],Kd=[[0,4],[12,18],[30,8],[40,5],[50,18],[60,38],[72,61],[87,24],[100,4]],Jd=[[0,0],[7,-7],[30,5],[46,10],[60,-18],[73,-5],[85,0],[100,0]],o_=[[0,"Contact initial"],[2,"Mise en charge"],[10,"Milieu d\u2019appui"],[30,"Fin d\u2019appui"],[50,"Pr\xE9-oscillation"],[60,"D\xE9but d\u2019oscillation"],[73,"Milieu d\u2019oscillation"],[87,"Fin d\u2019oscillation"]],ah=(n,e,t)=>{let i=Math.round(n);return Math.abs(i)<1?"0\xB0":`${Math.abs(i)}\xB0 ${i>0?e:t}`};function Zd(n){let e=d=>{let p=hs(rh,d)*Math.PI/180,g=hs(Kd,d)*Math.PI/180,v=hs(Jd,d)*Math.PI/180,m=[Math.sin(p)*62,Math.cos(p)*62],f=p-g,E=[m[0]+Math.sin(f)*60,m[1]+Math.cos(f)*60],S=f+v,b=[Math.cos(S),-Math.sin(S)],I=[Math.sin(S),Math.cos(S)],A=[E[0]-b[0]*7+I[0]*9,E[1]-b[1]*7+I[1]*9],x=[E[0]+b[0]*21+I[0]*9,E[1]+b[1]*21+I[1]*9];return{K:m,A:E,ta:A,po:x,bas:Math.max(A[1],x[1])}},t=e(n),i=e(n+50),s=226-Math.max(t.bas,i.bas),r=150,a=d=>`${(r+d[0]).toFixed(1)} ${(s+d[1]).toFixed(1)}`,o=(d,p)=>`<path class="${p}" d="M${r} ${s.toFixed(1)}L${a(d.K)}L${a(d.A)}L${a(d.ta)}L${a(d.po)}L${a(d.A)}"/>`,c=(d,p)=>{let g=d*hs(rh,n)*.7*Math.PI/180,v=[Math.sin(g)*34,-74+Math.cos(g)*34],m=[v[0]+Math.sin(g+.35)*30,v[1]+Math.cos(g+.35)*30];return`<path class="${p}" d="M${a([0,-74])}L${a(v)}L${a(m)}"/>`},l=o_.filter(d=>d[0]<=n).pop()[1],u=n<60,h=n<10||n>=50&&n<60;return{svg:`${c(1,"mb")}${o(i,"mb")}<path class="ma" d="M${a([0,0])}L${a([0,-80])}"/><circle class="mt" cx="${r}" cy="${(s-101).toFixed(1)}" r="13"/>${o(t,"ma")}${c(-1,"ma")}<path class="fin" d="M40 227H260"/>`,txt:`<b>${l}</b> \xB7 ${u?"appui":"oscillation"}${h?", double appui":""}<br>Hanche ${ah(hs(rh,n),"de flexion","d\u2019extension")} \xB7 Genou ${ah(hs(Kd,n),"de flexion","")} \xB7 Cheville ${ah(hs(Jd,n),"de flexion dorsale","de flexion plantaire")}`}}var Qd={leviers:()=>Yn(320,330,"Les trois types de leviers",`${Mn}
   ${sh(62,"1. Inter-appui",130,60,270)}${Lt("ro","M270 66V94")}${Ve(60,30,"Muscle","cbl")}${Ve(270,110,"R\xE9sistance","cro")}${Ve(130,98,"Appui","gr")}
   ${sh(172,"2. Inter-r\xE9sistant",50,270,150)}${Lt("ro","M150 176V204")}${Ve(270,216,"Muscle","cbl")}${Ve(150,220,"R\xE9sistance","cro")}${Ve(50,208,"Appui","gr")}<path class="bl" marker-end="url(#fbl)" d="M270 200V177"/>
   ${sh(282,"3. Inter-moteur",50,95,270)}${Lt("ro","M270 286V312")}${Ve(112,326,"Muscle","cbl")}${Ve(270,327,"R\xE9sistance","cro")}${Ve(50,318,"Appui","gr")}`),equilibre:()=>Yn(320,190,"Centre de gravit\xE9 et polygone de sustentation",`${Mn}${[[70,0,"Stable",26],[160,24,"Limite",26],[255,40,"Chute",26]].map(([n,e,t,i])=>`<g><path class="ma" d="M${n} 150L${n+e*.5} 92L${n+e} 44"/><circle class="mt" cx="${n+e*1.16}" cy="29" r="11"/><path class="ma" d="M${n-8} 152H${n+18}"/><path class="po" d="M${n-i/2-3} 158h${i+12}v7h-${i+12}z"/><circle class="cg" cx="${n+e*.55}" cy="86" r="5"/>${Lt("ro",`M${n+e*.55} 92V156`)}${Ve(n+5,184,t,"gr")}</g>`).join("")}${Ve(8,14,"Point : centre de gravit\xE9. Barre : base d\u2019appui.","deb gr pt")}`),contrainte:()=>Yn(320,210,"Courbe contrainte et d\xE9formation d\u2019un tendon",`${Mn}<path class="fin" d="M40 12V172H306"/><path class="z1" d="M40 172V12H96V172z"/><path class="z2" d="M96 172V12H190V172z"/><path class="z3" d="M190 172V12H268V172z"/><path class="ma" style="fill:none" d="M40 172C70 168 84 160 96 142L190 52C214 32 240 26 262 34L268 74"/>${Ve(68,190,"Tension","gr")}${Ve(143,190,"\xC9lastique","gr")}${Ve(229,190,"Plastique","gr")}${Ve(290,70,"Rupture","cro")}${Ve(170,207,"D\xE9formation \u2192","gr")}<text class="gr" transform="translate(28 96) rotate(-90)">Contrainte \u2192</text>`),muscle:()=>Yn(320,200,"Relations force-longueur et force-vitesse",`${Mn}<path class="fin" d="M20 20V150H145M180 20V150H310"/><path class="ma" style="fill:none" d="M26 148C44 120 58 44 82 40C106 44 122 120 140 148"/><path class="ma" style="fill:none" d="M184 40C208 42 226 48 238 74C250 110 276 132 306 138"/><path class="tir fin" d="M238 20V150"/>${Ve(82,34,"Longueur moyenne","gr pt")}${Ve(82,168,"Force selon la longueur","gr pt")}${Ve(245,168,"Force selon la vitesse","gr pt")}${Ve(208,34,"Excentrique","cbl pt")}${Ve(278,100,"Concentrique","cro pt")}${Ve(238,184,"Isom\xE9trique au milieu","gr pt")}`),glisse:()=>Yn(320,190,"R\xE8gle convexe et concave",`${Mn}<g><path class="os" d="M30 128C44 150 96 150 110 128L116 146C92 172 48 172 24 146z"/><circle class="os" cx="70" cy="98" r="38"/><path class="os" d="M62 62L70 12L86 14L82 62z"/>${Lt("bl","M96 26C112 34 120 44 124 58")}${Lt("ro","M96 152H50")}</g><g transform="translate(160 0)"><path class="os" d="M36 172V130C44 108 110 108 118 130V172z"/><path class="os" d="M38 98C60 84 98 84 118 98L112 80L88 70L86 14H68L66 70L42 80z"/>${Lt("bl","M96 22C112 28 122 40 126 54")}${Lt("ro","M50 106C70 96 92 96 110 104")}</g>${Ve(70,186,"Convexe mobile : oppos\xE9","gr pt")}${Ve(238,186,"Concave mobile : m\xEAme sens","gr pt")}${Ve(150,24,"Mouvement","cbl pt")}${Ve(150,40,"Glissement","cro pt")}`),coude:()=>Yn(320,210,"Forces au coude, avant-bras horizontal",`${Mn}<path class="os" d="M44 16H64L66 116H42z"/><path class="os" d="M46 116H250V134H46z"/><circle class="os" cx="54" cy="124" r="15"/><path class="os" d="M250 114h24c10 0 12 22 0 22h-24z"/><path class="mu" d="M60 20C92 46 98 78 86 116L80 116C82 80 74 50 58 30z"/>${Lt("bl","M84 114V52")}${Lt("ro","M154 128V172")}${Lt("ro","M262 130V184")}<circle class="cg" cx="54" cy="124" r="3.500"/>${rr(54,84,158,"b")}${rr(54,154,186,"d1")}${rr(54,262,206,"d2")}${Ve(122,62,"Muscle","cbl")}${Ve(172,160,"Avant-bras","cro deb")}${Ve(292,176,"Charge","cro")}`),pauwels:()=>Yn(320,240,"Balance de Pauwels, appui sur le pied droit",`${Mn}<path class="os" d="M92 70C76 40 116 26 134 44C150 58 160 60 176 58C192 60 200 58 218 44C236 26 276 40 260 70C250 92 236 92 224 104H128C116 92 102 92 92 70z"/><circle class="os" cx="116" cy="108" r="17"/><path class="os" d="M106 100L82 96L70 112L78 134L84 226H106L104 146L122 122z"/>${Lt("bl","M74 102L90 52")}${Lt("ro","M190 62V150")}<circle class="cg" cx="116" cy="108" r="4"/>${rr(78,116,172,"a")}${rr(116,190,190,"b")}<path class="fin tir" d="M116 112V196M78 112V176M190 152V196"/>${Ve(40,70,"Abducteurs","cbl")}${Ve(216,140,"Poids","cro deb")}${Ve(116,236,"Pied au sol","gr")}${Ve(258,112,"C\xF4t\xE9 lev\xE9","gr")}`),dos:()=>Yn(320,220,"Charge loin ou pr\xE8s du corps",`${Mn}${[[0,66,"Loin : forte charge"],[166,34,"Pr\xE8s : charge r\xE9duite"]].map(([n,e,t])=>`<g transform="translate(${n} 0)"><path class="ma" style="fill:none" d="M36 196L44 146L30 100L78 62"/><circle class="mt" cx="92" cy="47" r="11"/><path class="ma" d="M30 196H54"/><path class="ma" style="fill:none" d="M72 68L${30+e} 108"/><rect class="po" x="${20+e}" y="108" width="22" height="20" rx="3"/><circle class="cg" cx="30" cy="100" r="4.500"/>${Lt("ro",`M${31+e} 130V160`)}${Lt("bl","M24 92L52 66")}${rr(30,31+e,178,"d2")}${Ve(76,216,t,"gr pt")}</g>`).join("")}`),marche:()=>'<div class="marche"><svg class="des" viewBox="0 -26 300 258" role="img" aria-label="Silhouette qui marche"></svg><p class="mtx"></p><div class="frise"><i style="width:60%">Appui 60 %</i><i style="width:40%">Oscillation 40 %</i></div><div class="glisse"><input type="range" min="0" max="100" step="1" value="0" aria-label="Moment du cycle de marche"></div><button type="button" class="btn" data-mar="1">Lancer la marche</button></div>',tug:()=>Yn(320,110,"Timed Up and Go : se lever, marcher trois m\xE8tres, tourner, revenir s\u2019asseoir",`${Mn}<path class="os" d="M24 40H32V66H56V92H50V74H32V92H24z"/><path class="fin tir" d="M70 78H266"/>${Lt("bl","M70 58H262")}${Lt("ro","M266 92H72")}<path class="ma" d="M280 40V96"/>${Ve(168,48,"3 m\xE8tres","gr")}${Ve(168,108,"demi-tour, retour, assis","gr")}`),rcp:()=>Yn(320,150,"Massage cardiaque : bras tendus, \xE9paules au-dessus des mains",`${Mn}<path class="fin" d="M20 128H300"/><path class="po" d="M70 104C110 96 190 98 236 108L286 116V126H70z"/><circle class="po" cx="54" cy="112" r="14"/><circle class="mt" cx="112" cy="22" r="11"/><path class="ma" style="fill:none" d="M118 38L126 98M118 38L168 74L176 126L206 126"/>${Lt("ro","M96 60V96")}${Ve(60,58,"5 \xE0 6 cm","cro")}${Ve(240,60,"100 \xE0 120","gr")}${Ve(240,76,"par minute","gr")}`)};var cn=9.81,kn=n=>n*Math.PI/180,Pe=(n,e=0)=>isFinite(n)?n.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}):"\u2013",ef=[["Bras",.028,.436],["Avant-bras",.016,.43],["Main",.006,.506],["Avant-bras et main",.022,.682],["Membre sup\xE9rieur",.05,.53],["Cuisse",.1,.433],["Jambe",.0465,.433],["Pied",.0145,.5],["Jambe et pied",.061,.606],["Membre inf\xE9rieur",.161,.447]],ar=(n=70)=>["m","Masse du corps","kg",n,20,250,1],tf={poids:{t:"Masse et poids",c:[["m","Masse","kg",70,0,500,1]],f:n=>[["Poids",Pe(n.m*cn),"N",`${Pe(n.m,0)} \xD7 9,81`]]},moment:{t:"Calculer un moment",c:[["F","Force","N",50,0,5e3,5],["L","Distance \xE0 l\u2019axe","cm",30,0,200,1],["a","Angle force\u2013segment","\xB0",90,0,180,5]],f:n=>[["Bras de levier",Pe(n.L*Math.sin(kn(n.a)),1),"cm"],["Moment",Pe(n.F*n.L/100*Math.sin(kn(n.a)),1),"N\xB7m"]]},vecteurs:{t:"Additionner deux forces",c:[["A","Force 1","N",300,0,5e3,10],["B","Force 2","N",300,0,5e3,10],["a","Angle entre elles","\xB0",60,0,180,5]],f:n=>{let e=n.A+n.B*Math.cos(kn(n.a)),t=n.B*Math.sin(kn(n.a));return[["R\xE9sultante",Pe(Math.hypot(e,t)),"N"],["Direction",Pe(Math.atan2(t,e)*180/Math.PI),"\xB0 depuis la force 1"]]},d:n=>{let e=n.A,t=n.B*Math.cos(kn(n.a)),i=n.B*Math.sin(kn(n.a)),s=[0,e,t,e+t],r=Math.max(...s)-Math.min(...s)||1,a=Math.min(210/r,100/(i||1)),o=30-Math.min(...s)*a,c=122,l=(u,h)=>`${(o+u*a).toFixed(1)} ${(c-h*a).toFixed(1)}`;return`<svg viewBox="0 0 270 135" role="img" aria-label="Addition des deux forces">${Mn}<path class="fin tir" d="M${l(e,0)}L${l(e+t,i)}L${l(t,i)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(e,0)}"/><path class="bl" marker-end="url(#fbl)" d="M${l(0,0)}L${l(t,i)}"/><path class="ro" marker-end="url(#fro)" d="M${l(0,0)}L${l(e+t,i)}"/></svg>`}},segment:{t:"Poids d\u2019un segment",c:[ar(),["s","Segment",ef.map((n,e)=>[e,n[0]]),4],["L","Longueur du segment","cm",60,5,130,1],["a","Angle avec la verticale","\xB0",90,0,180,5]],f:n=>{let e=ef[n.s],t=n.m*e[1],i=n.L*e[2];return[["Masse",Pe(t,1),"kg",`${Pe(e[1]*100,2).replace(/,?0+$/,"")} % du corps`],["Centre de masse",Pe(i,1),"cm depuis le haut"],["Moment \xE0 l\u2019articulation",Pe(t*cn*i/100*Math.sin(kn(n.a)),1),"N\xB7m"]]},n:"Longueur \xE0 mesurer jusqu\u2019au poignet pour le membre sup\xE9rieur, jusqu\u2019\xE0 la cheville pour le membre inf\xE9rieur."},coude:{t:"Force du biceps",c:[ar(),["c","Charge dans la main","kg",5,0,80,.5],["L","Coude \u2192 main","cm",35,15,50,1],["b","Bras de levier du muscle","cm",4,1,8,.5]],f:n=>{let e=n.m*.022*cn,t=n.L*.49,i=n.c*cn,s=(e*t+i*n.L)/n.b;return[["Force du muscle",Pe(s),"N",`comme soulever ${Pe(s/cn)} kg`],["Force dans le coude",Pe(s-e-i),"N"],["Rapport muscle / charge",n.c?Pe(s/i,1):"\u2013","fois la charge"]]}},hanche:{t:"Force sur la hanche, un pied au sol",c:[ar(),["a","Bras de levier des abducteurs","cm",4,2,8,.5],["b","Hanche \u2192 verticale du poids","cm",11,0,20,.5],["c","Appui sur la canne, c\xF4t\xE9 oppos\xE9","kg",0,0,40,1]],f:n=>{let e=n.m*cn,t=e*.839,i=Math.min(n.c*cn,t*n.b/40),s=Math.max(0,(t*n.b-i*40)/n.a),r=kn(21),a=Math.hypot(t-i+s*Math.cos(r),s*Math.sin(r));return[["Force des abducteurs",Pe(s),"N",`${Pe(s/e,1)} \xD7 le poids`],["Force sur la hanche",Pe(a),"N",`${Pe(a/e,1)} \xD7 le poids`]]},n:"Canne suppos\xE9e \xE0 40 cm de la hanche d\u2019appui. Muscles inclin\xE9s de 21\xB0. Personne immobile : en marchant, la force est plus \xE9lev\xE9e."},dos:{t:"Charge sur le bas du dos",c:[ar(),["i","Inclinaison du tronc","\xB0",45,0,90,5],["c","Charge port\xE9e","kg",10,0,60,1],["d","Charge \u2192 bas du dos (horizontal)","cm",45,5,90,5]],f:n=>{let e=n.m*.536*cn,t=28*Math.sin(kn(n.i)),i=n.c*cn,s=(e*t+i*n.d)/5,r=s+(e+i)*Math.cos(kn(n.i));return[["Force des muscles du dos",Pe(s),"N"],["Compression du disque, environ",Pe(r),"N",`${Pe(r/(n.m*cn),1)} \xD7 le poids`],["M\xEAme charge \xE0 20 cm",Pe((e*t+i*20)/5+(e+i)*Math.cos(kn(n.i))),"N"]]},n:"Hypoth\xE8ses : haut du corps = 53,6 % du poids, son centre \xE0 28 cm de L5-S1, muscles \xE0 5 cm du disque. La pression abdominale et l\u2019\xE9lan ne sont pas compt\xE9s."},marche:{t:"Analyser une marche",c:[["d","Distance","m",10,1,1e3,1],["t","Temps","s",8,.5,3600,.5],["p","Nombre de pas","",15,1,5e3,1]],f:n=>{let e=n.d/n.t;return[["Vitesse",Pe(e,2),"m/s",`${Pe(e*3.6,1)} km/h`],["Cadence",Pe(n.p/n.t*60),"pas/min"],["Longueur du pas",Pe(n.d/n.p*100),"cm"],["Enjamb\xE9e",Pe(n.d/n.p*200),"cm"]]},n:"Mesurer apr\xE8s quelques pas de lancement, sans compter le d\xE9marrage ni le freinage."},escalier:{t:"Monter un escalier",c:[ar(),["h","Hauteur mont\xE9e","m",3,.1,500,.1],["t","Temps","s",12,1,7200,1]],f:n=>[["Travail",Pe(n.m*cn*n.h),"J"],["Puissance",Pe(n.m*cn*n.h/n.t),"W",`${Pe(n.m*cn*n.h/n.t/n.m,1)} W/kg`]]},pression:{t:"Pression sous un appui",c:[["F","Poids support\xE9","kg",35,0,300,1],["S","Surface d\u2019appui","cm\xB2",100,1,3e3,5]],f:n=>{let e=n.F*cn/(n.S/1e4);return[["Pression",Pe(e/1e3,1),"kPa"],["Soit",Pe(e/133.322),"mmHg"]]},n:"M\xEAme poids, surface deux fois plus grande : pression divis\xE9e par deux. C\u2019est le principe des semelles et des matelas anti-escarres."},imc:{t:"Indice de masse corporelle",c:[ar(),["h","Taille","cm",172,100,230,1]],f:n=>{let e=n.m/(n.h/100)**2;return[["IMC",Pe(e,1),"kg/m\xB2",e<18.5?"sous 18,5 : insuffisance pond\xE9rale":e<25?"18,5 \xE0 24,9 : intervalle de r\xE9f\xE9rence":e<30?"25 \xE0 29,9 : surpoids":"30 ou plus : ob\xE9sit\xE9"]]},n:"Adultes de 18 \xE0 65 ans. L\u2019IMC ne distingue pas muscle et graisse, et ne dit rien \xE0 lui seul de la sant\xE9 d\u2019une personne."},fc:{t:"Fr\xE9quence cardiaque d\u2019entra\xEEnement",c:[["a","\xC2ge","ans",40,18,100,1],["r","FC de repos","/min",65,35,120,1],["i","Intensit\xE9 (r\xE9serve)","%",60,20,95,5]],f:n=>{let e=208-.7*n.a;return[["FC maximale estim\xE9e",Pe(e),"/min"],["FC cible (Karvonen)",Pe(n.r+(e-n.r)*n.i/100),"/min",n.i<40?"effort l\xE9ger":n.i<60?"effort mod\xE9r\xE9":n.i<90?"effort intense":"effort proche du maximum"]]},n:"Karvonen : FC repos + intensit\xE9 \xD7 (FC max \u2212 FC repos). Chez un patient cardiaque, la cible vient de l\u2019\xE9preuve d\u2019effort."},borg:{t:"\xC9chelle de Borg CR10",c:[["b","Ressenti",[[0,"0"],[.5,"0,5"],...[1,2,3,4,5,6,7,8,9,10].map(n=>[n,String(n)])],3]],f:n=>[[{0:"Rien",.5:"\xC0 peine perceptible",1:"Tr\xE8s l\xE9ger",2:"L\xE9ger",3:"Mod\xE9r\xE9",4:"Assez fort",5:"Fort",6:"Fort",7:"Tr\xE8s fort",8:"Tr\xE8s fort",9:"Presque maximal",10:"Maximal"}[n.b],String(n.b).replace(".",","),"sur 10",n.b>=3&&n.b<=5?"zone souvent vis\xE9e en endurance":""]]},tm6:{t:"Test de marche de 6 minutes",c:[["s","Sexe",[[0,"Femme"],[1,"Homme"]],0],["a","\xC2ge","ans",65,18,100,1],["h","Taille","cm",165,120,220,1],["m","Poids","kg",68,30,200,1],["d","Distance mesur\xE9e","m",420,0,1e3,5]],f:n=>{let e=n.s?7.57*n.h-5.02*n.a-1.76*n.m-309:2.11*n.h-2.29*n.m-5.78*n.a+667,t=218+5.14*n.h-5.32*n.a-1.8*n.m+51.31*n.s;return[["Enright 1998",Pe(e),"m",`mesur\xE9 : ${Pe(n.d/e*100)} %`],["Troosters 1999",Pe(t),"m",`mesur\xE9 : ${Pe(n.d/t*100)} %`]]},n:"Les deux \xE9quations donnent des valeurs diff\xE9rentes : garder toujours la m\xEAme pour suivre un patient."},rm:{t:"Charge maximale estim\xE9e (Epley)",c:[["c","Charge soulev\xE9e","kg",40,1,400,1],["r","R\xE9p\xE9titions","",8,1,15,1],["p","Travailler \xE0","%",70,20,100,5]],f:n=>{let e=n.r<=1?n.c:n.c*(1+n.r/30);return[["1 RM estim\xE9e",Pe(e,1),"kg"],[`Charge \xE0 ${Pe(n.p)} %`,Pe(e*n.p/100,1),"kg"]]}},glasgow:{t:"Score de Glasgow",c:[["y","Ouverture des yeux",[[4,"4 \xB7 spontan\xE9e"],[3,"3 \xB7 \xE0 la voix"],[2,"2 \xB7 \xE0 la douleur"],[1,"1 \xB7 aucune"]],4],["v","R\xE9ponse verbale",[[5,"5 \xB7 orient\xE9e"],[4,"4 \xB7 confuse"],[3,"3 \xB7 mots inadapt\xE9s"],[2,"2 \xB7 sons"],[1,"1 \xB7 aucune"]],5],["m","R\xE9ponse motrice",[[6,"6 \xB7 ob\xE9it"],[5,"5 \xB7 localise la douleur"],[4,"4 \xB7 retrait"],[3,"3 \xB7 flexion anormale"],[2,"2 \xB7 extension"],[1,"1 \xB7 aucune"]],6]],f:n=>{let e=n.y+n.v+n.m;return[["Score",String(e),"sur 15",e<=8?"8 ou moins : coma, urgence vitale":e<15?"conscience alt\xE9r\xE9e : alerter":"conscience normale"]]}},test:{t:"Valeur d\u2019un test",c:[["a","Malades, test positif","",80,0,1e5,1],["b","Non malades, test positif","",30,0,1e5,1],["c","Malades, test n\xE9gatif","",20,0,1e5,1],["d","Non malades, test n\xE9gatif","",170,0,1e5,1]],f:n=>{let{a:e,b:t,c:i,d:s}=n,r=e/(e+i),a=s/(t+s),o=c=>Pe(c*100,1);return[["Sensibilit\xE9",o(r),"%","malades bien d\xE9tect\xE9s"],["Sp\xE9cificit\xE9",o(a),"%","non malades bien \xE9cart\xE9s"],["Valeur pr\xE9dictive positive",o(e/(e+t)),"%","malade si le test est positif"],["Valeur pr\xE9dictive n\xE9gative",o(s/(i+s)),"%","non malade si le test est n\xE9gatif"],["Rapport de vraisemblance +",Pe(r/(1-a),1),"","utile au-dessus de 5, tr\xE8s utile au-dessus de 10"],["Pr\xE9valence",o((e+i)/(e+t+i+s)),"%"]]}},risque:{t:"Comparer deux groupes",c:[["a","\xC9v\xE9nements, groupe trait\xE9","",12,0,1e6,1],["A","Personnes, groupe trait\xE9","",100,1,1e6,1],["b","\xC9v\xE9nements, groupe t\xE9moin","",24,0,1e6,1],["B","Personnes, groupe t\xE9moin","",100,1,1e6,1]],f:n=>{if(n.a>n.A||n.b>n.B)return[["\xC0 corriger","\u2013","","il y a plus d\u2019\xE9v\xE9nements que de personnes"]];let e=n.a/n.A,t=n.b/n.B,i=t-e;return[["Risque trait\xE9 / t\xE9moin",`${Pe(e*100,1)} / ${Pe(t*100,1)}`,"%"],["Risque relatif",Pe(e/t,2),""],["Odds ratio",Pe(n.a*(n.B-n.b)/(n.b*(n.A-n.a)),2),""],["Diff\xE9rence de risque",Pe(Math.abs(i)*100,1),"points",i>0?"en faveur du traitement":i<0?"en d\xE9faveur du traitement":"aucune diff\xE9rence"],...i?[[i>0?"Personnes \xE0 traiter pour \xE9viter 1 cas":"Personnes trait\xE9es pour 1 cas de plus",Pe(Math.ceil(+(1/Math.abs(i)).toFixed(6))),""]]:[]]}}};function nf(n){let e=tf[n];return!e||n==="metronome"?"":`<form class="calc" data-calc="${n}" novalidate><b class="ct">${e.t}</b><div class="chs">${e.c.map(([t,i,s,r,a,o,c])=>Array.isArray(s)?`<label class="ch"><span>${i}</span><select name="${t}">${s.map(([l,u])=>`<option value="${l}"${l===r?" selected":""}>${ae(u)}</option>`).join("")}</select></label>`:`<label class="ch"><span>${i}</span><span class="nb"><input name="${t}" type="text" inputmode="decimal" autocomplete="off" value="${String(r).replace(".",",")}" data-min="${a}" data-max="${o}" aria-label="${i}${s?", en "+s:""}">${s?`<i>${s}</i>`:""}</span></label>`).join("")}</div><div class="rs" aria-live="polite"></div>${e.n?`<p class="gd petit">${e.n}</p>`:""}</form>`}function oh(n){let e=tf[n.dataset.calc],t={},i=null;for(let[s,r,a,,o,c]of e.c){let l=n.elements[s];if(Array.isArray(a)){t[s]=+l.value;continue}let u=l.value.trim().replace(/\s/g,"").replace(",","."),h=u===""?NaN:+u,d=isFinite(h)&&h>=o&&h<=c;l.toggleAttribute("aria-invalid",!d),d||(i||=`${r} : entre ${Pe(o,o%1?1:0)} et ${Pe(c)}${a?" "+a:""}`),t[s]=h}n.querySelector(".rs").innerHTML=i?`<p class="av">${i}</p>`:`<dl>${e.f(t).map(([s,r,a,o])=>`<div><dt>${s}</dt><dd><b>${r}</b> ${a||""}${o?`<small>${o}</small>`:""}</dd></div>`).join("")}</dl>${e.d?e.d(t):""}`}var ch={bio:["Biom\xE9canique","Forces, leviers, marche : comprendre et calculer"],sp:["Sant\xE9 publique","Vaccins, hygi\xE8ne, maladies, pr\xE9vention"],urg:["Urgences et signes d\u2019alerte","Quoi faire, quand adresser"],calc:["Calculs et \xE9chelles","Effort, force, conscience, suivi"]},us=null,lh=null,Ui=0,or=null,hh=()=>us?Promise.resolve(us):mn("outils.json").then(n=>us=n),uh=Object.entries(ch).map(([n,[e,t]])=>[n,n,e,t,()=>dh(n)]),Hr=()=>{cancelAnimationFrame(Ui),Ui=0,or&&(clearInterval(or.i),or.c.close().catch(()=>{}),or=null)};async function dh(n){Hr(),lh=null,await hh();let e=us.filter(t=>t.o===n);yt("grand",`<div class="tete mince"><button class="rond" data-p="outils" aria-label="Revenir aux outils">${Se("retour")}</button><div><h2>${ch[n][0]}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${Se("x")}</button></div>
   <div class="corps"><div class="outil">${[...new Set(e.map(t=>t.g))].map(t=>`<h3>${ae(t)}</h3><div class="modes grille">${e.filter(i=>i.g===t).map(i=>`<button class="mode" data-oq="${i.id}"><div><b>${ae(i.t)}</b></div>${i.b.some(s=>s[0]==="c")?`<span class="pc" title="Avec calcul">${Se("calc")}</span>`:""}${Se("suiv")}</button>`).join("")}</div>`).join("")}
   <p class="gd petit pied-o">Rep\xE8res de cours pour r\xE9viser. Ne remplace ni un enseignant, ni un avis m\xE9dical.${n==="urg"?" Urgence r\xE9elle : 15 ou 112.":""}</p></div></div>`,.86)}var c_=n=>{let[e,...t]=n;return`<div class="tcv"><table class="tc c${e.length}"><thead><tr>${e.map(i=>`<th scope="col">${ae(i)}</th>`).join("")}</tr></thead><tbody>${t.map(i=>`<tr>${i.map((s,r)=>r?`<td${s?"":' class="vide"'} data-l="${ae(e[r])}">${ae(s)||"\u2013"}</td>`:`<th scope="row">${ae(s)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`},l_=([n,e,t])=>n==="h"?`<h3>${ae(e)}</h3>`:n==="l"?`<ul class="pts">${e.map(i=>`<li>${ae(i)}</li>`).join("")}</ul>`:n==="t"?c_(e):n==="f"?`<div class="formule"><b>${ae(e)}</b>${t?`<span>${ae(t)}</span>`:""}</div>`:n==="d"?`<div class="dess">${Qd[e]()}</div>`:e==="metronome"?`<button type="button" class="btn large" data-met="1">${Se("coeur")}<span>Donner le rythme, 110 par minute</span></button>`:nf(e);async function sf(n){Hr(),await hh();let e=us.find(c=>c.id===n);if(!e)return;lh=e;let t=us.filter(c=>c.o===e.o),i=t.indexOf(e),s=t[i-1],r=t[i+1];yt("grand",`<div class="tete mince"><button class="rond" data-ot="${e.o}" aria-label="Revenir \xE0 ${ae(ch[e.o][0])}">${Se("retour")}</button><div><h2>${ae(e.t)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${Se("x")}</button></div>
   <div class="corps"><article class="outil">${e.al?`<div class="alerte"><b>\xC0 faire</b><p>${ae(e.al)}</p></div>`:""}<ul class="cle">${e.e.map(c=>`<li>${ae(c)}</li>`).join("")}</ul>${e.b.map(l_).join("")}
   ${e.s.length?`<h3>Sources</h3><ul class="src">${e.s.map(([c,l])=>`<li><a href="${ae(l)}" target="_blank" rel="noopener noreferrer">${ae(c)}</a></li>`).join("")}</ul><p class="gd petit">Consult\xE9es en d\xE9cembre 2026.</p>`:'<p class="gd petit">Notions classiques de cours, sans source en ligne associ\xE9e. \xC0 comparer avec tes cours.</p>'}
   <div class="suite">${s?`<button class="btn" data-oq="${s.id}">${Se("retour")}${ae(s.t)}</button>`:""}${r?`<button class="btn" data-oq="${r.id}">${ae(r.t)}${Se("suiv")}</button>`:""}</div></article></div>`,.9);let a=J("#grand .corps");a&&(a.scrollTop=0),document.querySelectorAll("#grand form.calc").forEach(c=>{oh(c),c.oninput=()=>oh(c),c.onsubmit=l=>l.preventDefault()});let o=J("#grand .marche");if(o){let c=o.querySelector("input"),l=u=>{let h=Zd(u);o.querySelector("svg").innerHTML=h.svg,o.querySelector(".mtx").innerHTML=h.txt,c.style.setProperty("--p",u)};c.oninput=()=>{rf(o),l(+c.value)},o._pas=l,l(0)}}var rf=n=>{cancelAnimationFrame(Ui),Ui=0,n.querySelector("[data-mar]").textContent="Lancer la marche"};function h_(n){if(Ui)return rf(n);n.querySelector("[data-mar]").textContent="Arr\xEAter";let e=n.querySelector("input"),t=+e.value%100,i=performance.now(),s=r=>{if(!n.isConnected||!n.offsetParent){Ui=0;return}t=(t+Math.max(0,r-i)/26)%100,i=r,e.value=t,n._pas(t),Ui=requestAnimationFrame(s)};Ui=requestAnimationFrame(s)}function u_(n){let e=n.querySelector("span");if(or){Hr(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let i=new t,s=()=>{if(!n.isConnected||!n.offsetParent||document.hidden){Hr(),n.classList.remove("bat"),e.textContent="Donner le rythme, 110 par minute";return}let r=i.createOscillator(),a=i.createGain();r.frequency.value=880,a.gain.setValueAtTime(.25,i.currentTime),a.gain.exponentialRampToValueAtTime(.001,i.currentTime+.09),r.connect(a).connect(i.destination),r.start(),r.stop(i.currentTime+.1)};i.resume?.(),or={c:i,i:setInterval(s,6e4/110)},s(),n.classList.add("bat"),e.textContent="Arr\xEAter le rythme"}function fh(n,e){return e.ot?(dh(e.ot),!0):e.oq?(sf(e.oq),!0):e.mar?(h_(n.closest(".marche")),!0):e.met?(u_(n),!0):((e.p==="ferme"||e.p==="outils")&&Hr(),!1)}var d_=()=>({page:lh,liste:us});var af={x:[0,1,2],y:[1,0,2],z:[2,0,1]},lo={x:[-.36,.36],y:[-.15,.155],z:[.002,1.72]},f_={fas:{trait:[226,220,200],fil:1.1},mus:{fond:1,trait:[104,34,30],fil:1},lig:{fond:[214,219,212],trait:[150,158,150],fil:.8},vis:{fond:1,trait:[96,50,44],fil:1},coe:{fond:[160,58,52],trait:[84,24,22],fil:1},enc:{fond:1,trait:[150,116,104],fil:.7},os:{fond:[226,203,164],trait:[250,244,226],fil:3.2,bord:[128,104,72]},vei:{fond:[70,104,172],trait:[28,46,92],fil:.9},art:{fond:[206,48,40],trait:[104,14,12],fil:.9},ner:{fond:[240,200,70],trait:[130,96,16],fil:.9},lym:{fond:[120,164,92],trait:[60,90,44],fil:.7}},gh=["fas","mus","vis","coe","enc","lig","os","vei","art","ner","lym"],oo=n=>`rgb(${n[0]|0},${n[1]|0},${n[2]|0})`;function co(n,e,t,i,s){let[r,a,o]=af[i],c=n.paquets[e];if(!c)return[];let[l,u]=n.positions(e),h=n.base.lo,d=n.base.sc,p=(s-h[r])/d+.137,g=c.J,v=new Map,m=[],f=(b,I)=>{let A=b*u,x=I*u;if(l[A]>l[x]||l[A]===l[x]&&(l[A+1]>l[x+1]||l[A+1]===l[x+1]&&l[A+2]>l[x+2])){let _=A;A=x,x=_}let C=(p-l[A+r])/(l[x+r]-l[A+r]);return[l[A+a]+(l[x+a]-l[A+a])*C,l[A+o]+(l[x+o]-l[A+o])*C]},E=b=>Math.round(b[0]*4)*1048576+Math.round(b[1]*4);for(let[b,I]of t)for(let A=b;A<b+I;A+=3){let x=g[A],C=g[A+1],_=g[A+2],y=l[x*u+r]>p,T=l[C*u+r]>p,k=l[_*u+r]>p;if(y===T&&T===k)continue;let L,B;y!==T&&T!==k?(L=f(x,C),B=f(C,_),T&&([L,B]=[B,L])):T!==k?(L=f(C,_),B=f(_,x),k&&([L,B]=[B,L])):(L=f(_,x),B=f(x,C),y&&([L,B]=[B,L]));let G=E(L),H=E(B);if(G===H)continue;let Q=v.get(G);Q?Q.push([B,H]):v.set(G,[[B,H]])}for(;v.size;){let[b,I]=v.entries().next().value,A=[],x=b,C=I;for(;C;){let[k,L]=C.pop();if(C.length||v.delete(x),A.push(k),x=L,x===b)break;C=v.get(x)}if(A.length<3)continue;let _=A[0],y=A[A.length-1],T=x!==b;m.push({p:A.map(k=>[k[0]*d+h[a],k[1]*d+h[o]]),ouvert:T,ecart:T?Math.hypot(_[0]-y[0],_[1]-y[1])*d:0})}let S=m.filter(b=>b.ouvert&&b.ecart>.0015);for(let b=0;b<200&&S.length;b++){let I=S.pop(),A=null,x=.004,C=I.p[I.p.length-1];for(let _ of S){let y=Math.hypot(_.p[0][0]-C[0],_.p[0][1]-C[1]);y<x&&(x=y,A=_)}if(A){A.p=I.p.concat(A.p),I.p=[];let _=A.p[A.p.length-1];A.ecart=Math.hypot(_[0]-A.p[0][0],_[1]-A.p[0][1])}}return m.filter(b=>b.p.length>2).map(b=>({p:b.p,ferme:!b.ouvert||b.ecart<.012||b.ecart<.25*of(b.p)}))}var of=n=>{let e=0;for(let t=1;t<n.length;t++)e+=Math.hypot(n[t][0]-n[t-1][0],n[t][1]-n[t-1][1]);return e},mh=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return e/2};function ho(n,e,t,i,s,{L:r=1024,filtre:a=()=>!0,fond:o=null,ancres:c=!1,syst:l=gh}={}){let[u,h,d,p]=s,g=r/(h-u),v=Math.round(r),m=Math.round((p-d)*g);(e.width!==v||e.height!==m)&&(e.width=v,e.height=m);let f=e.getContext("2d",{willReadFrequently:!1});f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,v,m),o&&(f.fillStyle=o,f.fillRect(0,0,v,m));let E=T=>(T-u)*g,S=T=>(p-T)*g,b=n.S,I=af[t][0],A=Math.max(.7,Math.min(2.4,g/1900))*(r/1024),x=[],C=(T,k)=>{let L=new Path2D;for(let B of T)k&&!B.ferme||(B.p.forEach((G,H)=>H?L.lineTo(E(G[0]),S(G[1])):L.moveTo(E(G[0]),S(G[1]))),B.ferme&&L.closePath());return L};f.lineJoin="round";let _=n.paquets.peau,y=null;if(_){let T=_.plages.filter(([L])=>b[L].sx===n.sexe).map(([,L,B])=>[L,B]),k=co(n,"peau",T,t,i).filter(L=>of(L.p)>.015);k.length&&(y=C(k),f.fillStyle="rgb(240,216,150)",f.fill(y,"nonzero"),f.save(),f.clip(y,"nonzero"),f.strokeStyle="rgb(214,160,132)",f.lineWidth=5.5*A,f.stroke(y),f.restore(),f.strokeStyle="rgb(120,74,58)",f.lineWidth=1.1*A,f.stroke(y))}for(let T of l){let k=n.paquets[T],L=f_[T];if(!k)continue;let B=[];for(let[G,H,Q]of k.plages){let W=b[G];if(W.sx&&W.sx!==n.sexe||W.nul||!a(W,G))continue;let z=n.centre(G),Y=n.rayon(G);if(Math.abs(z[I]-i)>Y+.003)continue;let ue=co(n,T,[[H,Q]],t,i);if(!ue.length)continue;let ne=0;for(let oe of ue)oe.ferme&&(ne+=mh(oe.p));B.push({i:G,l:ue,A:Math.abs(ne)})}B.sort((G,H)=>H.A-G.A);for(let G of B){let H=C(G.l),Q=C(G.l,!0),W=L.fond===1?n.coul[G.i]:L.fond;if(W&&(f.fillStyle=oo(T==="mus"?W.map((z,Y)=>z*[1.02,.98,.98][Y]):W),f.fill(Q,"nonzero")),L.bord?(f.save(),f.clip(Q,"nonzero"),f.strokeStyle=oo(L.trait),f.lineWidth=L.fil*2*A,f.stroke(H),f.restore(),f.strokeStyle=oo(L.bord),f.lineWidth=.9*A,f.stroke(H)):(f.strokeStyle=oo(L.trait),f.lineWidth=L.fil*A,f.stroke(H)),c&&W){let z=G.l.filter(Y=>Y.ferme).sort((Y,ue)=>Math.abs(mh(ue.p))-Math.abs(mh(Y.p)))[0];if(z){let Y=p_(z.p);Y&&x.push({i:G.i,sys:T,A:G.A,u:Y[0],v:Y[1],x:E(Y[0])/v,y:S(Y[1])/m,q:Q})}}}}return{pts:x,W:v,H:m,vide:!y}}function p_(n){let e=1e9,t=-1e9,i=1e9,s=-1e9;for(let u of n)e=Math.min(e,u[0]),t=Math.max(t,u[0]),i=Math.min(i,u[1]),s=Math.max(s,u[1]);let r=null,a=-1,o=9,c=Math.max(1,n.length/60|0),l=(u,h)=>{let d=!1;for(let p=0,g=n.length-1;p<n.length;g=p++)n[p][1]>h!=n[g][1]>h&&u<(n[g][0]-n[p][0])*(h-n[p][1])/(n[g][1]-n[p][1])+n[p][0]&&(d=!d);return d};for(let u=1;u<o;u++)for(let h=1;h<o;h++){let d=e+(t-e)*u/o,p=i+(s-i)*h/o;if(!l(d,p))continue;let g=1e9;for(let v=0;v<n.length;v+=c)g=Math.min(g,(n[v][0]-d)**2+(n[v][1]-p)**2);g>a&&(a=g,r=[d,p])}return r}var cf=(n,e,t,i)=>{let s=n.getContext("2d");for(let r=e.length-1;r>=0;r--)if(s.isPointInPath(e[r].q,t,i,"nonzero"))return e[r];return null};var lr=!1,Vr=["epaule","bras","avantbras","main","cuisse","jambe","pied"],m_=[["epaule","\xC9paule"],["bras","Bras"],["avantbras","Avant-bras"],["main","Main"],["cuisse","Cuisse"],["jambe","Jambe"],["pied","Pied"]],pf={epaule:[["Acromion",.86],["T\xEAte hum\xE9rale",.68],["Col chirurgical",.5],["Aisselle",.3]],bras:[["Tiers sup\xE9rieur",.72],["Mi-bras",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du coude",.12]],avantbras:[["Sous le coude",.88],["Tiers sup\xE9rieur",.7],["Mi-avant-bras",.5],["Tiers inf\xE9rieur",.3],["Poignet",.08]],main:[["Carpe",.86],["Base des m\xE9tacarpiens",.72],["M\xE9tacarpiens",.58],["T\xEAtes m\xE9tacarpiennes",.44],["Phalanges proximales",.3],["Doigts",.14]],cuisse:[["Petit trochanter",.88],["Tiers sup\xE9rieur",.72],["Mi-cuisse",.5],["Tiers inf\xE9rieur",.3],["Au-dessus du genou",.1]],jambe:[["Tub\xE9rosit\xE9 tibiale",.88],["Tiers sup\xE9rieur",.72],["Mi-jambe",.5],["Tiers inf\xE9rieur",.3],["Au-dessus des mall\xE9oles",.1]],pied:[["Mall\xE9oles",.9],["Talus",.72],["Calcan\xE9us",.5],["Mi-pied",.3]]},g_={y:[["Avant",-.55],["Milieu",0],["Arri\xE8re",.55]],x:[["Dedans",-.45],["Milieu",0],["Dehors",.45]]},xh=[["mus","Muscles",["mus","os","lig"]],["musP","Muscles profonds",["mus","os","lig"]],["os","Os",["os"]],["lig","Ligaments",["os","lig"]],["ins","Insertions",["os","ins"]],["ner","Nerfs",["os","ner"]],["vas","Vaisseaux",["os","art","vei","coe"]],["vis","Organes",["os","vis","coe"]],["pp","Plancher pelvien",["mus","os","lig"]]],v_=new Set(["Pubococcygeus muscle","Pubo-analis muscle","Iliococcygeus muscle","Coccygeus muscle","External anal sphincter","Obturator internus","Piriformis muscle","Sacrospinous ligament","Sacrotuberous ligament","Tendinous arch of levator ani","Obturator membrane","Pubic symphysis","Sacrococcygeal symphysis"]),mf={av:["Avant",[0,0,1]],ar:["Arri\xE8re",[0,0,-1]],la:["Lat\xE9rale",[-1,0,0]],me:["M\xE9diale",[1,0,0]],ha:["Dessus",[0,1,0]],ba:["Dessous",[0,-1,0]]},b_=(n,e)=>e==="pp"?[["ha","Dessus"],["ba","Dessous"],["la","Profil"],["ar","Arri\xE8re"]]:n==="main"?[["av","Palmaire"],["ar","Dorsale"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:n==="pied"?[["ha","Dorsale"],["ba","Plantaire"],["la","Lat\xE9rale"],["me","M\xE9diale"],["ar","Arri\xE8re"]]:Vr.includes(n)?[["av","Avant"],["ar","Arri\xE8re"],["la","Lat\xE9rale"],["me","M\xE9diale"]]:[["av","Avant"],["ar","Arri\xE8re"],["la","Profil"]],Ze={z:4,su:"mus",v:"av",muet:!1},cr=null,Ie=null,Gt=null,Gr=()=>Jt[Ze.z][1][0];async function os(){Gt="accueil",lr=!1,await io,cr||=await mn("tableaux.json"),P.region&&(Ze.z=P.region);let n=Gr(),e=cr.filter(i=>i.z.includes(n)),t=cr.filter(i=>i.z.includes("tout"));yt("grand",`<div class="tete"><div><h2>Planches et tableaux</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les planches">${Se("x")}</button></div><div class="corps">
   <div class="puces">${Jt.slice(1).map((i,s)=>`<button data-z="${s+1}" class="${Ze.z===s+1?"on":""}">${i[0]}</button>`).join("")}</div>
   ${jl()}<h3>Planches par r\xE9gion</h3><div class="puces">${x_(n).map(([i,s])=>`<button class="plein" data-su="${i}">${s}</button>`).join("")}</div>
   <h3>Coupes</h3><div class="puces"><button class="plein" data-cp="z">Coupe axiale</button><button class="plein" data-cp="y">Coupe frontale</button><button class="plein" data-cp="x">Coupe sagittale</button></div>
   <h3>Coupes des membres</h3><div class="puces">${m_.map(([i,s])=>`<button class="plein" data-cpm="${i}">${s}</button>`).join("")}</div>
   <h3>Tableaux : ${Jt[Ze.z][0].toLowerCase()}</h3><div class="modes"><button class="mode" data-tm="mus"><div><b>Muscles</b><small>Origine, terminaison, innervation, action</small></div>${Se("suiv")}</button>${e.map(i=>lf(i)).join("")}</div>
   <h3>Tableaux g\xE9n\xE9raux</h3><div class="modes"><button class="mode" data-tm="ner"><div><b>Nerfs p\xE9riph\xE9riques</b><small>Racines, territoires, atteintes</small></div>${Se("suiv")}</button>${t.map(i=>lf(i)).join("")}</div></div>`,.86)}var lf=n=>`<button class="mode" data-tb="${n.id}"><div><b>${ae(n.t)}</b><small>${ae(n.h.slice(1).join(", "))}</small></div>${Se("suiv")}</button>`,x_=n=>xh.filter(([e])=>(e!=="vis"||["tronc","bassin","cou","tete"].includes(n))&&(e!=="pp"||n==="bassin")),qr=n=>1<<Li[n];function ds(n,e){if(Ze.su==="pp"&&Gt==="planche")return{c:[0,.025,ee.sexe==="f"?.855:.865],dl:e==="la"?.1:.095,dh:e==="ha"||e==="ba"?.085:.075};let t=qr(n),i=Vr.includes(n),s=[9,9,9],r=[-9,-9,-9],a=X.filter(h=>h.s==="os"&&h.r===t&&(!i||h.d!=="l"));a.length<2&&(a=X.filter(h=>h.s==="os"&&h.r&t&&(!i||h.d!=="l")));for(let h of a){let d=ee.centre(h.i),p=ee.rayon(h.i),g=[0,1,2].map(v=>a.length<4&&v<2?.055:p*.62);a.length<4&&(g[2]=p*.98);for(let v=0;v<3;v++)s[v]=Math.min(s[v],d[v]-g[v]),r[v]=Math.max(r[v],d[v]+g[v])}let o=s.map((h,d)=>(h+r[d])/2),c=s.map((h,d)=>(r[d]-h)/2),l=e==="la"||e==="me"?c[1]:c[0],u=e==="ha"||e==="ba"?c[1]:c[2];return{c:o,dl:l*1.12+.012,dh:u*1.06+.008}}function __(n,e){let t=qr(n),i=Vr.includes(n),s=new Uint8Array(X.length),r=xh.find(a=>a[0]===e)[2];return X.forEach((a,o)=>{if(e==="pp"){(a.s==="os"&&/Hip bone|Sacrum|Coccyx|Vertebra L5/.test(a.k)||v_.has(a.k))&&!a.nul&&!(a.sx&&a.sx!==ee.sexe)&&(s[o]=2);return}!r.includes(a.s)||!(a.r&t)||a.sx&&a.sx!==ee.sexe||a.nul||i&&a.d==="l"||e==="musP"&&a.s==="mus"&&a.sup||(s[o]=2)}),s}async function Wr(){Gt="planche";let n=Gr(),e=b_(n,Ze.su);e.some(d=>d[0]===Ze.v)||(Ze.v=e[0][0]);let t=xh.find(d=>d[0]===Ze.su);if(yt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${Se("retour")}</button><div><h2>${Jt[Ze.z][0]} : ${t[1].toLowerCase()}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${Se("x")}</button></div>
   <div class="rang"><div class="seg">${e.map(([d,p])=>`<button data-v="${d}" class="${Ze.v===d?"on":""}">${p}</button>`).join("")}</div></div>
   <div class="corps deux"><div class="toile" id="toile"><p class="gd">Dessin de la planche\u2026</p></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muet">${Ze.muet?"Montrer les noms":"Cacher les noms"}</button><button class="btn" data-p="tt">Tableau</button><button class="btn pr" data-p="3d">Voir en 3D</button></div>`,.9),await Ft(t[2]),await new Promise(d=>setTimeout(d,30)),Gt!=="planche")return;let i=ds(n,Ze.v),s=innerWidth<700?900:1200,r=Math.round(s*Math.min(1.45,Math.max(.8,i.dh/i.dl))),a;ee.pause=!0;try{a=ee.planche({etat:__(n,Ze.su),dir:mf[Ze.v][1],centre:i.c,demiL:i.dl,demiH:i.dh,w:s,h:r})}finally{ee.pause=!1}let o=document.createElement("canvas");o.width=s,o.height=r,o.getContext("2d").putImageData(a.im,0,0);let c={pp:["mus","lig"],mus:["mus"],musP:["mus"],os:["os"],lig:["lig"],ins:["ins"],ner:["ner"],vas:["art","vei","coe"],vis:["vis","coe"]}[Ze.su],l={ner:4e-5,vas:4e-5,ins:2e-4,lig:2e-4}[Ze.su]||5e-4,u=a.pts.filter(d=>c.includes(X[d.i].s)&&d.a>l&&d.x>.02&&d.x<.98&&d.y>.02&&d.y<.98&&(Ze.su!=="ins"||X[d.i].mu.length)),h=new Set;u=u.sort((d,p)=>hf(p)-hf(d)).filter(d=>{let p=vf(d.i);return h.has(p)?!1:(h.add(p),!0)}).slice(0,24),bf(o,u,s,r)}var cs=(n="muscle")=>{Gt=n,lr=n==="neuro"},gf=[["neuro","neuro","Neuro","Cerveau, voies nerveuses, maladies et examen",()=>sr()],...uh];function po(){Gt="outils",lr=!1,yt("grand",`<div class="tete"><div><h2>Outils</h2></div><button class="rond" data-p="ferme" aria-label="Fermer les outils">${Se("x")}</button></div><div class="corps"><div class="modes">${gf.map(([n,e,t,i])=>`<button class="mode outil" data-outil="${n}"><span class="pic">${Se(e)}</span><div><b>${t}</b><small>${i}</small></div>${Se("suiv")}</button>`).join("")}</div></div>`,.86)}var ih=async n=>{cr||=await mn("tableaux.json");let e=cr.find(t=>t.id===n);e&&(fo(e.t,e.h,e.l,e.n),lr=!0)},hf=n=>Math.sqrt(n.a)*(Kn.get(X[n.i].k+"|"+X[n.i].s)?1.7:1),vf=n=>{let e=X[n];return e.s==="ins"?`${X[e.mu[0]].f}${e.mu.length>1&&Kn.get(X[e.mu[0]].k+"|mus"),""} (${e.ty==="o"?"origine":"terminaison"})`:e.f};function Zs(n,e,t,i){let s=n.map(r=>({...r,X:(r.px??r.x)*e,Y:(r.py??r.y)*t,bx:r.x*e,by:r.y*t}));for(let r=0;r<160;r++){let a=!1;for(let o=0;o<s.length;o++){for(let c=o+1;c<s.length;c++){let l=s[c].X-s[o].X,u=s[c].Y-s[o].Y,h=Math.hypot(l,u);if(h<.5&&(l=1,u=.3,h=1.044),h<i*2.25){let d=(i*2.25-h)/h/2;s[o].X-=l*d,s[o].Y-=u*d,s[c].X+=l*d,s[c].Y+=u*d,a=!0}}s[o].X=Math.max(i+2,Math.min(e-i-2,s[o].X)),s[o].Y=Math.max(i+2,Math.min(t-i-2,s[o].Y))}if(!a)break}return s.sort((r,a)=>Math.round(r.Y/(i*3))-Math.round(a.Y/(i*3))||r.X-a.X)}function y_(n,e,t,i){let s=n.map(o=>({...o,bx:o.x*e,by:o.y*t})).sort((o,c)=>o.bx-c.bx),r=Math.ceil(s.length/2),a=(o,c)=>{o.sort((u,h)=>u.by-h.by);let l=Math.min(i*2.5,(t-i*2.4)/Math.max(1,o.length-1));o.forEach((u,h)=>{u.X=c,u.Y=Math.max(u.by,h?o[h-1].Y+l:i*1.2)});for(let u=o.length-1;u>=0;u--)o[u].Y=Math.min(o[u].Y,u===o.length-1?t-i*1.2:o[u+1].Y-l);return o};return[...a(s.slice(0,r),i*1.5),...a(s.slice(r),e-i*1.5)]}var Qs=7.6,er=n=>`style="transform-origin:${n.X.toFixed(1)}px ${n.Y.toFixed(1)}px"`;function bf(n,e,t,i,s){let r=J("#toile").clientWidth||360,a=Qs*t/Math.min(r,640),o=s?y_(e,t,i,a):Zs(e,t,i,a),c=J("#toile");c.innerHTML="";let l=document.createElement("div");l.className="zoomable",l.append(n),l.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 ${t} ${i}" style="stroke-width:0">${o.map((h,d)=>`<g data-n="${d}">${Math.hypot(h.X-h.bx,h.Y-h.by)>a*.8?`<path d="M${h.X} ${h.Y}L${h.bx} ${h.by}" stroke="#17262b" stroke-width="${a*.13}"/><circle cx="${h.bx}" cy="${h.by}" r="${a*.24}" fill="#17262b" stroke="#fff" stroke-width="${a*.08}"/>`:""}<g class="pin" ${er(h)}><circle class="tch" cx="${h.X}" cy="${h.Y}" r="${a*1.6}"/><circle class="pn" cx="${h.X}" cy="${h.Y}" r="${a}" stroke-width="${a*.14}"/><text x="${h.X}" y="${h.Y}" font-size="${a*1.15}" dy=".36em">${d+1}</text></g></g>`).join("")}</svg>`),c.append(l),tr(c,l),J("#leg").innerHTML=`<ol class="legende ${Ze.muet?"muette":""}">${o.map((h,d)=>`<li><button data-n="${d}" data-i="${h.i}"><b>${d+1}</b><span>${ae(vf(h.i))}</span></button></li>`).join("")}</ol>${e.length?"":'<p class="gd">Aucune structure visible pour ce choix. Change de vue ou de sujet.</p>'}`;let u=h=>{document.querySelectorAll("#toile g.on, #leg .on").forEach(p=>p.classList.remove("on")),J(`#toile g[data-n="${h}"]`)?.classList.add("on");let d=J(`#leg button[data-n="${h}"]`);d?.classList.add("on","vu"),d?.scrollIntoView({block:"nearest"})};J("#leg").onclick=h=>{let d=h.target.closest("button[data-n]");d&&u(d.dataset.n)},l.querySelector("svg").onclick=h=>{let d=h.target.closest("g[data-n]");d?u(d.dataset.n):s?.(h,l)}}var vh=5;function tr(n,e){n._fin?.abort();let t=n._fin=new AbortController,i={signal:t.signal},s={signal:t.signal,passive:!1},r=1,a=0,o=0,c=null,l=0,u=null,h=0,d=document.createElement("button");d.className="reduire",d.type="button",d.textContent="Revenir",d.hidden=!0,n.querySelector(".reduire")?.remove(),n.append(d);let p=()=>{l=0,r=Math.max(1,Math.min(vh,r));let x=n.clientWidth,C=e.offsetHeight;a=Math.min(0,Math.max(x-x*r,a)),o=Math.min(0,Math.max(C-C*r,o)),e.style.transform=r>1.001?`translate3d(${a.toFixed(1)}px,${o.toFixed(1)}px,0) scale(${r.toFixed(4)})`:""},g=()=>{l||=requestAnimationFrame(p)},v=()=>{c=null,l&&(cancelAnimationFrame(l),p()),r<1.03&&(r=1,a=o=0,p()),e.classList.remove("geste"),e.style.setProperty("--iz",(r**-.75).toFixed(3)),n.style.touchAction=r>1?"none":"pan-y",d.hidden=r===1},m=x=>{let C=n.getBoundingClientRect();return[x.clientX-C.left,x.clientY-C.top]},f=(x,C,_)=>{_=Math.max(1,Math.min(vh,_)),a=x-(x-a)*_/r,o=C-(C-o)*_/r,r=_,g()},E=x=>{if(e.classList.add("geste"),x.length>1){let[C,_]=x;c={n:2,d:Math.max(20,Math.hypot(C[0]-_[0],C[1]-_[1])),k:r,u:((C[0]+_[0])/2-a)/r,v:((C[1]+_[1])/2-o)/r}}else c={n:1,x:a-x[0][0],y:o-x[0][1]}},S=x=>{if(x.length>1){if(c?.n!==2)return E(x);let[C,_]=x;r=Math.max(1,Math.min(vh,c.k*Math.hypot(C[0]-_[0],C[1]-_[1])/c.d)),a=(C[0]+_[0])/2-c.u*r,o=(C[1]+_[1])/2-c.v*r}else{if(c?.n!==1)return E(x);a=c.x+x[0][0],o=c.y+x[0][1]}h=1,g()},b=x=>[...x.touches].slice(0,2).map(m);n.addEventListener("touchstart",x=>{let C=b(x);C.length===1&&(h=0),(C.length>1||r>1)&&(C.length>1&&x.cancelable&&x.preventDefault(),E(C))},s),n.addEventListener("touchmove",x=>{let C=b(x);if(C.length<2&&r===1){h=1;return}x.cancelable&&x.preventDefault(),S(C)},s);let I=x=>{if(x.touches.length){c&&E(b(x));return}let C=x.changedTouches[0],_=performance.now();if(c&&v(),!h&&C&&x.type==="touchend"){let y=m(C);u&&_-u.t<320&&Math.hypot(y[0]-u.q[0],y[1]-u.q[1])<30?(u=null,x.cancelable&&x.preventDefault(),r>1.05?r=1:f(...y,2.6),v()):u={t:_,q:y}}else u=null};n.addEventListener("touchend",I,s),n.addEventListener("touchcancel",I,s);let A;n.addEventListener("wheel",x=>{x.preventDefault(),f(...m(x),r*Math.exp(-x.deltaY*(x.ctrlKey?.01:.0016))),clearTimeout(A),A=setTimeout(v,140)},s),n.addEventListener("mousedown",x=>{h=0,r>1&&!x.target.closest(".reduire")&&(E([m(x)]),x.preventDefault())},i),addEventListener("mousemove",x=>{c&&x.buttons?S([m(x)]):c&&!x.buttons&&v()},i),addEventListener("mouseup",()=>{c&&v()},i),n.addEventListener("dblclick",x=>{x.target.closest(".reduire")||(r>1.05?r=1:f(...m(x),2.6),v())},i),n.addEventListener("click",x=>{x.target===d?(r=1,v()):h&&(x.stopPropagation(),x.preventDefault(),h=0)},{signal:t.signal,capture:!0})}var xf={z:["Axiale","Vue de dessous, droite du sujet \xE0 gauche de l\u2019image"],y:["Frontale","Vue de face, droite du sujet \xE0 gauche de l\u2019image"],x:["Sagittale","Vue du c\xF4t\xE9 gauche, avant du sujet \xE0 gauche de l\u2019image"]},M_={z:[["Cerveau",.957],["Bouche",.893],["Cou",.845],["\xC9paules",.8],["C\u0153ur",.735],["Foie",.675],["Reins",.635],["Bassin",.56],["Hanches",.515],["Mi-cuisse",.4],["Genoux",.275],["Mi-jambe",.19],["Chevilles",.055]],y:[["Visage",.24],["C\u0153ur",.36],["Milieu",.52],["Rachis",.66],["Dos",.78]],x:[["Main droite",.06],["Bras droit",.17],["Jambe droite",.33],["M\xE9dian",.5],["Jambe gauche",.67]]},bh,uo;async function $r(n,e){if(Ie||={axe:"z",k:{z:1.262,y:.01,x:0},muet:!1},n&&(Ie.axe=n),e!=null){let t=ds(e,"av");Ie.k={z:t.c[2],y:t.c[1],x:t.c[0]},["tete","cou","tronc","bassin"].includes(e)&&(Ie.k.x=0),Ie.z=e}else n==null&&(Ie.z=null);Gt="coupe",Ie.actif=!0,P.sel.length&&Vt([],{montrer:!1}),yt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${Se("retour")}</button><div><h2>Coupe</h2></div><button class="rond" data-p="ferme" aria-label="Fermer la coupe">${Se("x")}</button></div>
   <div class="rang"><div class="seg">${Object.entries(xf).map(([t,i])=>`<button data-axe="${t}" class="${Ie.axe===t?"on":""}">${i[0]}</button>`).join("")}</div></div>
   <div class="rang glisse"><button class="rond" data-pas="-1" aria-label="Coupe pr\xE9c\xE9dente">${Se("moins")}</button><input type="range" id="kC" min="0" max="1" step=".001" aria-label="Position de la coupe"><button class="rond" data-pas="1" aria-label="Coupe suivante">${Se("plus")}</button></div>
   <div class="rang" id="niv"></div><div class="corps deux"><div class="toile" id="toile"></div><div id="leg"></div></div>
   <div class="pied"><button class="btn" data-p="muetC">${Ze.muet?"Montrer les noms":"Cacher les noms"}</button></div>`,.7),P.force=t=>t.s==="peau"?null:0,Ie.av||={...P.couches},Object.keys(P.couches).forEach(t=>P.couches[t]=t==="peau"?2:0),je(),await Ft(["peau",...gh.map(t=>t==="mus"?"musS":t)]).catch(()=>{}),Gt==="coupe"&&(je(),J("#kC").oninput=t=>{let[i,s]=lo[Ie.axe];Ie.k[Ie.axe]=i+(s-i)*t.target.value,zn(!0)},J("#kC").onchange=()=>zn(!1),_f())}function S_(n){let e=Ie.z,t=ds(e,"av"),i={x:0,y:1,z:2}[n];if(n==="z")return pf[e].map(([a,o])=>[a,t.c[2]-t.dh+2*t.dh*o]);let s=n==="y"?ds(e,"la").dl:t.dl,r=n==="x"&&t.c[0]<0?-1:1;return g_[n].map(([a,o])=>[a,t.c[i]+o*s*(n==="x"?-r:1)])}function _f(){let n=Ie.axe;document.querySelectorAll("[data-axe]").forEach(s=>s.classList.toggle("on",s.dataset.axe===n)),J("#niv").innerHTML=Ie.z&&pf[Ie.z]?`<div class="puces defile">${S_(n).map(([s,r])=>`<button data-nivm="${r.toFixed(4)}">${s}</button>`).join("")}</div>`:`<div class="puces defile">${M_[n].map(([s,r])=>`<button data-niv="${r}">${s}</button>`).join("")}</div>`;let e={z:[0,.95,1],y:[.45,.2,1],x:[1,.15,.45]}[n];zn(!1);let t=[0,0,.865],i=Ie.z?ds(Ie.z,"av"):null;ee.aller(ee.monde(i?i.c:t),i?Math.max(i.dh,i.dl)*1.5:.92,e,i?void 0:.45)}function w_(){let n=Ie.axe,e={x:[-.37,.37],y:[-.19,.2],z:[-.01,1.73]},[t,i]={z:["x","y"],y:["x","z"],x:["y","z"]}[n];if(!Ie.z)return[...e[t],...e[i]];if(n==="z"&&Vr.includes(Ie.z)){let h=Ie.k.z,d=qr(Ie.z),p=X.filter(v=>v.s==="os"&&v.r&d&&v.d!=="l"&&!v.nul&&!(v.sx&&v.sx!==ee.sexe)),g=p.filter(v=>Math.abs(ee.centre(v.i)[2]-h)<ee.rayon(v.i)*.9);if(g.length||(g=p.sort((v,m)=>Math.abs(ee.centre(v.i)[2]-h)-Math.abs(ee.centre(m.i)[2]-h)).slice(0,2)),g.length){let v=0,m=0;g.forEach(E=>{let S=ee.centre(E.i);v+=S[0],m+=S[1]}),v/=g.length,m/=g.length;let f={cuisse:.115,epaule:.13,pied:.1,jambe:.085,main:.075}[Ie.z]||.08;return[v-f,v+f,m-f,m+f]}}let s=ds(Ie.z,"av"),r={x:s.dl,y:ds(Ie.z,"la").dl,z:s.dh},a={x:0,y:1,z:2},o=.03,c=h=>{let d=r[h]+o;return h!=="z"&&Vr.includes(Ie.z)&&(d=Math.max(d,Ie.z==="cuisse"?.1:.075)),[s.c[a[h]]-d,s.c[a[h]]+d]},l=c(t),u=c(i);return[...l,...u]}function uf(){let n=Ie.axe,e=w_();if(!Ie.z){let c=ee.paquets.peau,l=c?co(ee,"peau",c.plages.filter(([u])=>X[u].sx===ee.sexe).map(([,u,h])=>[u,h]),n,Ie.k[n]).flatMap(u=>u.p):[];if(l.length>8){let[u,h,d,p]=[9,-9,9,-9];for(let[v,m]of l)u=Math.min(u,v),h=Math.max(h,v),d=Math.min(d,m),p=Math.max(p,m);let g=.006;e=[u-g,h+g,d-g,p+g]}}let t=e[1]-e[0],i=e[3]-e[2],s=Math.max(t/.76,i/1.9),r=Math.max(i*1.03,s*.6),a=(e[0]+e[1])/2,o=(e[2]+e[3])/2;return{D:e,F:[a-s/2,a+s/2,o-r/2,o+r/2]}}function zn(n){if(!Ie?.actif)return;let e=Ie.axe,t=Ie.k[e],[i,s]=lo[e];J("#kC").value=(t-i)/(s-i),ee.coupe(e,t),bh||=document.createElement("canvas");let r={z:[-.37,.37,-.19,.2],y:[-.37,.37,0,1.73],x:[-.19,.2,0,1.73]}[e],a=()=>{if(n?ee.plan&&(ee.plan.visible=!1):(ho(ee,bh,e,t,r,{L:e==="z"?1400:e==="y"?900:480}),ee.poserCoupe(bh,e,t,r)),n){let b=J("#toile");b.querySelector("canvas.viv")||(b.innerHTML='<div class="zoomable"><canvas class="viv"></canvas></div>');let{D:I,F:A}=uf(),x=b.querySelector("canvas"),C=ho(ee,x,e,t,A,{L:520,fond:"#fff"});df(x.getContext("2d"),I,A,C.W,C.H),E_(b.querySelector("canvas"),e)}};if(n){zn.p||(zn.p=!0,requestAnimationFrame(()=>{zn.p=!1,a()})),clearTimeout(uo),uo=setTimeout(()=>zn(!1),260);return}clearTimeout(uo),a();let{D:o,F:c}=uf(),l=document.createElement("canvas"),u=Math.min(2e3,Math.round(1600*Math.max(1,(c[1]-c[0])/(c[3]-c[2])))),h=ho(ee,l,e,t,c,{L:e==="z"||Ie.z?u:e==="y"?1200:640,fond:"#fff",ancres:!0});df(l.getContext("2d"),o,c,h.W,h.H);let d=b=>b.u>o[0]&&b.u<o[1]&&b.v>o[2]&&b.v<o[3],p=document.createElement("canvas");p.width=h.W,p.height=h.H;let g=p.getContext("2d"),v=e==="z";v&&(g.translate(0,h.H),g.scale(1,-1)),g.drawImage(l,0,0);let m=(o[1]-o[0])*(o[3]-o[2])*1.3,f=new Set,E={os:2.2,mus:1.6,vis:1.6,coe:1.4,enc:.9,art:3,vei:2.2,ner:3.4,lig:.8},S=h.pts.filter(b=>E[b.sys]&&X[b.i].f&&d(b)).map(b=>({...b,y:v?1-b.y:b.y,a:b.A/m,w:Math.sqrt(b.A/m)*E[b.sys]*(Kn.get(X[b.i].k+"|"+X[b.i].s)?1.6:1)})).sort((b,I)=>I.w-b.w).filter(b=>{let I=X[b.i].f+(Ie.z,"");return f.has(I)?!1:(f.add(I),b.w>.012)}).slice(0,26);bf(p,S,h.W,h.H,(b,I)=>{let A=I.getBoundingClientRect(),x=(b.clientX-A.left)/A.width*h.W,C=(b.clientY-A.top)/A.height*h.H,_=cf(l,h.pts,x,v?h.H-C:C);_&&At(X[_.i].f+(X[_.i].d?X[_.i].d==="r"?" (droit)":" (gauche)":""))}),J("#leg").insertAdjacentHTML("afterbegin",`<p class="gd petit">${xf[e][1]}. Touche une partie pour son nom, \xE9carte deux doigts pour agrandir.</p>`)}var df=(n,e,t,i,s)=>{let r=i/(t[1]-t[0]),a=(e[0]-t[0])*r,o=(t[3]-e[3])*r,c=(e[1]-e[0])*r,l=(e[3]-e[2])*r;n.fillStyle="#fff",n.fillRect(0,0,a,s),n.fillRect(a+c,0,i,s),n.fillRect(0,0,i,o),n.fillRect(0,o+l,i,s)},E_=(n,e)=>{n.style.transform=e==="z"?"scaleY(-1)":""};function fs(){Ie?.actif&&(Ie.actif=!1,Gt=null,clearTimeout(uo),ee.coupe(null),P.force=null,Ie.av&&(P.couches=Ie.av,Ie.av=null),je())}function _h(){Gt==="coupe"?(P.force=n=>n.s==="peau"?null:0,zn(!1)):Gt==="planche"?Wr():Gt==="muscle"?as():Gt==="neuro"&&ir()}function fo(n,e,t,i,s){Gt="tableau",yt("grand",`<div class="tete mince"><button class="rond" data-p="retour" aria-label="Revenir aux planches">${Se("retour")}</button><div><h2>${ae(n)}</h2></div><button class="rond" data-p="ferme" aria-label="Fermer">${Se("x")}</button></div><p class="gd petit" style="padding:0 18px 8px">${i?ae(i)+" ":""}Touche un titre de colonne pour la cacher, puis chaque case pour v\xE9rifier.</p>
   <div class="corps tab"><table><thead><tr>${e.map((r,a)=>`<th scope="col">${a?`<button data-col="${a}">${ae(r)}${Se("oeil")}</button>`:ae(r)}</th>`).join("")}</tr></thead><tbody>${t.map(r=>`<tr>${r.map((a,o)=>o?`<td data-c="${o}"><span>${St(a)}</span></td>`:`<th scope="row">${ae(a)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`,.9)}function ff(n){if(n==="ner")return fo("Nerfs p\xE9riph\xE9riques",["Nerf","Racines","Moteur","Sensitif","Atteinte"],Fn.filter(i=>i.s==="ner").map(i=>[i.t,i.r,i.mo,i.se,i.c]));let e=qr(Gr()),t=Fn.filter(i=>i.s==="mus"&&X.some(s=>s.s==="mus"&&s.r&e&&i.k.includes(s.k)));fo(`Muscles : ${Jt[Ze.z][0].toLowerCase()}`,["Muscle","Origine","Terminaison","Innervation","Action"],t.map(i=>[i.t,i.o,i.i,i.n,i.a]),`${t.length} muscles.`)}J("#grand").addEventListener("click",n=>{let e=n.target.closest("button"),t=e?.dataset,i=n.target.closest("td");if(i?.classList.contains("masque"))return i.classList.toggle("montre");if(e&&!fh(e,t)){if(t.outil)return gf.find(s=>s[0]===t.outil)[4]();if(t.p==="outils")return po();if(Gt==="neuro"||lr&&!t.col){if(th(e,t))return;if(t.p==="retour")return sr()}if(!((Gt==="muscle"||"pm"in t)&&Kl(e,t))){if(t.z)return Ze.z=+t.z,os();if(t.su)return Ze.su=t.su,Wr();if(t.v)return Ze.v=t.v,Wr();if(t.cp)return $r(t.cp,Gr());if(t.tm)return ff(t.tm);if(t.tb){let s=cr.find(r=>r.id===t.tb);return fo(s.t,s.h,s.l,s.n)}if(t.axe)return Ie.axe=t.axe,_f();if(t.niv){let[s,r]=lo[Ie.axe];return Ie.z=null,Ie.k[Ie.axe]=Ie.axe==="z"?t.niv*(ee.sexe==="f"?1.667:1.71):s+(r-s)*t.niv,zn(!1)}if(t.nivm)return Ie.k[Ie.axe]=+t.nivm,zn(!1);if(t.cpm){let s=Jt.findIndex(r=>r[1]?.[0]===t.cpm);return s>0&&(Ze.z=s),$r("z",t.cpm)}if(t.pas)return Ie.k[Ie.axe]+=t.pas*.004,zn(!1);if(t.col){let s=e.classList.toggle("cache");document.querySelectorAll(`#grand td[data-c="${t.col}"]`).forEach(r=>{r.classList.toggle("masque",s),r.classList.remove("montre")});return}switch(t.p){case"ferme":return Gt=null,lr=!1,fs(),Bt("grand");case"retour":return fs(),os();case"tt":return ff("mus");case"muet":case"muetC":Ze.muet=!Ze.muet,e.textContent=Ze.muet?"Montrer les noms":"Cacher les noms",J("#leg ol")?.classList.toggle("muette",Ze.muet),document.querySelectorAll("#leg .vu").forEach(s=>s.classList.remove("vu"));return;case"3d":{Bt("grand");let s=Gr(),r=Ze.su;return window.__KA.acte(),Object.keys(P.couches).forEach(o=>P.couches[o]=0),{pp:["musP","os","lig"],mus:["musS","musP","os","lig"],musP:["musP","os","lig"],os:["os"],lig:["os","lig"],ins:["os","ins"],ner:["os","ner"],vas:["os","art","vei","coe"],vis:["os","vis","coe"]}[r].forEach(o=>P.couches[o]=2),P.cote="",window.__KA.choisirRegion(Ze.z,!0,mf[Ze.v][1]),Ft(jr()).then(je)}}}}});function yh(n,e){let t=X[n];if(!e&&Yl(n))return;let i=Jt.findIndex((s,r)=>r&&t.r&qr(s[1][0]));Ze.z=i>0?i:1,Ze.su=t.s==="mus"?t.sup?"mus":"musP":{os:"os",lig:"lig",ner:"ner",art:"vas",vei:"vas",coe:"vas",vis:"vis"}[t.s]||"mus",Wr()}var Mf=matchMedia("(min-width:700px),(min-width:560px) and (max-height:480px)"),yo=()=>!Mf.matches,Mo=()=>innerWidth<1100,Th=[["peau","Peau","#d6a488"],["fas","Fascias, gaines et bourses","#d9cdb6"],["musS","Muscles superficiels","#a9463b"],["musP","Muscles profonds","#8a352c"],["lig","Ligaments et disques","#b9c4ae"],["os","Os et cartilages","#d8c59c"],["ins","Zones d\u2019insertion","#1e5fb4"],["ner","Nerfs","#e3b437"],["art","Art\xE8res","#c42c26"],["vei","Veines","#4262a0"],["coe","C\u0153ur","#ac423a"],["vis","Organes","#c98a7c"],["enc","Enc\xE9phale et \u0153il","#d3a99a"],["lym","Syst\xE8me lymphatique","#709854"]],Sh=[["Peau",["peau"],"#d6a488"],["Muscles",["musS","musP"],"#a9463b"],["Muscles profonds",["musP"],"#8a352c",1],["Os",["os"],"#d8c59c"],["Ligaments",["lig"],"#b9c4ae"],["Nerfs",["ner"],"#e3b437"],["Vaisseaux",["art","vei","coe"],"#c42c26"],["Organes",["vis","coe"],"#c98a7c"],["Insertions",["ins"],"#1e5fb4"]],Jt=[["Tout le corps",null],["T\xEAte",["tete"]],["Cou",["cou"]],["Thorax et dos",["tronc"]],["\xC9paule",["epaule"]],["Bras",["bras"]],["Avant-bras",["avantbras"]],["Main",["main"]],["Bassin et hanche",["bassin"]],["Cuisse",["cuisse"]],["Jambe",["jambe"]],["Pied",["pied"]]],T_={r:"droit",l:"gauche","":""},P={couches:{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0},retire:new Set,passe:[],futur:[],toucheCache:!1,isole:null,sel:[],fantome:!1,region:0,vue:0,cote:"",force:null,jeu:null},ee,X,Fn,on=new Map,Kn=new Map,Xn=new Map,Li,Sf=()=>({c:{...P.couches},r:[...P.retire],iso:P.isole,reg:P.region,cote:P.cote,f:P.fantome});function Wt(){P.passe.push(Sf()),P.passe.length>60&&P.passe.shift(),P.futur=[],wf()}function wf(){let[n,e]=document.querySelectorAll("#histo button");n.disabled=!P.passe.length,e.disabled=!P.futur.length,J("#histo").classList.toggle("vu",!!(P.passe.length||P.futur.length))}function Ef(n){let[e,t]=n<0?[P.passe,P.futur]:[P.futur,P.passe],i=e.pop();i&&(t.push(Sf()),P.couches={...P.couches,...i.c},P.retire=new Set(i.r),P.isole=i.iso,P.region=i.reg,P.cote=i.cote,P.fantome=i.f,J("#regionT").textContent=Jt[P.region][0],wf(),Ft(jr()).then(je).catch(()=>{}),je(),Jn==="couches"&&Sn("panneau")&&xo(),P.sel.length&&(P.retire.has(P.sel[0])?Vt([]):bo()))}var jr=()=>Object.keys(P.couches).filter(n=>P.couches[n]),So=n=>n.s==="mus"?n.sup?"musS":"musP":n.s,A_=n=>n.startsWith("mus")?"mus":n;async function Ft(n){let e=[...new Set(n.map(A_))].filter(t=>!ee.paquets[t]);if(e.length)try{await Promise.all(e.map(t=>ee.charger(t)))}catch(t){throw At("Impossible de charger cette couche. V\xE9rifie la connexion puis r\xE9essaie."),t}}function je(){let n=new Set(P.sel),e=new Set(P.sel.flatMap(s=>Xn.get(s)||[])),t=Jt[P.region][1]?.reduce((s,r)=>s|1<<Li[r],0),i=P.isole&&new Set(P.isole);for(let s=0;s<X.length;s++){let r=X[s],a=P.couches[So(r)];if(r.s==="ins"&&(e.has(s)?a=2:P.jeu&&(a=0)),P.retire.has(s)||r.nul||r.sx&&r.sx!==ee.sexe){ee.etat[s]=0;continue}if(t&&!(r.r&t)&&!n.has(s)&&!e.has(s)&&(a=0),P.cote&&r.d&&r.d!==P.cote&&(a=0),i?a=i.has(s)||e.has(s)?2:r.s==="os"&&a?1:0:P.fantome&&P.sel.length&&a===2&&!n.has(s)&&!e.has(s)&&(a=1),P.force){let o=P.force(r,s,a);o!=null&&(a=o)}n.has(s)&&!P.retire.has(s)&&!P.jeu&&(a=i&&P.insMode?1:2),ee.etat[s]=a}ee.appliquer(),U_()}var Tf=[22,146,158,215];function Vt(n,{viser:e=!1,dir:t,montrer:i=!0}={}){P.sel=n,P.insMode=!1;let s=X[n[0]];ee.surligner(n.map(a=>[a,s?.s==="mus"?[16,142,156,215]:Tf]));let r=[...new Set(n.map(a=>X[a].s))];if(n.some(a=>Xn.has(a))&&r.push("ins"),n.length)for(let a of n)P.retire.delete(a);je(),gi(),i&&(n.length?bo():Bt("info")),Ft(r).then(()=>{je()}).catch(()=>{}),e&&n.length&&ee.viser(n,{dir:t,marge:1.5})}var Af=[],Cf={};function Rf(n){let e=X[P.sel[0]],t=e?.s==="mus"&&Kn.get(e.k+"|mus"),i=t&&Cf[t.t]?.[n]||[];return e?.d==="l"?i.map(s=>[s[0],s[1]].map(r=>[-r[0],r[1],r[2]]).concat(on.get(X[s[2]].k+"|"+X[s[2]].s+"|l")??s[2])):i}function gi(n){let e=n||[];if(!n){let t={};for(let s of P.sel)for(let r of Xn.get(s)||[]){let a=X[r].ty;(t[a]||=[]).push(r)}let i=ee.sexe==="f"?1:0;for(let s of["o","e"]){let r=s==="o"?"Origine":"Terminaison";if(t[s]){let a=t[s].sort((o,c)=>ee.rayon(c)-ee.rayon(o))[0];e.push([ee.centre(a),s,r])}else{let a=Rf(s);if(a.length&&e.push([a[a.length>>1][i],s,r]),P.insMode)for(let o of a)e.push([o[i],s+" pt3",""])}}}J("#etiq").innerHTML=e.map(t=>`<span class="${t[1]}">${ae(t[2])}</span>`).join(""),Af=e.map((t,i)=>[t[0],J("#etiq").children[i]]),ee.sale()}function C_(){for(let[n,e]of Af){let[t,i,s]=ee.ecran(n);e.style.opacity=s<1?1:0,e.style.transform=e.classList.contains("pt3")?`translate(${t-6}px,${i-6}px)`:`translate(${Math.max(4,Math.min(ee.L-96,t+8))}px,${i-26}px)`}}var mo={peu:186,mi:.46,plein:.86};function yt(n,e,t="mi"){let i=J("#"+n);i.innerHTML='<div class="poignee"></div>'+e,i.classList.add("ouvre");for(let s of["info","panneau","grand"])s!==n&&(yo()||Mo()||n==="grand"||s==="grand")&&J("#"+s).classList.remove("ouvre");n!=="grand"&&fs(),i.style.setProperty("--h",typeof mo[t]=="number"&&mo[t]>1?mo[t]+"px":(mo[t]??t)*100+"dvh"),R_(i,n),Ah(),Ni()}function Bt(n){J("#"+n).classList.remove("ouvre"),n==="grand"&&fs(),Ah(),Ni()}var Sn=n=>J("#"+n).classList.contains("ouvre");function Ni(){if(!ee)return;let n=document.body,e=Sn("grand"),t=Sn("panneau"),i=Sn("info");if(yo()){let o=e?J("#grand"):i?J("#info"):t?J("#panneau"):null,c=o?Math.min(o.offsetHeight,ee.H*.62):0;ee.marges({l:0,r:0,t:56,b:c?56+c:112}),n.classList.toggle("feuilleO",!!o),n.classList.toggle("feuilleH",!!o&&o.offsetHeight>innerHeight*.62),n.style.removeProperty("--g"),n.style.removeProperty("--d");return}let s=J("#onglets").getBoundingClientRect().right+12,r=e?Mo()?s:J("#grand").offsetWidth+s+12:t?J("#panneau").offsetWidth+s+12:s,a=i?J("#info").offsetWidth+24:12;n.classList.remove("feuilleO","feuilleH"),n.style.setProperty("--g",r+"px"),n.style.setProperty("--d",a+"px"),ee.marges({l:r,r:a+60,t:64,b:innerHeight<480?50:64})}Mf.addEventListener("change",()=>{let n=["grand","info","panneau"].filter(Sn);(yo()||Mo())&&n.slice(1).forEach(e=>J("#"+e).classList.remove("ouvre")),Ni()});addEventListener("resize",()=>{clearTimeout(Ni.t),Ni.t=setTimeout(()=>{Mo()&&Sn("info")&&J("#panneau").classList.remove("ouvre"),Ni()},120)});function R_(n,e){let t=n.querySelector(".poignee"),i,s,r;t.onpointerdown=a=>{t.setPointerCapture(a.pointerId),i=a.clientY,s=n.offsetHeight,r=0,n.classList.add("tire")},t.onpointermove=a=>{i!=null&&(r=i-a.clientY,n.style.setProperty("--h",Math.max(80,s+r)+"px"))},t.onpointerup=t.onpointercancel=()=>{n.classList.remove("tire");let a=n.offsetHeight,o=innerHeight;i=null,Math.abs(r)<5?n.style.setProperty("--h",a<o*.6?"86dvh":"46dvh"):a<130?e==="info"&&!P.jeu?Vt([]):P.jeu?n.style.setProperty("--h","186px"):Bt(e):n.style.setProperty("--h",a<o*.33?"186px":a<o*.66?"46dvh":"86dvh"),setTimeout(Ni,230)}}var Jn=null;function Ah(){document.querySelectorAll("#onglets button").forEach(n=>n.classList.toggle("on",(Sn("panneau")||Sn("grand"))&&n.dataset.v===Jn))}function At(n,e){let t=J("#note");if(t.textContent=n,e){let i=document.createElement("button");i.textContent=e[0],i.onclick=()=>{t.classList.remove("vu"),e[1]()},t.append(i)}t.classList.add("vu"),clearTimeout(At.t),At.t=setTimeout(()=>t.classList.remove("vu"),e?4200:2600)}var to=n=>n.s==="mus"?[["Origine",n.o,"o"],["Terminaison",n.i,"e"],["Innervation",n.n],["Action",n.a],["\xC0 savoir",n.c]]:n.s==="ner"?[["Racines",n.r],["Trajet",n.tj],["Territoire moteur",n.mo],["Territoire sensitif",n.se],["Clinique",n.c]]:[["Description",n.de],["Rep\xE8res palpables",n.rp],["Clinique",n.c]],Wl=n=>`<dl class="f">${n.filter(e=>e[1]).map(([e,t,i])=>`<div><dt class="${i||""}">${e}</dt><dd>${St(t)}</dd></div>`).join("")}</dl>`,P_=n=>Th.find(e=>e[0]===So(n))[1],Pf=n=>n.d?` (${T_[n.d]})`:"";function If(n){let e=Kn.get(X[n].k+"|"+X[n].s);if(!e)return[n];let t=e.k.map(i=>on.get(i+"|"+e.s+"|"+X[n].d)).filter(i=>i!=null);return t.length?t:[n]}var I_=n=>n.match(/\(?([CTL]\d+)\)?$/)?.[1];function Xr(n){let e=X[n],t=e?.s==="mus"&&Kn.get(e.k+"|mus"),i=o=>(o||[]).map(c=>on.get(c+"|os|"+e.d)??on.get(c+"|os|")).filter(c=>c!=null),s=P.sel.length<2&&t?.vp?.[e.k],r=o=>Rf(o).map(c=>c[2]).filter(c=>X[c].s==="os"),a=(o,c)=>[...new Set([...o,...r(c)])];return t?{o:a(i(s?s[0]:t.vo),"o"),e:a(i(s?s[1]:t.ve),"e")}:{o:[],e:[]}}function Lf(){let n=new Map(P.sel.map(e=>[e,Tf]));if(P.insMode&&P.sel.length){let e=Xr(P.sel[0]);for(let t of e.o)n.set(t,[208,60,40,205]);for(let t of e.e)n.set(t,n.has(t)?[132,60,168,205]:[36,96,205,205])}ee.surligner([...n])}var hr=(n,e,t,i,s)=>`<button class="tuile${i?" on":""}" data-a="${n}"${i==null?"":` aria-pressed="${!!i}"`}${s?` aria-label="${s}"`:""}>${Se(e)}<span>${t}</span></button>`;function bo(n){let e=P.sel[0],t=X[e],i=Kn.get(t.k+"|"+t.s),s=i?If(e):[e],r=P.sel.length>1,a=r?i.t:t.f,o="";i&&(o+=(!r&&s.length>1?`<p class="gd">Fait partie de l\u2019ensemble : ${ae(i.t)}.</p>`:"")+Wl(to(i)));let c=[...new Set(P.sel.flatMap(u=>Xn.get(u)||[]))];if(t.s==="mus"){let u={};for(let g of c){let v=X[g].ty+X[g].b;u[v]||=g}let h=Object.values(u).sort((g,v)=>(X[g].ty==="e")-(X[v].ty==="e"));h.length&&(o+=`<h3>Insertions sur le mod\xE8le</h3><div class="liens">${h.map(g=>`<button class="lien" data-ins="${g}"><i class="pt ${X[g].ty}"></i>${ae(X[X[g].b].f)}</button>`).join("")}</div>`);let d=Xr(e),p=(g,v)=>g.map(m=>`<button class="lien niv" data-niv="${m}"><i class="pt ${v}"></i>${I_(X[m].k)||ae(X[m].f)}</button>`).join("");d.o.length+d.e.length&&(o+=`<h3>Niveaux sur le mod\xE8le</h3>${d.o.length?`<p class="gd">Origine</p><div class="liens">${p(d.o,"o")}</div>`:""}${d.e.length?`<p class="gd">Terminaison</p><div class="liens">${p(d.e,"e")}</div>`:""}`),t.nv!=null&&(o+=`<h3>Nerf sur le mod\xE8le</h3><div class="liens"><button class="lien" data-va="${t.nv}">${ae(X[t.nv].f)}</button></div>`)}if(t.s==="os"){let u={};X.forEach((d,p)=>{if(d.s==="ins"&&d.b===e&&!d.nul)for(let g of d.mu)u[d.ty+X[g].f]||=[d.ty,g]});let h=Object.values(u).sort((d,p)=>d[0]===p[0]?X[d[1]].f.localeCompare(X[p[1]].f,"fr"):d[0]==="o"?-1:1);h.length&&(o+=`<h3>Muscles qui s\u2019y attachent (${h.length})</h3><p class="gd">Rouge : origine. Bleu : terminaison.</p><div class="liens">${h.map(([d,p])=>`<button class="lien" data-va="${p}"><i class="pt ${d}"></i>${ae(X[p].f)}</button>`).join("")}</div>`)}if(t.s==="ner"){let u=X.flatMap((h,d)=>h.nv===e?[d]:[]);u.length&&(o+=`<h3>Muscles innerv\xE9s sur le mod\xE8le</h3><div class="liens">${u.map(h=>`<button class="lien" data-va="${h}">${ae(X[h].f)}</button>`).join("")}</div>`)}o||(o=`<dl class="f"><div><dt>Syst\xE8me</dt><dd>${ae(P_(t))}</dd></div>${t.g&&t.g!==t.f?`<div><dt>Groupe</dt><dd>${ae(t.g)}</dd></div>`:""}</dl><p class="gd">Pas encore de fiche d\xE9taill\xE9e pour cette structure.</p>`);let l=!!P.isole;yt("info",`<div class="tete"><div><h2>${ae(a)}${t.d?`<span class="gd" style="font-weight:400;font-size:15px">${Pf(t)}</span>`:""}</h2><p class="la">${ae(r?t.l.replace(/^Caput \w+ |^Pars \w+ /,""):t.l)}</p></div><button class="rond" data-a="ferme" aria-label="Fermer la fiche">${Se("x")}</button></div>
   <div class="tuiles">${hr("retire","oeilx","Cacher")}${hr("isole","isoler",l?"Revenir":"Isoler",l)}${hr("autour","fantome","Estomper",P.fantome,"Rendre le reste transparent")}${c.length||Xr(e).o.length+Xr(e).e.length?hr("insertions","insert","Insertions",P.insMode):hr("zoom","zoom","Zoomer")}${["mus","os","lig","ner","art","vei","vis"].includes(t.s)?hr("planche","planche","Planche"):""}</div><div class="corps">${o}<div class="bas">${s.length>1&&!r?`<button class="btn" data-a="entier">Voir ${t.s==="mus"?"le muscle entier":"l\u2019ensemble"}</button>`:""}<button class="btn" data-a="zoom">${Se("zoom")}Zoomer</button><button class="btn" data-a="signale">${Se("bulle")}Signaler une erreur</button></div></div>`,n||(yo()?.46:"mi"))}J("#info").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=P.sel[0];if(e.dataset.va){let i=+e.dataset.va;return Wt(),P.isole=null,Df(i),Vt([i],{viser:!0})}if(e.dataset.niv)return wh(),ee.viser([+e.dataset.niv],{marge:3.4});if(e.dataset.ins){let i=X[e.dataset.ins];return wh(),ee.viser([+e.dataset.ins],{marge:3.2,min:.03,dir:L_(i)})}switch(e.dataset.a){case"ferme":return P.isole=null,Vt([]);case"autour":return Wt(),P.fantome=!P.fantome,je(),bo();case"zoom":return ee.viser(P.sel,{marge:1.25});case"isole":return Wt(),P.insMode=!1,Lf(),P.isole=P.isole?null:[...P.sel],je(),bo(),ee.viser(P.sel,{marge:1.4});case"retire":return Ch(P.sel);case"entier":return Vt(If(t),{viser:!0});case"insertions":return Wt(),wh(),ee.viser(P.sel,{marge:1.25});case"planche":return Jn="planches",yh(t);case"signale":return Jr("retours")}});var L_=n=>{let e=X[n.b],t=ee.monde(ee.centre(n.i)),i=ee.monde(ee.centre(e.i)),s=t.sub(i);return s.y*=.15,s.z+=Math.sign(s.z||1)*.01,s.lengthSq()>1e-6?s.toArray():void 0};function wh(){let n=Xr(P.sel[0]);P.isole=[...new Set([...P.sel.flatMap(t=>Xn.get(t)||[]).map(t=>X[t].b),...n.o,...n.e])],P.insMode=!0,Lf(),Ft(["ins"]).then(je).catch(()=>{}),je(),gi();let e=J("#info [data-a=isole]");e&&(e.querySelector("span").textContent="Revenir",e.classList.add("on")),J("#info [data-a=insertions]")?.classList.add("on")}function Df(n){let e=So(X[n]);P.couches[e]!==2&&!["ins"].includes(e)&&(P.couches[e]=2);let t=Jt[P.region][1]?.reduce((i,s)=>i|1<<Li[s],0);t&&!(X[n].r&t)&&Zr(0,!1)}function Ch(n){n=[...n],P.sel=[],ee.surligner([]),Wt(),n.forEach(e=>P.retire.add(e)),je(),gi(),Bt("info"),At(n.length>1?`${n.length} parties cach\xE9es`:`${X[n[0]].f} : cach\xE9`,["Annuler",()=>Ef(-1)])}function Jr(n){if(Jn===n&&Sn("panneau")&&!P.jeu)return Bt("panneau");if(P.jeu&&n!=="reviser"&&ss(),(n==="planches"||n==="outils")&&Jn===n&&Sn("grand"))return Jn=null,Bt("grand");Jn=n,n==="planches"&&os(),n==="outils"&&po(),n==="couches"&&xo(),n==="reviser"&&Ks(),n==="retours"&&$l(),Ah()}var ur=[["Peau",["peau"]],["Fascias",["fas"]],["Muscles superficiels",["musS"]],["Muscles profonds",["musP"]],["Ligaments",["lig"]],["Squelette",["os"]]];function D_(){for(let n=0;n<ur.length;n++)if(P.couches[ur[n][1][0]]===2)return n;return ur.length-1}function xo(){let n=D_(),e=[...P.retire];yt("panneau",`<div class="tete"><div><h2>Couches</h2></div><button class="btn" data-tout>Tout r\xE9afficher</button><button class="rond" data-a="ferme" aria-label="Fermer les couches">${Se("x")}</button></div><div class="corps">
   <div class="peau"><label for="diss">Dissection : <b id="dissT">${ur[n][0]}</b></label><input id="diss" type="range" min="0" max="5" step="1" value="${n}"><div class="ech"><span>Surface</span><span>Squelette</span></div></div>
   ${e.length?`<h3>Parties cach\xE9es (${e.length})</h3><div class="liens" style="padding-bottom:14px">${e.slice(-24).reverse().map(i=>`<button class="lien" data-rendre="${i}">${Se("oeil")}${ae(X[i].f)}${X[i].d?Pf(X[i]):""}</button>`).join("")}</div>`:""}
   ${Th.map(([i,s,r])=>`<div class="couche" data-l="${i}"><label class="inter"><input type="checkbox" data-c="${i}" ${P.couches[i]?"checked":""}><i style="--c:${r}"></i><span>${s}</span></label><button class="btn ${P.couches[i]===1?"on":""}" data-transp="${i}" aria-pressed="${P.couches[i]===1}" aria-label="Transparent : ${s}" title="Transparent" ${P.couches[i]?"":"hidden"}>${Se("fantome")}</button><button class="btn" data-seul="${i}" aria-label="Afficher seulement : ${s}">Seul</button></div>`).join("")}
   <h3>C\xF4t\xE9 affich\xE9</h3><div class="seg">${[["","Les deux"],["r","Droit"],["l","Gauche"]].map(([i,s])=>`<button data-cote="${i}" class="${P.cote===i?"on":""}">${s}</button>`).join("")}</div></div>`),J("#diss").onchange=()=>{};let t=!1;J("#diss").oninput=i=>{t||(Wt(),t=!0);let s=+i.target.value;J("#dissT").textContent=ur[s][0],ur.forEach(([,r],a)=>r.forEach(o=>P.couches[o]=a>=s?2:0)),s<=1&&(P.couches.fas=s<=1?2:0),P.isole=null,Yr()}}function Yr(){document.querySelectorAll("[data-l]").forEach(n=>{let e=P.couches[n.dataset.l];n.querySelector("input").checked=!!e;let t=n.querySelector("[data-transp]");t.hidden=!e,t.classList.toggle("on",e===1),t.setAttribute("aria-pressed",e===1)}),je(),Ft(jr()).then(je).catch(()=>{})}document.querySelectorAll("#onglets button").forEach(n=>n.onclick=()=>Jr(n.dataset.v));J("#panneau").addEventListener("change",n=>{let e=n.target.dataset.c;e&&(Wt(),P.couches[e]=n.target.checked?2:0,P.isole=null,Yr())});J("#panneau").addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=e.dataset;if(t.a==="ferme")return Bt("panneau");if(t.transp)return Wt(),P.couches[t.transp]=P.couches[t.transp]===1?2:1,Yr();if(t.seul){Wt();for(let i in P.couches)P.couches[i]=i===t.seul?2:0;return P.isole=null,Yr()}if(t.rendre)return Wt(),P.retire.delete(+t.rendre),je(),xo();if("tout"in t)return Wt(),P.retire.clear(),P.isole=null,P.fantome=!1,Object.assign(P.couches,{peau:0,fas:0,musS:2,musP:2,lig:2,os:2,ins:0,ner:0,art:0,vei:0,coe:0,vis:0,enc:2,lym:0}),je(),xo();if(t.cote!=null)return Wt(),P.cote=t.cote,document.querySelectorAll("[data-cote]").forEach(i=>i.classList.toggle("on",i===e)),je()});function U_(){let n=J("#rapide");n.children.length||(n.innerHTML=Sh.map(([e,,t],i)=>`<button data-q="${i}" style="--c:${t}"><i></i>${e}</button>`).join(""),n.onclick=e=>{let t=e.target.closest("button");if(!t)return;Wt();let[,i,,s]=Sh[t.dataset.q],r=t.classList.contains("on");if(s){let a=!P.couches.musS&&P.couches.musP;P.couches.musP=2,P.couches.musS=a?2:0}else for(let a of i)P.couches[a]=r?0:2;P.isole=null,je(),Ft(jr()).then(je).catch(()=>{}),Jn==="couches"&&Sn("panneau")&&Yr()}),Sh.forEach(([,e,,t],i)=>{let s=n.children[i],r=t?!!P.couches.musP&&!P.couches.musS:e.some(a=>P.couches[a]);s.classList.toggle("on",r),s.setAttribute("aria-pressed",r)})}function Zr(n,e=!0,t){if(P.region=n,P.isole=null,J("#regionT").textContent=Jt[n][0],je(),!e)return;if(!n)return Kr(P.vue);let i=1<<Li[Jt[n][1][0]],s=X.flatMap((r,a)=>r.s==="os"&&r.r===i&&(!r.d||r.d===(P.cote||"r")||["tete","cou","tronc","bassin"].includes(Jt[n][1][0]))?[a]:[]);ee.viser(s.length?s:X.flatMap((r,a)=>r.s==="os"&&r.r&i&&r.d!=="l"?[a]:[]),{marge:.82,dir:t||Rh[P.vue][1]})}var Rh=[["Face",[0,0,1]],["Dos",[0,0,-1]],["C\xF4t\xE9 droit",[-1,0,.02]],["C\xF4t\xE9 gauche",[1,0,.02]],["Dessus",[0,1,.02]],["Dessous",[0,-1,.02]]];function Kr(n){P.vue=n;let e=Rh[n][1];if(P.sel.length)return ee.viser(P.sel,{dir:e,marge:1.6});if(P.region)return Zr(P.region);ee.aller(ee.monde([0,0,.865]),.92,e,.45)}function Ph(n,e){let t=J("#menu");t.innerHTML=e.map((r,a)=>r?`<button role="menuitem" data-i="${a}" class="${r[2]?"on":""}">${ae(r[0])}${r[2]?Se("ok"):""}</button>`:"<hr>").join(""),t.hidden=!1;let i=n.getBoundingClientRect(),s=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-s-8,i.left<innerWidth/2?i.left:i.right-s))+"px",t.style.top=Math.min(i.bottom+6,innerHeight-t.offsetHeight-8)+"px",t.onclick=r=>{let a=r.target.closest("button");a&&(t.hidden=!0,e[a.dataset.i][1]())},setTimeout(()=>addEventListener("pointerdown",function r(a){t.contains(a.target)||(t.hidden=!0),removeEventListener("pointerdown",r,!0)},!0))}J("#region").onclick=n=>Ph(n.currentTarget,[...Jt.map((e,t)=>[e[0],()=>{Wt(),Zr(t)},t===P.region])]);var vo=null;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),vo=n});var go=matchMedia("(pointer:fine)").matches,Uf=n=>{let e=J("#aide");return e.innerHTML=n,e.open||e.showModal(),e.onclick=t=>{(t.target===e||t.target.closest("[data-f]"))&&e.close()},e};function Nf(n){let e=[["tourner",go?"Glisser":"Un doigt","Tourner autour du corps"],["zoom",go?"Molette":"Deux doigts",go?"Zoomer. Clic droit pour d\xE9placer":"Zoomer et d\xE9placer"],["doigt",go?"Cliquer":"Toucher","Ouvrir la fiche de cette partie"],["couches","Couches","De la peau au squelette, afficher ou cacher"],["fiches","R\xE9viser","Fiches, quiz et questions sur le mod\xE8le"]],t=Uf(`<div class="logo">${J("#marque").innerHTML}</div><h2 id="aideT">${n?"Bienvenue dans Kin\xE9Atlas 3D":"Comment \xE7a marche"}</h2><ul>${e.map(([i,s,r])=>`<li>${Se(i)}<div><b>${s}</b><span>${r}</span></div></li>`).join("")}</ul><div class="pied"><button class="btn" data-f data-rev>R\xE9viser</button><button class="btn pr" data-f autofocus>Explorer le mod\xE8le</button></div>`);t.querySelector("[data-rev]").onclick=()=>{Jn==="reviser"&&Sn("panneau")||Jr("reviser")}}var N_="Mod\xE8les : Z-Anatomy (CC BY-SA 4.0), d\u2019apr\xE8s BodyParts3D, \xA9 The Database Center for Life Science. Peau : BodyParts3D. Corps f\xE9minin : peau et visage Human Base Meshes de Blender Studio (CC0, issus de scans), mains de BodyParts3D adapt\xE9es ; bassin, os des jambes, ut\xE9rus, ovaires, trompes et glandes mammaires du Visible Human (HuBMAP, CC BY 4.0) ; muscles, vaisseaux et nerfs adapt\xE9s de l\u2019homme ; vagin sch\xE9matique. Maillages all\xE9g\xE9s et modifi\xE9s pour Kin\xE9Atlas. Fiches \xE0 v\xE9rifier avec tes cours.",F_=()=>Uf(`<div class="logo">${J("#marque").innerHTML}</div><h2 id="aideT">Kin\xE9Atlas 3D</h2><p>Atlas d\u2019anatomie et r\xE9visions pour \xE9tudiants en kin\xE9sith\xE9rapie. Les fiches sont \xE0 v\xE9rifier avec tes cours.</p><p class="credit">${N_}</p><div class="pied"><button class="btn pr" data-f autofocus>Fermer</button></div>`);J("#marque").onclick=n=>{let e=document.documentElement.dataset.theme==="sombre";Ph(n.currentTarget,[["Comment \xE7a marche",()=>Nf()],["Donner un retour",()=>Jr("retours")],[e?"Passer en fond clair":"Passer en fond sombre",()=>Ff(e?"clair":"sombre")],...vo?[["Installer l\u2019appli",()=>{vo.prompt(),vo=null}]]:[],["\xC0 propos et cr\xE9dits",F_]])};function Ff(n){document.documentElement.dataset.theme=n,Et.ecrire("theme",n),ee?.sale()}J("#outils").onclick=n=>{let e=n.target.closest("button");if(e)switch(e.dataset.o){case"vue":return Ph(e,Rh.map((t,i)=>[t[0],()=>Kr(i),i===P.vue]));case"cacher":return P.toucheCache=!P.toucheCache,e.setAttribute("aria-pressed",P.toucheCache),At(P.toucheCache?"Touche chaque partie \xE0 cacher. Retouche l\u2019\u0153il pour arr\xEAter.":"Le toucher s\xE9lectionne \xE0 nouveau");case"coupe":return P.jeu&&ss(),Jn="planches",$r();case"raz":return Wt(),P.retire.clear(),P.isole=null,P.fantome=!1,P.toucheCache=!1,J("[data-o=cacher]").setAttribute("aria-pressed",!1),P.jeu||(Vt([]),P.region=0,J("#regionT").textContent=Jt[0][0]),fs(),Bt("grand"),Kr(0),je()}};J("#histo").onclick=n=>{let e=n.target.closest("button");e&&Ef(+e.dataset.h)};J("#corps").onclick=async n=>{let e=n.target.closest("button");if(!e||e.dataset.x===ee.sexe)return;let t=i=>document.querySelectorAll("#corps button").forEach(s=>{s.classList.toggle("on",s.dataset.x===i),s.setAttribute("aria-pressed",s.dataset.x===i)});t(e.dataset.x);try{await ee.changerCorps(e.dataset.x),Et.ecrire("corps",e.dataset.x)}catch{return t(ee.sexe),At("Impossible de charger ce corps. V\xE9rifie la connexion puis r\xE9essaie.")}P.sel.some(i=>X[i].sx&&X[i].sx!==ee.sexe)&&Vt([]),je(),_h(),P.sel.length?ee.viser(P.sel,{marge:1.5}):P.jeu||(P.region?Zr(P.region):Kr(P.vue))};var Eh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’\-()]/g," "),O_=[["ulnaire","cubital"],["ulna","cubitus"],["fibula","perone"],["fibulaire","peronier sciatique poplite externe"],["scapula","omoplate"],["patella","rotule"],["axillaire","circonflexe"],["supra epineux","sus epineux"],["infra epineux","sous epineux"],["subscapulaire","sous scapulaire"],["brachioradial","long supinateur"],["supinateur","court supinateur"],["tibial anterieur","jambier anterieur"],["tibial posterieur","jambier posterieur"],["nerf tibial","sciatique poplite interne"],["gastrocnemien","jumeau jumeaux mollet triceps sural"],["soleaire","triceps sural mollet"],["piriforme","pyramidal du bassin"],["gracile","droit interne"],["sartorius","couturier"],["sterno cleido","scom sternocleidomastoidien"],["quadriceps","droit anterieur vaste crural"],["talus","astragale"],["naviculaire","scaphoide tarsien"],["fessier","gluteal"],["dentele anterieur","grand dentele"],["carpe","palmaire radial cubital"],["elevateur de la scapula","angulaire de l omoplate"],["ischio","ischiojambier"],["biceps femoral","ischio jambier"],["semi tendineux","demi tendineux ischio jambier"],["semi membraneux","demi membraneux ischio jambier"],["calcaneen","achille"],["calcaneus","calcaneum"],["glutealis","fessier"],["coxal","iliaque bassin"],["tenseur du fascia","tfl"],["croise","lca lcp"]],yf;function k_(n){yf||=(()=>{let i=new Map;return X.forEach((s,r)=>{if(s.s==="ins"||s.d==="l"||s.s==="peau"&&s.sx==="f"&&!/areola/.test(s.k))return;let a=Kn.get(s.k+"|"+s.s),o=Eh(`${s.f} ${s.l} ${a?a.t:""}`).replace(/\s+/g," ");for(let[c,l]of O_)o.includes(c)&&(o+=" "+l);i.set(r,o)}),i})();let e=Eh(n).split(/\s+/).filter(Boolean);if(!e.length)return[];let t=[];for(let[i,s]of yf){if(!e.every(a=>s.includes(a)))continue;let r=Eh(X[i].f);t.push([(r.startsWith(e[0])?0:(" "+r).includes(" "+e[0])?1:3)+({mus:0,os:.1,ner:.3}[X[i].s]??.8)+r.length/200,i])}return t.sort((i,s)=>i[0]-s[0]).slice(0,40).map(i=>i[1])}var Of=()=>{J("#recherche").hidden=!1,J("#q").value="",kf(),J("#q").focus()},wo=()=>J("#recherche").hidden=!0;J("#cherche").onclick=Of;J("#rFerme").onclick=wo;J("#recherche").onclick=n=>{n.target.id==="recherche"&&wo()};function kf(){let n=J("#q").value,e=k_(n);J("#res").innerHTML=n.trim()&&!e.length?`<p class="gd" style="padding:12px 8px">Aucune structure ne correspond \xE0 \xAB ${ae(n)} \xBB. Essaie le nom latin ou un seul mot.</p>`:e.map(t=>{let i=X[t],s=Th.find(r=>r[0]===So(i));return`<button data-i="${t}"><i class="pt" style="background:${s[2]}"></i><div>${ae(i.f)}<div class="la">${ae(i.l)}</div></div><small>${s[1].split(",")[0]}</small></button>`}).join("")}J("#q").oninput=kf;J("#q").onkeydown=n=>{n.key==="Escape"&&wo(),n.key==="Enter"&&J("#res button")?.click()};J("#res").onclick=n=>{let e=n.target.closest("button");if(!e)return;wo(),P.jeu&&ss();let t=+e.dataset.i;Wt(),P.isole=null,X[t].sx&&X[t].sx!==ee.sexe&&J(`#corps [data-x=${X[t].sx}]`).click(),Df(t),P.fantome=X[t].s!=="peau",Vt([t],{viser:!0})};addEventListener("keydown",n=>{n.target.matches("input,textarea")||(n.key==="/"&&(n.preventDefault(),Of()),n.key==="Escape"&&(P.jeu?ss():(P.isole=null,Vt([]))),(n.key==="Delete"||n.key==="Backspace")&&P.sel.length&&!P.jeu&&Ch(P.sel))});Ff(Et.lire("theme",matchMedia("(prefers-color-scheme: dark)").matches?"sombre":"clair"));(async()=>{let n=(e,t)=>{J("#chargeT").textContent=e,J("#chargeB").style.width=t+"%"};try{let[e,t,i]=await Promise.all([mn("structures.json"),mn("fiches.json"),mn("reperes.json").catch(()=>({}))]);Cf=i,n("Chargement du squelette\u2026",25),X=e.S,Fn=t,Li=Object.fromEntries(e.regions.map((s,r)=>[s,r])),X.forEach((s,r)=>{if(on.set(s.k+"|"+s.s+"|"+s.d,r),s.s==="ins")for(let a of s.mu)Xn.has(a)||Xn.set(a,[]),Xn.get(a).push(r)}),Fn.forEach(s=>s.k.forEach(r=>Kn.set(r+"|"+s.s,s))),ee=new eo(J("#c"),e),ee.enImage.push(C_);for(let s of["selectstart","contextmenu","dragstart"])J("#scene").addEventListener(s,r=>r.preventDefault());window.__KA={M:ee,E:P,S:X,R:Gl,P:Mh,acte:Wt,selectionner:Vt,rendre:je,assurer:Ft,montrer:Jr,choisirRegion:Zr,vue:Kr},je(),Ni(),ee.aller(ee.monde([0,0,.865]),.92,[0,0,1],.45),await ee.charger("os"),n("Chargement des muscles\u2026",60),await Promise.all(["mus","lig","enc"].map(s=>ee.charger(s))),je(),J("#charge").remove(),J("#charge")?.remove(),Et.lire("vu",0)||(Et.ecrire("vu",1),Nf(!0)),Od(),Et.lire("corps","h")==="f"&&J("#corps [data-x=f]").click();for(let s of["peau","ins","ner","art","vei","fas","vis","coe","lym"])await ee.charger(s).catch(()=>{})}catch(e){console.error(e),n("Le mod\xE8le n\u2019a pas pu se charger. V\xE9rifie la connexion, puis recharge la page.",0)}})();var dr=null,_o=J("#c");_o.addEventListener("pointerdown",n=>{dr=dr?{n:9}:{x:n.clientX,y:n.clientY,t:performance.now(),n:1}});_o.addEventListener("pointerup",n=>{let e=dr;if(dr=null,!e||e.n>1||!ee||Math.hypot(n.clientX-e.x,n.clientY-e.y)>7||performance.now()-e.t>600)return;let t=_o.getBoundingClientRect(),i=ee.pointer(n.clientX-t.left,n.clientY-t.top);if(P.jeu)return Or(i);if(P.toucheCache){i>=0&&Ch([i]);return}if(i<0){P.sel.length&&(P.isole=null,Vt([]));return}if(X[i].s==="ins")return Vt(X[i].mu.length?X[i].mu:[X[i].b]);Vt([i])});_o.addEventListener("pointercancel",()=>dr=null);addEventListener("pointerdown",n=>{n.isPrimary&&(dr=null)},!0);for(let n of["gesturestart","gesturechange"])document.addEventListener(n,e=>e.preventDefault(),{passive:!1});if("serviceWorker"in navigator&&window.__KA_PWA){let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(e=>e.update()).catch(()=>{}),navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&location.reload()})}export{Th as COUCHES,P as E,Fn as FI,ee as M,Jt as REGIONS,X as S,Wt as acte,jr as actives,Nf as aide,Ft as assurer,to as champs,Zr as choisirRegion,Wl as dl,gi as etiqueter,Bt as fermer,Kn as ficheDe,If as freres,Xn as insDe,Ni as marges,Jr as montrer,Xr as niveaux,At as noter,yt as ouvrir,on as parCle,Li as regBit,je as rendre,Ch as retirer,Vt as selectionner};
