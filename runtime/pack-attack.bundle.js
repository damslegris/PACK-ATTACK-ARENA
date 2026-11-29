"use strict";(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ph="170";var Np=0,Fu=1,Up=2;var af=1,mh=2,ri=3,qn=0,Bt=1,Nt=2,Di=0,Os=1,Hs=2,zu=3,Hu=4,Op=5,ts=100,Bp=101,Fp=102,zp=103,Hp=104,kp=200,Gp=201,Vp=202,Wp=203,$c=204,Jc=205,Xp=206,Yp=207,qp=208,Kp=209,Zp=210,$p=211,Jp=212,jp=213,Qp=214,jc=0,Qc=1,el=2,ks=3,tl=4,nl=5,il=6,sl=7,gh=0,em=1,tm=2,Ni=0,nm=1,im=2,sm=3,rm=4,om=5,am=6,xh=7,ku="attached",cm="detached",cf=300,Gs=301,Vs=302,rl=303,ol=304,Da=306,Yt=1e3,Sn=1001,Ur=1002,Gt=1003,yh=1004;var Ds=1005;var Kt=1006,Cr=1007;var Yn=1008;var li=1009,lf=1010,hf=1011,Or=1012,vh=1013,hi=1014,zn=1015,Wi=1016,_h=1017,bh=1018,Ws=1020,uf=35902,df=1021,ff=1022,Tn=1023,pf=1024,mf=1025,Bs=1026,Xs=1027,Eh=1028,Mh=1029,gf=1030,Sh=1031;var Th=1033,Yo=33776,qo=33777,Ko=33778,Zo=33779,al=35840,cl=35841,ll=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37808,ml=37809,gl=37810,xl=37811,yl=37812,vl=37813,_l=37814,bl=37815,El=37816,Ml=37817,Sl=37818,Tl=37819,wl=37820,Al=37821,$o=36492,Rl=36494,Cl=36495,xf=36283,Pl=36284,Il=36285,Ll=36286;var Ys=2300,qs=2301,mc=2302,Gu=2400,Vu=2401,Wu=2402,lm=2500;var yf=0,Na=1,Jr=2,hm=3200,um=3201;var wh=0,dm=1,Mn="",qe="srgb",en="srgb-linear",Ua="linear",yt="srgb";var ys=7680;var Xu=519,fm=512,pm=513,mm=514,vf=515,gm=516,xm=517,ym=518,vm=519,Dl=35044,jr=35048;var Yu="300 es",ai=2e3,Jo=2001,Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,Pr=Math.PI/180,Ks=180/Math.PI;function wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Ht(s,e,t){return Math.max(e,Math.min(t,s))}function Ah(s,e){return(s%e+e)%e}function _m(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function bm(s,e,t){return s!==e?(t-s)/(e-s):0}function Ir(s,e,t){return(1-t)*s+t*e}function Em(s,e,t,n){return Ir(s,e,1-Math.exp(-t*n))}function Mm(s,e=1){return e-Math.abs(Ah(s,e*2)-e)}function Sm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Tm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Am(s,e){return s+Math.random()*(e-s)}function Rm(s){return s*(.5-Math.random())}function Cm(s){s!==void 0&&(qu=s);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(s){return s*Pr}function Im(s){return s*Ks}function Lm(s){return(s&s-1)===0&&s!==0}function Dm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Um(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Pe={DEG2RAD:Pr,RAD2DEG:Ks,generateUUID:wn,clamp:Ht,euclideanModulo:Ah,mapLinear:_m,inverseLerp:bm,lerp:Ir,damp:Em,pingpong:Mm,smoothstep:Sm,smootherstep:Tm,randInt:wm,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:Pm,radToDeg:Im,isPowerOfTwo:Lm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Um,normalize:mt,denormalize:Fn},j=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],E=i[1],v=i[4],_=i[7],D=i[2],T=i[5],A=i[8];return r[0]=o*x+a*E+c*D,r[3]=o*g+a*v+c*T,r[6]=o*p+a*_+c*A,r[1]=l*x+h*E+u*D,r[4]=l*g+h*v+u*T,r[7]=l*p+h*_+u*A,r[2]=d*x+f*E+m*D,r[5]=d*g+f*v+m*T,r[8]=d*p+f*_+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gc.makeScale(e,t)),this}rotate(e){return this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gc=new je;function _f(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Om(){let s=Br("canvas");return s.style.display="block",s}var Ku={};function Ar(s){s in Ku||(Ku[s]=!0,console.warn(s))}function Bm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?Ua:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zu=[.64,.33,.3,.6,.15,.06],$u=[.2126,.7152,.0722],Ju=[.3127,.329],ju=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[en]:{primaries:Zu,whitePoint:Ju,transfer:Ua,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:$u,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:Zu,whitePoint:Ju,transfer:yt,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:$u,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});var vs,Nl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vs===void 0&&(vs=Br("canvas")),vs.width=e.width,vs.height=e.height;let n=vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xc(i[o].image)):r.push(xc(i[o]))}else r=xc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function xc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var km=0,qt=class s extends Oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Sn,i=Sn,r=Kt,o=Yn,a=Tn,c=li,l=s.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=wn(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yt:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yt:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=cf;qt.DEFAULT_ANISOTROPY=1;var rt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,D=(p+1)/2,T=(h+d)/4,A=(u+x)/4,S=(m+g)/4;return v>_&&v>D?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=A/n):_>D?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=S/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=A/r,i=S/r),this.set(n,i,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends Oi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qo=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let D=Math.sqrt(v),T=Math.atan2(D,p*E);g=Math.sin(g*T)/D,a=Math.sin(a*T)/D}let _=a*E;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new L,ed=new vt,un=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),xo.subVectors(this.max,vr),_s.subVectors(e.a,vr),bs.subVectors(e.b,vr),Es.subVectors(e.c,vr),wi.subVectors(bs,_s),Ai.subVectors(Es,bs),Ki.subVectors(_s,Es);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Ki.z,Ki.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Ki.z,0,-Ki.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Ki.y,Ki.x,0];return!vc(t,_s,bs,Es,xo)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,_s,bs,Es,xo))?!1:(yo.crossVectors(wi,Ai),t=[yo.x,yo.y,yo.z],vc(t,_s,bs,Es,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new L,new L,new L,new L,new L,new L,new L,new L],Un=new L,go=new un,_s=new L,bs=new L,Es=new L,wi=new L,Ai=new L,Ki=new L,vr=new L,xo=new L,yo=new L,Zi=new L;function vc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zi.fromArray(s,r);let a=i.x*Math.abs(Zi.x)+i.y*Math.abs(Zi.y)+i.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Gm=new un,_r=new L,_c=new L,an=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(_c)),this.expandByPoint(_r.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new L,bc=new L,vo=new L,Ri=new L,Ec=new L,_o=new L,Mc=new L,Zs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bc.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vo),a=Ri.dot(this.direction),c=-Ri.dot(vo),l=Ri.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bc).addScaledVector(vo,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,r){Ec.subVectors(t,e),_o.subVectors(n,e),Mc.crossVectors(Ec,_o);let o=this.direction.dot(Mc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);let c=a*this.direction.dot(_o.crossVectors(Ri,_o));if(c<0)return null;let l=a*this.direction.dot(Ec.cross(Ri));if(l<0||c+l>o)return null;let h=-a*Ri.dot(Mc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Wm)}lookAt(e,t,n){let i=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ci.crossVectors(n,mn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ci.crossVectors(n,mn)),Ci.normalize(),bo.crossVectors(mn,Ci),i[0]=Ci.x,i[4]=bo.x,i[8]=mn.x,i[1]=Ci.y,i[5]=bo.y,i[9]=mn.y,i[2]=Ci.z,i[6]=bo.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],E=n[3],v=n[7],_=n[11],D=n[15],T=i[0],A=i[4],S=i[8],y=i[12],b=i[1],M=i[5],P=i[9],C=i[13],R=i[2],B=i[6],N=i[10],z=i[14],U=i[3],H=i[7],W=i[11],X=i[15];return r[0]=o*T+a*b+c*R+l*U,r[4]=o*A+a*M+c*B+l*H,r[8]=o*S+a*P+c*N+l*W,r[12]=o*y+a*C+c*z+l*X,r[1]=h*T+u*b+d*R+f*U,r[5]=h*A+u*M+d*B+f*H,r[9]=h*S+u*P+d*N+f*W,r[13]=h*y+u*C+d*z+f*X,r[2]=m*T+x*b+g*R+p*U,r[6]=m*A+x*M+g*B+p*H,r[10]=m*S+x*P+g*N+p*W,r[14]=m*y+x*C+g*z+p*X,r[3]=E*T+v*b+_*R+D*U,r[7]=E*A+v*M+_*B+D*H,r[11]=E*S+v*P+_*N+D*W,r[15]=E*y+v*C+_*z+D*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],E=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,v=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,D=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,T=t*E+n*v+i*_+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=E*A,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*A,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*A,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*A,e[4]=v*A,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*A,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*A,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*A,e[8]=_*A,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=D*A,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*A,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,E=c*l,v=c*h,_=c*u,D=n.x,T=n.y,A=n.z;return i[0]=(1-(x+p))*D,i[1]=(f+_)*D,i[2]=(m-v)*D,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+p))*T,i[6]=(g+E)*T,i[7]=0,i[8]=(m+v)*A,i[9]=(g-E)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ms.set(i[0],i[1],i[2]).length(),o=Ms.set(i[4],i[5],i[6]).length(),a=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);let l=1/r,h=1/o,u=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ai){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(a===ai)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Jo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ai){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h,m,x;if(a===ai)m=(o+r)*u,x=-2*u;else if(a===Jo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new L,On=new Ge,Vm=new L(0,0,0),Wm=new L(1,1,1),Ci=new L,bo=new L,mn=new L,td=new Ge,nd=new vt,cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,id=new L,Ss=new vt,ti=new Ge,Eo=new L,br=new L,Ym=new L,qm=new vt,sd=new L(1,0,0),rd=new L(0,1,0),od=new L(0,0,1),ad={type:"added"},Km={type:"removed"},Ts={type:"childadded",child:null},Sc={type:"childremoved",child:null},Lt=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new cn,n=new vt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new je}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(br,Eo,this.up):ti.lookAt(Eo,br,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),Ss.setFromRotationMatrix(ti),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Km),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new L,ni=new L,Tc=new L,ii=new L,ws=new L,As=new L,cd=new L,wc=new L,Ac=new L,Rc=new L,Cc=new rt,Pc=new rt,Ic=new rt,ns=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bn.subVectors(e,t),i.cross(Bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Bn.subVectors(i,t),ni.subVectors(n,t),Tc.subVectors(e,t);let o=Bn.dot(Bn),a=Bn.dot(ni),c=Bn.dot(Tc),l=ni.dot(ni),h=ni.dot(Tc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Ic.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Cc,r.x),o.addScaledVector(Pc,r.y),o.addScaledVector(Ic,r.z),o}static isFrontFacing(e,t,n,i){return Bn.subVectors(n,t),ni.subVectors(e,t),Bn.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Bn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ws.subVectors(i,n),As.subVectors(r,n),wc.subVectors(e,n);let c=ws.dot(wc),l=As.dot(wc);if(c<=0&&l<=0)return t.copy(n);Ac.subVectors(e,i);let h=ws.dot(Ac),u=As.dot(Ac);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ws,o);Rc.subVectors(e,r);let f=ws.dot(Rc),m=As.dot(Rc);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(As,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return cd.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(cd,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(ws,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Lc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Ah(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lc(o,r,e+1/3),this.g=Lc(o,r,e),this.b=Lc(o,r,e-1/3)}return st.toWorkingColorSpace(this,i),this}setStyle(e,t=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return st.fromWorkingColorSpace(jt.copy(this),e),Math.round(Ht(jt.r*255,0,255))*65536+Math.round(Ht(jt.g*255,0,255))*256+Math.round(Ht(jt.b*255,0,255))}getHexString(e=qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=qe){st.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Mo);let n=Ir(Pi.h,Mo.h,t),i=Ir(Pi.s,Mo.s,t),r=Ir(Pi.l,Mo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new ue;ue.NAMES=bf;var Zm=0,dn=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=wn(),this.name="",this.blending=Os,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Jc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==Jc&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rt=class extends dn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new L,So=new j,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dl&&(e.usage=this.usage),e}};var ta=class extends gt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var na=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=0,En=new Ge,Dc=new Lt,Rs=new L,gn=new un,Er=new un,Xt=new L,lt=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?ia:na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(gn.min,Er.min),gn.expandByPoint(Xt),Xt.addVectors(gn.max,Er.max),gn.expandByPoint(Xt)):(gn.expandByPoint(Er.min),gn.expandByPoint(Er.max))}gn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(Rs.fromBufferAttribute(e,l),Xt.add(Rs)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new L,c[S]=new L;let l=new L,h=new L,u=new L,d=new j,f=new j,m=new j,x=new L,g=new L;function p(S,y,b){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,S),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let M=1/(f.x*m.y-m.x*f.y);isFinite(M)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(M),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(M),a[S].add(x),a[y].add(x),a[b].add(x),c[S].add(g),c[y].add(g),c[b].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let S=0,y=E.length;S<y;++S){let b=E[S],M=b.start,P=b.count;for(let C=M,R=M+P;C<R;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new L,_=new L,D=new L,T=new L;function A(S){D.fromBufferAttribute(i,S),T.copy(D);let y=a[S];v.copy(y),v.sub(D.multiplyScalar(D.dot(y))).normalize(),_.crossVectors(T,y);let M=_.dot(c[S])<0?-1:1;o.setXYZW(S,v.x,v.y,v.z,M)}for(let S=0,y=E.length;S<y;++S){let b=E[S],M=b.start,P=b.count;for(let C=M,R=M+P;C<R;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ld=new Ge,$i=new Zs,To=new an,hd=new L,wo=new L,Ao=new L,Ro=new L,Nc=new L,Co=new L,ud=new L,Po=new L,Me=class extends Lt{constructor(e=new lt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Nc.fromBufferAttribute(u,e),o?Co.addScaledVector(Nc,h):Co.addScaledVector(Nc.sub(t),h))}t.add(Co)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(To.containsPoint($i.origin)===!1&&($i.intersectSphere(To,hd)===null||$i.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),$i.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=E,D=v;_<D;_+=3){let T=a.getX(_),A=a.getX(_+1),S=a.getX(_+2);i=Io(this,p,e,n,l,h,u,T,A,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);i=Io(this,o,e,n,l,h,u,E,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=E,D=v;_<D;_+=3){let T=_,A=_+1,S=_+2;i=Io(this,p,e,n,l,h,u,T,A,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=g,v=g+1,_=g+2;i=Io(this,o,e,n,l,h,u,E,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Jm(s,e,t,n,i,r,o,a){let c;if(e.side===Bt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===qn,a),c===null)return null;Po.copy(a),Po.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Po);return l<t.near||l>t.far?null:{distance:l,point:Po.clone(),object:s}}function Io(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,wo),s.getVertexPosition(c,Ao),s.getVertexPosition(l,Ro);let h=Jm(s,e,t,n,wo,Ao,Ro,ud);if(h){let u=new L;ns.getBarycoord(ud,wo,Ao,Ro,u),i&&(h.uv=ns.getInterpolatedAttribute(i,a,c,l,u,new j)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,c,l,u,new j)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};ns.getNormal(wo,Ao,Ro,d.normal),h.face=d,h.barycoord=u}return h}var ke=class s extends lt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function m(x,g,p,E,v,_,D,T,A,S,y){let b=_/A,M=D/S,P=_/2,C=D/2,R=T/2,B=A+1,N=S+1,z=0,U=0,H=new L;for(let W=0;W<N;W++){let X=W*M-C;for(let Q=0;Q<B;Q++){let ce=Q*b-P;H[x]=ce*E,H[g]=X*v,H[p]=R,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[p]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(Q/A),u.push(1-W/S),z+=1}}for(let W=0;W<S;W++)for(let X=0;X<A;X++){let Q=d+X+B*W,ce=d+X+B*(W+1),q=d+(X+1)+B*(W+1),ne=d+(X+1)+B*W;c.push(Q,ce,ne),c.push(ce,q,ne),U+=6}a.addGroup(f,U,y),f+=U,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function on(s){let e={};for(let t=0;t<s.length;t++){let n=$s(s[t]);for(let i in n)e[i]=n[i]}return e}function jm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ef(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Qm={clone:$s,merge:on},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends dn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sa=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new L,dd=new j,fd=new j,kt=class extends sa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Ps=1,Bl=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(Cs,Ps,e,t);i.layers=this.layers,this.add(i);let r=new kt(Cs,Ps,e,t);r.layers=this.layers,this.add(r);let o=new kt(Cs,Ps,e,t);o.layers=this.layers,this.add(o);let a=new kt(Cs,Ps,e,t);a.layers=this.layers,this.add(a);let c=new kt(Cs,Ps,e,t);c.layers=this.layers,this.add(c);let l=new kt(Cs,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ra=class extends qt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Gs,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fl=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ra(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ke(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Di});r.uniforms.tEquirect.value=t;let o=new Me(i,r),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Kt),new Bl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Uc=new L,n0=new L,i0=new je,oi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Uc.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||i0.getNormalMatrix(e),i=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new an,Lo=new L,Fr=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,r=new oi,o=new oi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],E=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-r,d-l,g-f,_-p).normalize(),n[1].setComponents(c+r,d+l,g+f,_+p).normalize(),n[2].setComponents(c+o,d+h,g+m,_+E).normalize(),n[3].setComponents(c-o,d-h,g-m,_-E).normalize(),n[4].setComponents(c-a,d-u,g-x,_-v).normalize(),t===ai)n[5].setComponents(c+a,d+u,g+x,_+v).normalize();else if(t===Jo)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Lo.x=i.normal.x>0?e.max.x:e.min.x,Lo.y=i.normal.y>0?e.max.y:e.min.y,Lo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function s0(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ze=class s extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let E=p*d-o;for(let v=0;v<l;v++){let _=v*u-r;m.push(_,-E,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let v=E+l*p,_=E+l*(p+1),D=E+1+l*(p+1),T=E+1+l*p;f.push(v,_,T),f.push(_,D,T)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,C0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:c0,alphatest_fragment:l0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:x0,iridescence_fragment:y0,bumpmap_pars_fragment:v0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:M0,color_fragment:S0,color_pars_fragment:T0,color_pars_vertex:w0,color_vertex:A0,common:R0,cube_uv_reflection_fragment:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:F0,envmap_pars_fragment:z0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:J0,envmap_vertex:k0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:q0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Z0,lights_pars_begin:$0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:dg,map_particle_fragment:fg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:yg,morphnormal_vertex:vg,morphtarget_pars_vertex:_g,morphtarget_vertex:bg,normal_fragment_begin:Eg,normal_fragment_maps:Mg,normal_pars_fragment:Sg,normal_pars_vertex:Tg,normal_vertex:wg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Lg,packing:Dg,premultiplied_alpha_fragment:Ng,project_vertex:Ug,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:kg,shadowmap_vertex:Gg,shadowmask_pars_fragment:Vg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:Yg,skinnormal_vertex:qg,specularmap_fragment:Kg,specularmap_pars_fragment:Zg,tonemapping_fragment:$g,tonemapping_pars_fragment:Jg,transmission_fragment:jg,transmission_pars_fragment:Qg,uv_pars_fragment:ex,uv_pars_vertex:tx,uv_vertex:nx,worldpos_vertex:ix,background_vert:sx,background_frag:rx,backgroundCube_vert:ox,backgroundCube_frag:ax,cube_vert:cx,cube_frag:lx,depth_vert:hx,depth_frag:ux,distanceRGBA_vert:dx,distanceRGBA_frag:fx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:xx,meshbasic_vert:yx,meshbasic_frag:vx,meshlambert_vert:_x,meshlambert_frag:bx,meshmatcap_vert:Ex,meshmatcap_frag:Mx,meshnormal_vert:Sx,meshnormal_frag:Tx,meshphong_vert:wx,meshphong_frag:Ax,meshphysical_vert:Rx,meshphysical_frag:Cx,meshtoon_vert:Px,meshtoon_frag:Ix,points_vert:Lx,points_frag:Dx,shadow_vert:Nx,shadow_frag:Ux,sprite_vert:Ox,sprite_frag:Bx},ge={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Xn={basic:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ue(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:on([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:on([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ue(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:on([ge.points,ge.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:on([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:on([ge.common,ge.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:on([ge.sprite,ge.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:on([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:on([ge.lights,ge.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Xn.physical={uniforms:on([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Do={r:0,b:0,g:0},ji=new cn,Fx=new Ge;function zx(s,e,t,n,i,r,o){let a=new ue(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function x(E){let v=!1,_=m(E);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(E,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Da)?(h===void 0&&(h=new Me(new ke(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:$s(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ji.copy(v.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(ji)),h.material.toneMapped=st.getTransfer(_.colorSpace)!==yt,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Me(new Ze(2,2),new Ft({name:"BackgroundMaterial",uniforms:$s(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,v){E.getRGB(Do,Ef(s)),n.buffers.color.setClear(Do.r,Do.g,Do.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:g}}function Hx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,M,P,C,R){let B=!1,N=u(C,P,M);r!==N&&(r=N,l(r.object)),B=f(b,C,P,R),B&&m(b,C,P,R),R!==null&&e.update(R,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(b,M,P,C),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,M,P){let C=P.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let B=R[M.id];B===void 0&&(B={},R[M.id]=B);let N=B[C];return N===void 0&&(N=d(c()),B[C]=N),N}function d(b){let M=[],P=[],C=[];for(let R=0;R<t;R++)M[R]=0,P[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:P,attributeDivisors:C,object:b,attributes:{},index:null}}function f(b,M,P,C){let R=r.attributes,B=M.attributes,N=0,z=P.getAttributes();for(let U in z)if(z[U].location>=0){let W=R[U],X=B[U];if(X===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function m(b,M,P,C){let R={},B=M.attributes,N=0,z=P.getAttributes();for(let U in z)if(z[U].location>=0){let W=B[U];W===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),R[U]=X,N++}r.attributes=R,r.attributesNum=N,r.index=C}function x(){let b=r.newAttributes;for(let M=0,P=b.length;M<P;M++)b[M]=0}function g(b){p(b,0)}function p(b,M){let P=r.newAttributes,C=r.enabledAttributes,R=r.attributeDivisors;P[b]=1,C[b]===0&&(s.enableVertexAttribArray(b),C[b]=1),R[b]!==M&&(s.vertexAttribDivisor(b,M),R[b]=M)}function E(){let b=r.newAttributes,M=r.enabledAttributes;for(let P=0,C=M.length;P<C;P++)M[P]!==b[P]&&(s.disableVertexAttribArray(P),M[P]=0)}function v(b,M,P,C,R,B,N){N===!0?s.vertexAttribIPointer(b,M,P,R,B):s.vertexAttribPointer(b,M,P,C,R,B)}function _(b,M,P,C){x();let R=C.attributes,B=P.getAttributes(),N=M.defaultAttributeValues;for(let z in B){let U=B[z];if(U.location>=0){let H=R[z];if(H===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let W=H.normalized,X=H.itemSize,Q=e.get(H);if(Q===void 0)continue;let ce=Q.buffer,q=Q.type,ne=Q.bytesPerElement,he=q===s.INT||q===s.UNSIGNED_INT||H.gpuType===vh;if(H.isInterleavedBufferAttribute){let ie=H.data,Se=ie.stride,Fe=H.offset;if(ie.isInstancedInterleavedBuffer){for(let ze=0;ze<U.locationSize;ze++)p(U.location+ze,ie.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ze=0;ze<U.locationSize;ze++)g(U.location+ze);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let ze=0;ze<U.locationSize;ze++)v(U.location+ze,X/U.locationSize,q,W,Se*ne,(Fe+X/U.locationSize*ze)*ne,he)}else{if(H.isInstancedBufferAttribute){for(let ie=0;ie<U.locationSize;ie++)p(U.location+ie,H.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ie=0;ie<U.locationSize;ie++)g(U.location+ie);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let ie=0;ie<U.locationSize;ie++)v(U.location+ie,X/U.locationSize,q,W,X*ne,X/U.locationSize*ie*ne,he)}}else if(N!==void 0){let W=N[z];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(U.location,W);break;case 3:s.vertexAttrib3fv(U.location,W);break;case 4:s.vertexAttrib4fv(U.location,W);break;default:s.vertexAttrib1fv(U.location,W)}}}}E()}function D(){S();for(let b in n){let M=n[b];for(let P in M){let C=M[P];for(let R in C)h(C[R].object),delete C[R];delete M[P]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let M=n[b.id];for(let P in M){let C=M[P];for(let R in C)h(C[R].object),delete C[R];delete M[P]}delete n[b.id]}function A(b){for(let M in n){let P=n[M];if(P[b.id]===void 0)continue;let C=P[b.id];for(let R in C)h(C[R].object),delete C[R];delete P[b.id]}}function S(){y(),o=!0,r!==i&&(r=i,l(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function kx(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Tn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==li&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!S)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:D,maxSamples:T}}function Vx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new oi,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,v=E*4,_=p.clippingState||null;c.value=_,_=h(m,d,v,f);for(let D=0;D!==v;++D)_[D]=t[D];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(E,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Wx(s){let e=new WeakMap;function t(o,a){return a===rl?o.mapping=Gs:a===ol&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rl||a===ol)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fl(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bi=class extends sa{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=4,pd=[.125,.215,.35,.446,.526,.582],is=20,Oc=new Bi,md=new ue,Bc=null,Fc=0,zc=0,Hc=!1,es=(1+Math.sqrt(5))/2,Is=1/es,gd=[new L(-es,Is,0),new L(es,Is,0),new L(-Is,0,es),new L(Is,0,es),new L(0,es,-Is),new L(0,es,Is),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Js=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Bc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,Fc,zc),this._renderer.xr.enabled=Hc,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Wi,format:Tn,colorSpace:en,depthBuffer:!1},i=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(r)),this._blurMaterial=Yx(r,e,t)}return i}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,Oc)}_sceneToCubeUV(e,t,n,i){let a=new kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(md),h.toneMapping=Ni,h.autoClear=!1;let f=new Rt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),m=new Me(new ke,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(md),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;No(i,E*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Gs||e.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;No(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gd[(i-r-1)%gd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);let p=[],E=0;for(let A=0;A<is;++A){let S=A/x,y=Math.exp(-S*S/2);p.push(y),A===0?E+=y:A<g&&(E+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let _=this._sizeLods[i],D=3*_*(i>v-Ns?i-v+Ns:0),T=4*(this._cubeSize-_);No(t,D,T,3*_,2*_),c.setRenderTarget(t),c.render(u,Oc)}};function Xx(s){let e=[],t=[],n=[],i=s,r=s-Ns+1+pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ns?c=pd[o-s+Ns-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,S=T>2?0:-1,y=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];E.set(y,x*m*T),v.set(d,g*m*T);let b=[T,T,T,T,T,T];_.set(b,p*m*T)}let D=new lt;D.setAttribute("position",new gt(E,x)),D.setAttribute("uv",new gt(v,g)),D.setAttribute("faceIndex",new gt(_,p)),e.push(D),i>Ns&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(s,e,t){let n=new xn(s,e,t);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Yx(s,e,t){let n=new Float32Array(is),i=new L(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function yd(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function vd(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function qx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===rl||c===ol,h=c===Gs||c===Vs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Js(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Js(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Zx(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let v=0,_=E.length;v<_;v+=3){let D=E[v+0],T=E[v+1],A=E[v+2];d.push(D,T,T,A,A,D)}}else if(m!==void 0){let E=m.array;x=m.version;for(let v=0,_=E.length/3-1;v<_;v+=3){let D=v+0,T=v+1,A=v+2;d.push(D,T,T,A,A,D)}}else return;let g=new(_f(d)?ia:na)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $x(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*x[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function jx(s,e,t){let n=new WeakMap,i=new rt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*D*4*u),A=new Qo(T,_,D,u);A.type=zn,A.needsUpdate=!0;let S=v*4;for(let b=0;b<u;b++){let M=g[b],P=p[b],C=E[b],R=_*D*4*b;for(let B=0;B<M.count;B++){let N=B*S;f===!0&&(i.fromBufferAttribute(M,B),T[R+N+0]=i.x,T[R+N+1]=i.y,T[R+N+2]=i.z,T[R+N+3]=0),m===!0&&(i.fromBufferAttribute(P,B),T[R+N+4]=i.x,T[R+N+5]=i.y,T[R+N+6]=i.z,T[R+N+7]=0),x===!0&&(i.fromBufferAttribute(C,B),T[R+N+8]=i.x,T[R+N+9]=i.y,T[R+N+10]=i.z,T[R+N+11]=C.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new j(_,D)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Qx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var js=class extends qt{constructor(e,t,n,i,r,o,a,c,l,h=Bs){if(h!==Bs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bs&&(n=hi),n===void 0&&h===Xs&&(n=Ws),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gt,this.minFilter=c!==void 0?c:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sf=new qt,_d=new js(1,1),Tf=new Qo,wf=new Ol,Af=new ra,bd=[],Ed=[],Md=new Float32Array(16),Sd=new Float32Array(9),Td=new Float32Array(4);function sr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=bd[i];if(r===void 0&&(r=new Float32Array(i),bd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Oa(s,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ey(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function sy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Td.set(n),s.uniformMatrix2fv(this.addr,!1,Td),Wt(t,n)}}function ry(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Sd.set(n),s.uniformMatrix3fv(this.addr,!1,Sd),Wt(t,n)}}function oy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Md.set(n),s.uniformMatrix4fv(this.addr,!1,Md),Wt(t,n)}}function ay(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function uy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function py(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function my(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(_d.compareFunction=vf,r=_d):r=Sf,t.setTexture2D(e||r,i)}function gy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wf,i)}function xy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Af,i)}function yy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tf,i)}function vy(s){switch(s){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return yy}}function _y(s,e){s.uniform1fv(this.addr,e)}function by(s,e){let t=sr(e,this.size,2);s.uniform2fv(this.addr,t)}function Ey(s,e){let t=sr(e,this.size,3);s.uniform3fv(this.addr,t)}function My(s,e){let t=sr(e,this.size,4);s.uniform4fv(this.addr,t)}function Sy(s,e){let t=sr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ty(s,e){let t=sr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function wy(s,e){let t=sr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ay(s,e){s.uniform1iv(this.addr,e)}function Ry(s,e){s.uniform2iv(this.addr,e)}function Cy(s,e){s.uniform3iv(this.addr,e)}function Py(s,e){s.uniform4iv(this.addr,e)}function Iy(s,e){s.uniform1uiv(this.addr,e)}function Ly(s,e){s.uniform2uiv(this.addr,e)}function Dy(s,e){s.uniform3uiv(this.addr,e)}function Ny(s,e){s.uniform4uiv(this.addr,e)}function Uy(s,e,t){let n=this.cache,i=e.length,r=Oa(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Sf,r[o])}function Oy(s,e,t){let n=this.cache,i=e.length,r=Oa(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||wf,r[o])}function By(s,e,t){let n=this.cache,i=e.length,r=Oa(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Af,r[o])}function Fy(s,e,t){let n=this.cache,i=e.length,r=Oa(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Tf,r[o])}function zy(s){switch(s){case 5126:return _y;case 35664:return by;case 35665:return Ey;case 35666:return My;case 35674:return Sy;case 35675:return Ty;case 35676:return wy;case 5124:case 35670:return Ay;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Fy}}var zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vy(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zy(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function wd(s,e){s.seq.push(e),s.map[e.id]=e}function Hy(s,e,t){let n=s.name,i=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){wd(t,l===void 0?new zl(a,s,e):new Hl(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new kl(a),wd(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Hy(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ad(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var ky=37297,Gy=0;function Vy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rd=new je;function Wy(s){st._getMatrix(Rd,st.workingColorSpace,s);let e=`mat3( ${Rd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case Ua:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Vy(s.getShaderSource(e),o)}else return i}function Xy(s,e){let t=Wy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yy(s,e){let t;switch(e){case nm:t="Linear";break;case im:t="Reinhard";break;case sm:t="Cineon";break;case rm:t="ACESFilmic";break;case am:t="AgX";break;case xh:t="Neutral";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uo=new L;function qy(){st.getLuminanceCoefficients(Uo);let s=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Zy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $y(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Rr(s){return s!==""}function Pd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(s){return s.replace(Jy,Qy)}var jy=new Map;function Qy(s,e){let t=et[e];if(t===void 0){let n=jy.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gl(t)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(s){return s.replace(ev,tv)}function tv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Dd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function nv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===af?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===mh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function iv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gs:case Vs:e="ENVMAP_TYPE_CUBE";break;case Da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function rv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case gh:e="ENVMAP_BLENDING_MULTIPLY";break;case em:e="ENVMAP_BLENDING_MIX";break;case tm:e="ENVMAP_BLENDING_ADD";break}return e}function ov(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function av(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=nv(t),l=iv(t),h=sv(t),u=rv(t),d=ov(t),f=Ky(t),m=Zy(r),x=i.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(g=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?et.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Xy("linearToOutputTexel",t.outputColorSpace),qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),o=Gl(o),o=Pd(o,t),o=Id(o,t),a=Gl(a),a=Pd(a,t),a=Id(a,t),o=Ld(o),a=Ld(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=E+g+o,_=E+p+a,D=Ad(i,i.VERTEX_SHADER,v),T=Ad(i,i.FRAGMENT_SHADER,_);i.attachShader(x,D),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(M){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x).trim(),C=i.getShaderInfoLog(D).trim(),R=i.getShaderInfoLog(T).trim(),B=!0,N=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,D,T);else{let z=Cd(i,D,"vertex"),U=Cd(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+P+`
`+z+`
`+U)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(C===""||R==="")&&(N=!1);N&&(M.diagnostics={runnable:B,programLog:P,vertexShader:{log:C,prefix:g},fragmentShader:{log:R,prefix:p}})}i.deleteShader(D),i.deleteShader(T),S=new zs(i,x),y=$y(i,x)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,ky)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=T,this}var cv=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wl(e),t.set(e,n)),n}},Wl=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function lv(s,e,t,n,i,r,o){let a=new ea,c=new Vl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,b,M,P,C){let R=P.fog,B=C.geometry,N=y.isMeshStandardMaterial?P.environment:null,z=(y.isMeshStandardMaterial?t:e).get(y.envMap||N),U=z&&z.mapping===Da?z.image.height:null,H=m[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let W=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,X=W!==void 0?W.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let ce,q,ne,he;if(H){let pt=Xn[H];ce=pt.vertexShader,q=pt.fragmentShader}else ce=y.vertexShader,q=y.fragmentShader,c.update(y),ne=c.getVertexShaderID(y),he=c.getFragmentShaderID(y);let ie=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Fe=C.isInstancedMesh===!0,ze=C.isBatchedMesh===!0,He=!!y.map,J=!!y.matcap,oe=!!z,F=!!y.aoMap,Ue=!!y.lightMap,ae=!!y.bumpMap,Ae=!!y.normalMap,pe=!!y.displacementMap,Ve=!!y.emissiveMap,Te=!!y.metalnessMap,O=!!y.roughnessMap,w=y.anisotropy>0,Y=y.clearcoat>0,ee=y.dispersion>0,re=y.iridescence>0,te=y.sheen>0,Ie=y.transmission>0,xe=w&&!!y.anisotropyMap,we=Y&&!!y.clearcoatMap,it=Y&&!!y.clearcoatNormalMap,le=Y&&!!y.clearcoatRoughnessMap,Re=re&&!!y.iridescenceMap,We=re&&!!y.iridescenceThicknessMap,Ye=te&&!!y.sheenColorMap,Ce=te&&!!y.sheenRoughnessMap,ct=!!y.specularMap,Qe=!!y.specularColorMap,Et=!!y.specularIntensityMap,k=Ie&&!!y.transmissionMap,ye=Ie&&!!y.thicknessMap,$=!!y.gradientMap,se=!!y.alphaMap,Ee=y.alphaTest>0,_e=!!y.alphaHash,$e=!!y.extensions,Dt=Ni;y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Dt=s.toneMapping);let $t={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:ce,fragmentShader:q,defines:y.defines,customVertexShaderID:ne,customFragmentShaderID:he,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ze,batchingColor:ze&&C._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&C.instanceColor!==null,instancingMorph:Fe&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:en,alphaToCoverage:!!y.alphaToCoverage,map:He,matcap:J,envMap:oe,envMapMode:oe&&z.mapping,envMapCubeUVHeight:U,aoMap:F,lightMap:Ue,bumpMap:ae,normalMap:Ae,displacementMap:d&&pe,emissiveMap:Ve,normalMapObjectSpace:Ae&&y.normalMapType===dm,normalMapTangentSpace:Ae&&y.normalMapType===wh,metalnessMap:Te,roughnessMap:O,anisotropy:w,anisotropyMap:xe,clearcoat:Y,clearcoatMap:we,clearcoatNormalMap:it,clearcoatRoughnessMap:le,dispersion:ee,iridescence:re,iridescenceMap:Re,iridescenceThicknessMap:We,sheen:te,sheenColorMap:Ye,sheenRoughnessMap:Ce,specularMap:ct,specularColorMap:Qe,specularIntensityMap:Et,transmission:Ie,transmissionMap:k,thicknessMap:ye,gradientMap:$,opaque:y.transparent===!1&&y.blending===Os&&y.alphaToCoverage===!1,alphaMap:se,alphaTest:Ee,alphaHash:_e,combine:y.combine,mapUv:He&&x(y.map.channel),aoMapUv:F&&x(y.aoMap.channel),lightMapUv:Ue&&x(y.lightMap.channel),bumpMapUv:ae&&x(y.bumpMap.channel),normalMapUv:Ae&&x(y.normalMap.channel),displacementMapUv:pe&&x(y.displacementMap.channel),emissiveMapUv:Ve&&x(y.emissiveMap.channel),metalnessMapUv:Te&&x(y.metalnessMap.channel),roughnessMapUv:O&&x(y.roughnessMap.channel),anisotropyMapUv:xe&&x(y.anisotropyMap.channel),clearcoatMapUv:we&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:We&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(y.sheenRoughnessMap.channel),specularMapUv:ct&&x(y.specularMap.channel),specularColorMapUv:Qe&&x(y.specularColorMap.channel),specularIntensityMapUv:Et&&x(y.specularIntensityMap.channel),transmissionMapUv:k&&x(y.transmissionMap.channel),thicknessMapUv:ye&&x(y.thicknessMap.channel),alphaMapUv:se&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ae||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(He||se),fog:!!R,useFog:y.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Se,skinning:C.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&M.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,decodeVideoTexture:He&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:Ve&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Nt,flipSided:y.side===Bt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let M in y.defines)b.push(M),b.push(y.defines[M]);return y.isRawShaderMaterial===!1&&(E(b,y),v(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function E(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let b=m[y.type],M;if(b){let P=Xn[b];M=Qm.clone(P.uniforms)}else M=y.uniforms;return M}function D(y,b){let M;for(let P=0,C=h.length;P<C;P++){let R=h[P];if(R.cacheKey===b){M=R,++M.usedTimes;break}}return M===void 0&&(M=new av(s,b,y,r),h.push(M)),M}function T(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function A(y){c.remove(y)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:S}}function hv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function uv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ud(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||uv),n.length>1&&n.sort(d||Nd),i.length>1&&i.sort(d||Nd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function dv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ud,s.set(n,[o])):i>=r.length?(o=new Ud,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function fv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ue};break;case"SpotLight":t={position:new L,direction:new L,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function pv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var mv=0;function gv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function xv(s){let e=new fv,t=pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new Ge,o=new Ge;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,E=0,v=0,_=0,D=0,T=0,A=0;l.sort(gv);for(let y=0,b=l.length;y<b;y++){let M=l[y],P=M.color,C=M.intensity,R=M.distance,B=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=P.r*C,u+=P.g*C,d+=P.b*C;else if(M.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(M.sh.coefficients[N],C);A++}else if(M.isDirectionalLight){let N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let z=M.shadow,U=t.get(M);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=M.shadow.matrix,E++}n.directional[f]=N,f++}else if(M.isSpotLight){let N=e.get(M);N.position.setFromMatrixPosition(M.matrixWorld),N.color.copy(P).multiplyScalar(C),N.distance=R,N.coneCos=Math.cos(M.angle),N.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),N.decay=M.decay,n.spot[x]=N;let z=M.shadow;if(M.map&&(n.spotLightMap[D]=M.map,D++,z.updateMatrices(M),M.castShadow&&T++),n.spotLightMatrix[x]=z.matrix,M.castShadow){let U=t.get(M);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=B,_++}x++}else if(M.isRectAreaLight){let N=e.get(M);N.color.copy(P).multiplyScalar(C),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),n.rectArea[g]=N,g++}else if(M.isPointLight){let N=e.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),N.distance=M.distance,N.decay=M.decay,M.castShadow){let z=M.shadow,U=t.get(M);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=M.shadow.matrix,v++}n.point[m]=N,m++}else if(M.isHemisphereLight){let N=e.get(M);N.skyColor.copy(M.color).multiplyScalar(C),N.groundColor.copy(M.groundColor).multiplyScalar(C),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==E||S.numPointShadows!==v||S.numSpotShadows!==_||S.numSpotMaps!==D||S.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,S.directionalLength=f,S.pointLength=m,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=E,S.numPointShadows=v,S.numSpotShadows=_,S.numSpotMaps=D,S.numLightProbes=A,n.version=mv++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Od(s){let e=new xv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yv(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Od(s),e.set(i,[a])):r>=o.length?(a=new Od(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xl=class extends dn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yl=class extends dn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function bv(s,e,t){let n=new Fr,i=new j,r=new j,o=new rt,a=new Xl({depthPacking:um}),c=new Yl,l={},h=t.maxTextureSize,u={[qn]:Bt,[Bt]:qn,[Nt]:Nt},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:vv,fragmentShader:_v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=af;let p=this.type;this.render=function(T,A,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let y=s.getRenderTarget(),b=s.getActiveCubeFace(),M=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Di),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=p!==ri&&this.type===ri,R=p===ri&&this.type!==ri;for(let B=0,N=T.length;B<N;B++){let z=T[B],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let H=U.getFrameExtents();if(i.multiply(H),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/H.x),i.x=r.x*H.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/H.y),i.y=r.y*H.y,U.mapSize.y=r.y)),U.map===null||C===!0||R===!0){let X=this.type!==ri?{minFilter:Gt,magFilter:Gt}:{};U.map!==null&&U.map.dispose(),U.map=new xn(i.x,i.y,X),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let W=U.getViewportCount();for(let X=0;X<W;X++){let Q=U.getViewport(X);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),P.viewport(o),U.updateMatrices(z,X),n=U.getFrustum(),_(A,S,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===ri&&E(U,S),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(y,b,M)};function E(T,A){let S=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,S,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,S,f,x,null)}function v(T,A,S,y){let b=null,M=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)b=M;else if(b=S.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let P=b.uuid,C=A.uuid,R=l[P];R===void 0&&(R={},l[P]=R);let B=R[C];B===void 0&&(B=b.clone(),R[C]=B,A.addEventListener("dispose",D)),b=B}if(b.visible=A.visible,b.wireframe=A.wireframe,y===ri?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=s.properties.get(b);P.light=S}return b}function _(T,A,S,y,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ri)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=e.update(T),R=T.material;if(Array.isArray(R)){let B=C.groups;for(let N=0,z=B.length;N<z;N++){let U=B[N],H=R[U.materialIndex];if(H&&H.visible){let W=v(T,H,y,b);T.onBeforeShadow(s,T,A,S,C,W,U),s.renderBufferDirect(S,null,C,W,T,U),T.onAfterShadow(s,T,A,S,C,W,U)}}}else if(R.visible){let B=v(T,R,y,b);T.onBeforeShadow(s,T,A,S,C,B,null),s.renderBufferDirect(S,null,C,B,T,null),T.onAfterShadow(s,T,A,S,C,B,null)}}let P=T.children;for(let C=0,R=P.length;C<R;C++)_(P[C],A,S,y,b)}function D(T){T.target.removeEventListener("dispose",D);for(let S in l){let y=l[S],b=T.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var Ev={[jc]:Qc,[el]:il,[tl]:sl,[ks]:nl,[Qc]:jc,[il]:el,[sl]:tl,[nl]:ks};function Mv(s,e){function t(){let k=!1,ye=new rt,$=null,se=new rt(0,0,0,0);return{setMask:function(Ee){$!==Ee&&!k&&(s.colorMask(Ee,Ee,Ee,Ee),$=Ee)},setLocked:function(Ee){k=Ee},setClear:function(Ee,_e,$e,Dt,$t){$t===!0&&(Ee*=Dt,_e*=Dt,$e*=Dt),ye.set(Ee,_e,$e,Dt),se.equals(ye)===!1&&(s.clearColor(Ee,_e,$e,Dt),se.copy(ye))},reset:function(){k=!1,$=null,se.set(-1,0,0,0)}}}function n(){let k=!1,ye=!1,$=null,se=null,Ee=null;return{setReversed:function(_e){if(ye!==_e){let $e=e.get("EXT_clip_control");ye?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Ee;Ee=null,this.setClear(Dt)}ye=_e},getReversed:function(){return ye},setTest:function(_e){_e?ie(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(_e){$!==_e&&!k&&(s.depthMask(_e),$=_e)},setFunc:function(_e){if(ye&&(_e=Ev[_e]),se!==_e){switch(_e){case jc:s.depthFunc(s.NEVER);break;case Qc:s.depthFunc(s.ALWAYS);break;case el:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case tl:s.depthFunc(s.EQUAL);break;case nl:s.depthFunc(s.GEQUAL);break;case il:s.depthFunc(s.GREATER);break;case sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}se=_e}},setLocked:function(_e){k=_e},setClear:function(_e){Ee!==_e&&(ye&&(_e=1-_e),s.clearDepth(_e),Ee=_e)},reset:function(){k=!1,$=null,se=null,Ee=null,ye=!1}}}function i(){let k=!1,ye=null,$=null,se=null,Ee=null,_e=null,$e=null,Dt=null,$t=null;return{setTest:function(pt){k||(pt?ie(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(pt){ye!==pt&&!k&&(s.stencilMask(pt),ye=pt)},setFunc:function(pt,Dn,Jn){($!==pt||se!==Dn||Ee!==Jn)&&(s.stencilFunc(pt,Dn,Jn),$=pt,se=Dn,Ee=Jn)},setOp:function(pt,Dn,Jn){(_e!==pt||$e!==Dn||Dt!==Jn)&&(s.stencilOp(pt,Dn,Jn),_e=pt,$e=Dn,Dt=Jn)},setLocked:function(pt){k=pt},setClear:function(pt){$t!==pt&&(s.clearStencil(pt),$t=pt)},reset:function(){k=!1,ye=null,$=null,se=null,Ee=null,_e=null,$e=null,Dt=null,$t=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,v=null,_=null,D=null,T=null,A=new ue(0,0,0),S=0,y=!1,b=null,M=null,P=null,C=null,R=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=z>=2);let H=null,W={},X=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),ce=new rt().fromArray(X),q=new rt().fromArray(Q);function ne(k,ye,$,se){let Ee=new Uint8Array(4),_e=s.createTexture();s.bindTexture(k,_e),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<$;$e++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ye+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return _e}let he={};he[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),he[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),he[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(ks),ae(!1),Ae(Fu),ie(s.CULL_FACE),F(Di);function ie(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Se(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Fe(k,ye){return u[k]!==ye?(s.bindFramebuffer(k,ye),u[k]=ye,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ye),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function ze(k,ye){let $=f,se=!1;if(k){$=d.get(ye),$===void 0&&($=[],d.set(ye,$));let Ee=k.textures;if($.length!==Ee.length||$[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,$e=Ee.length;_e<$e;_e++)$[_e]=s.COLOR_ATTACHMENT0+_e;$.length=Ee.length,se=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,se=!0);se&&s.drawBuffers($)}function He(k){return m!==k?(s.useProgram(k),m=k,!0):!1}let J={[ts]:s.FUNC_ADD,[Bp]:s.FUNC_SUBTRACT,[Fp]:s.FUNC_REVERSE_SUBTRACT};J[zp]=s.MIN,J[Hp]=s.MAX;let oe={[kp]:s.ZERO,[Gp]:s.ONE,[Vp]:s.SRC_COLOR,[$c]:s.SRC_ALPHA,[Zp]:s.SRC_ALPHA_SATURATE,[qp]:s.DST_COLOR,[Xp]:s.DST_ALPHA,[Wp]:s.ONE_MINUS_SRC_COLOR,[Jc]:s.ONE_MINUS_SRC_ALPHA,[Kp]:s.ONE_MINUS_DST_COLOR,[Yp]:s.ONE_MINUS_DST_ALPHA,[$p]:s.CONSTANT_COLOR,[Jp]:s.ONE_MINUS_CONSTANT_COLOR,[jp]:s.CONSTANT_ALPHA,[Qp]:s.ONE_MINUS_CONSTANT_ALPHA};function F(k,ye,$,se,Ee,_e,$e,Dt,$t,pt){if(k===Di){x===!0&&(Se(s.BLEND),x=!1);return}if(x===!1&&(ie(s.BLEND),x=!0),k!==Op){if(k!==g||pt!==y){if((p!==ts||_!==ts)&&(s.blendEquation(s.FUNC_ADD),p=ts,_=ts),pt)switch(k){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,v=null,D=null,T=null,A.set(0,0,0),S=0,g=k,y=pt}return}Ee=Ee||ye,_e=_e||$,$e=$e||se,(ye!==p||Ee!==_)&&(s.blendEquationSeparate(J[ye],J[Ee]),p=ye,_=Ee),($!==E||se!==v||_e!==D||$e!==T)&&(s.blendFuncSeparate(oe[$],oe[se],oe[_e],oe[$e]),E=$,v=se,D=_e,T=$e),(Dt.equals(A)===!1||$t!==S)&&(s.blendColor(Dt.r,Dt.g,Dt.b,$t),A.copy(Dt),S=$t),g=k,y=!1}function Ue(k,ye){k.side===Nt?Se(s.CULL_FACE):ie(s.CULL_FACE);let $=k.side===Bt;ye&&($=!$),ae($),k.blending===Os&&k.transparent===!1?F(Di):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let se=k.stencilWrite;a.setTest(se),se&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(k){b!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),b=k)}function Ae(k){k!==Np?(ie(s.CULL_FACE),k!==M&&(k===Fu?s.cullFace(s.BACK):k===Up?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),M=k}function pe(k){k!==P&&(N&&s.lineWidth(k),P=k)}function Ve(k,ye,$){k?(ie(s.POLYGON_OFFSET_FILL),(C!==ye||R!==$)&&(s.polygonOffset(ye,$),C=ye,R=$)):Se(s.POLYGON_OFFSET_FILL)}function Te(k){k?ie(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function O(k){k===void 0&&(k=s.TEXTURE0+B-1),H!==k&&(s.activeTexture(k),H=k)}function w(k,ye,$){$===void 0&&(H===null?$=s.TEXTURE0+B-1:$=H);let se=W[$];se===void 0&&(se={type:void 0,texture:void 0},W[$]=se),(se.type!==k||se.texture!==ye)&&(H!==$&&(s.activeTexture($),H=$),s.bindTexture(k,ye||he[k]),se.type=k,se.texture=ye)}function Y(){let k=W[H];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ye(k){ce.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ce.copy(k))}function Ce(k){q.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function ct(k,ye){let $=l.get(ye);$===void 0&&($=new WeakMap,l.set(ye,$));let se=$.get(k);se===void 0&&(se=s.getUniformBlockIndex(ye,k.name),$.set(k,se))}function Qe(k,ye){let se=l.get(ye).get(k);c.get(ye)!==se&&(s.uniformBlockBinding(ye,se,k.__bindingPointIndex),c.set(ye,se))}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},H=null,W={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,v=null,_=null,D=null,T=null,A=new ue(0,0,0),S=0,y=!1,b=null,M=null,P=null,C=null,R=null,ce.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Se,bindFramebuffer:Fe,drawBuffers:ze,useProgram:He,setBlending:F,setMaterial:Ue,setFlipSided:ae,setCullFace:Ae,setLineWidth:pe,setPolygonOffset:Ve,setScissorTest:Te,activeTexture:O,bindTexture:w,unbindTexture:Y,compressedTexImage2D:ee,compressedTexImage3D:re,texImage2D:Re,texImage3D:We,updateUBOMapping:ct,uniformBlockBinding:Qe,texStorage2D:it,texStorage3D:le,texSubImage2D:te,texSubImage3D:Ie,compressedTexSubImage2D:xe,compressedTexSubImage3D:we,scissor:Ye,viewport:Ce,reset:Et}}function Bd(s,e,t,n){let i=Sv(n);switch(t){case df:return s*e;case pf:return s*e;case mf:return s*e*2;case Eh:return s*e/i.components*i.byteLength;case Mh:return s*e/i.components*i.byteLength;case gf:return s*e*2/i.components*i.byteLength;case Sh:return s*e*2/i.components*i.byteLength;case ff:return s*e*3/i.components*i.byteLength;case Tn:return s*e*4/i.components*i.byteLength;case Th:return s*e*4/i.components*i.byteLength;case Yo:case qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cl:case hl:return Math.max(s,16)*Math.max(e,8)/4;case al:case ll:return Math.max(s,8)*Math.max(e,8)/2;case ul:case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $o:case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xf:case Pl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Il:case Ll:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sv(s){switch(s){case li:case lf:return{byteLength:1,components:1};case Or:case hf:case Wi:return{byteLength:2,components:1};case _h:case bh:return{byteLength:2,components:4};case hi:case vh:case zn:return{byteLength:4,components:1};case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Tv(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new j,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,w){return f?new OffscreenCanvas(O,w):Br("canvas")}function x(O,w,Y){let ee=1,re=Te(O);if((re.width>Y||re.height>Y)&&(ee=Y/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let te=Math.floor(ee*re.width),Ie=Math.floor(ee*re.height);u===void 0&&(u=m(te,Ie));let xe=w?m(te,Ie):u;return xe.width=te,xe.height=Ie,xe.getContext("2d").drawImage(O,0,0,te,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+Ie+")."),xe}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),O;return O}function g(O){return O.generateMipmaps}function p(O){s.generateMipmap(O)}function E(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(O,w,Y,ee,re=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let te=w;if(w===s.RED&&(Y===s.FLOAT&&(te=s.R32F),Y===s.HALF_FLOAT&&(te=s.R16F),Y===s.UNSIGNED_BYTE&&(te=s.R8)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.R8UI),Y===s.UNSIGNED_SHORT&&(te=s.R16UI),Y===s.UNSIGNED_INT&&(te=s.R32UI),Y===s.BYTE&&(te=s.R8I),Y===s.SHORT&&(te=s.R16I),Y===s.INT&&(te=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(te=s.RG32F),Y===s.HALF_FLOAT&&(te=s.RG16F),Y===s.UNSIGNED_BYTE&&(te=s.RG8)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.RG8UI),Y===s.UNSIGNED_SHORT&&(te=s.RG16UI),Y===s.UNSIGNED_INT&&(te=s.RG32UI),Y===s.BYTE&&(te=s.RG8I),Y===s.SHORT&&(te=s.RG16I),Y===s.INT&&(te=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(te=s.RGB16UI),Y===s.UNSIGNED_INT&&(te=s.RGB32UI),Y===s.BYTE&&(te=s.RGB8I),Y===s.SHORT&&(te=s.RGB16I),Y===s.INT&&(te=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),Y===s.UNSIGNED_INT&&(te=s.RGBA32UI),Y===s.BYTE&&(te=s.RGBA8I),Y===s.SHORT&&(te=s.RGBA16I),Y===s.INT&&(te=s.RGBA32I)),w===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),w===s.RGBA){let Ie=re?Ua:st.getTransfer(ee);Y===s.FLOAT&&(te=s.RGBA32F),Y===s.HALF_FLOAT&&(te=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(te=Ie===yt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(O,w){let Y;return O?w===null||w===hi||w===Ws?Y=s.DEPTH24_STENCIL8:w===zn?Y=s.DEPTH32F_STENCIL8:w===Or&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hi||w===Ws?Y=s.DEPTH_COMPONENT24:w===zn?Y=s.DEPTH_COMPONENT32F:w===Or&&(Y=s.DEPTH_COMPONENT16),Y}function D(O,w){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Gt&&O.minFilter!==Kt?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function T(O){let w=O.target;w.removeEventListener("dispose",T),S(w),w.isVideoTexture&&h.delete(w)}function A(O){let w=O.target;w.removeEventListener("dispose",A),b(w)}function S(O){let w=n.get(O);if(w.__webglInit===void 0)return;let Y=O.source,ee=d.get(Y);if(ee){let re=ee[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&y(O),Object.keys(ee).length===0&&d.delete(Y)}n.remove(O)}function y(O){let w=n.get(O);s.deleteTexture(w.__webglTexture);let Y=O.source,ee=d.get(Y);delete ee[w.__cacheKey],o.memory.textures--}function b(O){let w=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let re=0;re<w.__webglFramebuffer[ee].length;re++)s.deleteFramebuffer(w.__webglFramebuffer[ee][re]);else s.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)s.deleteFramebuffer(w.__webglFramebuffer[ee]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=O.textures;for(let ee=0,re=Y.length;ee<re;ee++){let te=n.get(Y[ee]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(Y[ee])}n.remove(O)}let M=0;function P(){M=0}function C(){let O=M;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),M+=1,O}function R(O){let w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function B(O,w){let Y=n.get(O);if(O.isVideoTexture&&pe(O),O.isRenderTargetTexture===!1&&O.version>0&&Y.__version!==O.version){let ee=O.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Y,O,w);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function N(O,w){let Y=n.get(O);if(O.version>0&&Y.__version!==O.version){q(Y,O,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function z(O,w){let Y=n.get(O);if(O.version>0&&Y.__version!==O.version){q(Y,O,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function U(O,w){let Y=n.get(O);if(O.version>0&&Y.__version!==O.version){ne(Y,O,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}let H={[Yt]:s.REPEAT,[Sn]:s.CLAMP_TO_EDGE,[Ur]:s.MIRRORED_REPEAT},W={[Gt]:s.NEAREST,[yh]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[Kt]:s.LINEAR,[Cr]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},X={[fm]:s.NEVER,[vm]:s.ALWAYS,[pm]:s.LESS,[vf]:s.LEQUAL,[mm]:s.EQUAL,[ym]:s.GEQUAL,[gm]:s.GREATER,[xm]:s.NOTEQUAL};function Q(O,w){if(w.type===zn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Kt||w.magFilter===Cr||w.magFilter===Ds||w.magFilter===Yn||w.minFilter===Kt||w.minFilter===Cr||w.minFilter===Ds||w.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,H[w.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,H[w.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,H[w.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,W[w.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,W[w.minFilter]),w.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==Ds&&w.minFilter!==Yn||w.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(O,w){let Y=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",T));let ee=w.source,re=d.get(ee);re===void 0&&(re={},d.set(ee,re));let te=R(w);if(te!==O.__cacheKey){re[te]===void 0&&(re[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),re[te].usedTimes++;let Ie=re[O.__cacheKey];Ie!==void 0&&(re[O.__cacheKey].usedTimes--,Ie.usedTimes===0&&y(w)),O.__cacheKey=te,O.__webglTexture=re[te].texture}return Y}function q(O,w,Y){let ee=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=s.TEXTURE_3D);let re=ce(O,w),te=w.source;t.bindTexture(ee,O.__webglTexture,s.TEXTURE0+Y);let Ie=n.get(te);if(te.version!==Ie.__version||re===!0){t.activeTexture(s.TEXTURE0+Y);let xe=st.getPrimaries(st.workingColorSpace),we=w.colorSpace===Mn?null:st.getPrimaries(w.colorSpace),it=w.colorSpace===Mn||xe===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let le=x(w.image,!1,i.maxTextureSize);le=Ve(w,le);let Re=r.convert(w.format,w.colorSpace),We=r.convert(w.type),Ye=v(w.internalFormat,Re,We,w.colorSpace,w.isVideoTexture);Q(ee,w);let Ce,ct=w.mipmaps,Qe=w.isVideoTexture!==!0,Et=Ie.__version===void 0||re===!0,k=te.dataReady,ye=D(w,le);if(w.isDepthTexture)Ye=_(w.format===Xs,w.type),Et&&(Qe?t.texStorage2D(s.TEXTURE_2D,1,Ye,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,Ye,le.width,le.height,0,Re,We,null));else if(w.isDataTexture)if(ct.length>0){Qe&&Et&&t.texStorage2D(s.TEXTURE_2D,ye,Ye,ct[0].width,ct[0].height);for(let $=0,se=ct.length;$<se;$++)Ce=ct[$],Qe?k&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ce.width,Ce.height,Re,We,Ce.data):t.texImage2D(s.TEXTURE_2D,$,Ye,Ce.width,Ce.height,0,Re,We,Ce.data);w.generateMipmaps=!1}else Qe?(Et&&t.texStorage2D(s.TEXTURE_2D,ye,Ye,le.width,le.height),k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Re,We,le.data)):t.texImage2D(s.TEXTURE_2D,0,Ye,le.width,le.height,0,Re,We,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qe&&Et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Ye,ct[0].width,ct[0].height,le.depth);for(let $=0,se=ct.length;$<se;$++)if(Ce=ct[$],w.format!==Tn)if(Re!==null)if(Qe){if(k)if(w.layerUpdates.size>0){let Ee=Bd(Ce.width,Ce.height,w.format,w.type);for(let _e of w.layerUpdates){let $e=Ce.data.subarray(_e*Ee/Ce.data.BYTES_PER_ELEMENT,(_e+1)*Ee/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,_e,Ce.width,Ce.height,1,Re,$e)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ce.width,Ce.height,le.depth,Re,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ye,Ce.width,Ce.height,le.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?k&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ce.width,Ce.height,le.depth,Re,We,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,Ye,Ce.width,Ce.height,le.depth,0,Re,We,Ce.data)}else{Qe&&Et&&t.texStorage2D(s.TEXTURE_2D,ye,Ye,ct[0].width,ct[0].height);for(let $=0,se=ct.length;$<se;$++)Ce=ct[$],w.format!==Tn?Re!==null?Qe?k&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,$,Ye,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?k&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ce.width,Ce.height,Re,We,Ce.data):t.texImage2D(s.TEXTURE_2D,$,Ye,Ce.width,Ce.height,0,Re,We,Ce.data)}else if(w.isDataArrayTexture)if(Qe){if(Et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Ye,le.width,le.height,le.depth),k)if(w.layerUpdates.size>0){let $=Bd(le.width,le.height,w.format,w.type);for(let se of w.layerUpdates){let Ee=le.data.subarray(se*$/le.data.BYTES_PER_ELEMENT,(se+1)*$/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,le.width,le.height,1,Re,We,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Re,We,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ye,le.width,le.height,le.depth,0,Re,We,le.data);else if(w.isData3DTexture)Qe?(Et&&t.texStorage3D(s.TEXTURE_3D,ye,Ye,le.width,le.height,le.depth),k&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Re,We,le.data)):t.texImage3D(s.TEXTURE_3D,0,Ye,le.width,le.height,le.depth,0,Re,We,le.data);else if(w.isFramebufferTexture){if(Et)if(Qe)t.texStorage2D(s.TEXTURE_2D,ye,Ye,le.width,le.height);else{let $=le.width,se=le.height;for(let Ee=0;Ee<ye;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,Ye,$,se,0,Re,We,null),$>>=1,se>>=1}}else if(ct.length>0){if(Qe&&Et){let $=Te(ct[0]);t.texStorage2D(s.TEXTURE_2D,ye,Ye,$.width,$.height)}for(let $=0,se=ct.length;$<se;$++)Ce=ct[$],Qe?k&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Re,We,Ce):t.texImage2D(s.TEXTURE_2D,$,Ye,Re,We,Ce);w.generateMipmaps=!1}else if(Qe){if(Et){let $=Te(le);t.texStorage2D(s.TEXTURE_2D,ye,Ye,$.width,$.height)}k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,We,le)}else t.texImage2D(s.TEXTURE_2D,0,Ye,Re,We,le);g(w)&&p(ee),Ie.__version=te.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function ne(O,w,Y){if(w.image.length!==6)return;let ee=ce(O,w),re=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+Y);let te=n.get(re);if(re.version!==te.__version||ee===!0){t.activeTexture(s.TEXTURE0+Y);let Ie=st.getPrimaries(st.workingColorSpace),xe=w.colorSpace===Mn?null:st.getPrimaries(w.colorSpace),we=w.colorSpace===Mn||Ie===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let it=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,Re=[];for(let se=0;se<6;se++)!it&&!le?Re[se]=x(w.image[se],!0,i.maxCubemapSize):Re[se]=le?w.image[se].image:w.image[se],Re[se]=Ve(w,Re[se]);let We=Re[0],Ye=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),ct=v(w.internalFormat,Ye,Ce,w.colorSpace),Qe=w.isVideoTexture!==!0,Et=te.__version===void 0||ee===!0,k=re.dataReady,ye=D(w,We);Q(s.TEXTURE_CUBE_MAP,w);let $;if(it){Qe&&Et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ye,ct,We.width,We.height);for(let se=0;se<6;se++){$=Re[se].mipmaps;for(let Ee=0;Ee<$.length;Ee++){let _e=$[Ee];w.format!==Tn?Ye!==null?Qe?k&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,_e.width,_e.height,Ye,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,ct,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,_e.width,_e.height,Ye,Ce,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,ct,_e.width,_e.height,0,Ye,Ce,_e.data)}}}else{if($=w.mipmaps,Qe&&Et){$.length>0&&ye++;let se=Te(Re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ye,ct,se.width,se.height)}for(let se=0;se<6;se++)if(le){Qe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re[se].width,Re[se].height,Ye,Ce,Re[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ct,Re[se].width,Re[se].height,0,Ye,Ce,Re[se].data);for(let Ee=0;Ee<$.length;Ee++){let $e=$[Ee].image[se].image;Qe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,$e.width,$e.height,Ye,Ce,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,ct,$e.width,$e.height,0,Ye,Ce,$e.data)}}else{Qe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ye,Ce,Re[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ct,Ye,Ce,Re[se]);for(let Ee=0;Ee<$.length;Ee++){let _e=$[Ee];Qe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,Ye,Ce,_e.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,ct,Ye,Ce,_e.image[se])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),te.__version=re.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function he(O,w,Y,ee,re,te){let Ie=r.convert(Y.format,Y.colorSpace),xe=r.convert(Y.type),we=v(Y.internalFormat,Ie,xe,Y.colorSpace),it=n.get(w),le=n.get(Y);if(le.__renderTarget=w,!it.__hasExternalTextures){let Re=Math.max(1,w.width>>te),We=Math.max(1,w.height>>te);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,te,we,Re,We,w.depth,0,Ie,xe,null):t.texImage2D(re,te,we,Re,We,0,Ie,xe,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,re,le.__webglTexture,0,ae(w)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,re,le.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(O,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,O),w.depthBuffer){let ee=w.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,te=_(w.stencilBuffer,re),Ie=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=ae(w);Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,te,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,te,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,te,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,O)}else{let ee=w.textures;for(let re=0;re<ee.length;re++){let te=ee[re],Ie=r.convert(te.format,te.colorSpace),xe=r.convert(te.type),we=v(te.internalFormat,Ie,xe,te.colorSpace),it=ae(w);Y&&Ae(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,we,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,we,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,we,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(O,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let re=ee.__webglTexture,te=ae(w);if(w.depthTexture.format===Bs)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(w.depthTexture.format===Xs)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Fe(O){let w=n.get(O),Y=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){let ee=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ee}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Se(w.__webglFramebuffer,O)}else if(Y){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=s.createRenderbuffer(),ie(w.__webglDepthbuffer[ee],O,!1);else{let re=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,te)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ie(w.__webglDepthbuffer,O,!1);else{let ee=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(O,w,Y){let ee=n.get(O);w!==void 0&&he(ee.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Fe(O)}function He(O){let w=O.texture,Y=n.get(O),ee=n.get(w);O.addEventListener("dispose",A);let re=O.textures,te=O.isWebGLCubeRenderTarget===!0,Ie=re.length>1;if(Ie||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=w.version,o.memory.textures++),te){Y.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[xe]=[];for(let we=0;we<w.mipmaps.length;we++)Y.__webglFramebuffer[xe][we]=s.createFramebuffer()}else Y.__webglFramebuffer[xe]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xe=0;xe<w.mipmaps.length;xe++)Y.__webglFramebuffer[xe]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let xe=0,we=re.length;xe<we;xe++){let it=n.get(re[xe]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&Ae(O)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xe=0;xe<re.length;xe++){let we=re[xe];Y.__webglColorRenderbuffer[xe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[xe]);let it=r.convert(we.format,we.colorSpace),le=r.convert(we.type),Re=v(we.internalFormat,it,le,we.colorSpace,O.isXRRenderTarget===!0),We=ae(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,We,Re,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,Y.__webglColorRenderbuffer[xe])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(Y.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),Q(s.TEXTURE_CUBE_MAP,w);for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)he(Y.__webglFramebuffer[xe][we],O,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we);else he(Y.__webglFramebuffer[xe],O,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let xe=0,we=re.length;xe<we;xe++){let it=re[xe],le=n.get(it);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),Q(s.TEXTURE_2D,it),he(Y.__webglFramebuffer,O,it,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,0),g(it)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let xe=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(xe=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,ee.__webglTexture),Q(xe,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)he(Y.__webglFramebuffer[we],O,w,s.COLOR_ATTACHMENT0,xe,we);else he(Y.__webglFramebuffer,O,w,s.COLOR_ATTACHMENT0,xe,0);g(w)&&p(xe),t.unbindTexture()}O.depthBuffer&&Fe(O)}function J(O){let w=O.textures;for(let Y=0,ee=w.length;Y<ee;Y++){let re=w[Y];if(g(re)){let te=E(O),Ie=n.get(re).__webglTexture;t.bindTexture(te,Ie),p(te),t.unbindTexture()}}}let oe=[],F=[];function Ue(O){if(O.samples>0){if(Ae(O)===!1){let w=O.textures,Y=O.width,ee=O.height,re=s.COLOR_BUFFER_BIT,te=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(O),xe=w.length>1;if(xe)for(let we=0;we<w.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let we=0;we<w.length;we++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),xe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[we]);let it=n.get(w[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,Y,ee,0,0,Y,ee,re,s.NEAREST),c===!0&&(oe.length=0,F.length=0,oe.push(s.COLOR_ATTACHMENT0+we),O.depthBuffer&&O.resolveDepthBuffer===!1&&(oe.push(te),F.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xe)for(let we=0;we<w.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[we]);let it=n.get(w[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,it,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let w=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ae(O){return Math.min(i.maxSamples,O.samples)}function Ae(O){let w=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(O){let w=o.render.frame;h.get(O)!==w&&(h.set(O,w),O.update())}function Ve(O,w){let Y=O.colorSpace,ee=O.format,re=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Y!==en&&Y!==Mn&&(st.getTransfer(Y)===yt?(ee!==Tn||re!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Te(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=ze,this.setupRenderTarget=He,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ae}function wv(s,e){function t(n,i=Mn){let r,o=st.getTransfer(i);if(n===li)return s.UNSIGNED_BYTE;if(n===_h)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return s.BYTE;if(n===hf)return s.SHORT;if(n===Or)return s.UNSIGNED_SHORT;if(n===vh)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===Wi)return s.HALF_FLOAT;if(n===df)return s.ALPHA;if(n===ff)return s.RGB;if(n===Tn)return s.RGBA;if(n===pf)return s.LUMINANCE;if(n===mf)return s.LUMINANCE_ALPHA;if(n===Bs)return s.DEPTH_COMPONENT;if(n===Xs)return s.DEPTH_STENCIL;if(n===Eh)return s.RED;if(n===Mh)return s.RED_INTEGER;if(n===gf)return s.RG;if(n===Sh)return s.RG_INTEGER;if(n===Th)return s.RGBA_INTEGER;if(n===Yo||n===qo||n===Ko||n===Zo)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===cl||n===ll||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===yl||n===vl||n===_l||n===bl||n===El||n===Ml||n===Sl||n===Tl||n===wl||n===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Rl||n===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xf||n===Pl||n===Il||n===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ql=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ht=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Av={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new qt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends Oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new Kl,g=t.getContextAttributes(),p=null,E=null,v=[],_=[],D=new j,T=null,A=new kt;A.viewport=new rt;let S=new kt;S.viewport=new rt;let y=[A,S],b=new ql,M=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=v[q];return ne===void 0&&(ne=new Lr,v[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=v[q];return ne===void 0&&(ne=new Lr,v[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=v[q];return ne===void 0&&(ne=new Lr,v[q]=ne),ne.getHandSpace()};function C(q){let ne=_.indexOf(q.inputSource);if(ne===-1)return;let he=v[ne];he!==void 0&&(he.update(q.inputSource,q.frame,l||o),he.dispatchEvent({type:q.type,data:q.inputSource}))}function R(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",B);for(let q=0;q<v.length;q++){let ne=_[q];ne!==null&&(_[q]=null,v[q].disconnect(ne))}M=null,P=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,E=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",R),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),i.renderState.layers===void 0){let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new xn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,he=null,ie=null;g.depth&&(ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?Xs:Bs,he=g.stencil?Ws:hi);let Se={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Se),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new xn(d.textureWidth,d.textureHeight,{format:Tn,type:li,depthTexture:new js(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(q){for(let ne=0;ne<q.removed.length;ne++){let he=q.removed[ne],ie=_.indexOf(he);ie>=0&&(_[ie]=null,v[ie].disconnect(he))}for(let ne=0;ne<q.added.length;ne++){let he=q.added[ne],ie=_.indexOf(he);if(ie===-1){for(let Fe=0;Fe<v.length;Fe++)if(Fe>=_.length){_.push(he),ie=Fe;break}else if(_[Fe]===null){_[Fe]=he,ie=Fe;break}if(ie===-1)break}let Se=v[ie];Se&&Se.connect(he)}}let N=new L,z=new L;function U(q,ne,he){N.setFromMatrixPosition(ne.matrixWorld),z.setFromMatrixPosition(he.matrixWorld);let ie=N.distanceTo(z),Se=ne.projectionMatrix.elements,Fe=he.projectionMatrix.elements,ze=Se[14]/(Se[10]-1),He=Se[14]/(Se[10]+1),J=(Se[9]+1)/Se[5],oe=(Se[9]-1)/Se[5],F=(Se[8]-1)/Se[0],Ue=(Fe[8]+1)/Fe[0],ae=ze*F,Ae=ze*Ue,pe=ie/(-F+Ue),Ve=pe*-F;if(ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ve),q.translateZ(pe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Se[10]===-1)q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Te=ze+pe,O=He+pe,w=ae-Ve,Y=Ae+(ie-Ve),ee=J*He/O*Te,re=oe*He/O*Te;q.projectionMatrix.makePerspective(w,Y,ee,re,Te,O),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function H(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ne=q.near,he=q.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(he=x.depthFar)),b.near=S.near=A.near=ne,b.far=S.far=A.far=he,(M!==b.near||P!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,P=b.far),A.layers.mask=q.layers.mask|2,S.layers.mask=q.layers.mask|4,b.layers.mask=A.layers.mask|S.layers.mask;let ie=q.parent,Se=b.cameras;H(b,ie);for(let Fe=0;Fe<Se.length;Fe++)H(Se[Fe],ie);Se.length===2?U(b,A,S):b.projectionMatrix.copy(A.projectionMatrix),W(q,b,ie)};function W(q,ne,he){he===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let X=null;function Q(q,ne){if(h=ne.getViewerPose(l||o),m=ne,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ie=!1;he.length!==b.cameras.length&&(b.cameras.length=0,ie=!0);for(let Fe=0;Fe<he.length;Fe++){let ze=he[Fe],He=null;if(f!==null)He=f.getViewport(ze);else{let oe=u.getViewSubImage(d,ze);He=oe.viewport,Fe===0&&(e.setRenderTargetTextures(E,oe.colorTexture,d.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(E))}let J=y[Fe];J===void 0&&(J=new kt,J.layers.enable(Fe),J.viewport=new rt,y[Fe]=J),J.matrix.fromArray(ze.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ze.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(He.x,He.y,He.width,He.height),Fe===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ie===!0&&b.cameras.push(J)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Fe=u.getDepthInformation(he[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(e,Fe,i.renderState)}}for(let he=0;he<v.length;he++){let ie=_[he],Se=v[he];ie!==null&&Se!==void 0&&Se.update(ie,ne,l||o)}X&&X(q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let ce=new Mf;ce.setAnimationLoop(Q),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}},Qi=new cn,Pv=new Ge;function Iv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ef(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,E,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),v=E.envMap,_=E.envMapRotation;v&&(g.envMap.value=v,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),g.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(Qi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lv(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,v){let _=v.program;n.uniformBlockBinding(E,_)}function l(E,v){let _=i[E.id];_===void 0&&(m(E),_=h(E),i[E.id]=_,E.addEventListener("dispose",g));let D=v.program;n.updateUBOMapping(E,D);let T=e.render.frame;r[E.id]!==T&&(d(E),r[E.id]=T)}function h(E){let v=u();E.__bindingPointIndex=v;let _=s.createBuffer(),D=E.__size,T=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,D,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let v=i[E.id],_=E.uniforms,D=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,A=_.length;T<A;T++){let S=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,b=S.length;y<b;y++){let M=S[y];if(f(M,T,y,D)===!0){let P=M.__offset,C=Array.isArray(M.value)?M.value:[M.value],R=0;for(let B=0;B<C.length;B++){let N=C[B],z=x(N);typeof N=="number"||typeof N=="boolean"?(M.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,P+R,M.__data)):N.isMatrix3?(M.__data[0]=N.elements[0],M.__data[1]=N.elements[1],M.__data[2]=N.elements[2],M.__data[3]=0,M.__data[4]=N.elements[3],M.__data[5]=N.elements[4],M.__data[6]=N.elements[5],M.__data[7]=0,M.__data[8]=N.elements[6],M.__data[9]=N.elements[7],M.__data[10]=N.elements[8],M.__data[11]=0):(N.toArray(M.__data,R),R+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,M.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,v,_,D){let T=E.value,A=v+"_"+_;if(D[A]===void 0)return typeof T=="number"||typeof T=="boolean"?D[A]=T:D[A]=T.clone(),!0;{let S=D[A];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return D[A]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function m(E){let v=E.uniforms,_=0,D=16;for(let A=0,S=v.length;A<S;A++){let y=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,M=y.length;b<M;b++){let P=y[b],C=Array.isArray(P.value)?P.value:[P.value];for(let R=0,B=C.length;R<B;R++){let N=C[R],z=x(N),U=_%D,H=U%z.boundary,W=U+H;_+=H,W!==0&&D-W<z.storage&&(_+=D-W),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=z.storage}}}let T=_%D;return T>0&&(_+=D-T),E.__size=_,E.__cache={},this}function x(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function g(E){let v=E.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var oa=class{constructor(e={}){let{canvas:t=Om(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=Ni,this.toneMappingExposure=1;let _=this,D=!1,T=0,A=0,S=null,y=-1,b=null,M=new rt,P=new rt,C=null,R=new ue(0),B=0,N=t.width,z=t.height,U=1,H=null,W=null,X=new rt(0,0,N,z),Q=new rt(0,0,N,z),ce=!1,q=new Fr,ne=!1,he=!1,ie=new Ge,Se=new Ge,Fe=new L,ze=new rt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function oe(){return S===null?U:1}let F=n;function Ue(I,G){return t.getContext(I,G)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ph}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){let G="webgl2";if(F=Ue(G,I),F===null)throw Ue(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ae,Ae,pe,Ve,Te,O,w,Y,ee,re,te,Ie,xe,we,it,le,Re,We,Ye,Ce,ct,Qe,Et,k;function ye(){ae=new Kx(F),ae.init(),Qe=new wv(F,ae),Ae=new Gx(F,ae,e,Qe),pe=new Mv(F,ae),Ae.reverseDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),Ve=new Jx(F),Te=new hv,O=new Tv(F,ae,pe,Te,Ae,Qe,Ve),w=new Wx(_),Y=new qx(_),ee=new s0(F),Et=new Hx(F,ee),re=new Zx(F,ee,Ve,Et),te=new Qx(F,re,ee,Ve),Ye=new jx(F,Ae,O),le=new Vx(Te),Ie=new lv(_,w,Y,ae,Ae,Et,le),xe=new Iv(_,Te),we=new dv,it=new yv(ae),We=new zx(_,w,Y,pe,te,f,c),Re=new bv(_,te,Ae),k=new Lv(F,Ve,Ae,pe),Ce=new kx(F,ae,Ve),ct=new $x(F,ae,Ve),Ve.programs=Ie.programs,_.capabilities=Ae,_.extensions=ae,_.properties=Te,_.renderLists=we,_.shadowMap=Re,_.state=pe,_.info=Ve}ye();let $=new Zl(_,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=ae.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ae.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(N,z,!1))},this.getSize=function(I){return I.set(N,z)},this.setSize=function(I,G,K=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,z=G,t.width=Math.floor(I*U),t.height=Math.floor(G*U),K===!0&&(t.style.width=I+"px",t.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(N*U,z*U).floor()},this.setDrawingBufferSize=function(I,G,K){N=I,z=G,U=K,t.width=Math.floor(I*K),t.height=Math.floor(G*K),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(X)},this.setViewport=function(I,G,K,Z){I.isVector4?X.set(I.x,I.y,I.z,I.w):X.set(I,G,K,Z),pe.viewport(M.copy(X).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(Q)},this.setScissor=function(I,G,K,Z){I.isVector4?Q.set(I.x,I.y,I.z,I.w):Q.set(I,G,K,Z),pe.scissor(P.copy(Q).multiplyScalar(U).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(I){pe.setScissorTest(ce=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){W=I},this.getClearColor=function(I){return I.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(I=!0,G=!0,K=!0){let Z=0;if(I){let V=!1;if(S!==null){let de=S.texture.format;V=de===Th||de===Sh||de===Mh}if(V){let de=S.texture.type,be=de===li||de===hi||de===Or||de===Ws||de===_h||de===bh,Le=We.getClearColor(),De=We.getClearAlpha(),Ke=Le.r,Je=Le.g,Ne=Le.b;be?(m[0]=Ke,m[1]=Je,m[2]=Ne,m[3]=De,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=Ke,x[1]=Je,x[2]=Ne,x[3]=De,F.clearBufferiv(F.COLOR,0,x))}else Z|=F.COLOR_BUFFER_BIT}G&&(Z|=F.DEPTH_BUFFER_BIT),K&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),we.dispose(),it.dispose(),Te.dispose(),w.dispose(),Y.dispose(),te.dispose(),Et.dispose(),k.dispose(),Ie.dispose(),$.dispose(),$.removeEventListener("sessionstart",Pu),$.removeEventListener("sessionend",Iu),qi.stop()};function se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let I=Ve.autoReset,G=Re.enabled,K=Re.autoUpdate,Z=Re.needsUpdate,V=Re.type;ye(),Ve.autoReset=I,Re.enabled=G,Re.autoUpdate=K,Re.needsUpdate=Z,Re.type=V}function _e(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $e(I){let G=I.target;G.removeEventListener("dispose",$e),Dt(G)}function Dt(I){$t(I),Te.remove(I)}function $t(I){let G=Te.get(I).programs;G!==void 0&&(G.forEach(function(K){Ie.releaseProgram(K)}),I.isShaderMaterial&&Ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,K,Z,V,de){G===null&&(G=He);let be=V.isMesh&&V.matrixWorld.determinant()<0,Le=Ip(I,G,K,Z,V);pe.setMaterial(Z,be);let De=K.index,Ke=1;if(Z.wireframe===!0){if(De=re.getWireframeAttribute(K),De===void 0)return;Ke=2}let Je=K.drawRange,Ne=K.attributes.position,ut=Je.start*Ke,Mt=(Je.start+Je.count)*Ke;de!==null&&(ut=Math.max(ut,de.start*Ke),Mt=Math.min(Mt,(de.start+de.count)*Ke)),De!==null?(ut=Math.max(ut,0),Mt=Math.min(Mt,De.count)):Ne!=null&&(ut=Math.max(ut,0),Mt=Math.min(Mt,Ne.count));let wt=Mt-ut;if(wt<0||wt===1/0)return;Et.setup(V,Z,Le,K,De);let hn,dt=Ce;if(De!==null&&(hn=ee.get(De),dt=ct,dt.setIndex(hn)),V.isMesh)Z.wireframe===!0?(pe.setLineWidth(Z.wireframeLinewidth*oe()),dt.setMode(F.LINES)):dt.setMode(F.TRIANGLES);else if(V.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),pe.setLineWidth(Be*oe()),V.isLineSegments?dt.setMode(F.LINES):V.isLineLoop?dt.setMode(F.LINE_LOOP):dt.setMode(F.LINE_STRIP)}else V.isPoints?dt.setMode(F.POINTS):V.isSprite&&dt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)dt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Be=V._multiDrawStarts,jn=V._multiDrawCounts,ft=V._multiDrawCount,Nn=De?ee.get(De).bytesPerElement:1,xs=Te.get(Z).currentProgram.getUniforms();for(let pn=0;pn<ft;pn++)xs.setValue(F,"_gl_DrawID",pn),dt.render(Be[pn]/Nn,jn[pn])}else if(V.isInstancedMesh)dt.renderInstances(ut,wt,V.count);else if(K.isInstancedBufferGeometry){let Be=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,jn=Math.min(K.instanceCount,Be);dt.renderInstances(ut,wt,jn)}else dt.render(ut,wt)};function pt(I,G,K){I.transparent===!0&&I.side===Nt&&I.forceSinglePass===!1?(I.side=Bt,I.needsUpdate=!0,mo(I,G,K),I.side=qn,I.needsUpdate=!0,mo(I,G,K),I.side=Nt):mo(I,G,K)}this.compile=function(I,G,K=null){K===null&&(K=I),p=it.get(K),p.init(G),v.push(p),K.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),I!==K&&I.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Z=new Set;return I.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let de=V.material;if(de)if(Array.isArray(de))for(let be=0;be<de.length;be++){let Le=de[be];pt(Le,K,V),Z.add(Le)}else pt(de,K,V),Z.add(de)}),v.pop(),p=null,Z},this.compileAsync=function(I,G,K=null){let Z=this.compile(I,G,K);return new Promise(V=>{function de(){if(Z.forEach(function(be){Te.get(be).currentProgram.isReady()&&Z.delete(be)}),Z.size===0){V(I);return}setTimeout(de,10)}ae.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Dn=null;function Jn(I){Dn&&Dn(I)}function Pu(){qi.stop()}function Iu(){qi.start()}let qi=new Mf;qi.setAnimationLoop(Jn),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(I){Dn=I,$.setAnimationLoop(I),I===null?qi.stop():qi.start()},$.addEventListener("sessionstart",Pu),$.addEventListener("sessionend",Iu),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,G,S),p=it.get(I,v.length),p.init(G),v.push(p),Se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),q.setFromProjectionMatrix(Se),he=this.localClippingEnabled,ne=le.init(this.clippingPlanes,he),g=we.get(I,E.length),g.init(),E.push(g),$.enabled===!0&&$.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&pc(de,G,-1/0,_.sortObjects)}pc(I,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(H,W),J=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,J&&We.addToRenderList(g,I),this.info.render.frame++,ne===!0&&le.beginShadows();let K=p.state.shadowsArray;Re.render(K,I,G),ne===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,V=g.transmissive;if(p.setupLights(),G.isArrayCamera){let de=G.cameras;if(V.length>0)for(let be=0,Le=de.length;be<Le;be++){let De=de[be];Du(Z,V,I,De)}J&&We.render(I);for(let be=0,Le=de.length;be<Le;be++){let De=de[be];Lu(g,I,De,De.viewport)}}else V.length>0&&Du(Z,V,I,G),J&&We.render(I),Lu(g,I,G);S!==null&&(O.updateMultisampleRenderTarget(S),O.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(_,I,G),Et.resetDefaultState(),y=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ne===!0&&le.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function pc(I,G,K,Z){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||q.intersectsSprite(I)){Z&&ze.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);let be=te.update(I),Le=I.material;Le.visible&&g.push(I,be,Le,K,ze.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||q.intersectsObject(I))){let be=te.update(I),Le=I.material;if(Z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ze.copy(I.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ze.copy(be.boundingSphere.center)),ze.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(Le)){let De=be.groups;for(let Ke=0,Je=De.length;Ke<Je;Ke++){let Ne=De[Ke],ut=Le[Ne.materialIndex];ut&&ut.visible&&g.push(I,be,ut,K,ze.z,Ne)}}else Le.visible&&g.push(I,be,Le,K,ze.z,null)}}let de=I.children;for(let be=0,Le=de.length;be<Le;be++)pc(de[be],G,K,Z)}function Lu(I,G,K,Z){let V=I.opaque,de=I.transmissive,be=I.transparent;p.setupLightsView(K),ne===!0&&le.setGlobalState(_.clippingPlanes,K),Z&&pe.viewport(M.copy(Z)),V.length>0&&po(V,G,K),de.length>0&&po(de,G,K),be.length>0&&po(be,G,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Du(I,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new xn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Wi:li,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let de=p.state.transmissionRenderTarget[Z.id],be=Z.viewport||M;de.setSize(be.z,be.w);let Le=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(R),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),J&&We.render(K);let De=_.toneMapping;_.toneMapping=Ni;let Ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ne===!0&&le.setGlobalState(_.clippingPlanes,Z),po(I,K,Z),O.updateMultisampleRenderTarget(de),O.updateRenderTargetMipmap(de),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ne=0,ut=G.length;Ne<ut;Ne++){let Mt=G[Ne],wt=Mt.object,hn=Mt.geometry,dt=Mt.material,Be=Mt.group;if(dt.side===Nt&&wt.layers.test(Z.layers)){let jn=dt.side;dt.side=Bt,dt.needsUpdate=!0,Nu(wt,K,Z,hn,dt,Be),dt.side=jn,dt.needsUpdate=!0,Je=!0}}Je===!0&&(O.updateMultisampleRenderTarget(de),O.updateRenderTargetMipmap(de))}_.setRenderTarget(Le),_.setClearColor(R,B),Ke!==void 0&&(Z.viewport=Ke),_.toneMapping=De}function po(I,G,K){let Z=G.isScene===!0?G.overrideMaterial:null;for(let V=0,de=I.length;V<de;V++){let be=I[V],Le=be.object,De=be.geometry,Ke=Z===null?be.material:Z,Je=be.group;Le.layers.test(K.layers)&&Nu(Le,G,K,De,Ke,Je)}}function Nu(I,G,K,Z,V,de){I.onBeforeRender(_,G,K,Z,V,de),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),V.onBeforeRender(_,G,K,Z,I,de),V.transparent===!0&&V.side===Nt&&V.forceSinglePass===!1?(V.side=Bt,V.needsUpdate=!0,_.renderBufferDirect(K,G,Z,V,I,de),V.side=qn,V.needsUpdate=!0,_.renderBufferDirect(K,G,Z,V,I,de),V.side=Nt):_.renderBufferDirect(K,G,Z,V,I,de),I.onAfterRender(_,G,K,Z,V,de)}function mo(I,G,K){G.isScene!==!0&&(G=He);let Z=Te.get(I),V=p.state.lights,de=p.state.shadowsArray,be=V.state.version,Le=Ie.getParameters(I,V.state,de,G,K),De=Ie.getProgramCacheKey(Le),Ke=Z.programs;Z.environment=I.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(I.isMeshStandardMaterial?Y:w).get(I.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",$e),Ke=new Map,Z.programs=Ke);let Je=Ke.get(De);if(Je!==void 0){if(Z.currentProgram===Je&&Z.lightsStateVersion===be)return Ou(I,Le),Je}else Le.uniforms=Ie.getUniforms(I),I.onBeforeCompile(Le,_),Je=Ie.acquireProgram(Le,De),Ke.set(De,Je),Z.uniforms=Le.uniforms;let Ne=Z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ne.clippingPlanes=le.uniform),Ou(I,Le),Z.needsLights=Dp(I),Z.lightsStateVersion=be,Z.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.directionalShadowMap.value=V.state.directionalShadowMap,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotShadowMap.value=V.state.spotShadowMap,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMap.value=V.state.pointShadowMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Je,Z.uniformsList=null,Je}function Uu(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=zs.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function Ou(I,G){let K=Te.get(I);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Ip(I,G,K,Z,V){G.isScene!==!0&&(G=He),O.resetTextureUnits();let de=G.fog,be=Z.isMeshStandardMaterial?G.environment:null,Le=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:en,De=(Z.isMeshStandardMaterial?Y:w).get(Z.envMap||be),Ke=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,Mt=!!K.morphAttributes.color,wt=Ni;Z.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(wt=_.toneMapping);let hn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=hn!==void 0?hn.length:0,Be=Te.get(Z),jn=p.state.lights;if(ne===!0&&(he===!0||I!==b)){let bn=I===b&&Z.id===y;le.setState(Z,I,bn)}let ft=!1;Z.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==jn.state.version||Be.outputColorSpace!==Le||V.isBatchedMesh&&Be.batching===!1||!V.isBatchedMesh&&Be.batching===!0||V.isBatchedMesh&&Be.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Be.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Be.instancing===!1||!V.isInstancedMesh&&Be.instancing===!0||V.isSkinnedMesh&&Be.skinning===!1||!V.isSkinnedMesh&&Be.skinning===!0||V.isInstancedMesh&&Be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Be.instancingMorph===!1&&V.morphTexture!==null||Be.envMap!==De||Z.fog===!0&&Be.fog!==de||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==le.numPlanes||Be.numIntersection!==le.numIntersection)||Be.vertexAlphas!==Ke||Be.vertexTangents!==Je||Be.morphTargets!==Ne||Be.morphNormals!==ut||Be.morphColors!==Mt||Be.toneMapping!==wt||Be.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Be.__version=Z.version);let Nn=Be.currentProgram;ft===!0&&(Nn=mo(Z,G,V));let xs=!1,pn=!1,xr=!1,At=Nn.getUniforms(),Wn=Be.uniforms;if(pe.useProgram(Nn.program)&&(xs=!0,pn=!0,xr=!0),Z.id!==y&&(y=Z.id,pn=!0),xs||b!==I){pe.buffers.depth.getReversed()?(ie.copy(I.projectionMatrix),Fm(ie),zm(ie),At.setValue(F,"projectionMatrix",ie)):At.setValue(F,"projectionMatrix",I.projectionMatrix),At.setValue(F,"viewMatrix",I.matrixWorldInverse);let Si=At.map.cameraPosition;Si!==void 0&&Si.setValue(F,Fe.setFromMatrixPosition(I.matrixWorld)),Ae.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,pn=!0,xr=!0)}if(V.isSkinnedMesh){At.setOptional(F,V,"bindMatrix"),At.setOptional(F,V,"bindMatrixInverse");let bn=V.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),At.setValue(F,"boneTexture",bn.boneTexture,O))}V.isBatchedMesh&&(At.setOptional(F,V,"batchingTexture"),At.setValue(F,"batchingTexture",V._matricesTexture,O),At.setOptional(F,V,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",V._indirectTexture,O),At.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",V._colorsTexture,O));let yr=K.morphAttributes;if((yr.position!==void 0||yr.normal!==void 0||yr.color!==void 0)&&Ye.update(V,K,Nn),(pn||Be.receiveShadow!==V.receiveShadow)&&(Be.receiveShadow=V.receiveShadow,At.setValue(F,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Wn.envMap.value=De,Wn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Wn.envMapIntensity.value=G.environmentIntensity),pn&&(At.setValue(F,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&Lp(Wn,xr),de&&Z.fog===!0&&xe.refreshFogUniforms(Wn,de),xe.refreshMaterialUniforms(Wn,Z,U,z,p.state.transmissionRenderTarget[I.id]),zs.upload(F,Uu(Be),Wn,O)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(zs.upload(F,Uu(Be),Wn,O),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(F,"center",V.center),At.setValue(F,"modelViewMatrix",V.modelViewMatrix),At.setValue(F,"normalMatrix",V.normalMatrix),At.setValue(F,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let bn=Z.uniformsGroups;for(let Si=0,Ti=bn.length;Si<Ti;Si++){let Bu=bn[Si];k.update(Bu,Nn),k.bind(Bu,Nn)}}return Nn}function Lp(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function Dp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,G,K){Te.get(I.texture).__webglTexture=G,Te.get(I.depthTexture).__webglTexture=K;let Z=Te.get(I);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,G){let K=Te.get(I);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,K=0){S=I,T=G,A=K;let Z=!0,V=null,de=!1,be=!1;if(I){let De=Te.get(I);if(De.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(De.__webglFramebuffer===void 0)O.setupRenderTarget(I);else if(De.__hasExternalTextures)O.rebindTextures(I,Te.get(I.texture).__webglTexture,Te.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ne=I.depthTexture;if(De.__boundDepthTexture!==Ne){if(Ne!==null&&Te.has(Ne)&&(I.width!==Ne.image.width||I.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(I)}}let Ke=I.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(be=!0);let Je=Te.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[G])?V=Je[G][K]:V=Je[G],de=!0):I.samples>0&&O.useMultisampledRTT(I)===!1?V=Te.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?V=Je[K]:V=Je,M.copy(I.viewport),P.copy(I.scissor),C=I.scissorTest}else M.copy(X).multiplyScalar(U).floor(),P.copy(Q).multiplyScalar(U).floor(),C=ce;if(pe.bindFramebuffer(F.FRAMEBUFFER,V)&&Z&&pe.drawBuffers(I,V),pe.viewport(M),pe.scissor(P),pe.setScissorTest(C),de){let De=Te.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,K)}else if(be){let De=Te.get(I.texture),Ke=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.__webglTexture,K||0,Ke)}y=-1},this.readRenderTargetPixels=function(I,G,K,Z,V,de,be){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Te.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be]),Le){pe.bindFramebuffer(F.FRAMEBUFFER,Le);try{let De=I.texture,Ke=De.format,Je=De.type;if(!Ae.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-Z&&K>=0&&K<=I.height-V&&F.readPixels(G,K,Z,V,Qe.convert(Ke),Qe.convert(Je),de)}finally{let De=S!==null?Te.get(S).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(I,G,K,Z,V,de,be){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Te.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be]),Le){let De=I.texture,Ke=De.format,Je=De.type;if(!Ae.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=I.width-Z&&K>=0&&K<=I.height-V){pe.bindFramebuffer(F.FRAMEBUFFER,Le);let Ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels(G,K,Z,V,Qe.convert(Ke),Qe.convert(Je),0);let ut=S!==null?Te.get(S).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,ut);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bm(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.deleteBuffer(Ne),F.deleteSync(Mt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,G=null,K=0){I.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,I=arguments[1]);let Z=Math.pow(2,-K),V=Math.floor(I.image.width*Z),de=Math.floor(I.image.height*Z),be=G!==null?G.x:0,Le=G!==null?G.y:0;O.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,be,Le,V,de),pe.unbindTexture()},this.copyTextureToTexture=function(I,G,K=null,Z=null,V=0){I.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1],G=arguments[2],V=arguments[3]||0,K=null);let de,be,Le,De,Ke,Je,Ne,ut,Mt,wt=I.isCompressedTexture?I.mipmaps[V]:I.image;K!==null?(de=K.max.x-K.min.x,be=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,Ke=K.min.y,Je=K.isBox3?K.min.z:0):(de=wt.width,be=wt.height,Le=wt.depth||1,De=0,Ke=0,Je=0),Z!==null?(Ne=Z.x,ut=Z.y,Mt=Z.z):(Ne=0,ut=0,Mt=0);let hn=Qe.convert(G.format),dt=Qe.convert(G.type),Be;G.isData3DTexture?(O.setTexture3D(G,0),Be=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(O.setTexture2DArray(G,0),Be=F.TEXTURE_2D_ARRAY):(O.setTexture2D(G,0),Be=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let jn=F.getParameter(F.UNPACK_ROW_LENGTH),ft=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Nn=F.getParameter(F.UNPACK_SKIP_PIXELS),xs=F.getParameter(F.UNPACK_SKIP_ROWS),pn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,De),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Je);let xr=I.isDataArrayTexture||I.isData3DTexture,At=G.isDataArrayTexture||G.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Wn=Te.get(I),yr=Te.get(G),bn=Te.get(Wn.__renderTarget),Si=Te.get(yr.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let Ti=0;Ti<Le;Ti++)xr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,V,Je+Ti),I.isDepthTexture?(At&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(G).__webglTexture,V,Mt+Ti),F.blitFramebuffer(De,Ke,de,be,Ne,ut,de,be,F.DEPTH_BUFFER_BIT,F.NEAREST)):At?F.copyTexSubImage3D(Be,V,Ne,ut,Mt+Ti,De,Ke,de,be):F.copyTexSubImage2D(Be,V,Ne,ut,Mt+Ti,De,Ke,de,be);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else At?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Be,V,Ne,ut,Mt,de,be,Le,hn,dt,wt.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,V,Ne,ut,Mt,de,be,Le,hn,wt.data):F.texSubImage3D(Be,V,Ne,ut,Mt,de,be,Le,hn,dt,wt):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,V,Ne,ut,de,be,hn,dt,wt.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,V,Ne,ut,wt.width,wt.height,hn,wt.data):F.texSubImage2D(F.TEXTURE_2D,V,Ne,ut,de,be,hn,dt,wt);F.pixelStorei(F.UNPACK_ROW_LENGTH,jn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Nn),F.pixelStorei(F.UNPACK_SKIP_ROWS,xs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,pn),V===0&&G.generateMipmaps&&F.generateMipmap(Be),pe.unbindTexture()},this.copyTextureToTexture3D=function(I,G,K=null,Z=null,V=0){return I.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,I=arguments[2],G=arguments[3],V=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,G,K,Z,V)},this.initRenderTarget=function(I){Te.get(I).__webglFramebuffer===void 0&&O.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?O.setTextureCube(I,0):I.isData3DTexture?O.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?O.setTexture2DArray(I,0):O.setTexture2D(I,0),pe.unbindTexture()},this.resetState=function(){T=0,A=0,S=null,pe.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}},aa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zr=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new L,kr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fd=new L,zd=new rt,Hd=new rt,Dv=new L,kd=new Ge,Oo=new L,Gc=new an,Gd=new Ge,Vc=new Zs,ca=class extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ku,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oo),this.boundingBox.expandByPoint(Oo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oo),this.boundingSphere.expandByPoint(Oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gc.copy(this.boundingSphere),Gc.applyMatrix4(i),e.ray.intersectsSphere(Gc)!==!1&&(Gd.copy(i).invert(),Vc.copy(e.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;zd.fromBufferAttribute(i.attributes.skinIndex,e),Hd.fromBufferAttribute(i.attributes.skinWeight,e),Fd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Hd.getComponent(r);if(o!==0){let a=zd.getComponent(r);kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dv.copy(Fd).applyMatrix4(kd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},la=class extends qt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Gt,h=Gt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vd=new Ge,Nv=new Ge,ha=class s{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Nv;Vd.multiplyMatrices(a,t[r]),Vd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new la(t,e,e,Tn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Gr),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},An=class extends gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new Ge,Wd=new Ge,Bo=[],Xd=new un,Uv=new Ge,Mr=new Me,Sr=new an,ua=class extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Uv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Xd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Sr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),Wd.multiplyMatrices(n,Ls),Mr.matrixWorld=Wd,Mr.raycast(e,Bo);for(let o=0,a=Bo.length;o<a;o++){let c=Bo[o];c.instanceId=r,c.object=this,t.push(c)}Bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(i*this.count),i,this.count,Eh,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Vr=class extends dn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},da=new L,fa=new L,Yd=new Ge,Tr=new Zs,Fo=new an,Wc=new L,qd=new L,Qs=class extends Lt{constructor(e=new lt,t=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)da.fromBufferAttribute(t,i-1),fa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=da.distanceTo(fa);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Yd.copy(i).invert(),Tr.copy(e.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),E=h.getX(x+1),v=zo(this,e,Tr,c,p,E);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=zo(this,e,Tr,c,x,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=zo(this,e,Tr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=zo(this,e,Tr,c,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zo(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(da.fromBufferAttribute(o,i),fa.fromBufferAttribute(o,r),t.distanceSqToSegment(da,fa,Wc,qd)>n)return;Wc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Wc);if(!(c<e.near||c>e.far))return{distance:c,point:qd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Kd=new L,Zd=new L,pa=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Kd.fromBufferAttribute(t,i),Zd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kd.distanceTo(Zd);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ma=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends dn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$d=new Ge,$l=new Zs,Ho=new an,ko=new L,ga=class extends Lt{constructor(e=new lt,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;$d.copy(i).invert(),$l.copy(e.ray).applyMatrix4($d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);ko.fromBufferAttribute(u,g),Jd(ko,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)ko.fromBufferAttribute(u,m),Jd(ko,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jd(s,e,t,n,i,r,o){let a=$l.distanceSqToPoint(s);if(a<t){let c=new L;$l.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _t=class extends qt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new j:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],o=[],a=new L,c=new Ge;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ht(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ht(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xr=class extends Rn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new j){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Xr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Go=new L,Xc=new Ch,Yc=new Ch,qc=new Ch,Kn=class extends Rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Go.subVectors(i[0],i[1]).add(i[0]),l=Go);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Go.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Xc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Yc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),qc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Yc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),qc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Xc.calc(c),Yc.calc(c),qc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Ov(s,e){let t=1-s;return t*t*e}function Bv(s,e){return 2*(1-s)*s*e}function Fv(s,e){return s*s*e}function Dr(s,e,t,n){return Ov(s,e)+Bv(s,t)+Fv(s,n)}function zv(s,e){let t=1-s;return t*t*t*e}function Hv(s,e){let t=1-s;return 3*t*t*s*e}function kv(s,e){return 3*(1-s)*s*s*e}function Gv(s,e){return s*s*s*e}function Nr(s,e,t,n,i){return zv(s,e)+Hv(s,t)+kv(s,n)+Gv(s,i)}var xa=class extends Rn{constructor(e=new j,t=new j,n=new j,i=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new j){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(e,i.x,r.x,o.x,a.x),Nr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends Rn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(e,i.x,r.x,o.x,a.x),Nr(e,i.y,r.y,o.y,a.y),Nr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Rn{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends Rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Rn{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,i.x,r.x,o.x),Dr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Rn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,i.x,r.x,o.x),Dr(e,i.y,r.y,o.y),Dr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new j){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(jd(a,c.x,l.x,h.x,u.x),jd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new j().fromArray(i))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:Kn,CubicBezierCurve:xa,CubicBezierCurve3:jl,EllipseCurve:Xr,LineCurve:ya,LineCurve3:Ql,QuadraticBezierCurve:va,QuadraticBezierCurve3:_a,SplineCurve:ba}),eh=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ea[i.type]().fromJSON(i))}return this}},Ma=class extends eh{constructor(e){super(),this.type="Path",this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new va(this.currentPoint.clone(),new j(e,t),new j(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new xa(this.currentPoint.clone(),new j(e,t),new j(n,i),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Xr(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class s extends lt{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ht(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,d=new j,f=new L,m=new L,x=new L,g=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let E=0;E<=t;E++){let v=n+E*h*i,_=Math.sin(v),D=Math.cos(v);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*D,o.push(u.x,u.y,u.z),d.x=E/t,d.y=T/(e.length-1),a.push(d.x,d.y);let A=c[3*T+0]*_,S=c[3*T+1],y=c[3*T+0]*D;l.push(A,S,y)}}for(let E=0;E<t;E++)for(let v=0;v<e.length-1;v++){let _=v+E*e.length,D=_,T=_+e.length,A=_+e.length+1,S=_+1;r.push(D,T,S),r.push(A,S,T)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Sa=class s extends lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new j;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tt=class s extends lt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;E(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function E(){let _=new L,D=new L,T=0,A=(t-e)/n;for(let S=0;S<=r;S++){let y=[],b=S/r,M=b*(t-e)+e;for(let P=0;P<=i;P++){let C=P/i,R=C*c+a,B=Math.sin(R),N=Math.cos(R);D.x=M*B,D.y=-b*n+g,D.z=M*N,u.push(D.x,D.y,D.z),_.set(B,A,N).normalize(),d.push(_.x,_.y,_.z),f.push(C,1-b),y.push(m++)}x.push(y)}for(let S=0;S<i;S++)for(let y=0;y<r;y++){let b=x[y][S],M=x[y+1][S],P=x[y+1][S+1],C=x[y][S+1];(e>0||y!==0)&&(h.push(b,M,C),T+=3),(t>0||y!==r-1)&&(h.push(M,P,C),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){let D=m,T=new j,A=new L,S=0,y=_===!0?e:t,b=_===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let M=m;for(let P=0;P<=i;P++){let R=P/i*c+a,B=Math.cos(R),N=Math.sin(R);A.x=y*N,A.y=g*b,A.z=y*B,u.push(A.x,A.y,A.z),d.push(0,b,0),T.x=B*.5+.5,T.y=N*.5*b+.5,f.push(T.x,T.y),m++}for(let P=0;P<i;P++){let C=D+P,R=M+P;_===!0?h.push(R,R+1,C):h.push(R+1,R,C),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qt=class extends Ma{constructor(e){super(e),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ma().fromJSON(i))}return this}},Vv={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Rf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=Kv(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let m=t;m<i;m+=t)u=s[m],d=s[m+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Yr(r,o,t,a,c,f,0),o}};function Rf(s,e,t,n,i){let r,o;if(i===r_(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Qd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Qd(r,s[r],s[r+1],o);return o&&Ba(o,o.next)&&(Kr(o),o=o.next),o}function ss(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ba(t,t.next)||It(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Qv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Xv(s,n,i,r):Wv(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Kr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Yv(ss(s),e,t),Yr(s,e,t,n,i,r,2)):o===2&&qv(s,e,t,n,i,r):Yr(ss(s),e,t,n,i,r,1);break}}}function Wv(s){let e=s.prev,t=s,n=s.next;if(It(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Us(i,a,r,c,o,l,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xv(s,e,t,n){let i=s.prev,r=s,o=s.next;if(It(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=th(f,m,e,t,n),E=th(x,g,e,t,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=E;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Us(a,h,c,u,l,d,v.x,v.y)&&It(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Us(a,h,c,u,l,d,_.x,_.y)&&It(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Us(a,h,c,u,l,d,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Us(a,h,c,u,l,d,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yv(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Ba(i,r)&&Cf(i,n,n.next,r)&&qr(i,r)&&qr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Kr(n),Kr(n.next),n=s=r),n=n.next}while(n!==s);return ss(n)}function qv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&n_(o,a)){let c=Pf(o,a);o=ss(o,o.next),c=ss(c,c.next),Yr(o,e,t,n,i,r,0),Yr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Kv(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Rf(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(t_(l));for(i.sort(Zv),r=0;r<i.length;r++)t=$v(i[r],t);return t}function Zv(s,e){return s.x-e.x}function $v(s,e){let t=Jv(s,e);if(!t)return e;let n=Pf(t,s);return ss(n,n.next),ss(t,t.next)}function Jv(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Us(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),qr(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&jv(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function jv(s,e){return It(s.prev,s,e.prev)<0&&It(e.next,s,s.next)<0}function Qv(s,e,t,n){let i=s;do i.z===0&&(i.z=th(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,e_(i)}function e_(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function th(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function t_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Us(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function n_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!i_(s,e)&&(qr(s,e)&&qr(e,s)&&s_(s,e)&&(It(s.prev,s,e.prev)||It(s,e.prev,e))||Ba(s,e)&&It(s.prev,s,s.next)>0&&It(e.prev,e,e.next)>0)}function It(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ba(s,e){return s.x===e.x&&s.y===e.y}function Cf(s,e,t,n){let i=Wo(It(s,e,t)),r=Wo(It(s,e,n)),o=Wo(It(t,n,s)),a=Wo(It(t,n,e));return!!(i!==r&&o!==a||i===0&&Vo(s,t,e)||r===0&&Vo(s,n,e)||o===0&&Vo(t,s,n)||a===0&&Vo(t,e,n))}function Vo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Wo(s){return s>0?1:s<0?-1:0}function i_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function qr(s,e){return It(s.prev,s,s.next)<0?It(s,e,s.next)>=0&&It(s,s.prev,e)>=0:It(s,e,s.prev)<0||It(s,s.next,e)<0}function s_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Pf(s,e){let t=new nh(s.i,s.x,s.y),n=new nh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qd(s,e,t,n){let i=new nh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ui=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ef(e),tf(n,e);let o=e.length;t.forEach(ef);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,tf(n,t[c]);let a=Vv.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ef(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function tf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Zn=class s extends lt{constructor(e=new Qt([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:o_,v,_=!1,D,T,A,S;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,D=p.computeFrenetFrames(h,!1),T=new L,A=new L,S=new L),d||(g=0,f=0,m=0,x=0);let y=a.extractPoints(l),b=y.shape,M=y.holes;if(!Ui.isClockWise(b)){b=b.reverse();for(let J=0,oe=M.length;J<oe;J++){let F=M[J];Ui.isClockWise(F)&&(M[J]=F.reverse())}}let C=Ui.triangulateShape(b,M),R=b;for(let J=0,oe=M.length;J<oe;J++){let F=M[J];b=b.concat(F)}function B(J,oe,F){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(oe,F)}let N=b.length,z=C.length;function U(J,oe,F){let Ue,ae,Ae,pe=J.x-oe.x,Ve=J.y-oe.y,Te=F.x-J.x,O=F.y-J.y,w=pe*pe+Ve*Ve,Y=pe*O-Ve*Te;if(Math.abs(Y)>Number.EPSILON){let ee=Math.sqrt(w),re=Math.sqrt(Te*Te+O*O),te=oe.x-Ve/ee,Ie=oe.y+pe/ee,xe=F.x-O/re,we=F.y+Te/re,it=((xe-te)*O-(we-Ie)*Te)/(pe*O-Ve*Te);Ue=te+pe*it-J.x,ae=Ie+Ve*it-J.y;let le=Ue*Ue+ae*ae;if(le<=2)return new j(Ue,ae);Ae=Math.sqrt(le/2)}else{let ee=!1;pe>Number.EPSILON?Te>Number.EPSILON&&(ee=!0):pe<-Number.EPSILON?Te<-Number.EPSILON&&(ee=!0):Math.sign(Ve)===Math.sign(O)&&(ee=!0),ee?(Ue=-Ve,ae=pe,Ae=Math.sqrt(w)):(Ue=pe,ae=Ve,Ae=Math.sqrt(w/2))}return new j(Ue/Ae,ae/Ae)}let H=[];for(let J=0,oe=R.length,F=oe-1,Ue=J+1;J<oe;J++,F++,Ue++)F===oe&&(F=0),Ue===oe&&(Ue=0),H[J]=U(R[J],R[F],R[Ue]);let W=[],X,Q=H.concat();for(let J=0,oe=M.length;J<oe;J++){let F=M[J];X=[];for(let Ue=0,ae=F.length,Ae=ae-1,pe=Ue+1;Ue<ae;Ue++,Ae++,pe++)Ae===ae&&(Ae=0),pe===ae&&(pe=0),X[Ue]=U(F[Ue],F[Ae],F[pe]);W.push(X),Q=Q.concat(X)}for(let J=0;J<g;J++){let oe=J/g,F=f*Math.cos(oe*Math.PI/2),Ue=m*Math.sin(oe*Math.PI/2)+x;for(let ae=0,Ae=R.length;ae<Ae;ae++){let pe=B(R[ae],H[ae],Ue);ie(pe.x,pe.y,-F)}for(let ae=0,Ae=M.length;ae<Ae;ae++){let pe=M[ae];X=W[ae];for(let Ve=0,Te=pe.length;Ve<Te;Ve++){let O=B(pe[Ve],X[Ve],Ue);ie(O.x,O.y,-F)}}}let ce=m+x;for(let J=0;J<N;J++){let oe=d?B(b[J],Q[J],ce):b[J];_?(A.copy(D.normals[0]).multiplyScalar(oe.x),T.copy(D.binormals[0]).multiplyScalar(oe.y),S.copy(v[0]).add(A).add(T),ie(S.x,S.y,S.z)):ie(oe.x,oe.y,0)}for(let J=1;J<=h;J++)for(let oe=0;oe<N;oe++){let F=d?B(b[oe],Q[oe],ce):b[oe];_?(A.copy(D.normals[J]).multiplyScalar(F.x),T.copy(D.binormals[J]).multiplyScalar(F.y),S.copy(v[J]).add(A).add(T),ie(S.x,S.y,S.z)):ie(F.x,F.y,u/h*J)}for(let J=g-1;J>=0;J--){let oe=J/g,F=f*Math.cos(oe*Math.PI/2),Ue=m*Math.sin(oe*Math.PI/2)+x;for(let ae=0,Ae=R.length;ae<Ae;ae++){let pe=B(R[ae],H[ae],Ue);ie(pe.x,pe.y,u+F)}for(let ae=0,Ae=M.length;ae<Ae;ae++){let pe=M[ae];X=W[ae];for(let Ve=0,Te=pe.length;Ve<Te;Ve++){let O=B(pe[Ve],X[Ve],Ue);_?ie(O.x,O.y+v[h-1].y,v[h-1].x+F):ie(O.x,O.y,u+F)}}}q(),ne();function q(){let J=i.length/3;if(d){let oe=0,F=N*oe;for(let Ue=0;Ue<z;Ue++){let ae=C[Ue];Se(ae[2]+F,ae[1]+F,ae[0]+F)}oe=h+g*2,F=N*oe;for(let Ue=0;Ue<z;Ue++){let ae=C[Ue];Se(ae[0]+F,ae[1]+F,ae[2]+F)}}else{for(let oe=0;oe<z;oe++){let F=C[oe];Se(F[2],F[1],F[0])}for(let oe=0;oe<z;oe++){let F=C[oe];Se(F[0]+N*h,F[1]+N*h,F[2]+N*h)}}n.addGroup(J,i.length/3-J,0)}function ne(){let J=i.length/3,oe=0;he(R,oe),oe+=R.length;for(let F=0,Ue=M.length;F<Ue;F++){let ae=M[F];he(ae,oe),oe+=ae.length}n.addGroup(J,i.length/3-J,1)}function he(J,oe){let F=J.length;for(;--F>=0;){let Ue=F,ae=F-1;ae<0&&(ae=J.length-1);for(let Ae=0,pe=h+g*2;Ae<pe;Ae++){let Ve=N*Ae,Te=N*(Ae+1),O=oe+Ue+Ve,w=oe+ae+Ve,Y=oe+ae+Te,ee=oe+Ue+Te;Fe(O,w,Y,ee)}}}function ie(J,oe,F){c.push(J),c.push(oe),c.push(F)}function Se(J,oe,F){ze(J),ze(oe),ze(F);let Ue=i.length/3,ae=E.generateTopUV(n,i,Ue-3,Ue-2,Ue-1);He(ae[0]),He(ae[1]),He(ae[2])}function Fe(J,oe,F,Ue){ze(J),ze(oe),ze(Ue),ze(oe),ze(F),ze(Ue);let ae=i.length/3,Ae=E.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);He(Ae[0]),He(Ae[1]),He(Ae[3]),He(Ae[1]),He(Ae[2]),He(Ae[3])}function ze(J){i.push(c[J*3+0]),i.push(c[J*3+1]),i.push(c[J*3+2])}function He(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return a_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ea[i.type]().fromJSON(i)),new s(n,e.options)}},o_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new j(r,o),new j(a,c),new j(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new j(o,1-c),new j(l,1-u),new j(d,1-m),new j(x,1-p)]:[new j(a,1-c),new j(h,1-u),new j(f,1-m),new j(g,1-p)]}};function a_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ta=class s extends lt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new L,m=new j;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let E=p+g,v=E,_=E+n+1,D=E+n+2,T=E+1;a.push(v,_,T),a.push(_,D,T)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},er=class s extends lt{constructor(e=new Qt([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Ui.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let E=m[g];Ui.isClockWise(E)===!0&&(m[g]=E.reverse())}let x=Ui.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let E=m[g];f=f.concat(E)}for(let g=0,p=f.length;g<p;g++){let E=f[g];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let g=0,p=x.length;g<p;g++){let E=x[g],v=E[0]+u,_=E[1]+u,D=E[2]+u;n.push(v,_,D),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return c_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function c_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ui=class s extends lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let E=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let D=0;D<=t;D++){let T=D/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+_,1-v),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let v=h[p][E+1],_=h[p][E],D=h[p+1][E],T=h[p+1][E+1];(p!==0||o>0)&&f.push(v,_,T),(p!==n-1||c<Math.PI)&&f.push(_,D,T)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zi=class s extends lt{constructor(e=new _a(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new j,h=new L,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),E(),p()}function g(v){h=e.getPointAt(v/t,h);let _=o.normals[v],D=o.binormals[v];for(let T=0;T<=i;T++){let A=T/i*Math.PI*2,S=Math.sin(A),y=-Math.cos(A);c.x=y*_.x+S*D.x,c.y=y*_.y+S*D.y,c.z=y*_.z+S*D.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){let D=(i+1)*(v-1)+(_-1),T=(i+1)*v+(_-1),A=(i+1)*v+_,S=(i+1)*(v-1)+_;m.push(D,T,S),m.push(T,A,S)}}function E(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)l.x=v/t,l.y=_/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var fe=class extends dn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ot=class extends fe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends dn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function l_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function h_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function If(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Hi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ih=class extends Hi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vu:r=e,a=2*t-n;break;case Wu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vu:o=e,c=2*n-t;break;case Wu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,E=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let D=0;D!==a;++D)r[D]=p*o[h+D]+E*o[l+D]+v*o[c+D]+_*o[u+D];return r}},sh=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},rh=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xo(t,this.TimeBufferType),this.values=Xo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xo(e.times,Array),values:Xo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&l_(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=qs;var ki=class extends Cn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ys;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Cn{};Aa.prototype.ValueTypeName="color";var di=class extends Cn{};di.prototype.ValueTypeName="number";var oh=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},fi=class extends Cn{InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ys;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Cn{};pi.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],i=lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(d_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=h_(c);c=nf(c,1,h),l=nf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new di(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];If(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let E=0;E!==d[m].morphTargets.length;++E){let v=d[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new di(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(pi,f+".position",d,"pos",i),n(fi,f+".quaternion",d,"rot",i),n(pi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function u_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Aa;case"quaternion":return fi;case"bool":case"boolean":return ki;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function d_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=u_(s.type);if(s.times===void 0){let t=[],n=[];If(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Li={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ah=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Ph=new ah,mi=class{constructor(e){this.manager=e!==void 0?e:Ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var si={},ch=class extends Error{constructor(e,t){super(e),this.response=t}},Zr=class extends mi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:i});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=si[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){E();function E(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let D=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let T=0,A=h.length;T<A;T++){let S=h[T];S.onProgress&&S.onProgress(D)}p.enqueue(_),E()}},v=>{p.error(v)})}}});return new Response(g)}else throw new ch(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Li.add(e,l);let h=si[e];delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=si[e];if(h===void 0)throw this.manager.itemError(e),l;delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var lh=class extends mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Br("img");function c(){h(),Li.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var tr=class extends mi{constructor(e){super(e)}load(e,t,n,i){let r=new qt,o=new lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},nr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ca=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kc=new Ge,sf=new L,rf=new L,$r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=class extends $r{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pa=class extends nr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},of=new Ge,wr=new L,Zc=new L,uh=class extends $r{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(wr),Zc.copy(n.position),Zc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zc),n.updateMatrixWorld(),i.makeTranslation(-wr.x,-wr.y,-wr.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}},ir=class extends nr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},dh=class extends $r{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ia=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var La=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Li.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(e,c),r.manager.itemStart(e)}};var Ih="\\[\\]\\.:\\/",f_=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",p_="[^"+Ih.replace("\\.","")+"]",m_=/((?:WC+[\/:])*)/.source.replace("WC",Lh),g_=/(WCOD+)?/.source.replace("WCOD",p_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),v_=new RegExp("^"+m_+g_+x_+y_+"$"),__=["material","materials","bones","map"],fh=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f_,"")}static parseTrackName(e){let t=v_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);__.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=fh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);function Hn(s){return window.__PACK_DISK_ASSETS__?.get(s.replace(/^\.\//,""))??s}var Pn={electricYellow:"#F4FF00",electricYellowInt:16056064,emeraldGreen:"#00B878",emeraldGreenInt:47224,carbonBlack:"#101010",carbonBlackInt:1052688,industrialWhite:"#EBECE6",industrialWhiteInt:15461606,concreteGrey:"#D9D9D6",concreteGreyInt:14277078},Zt=[{index:0,id:"01",slug:"can",name:"THE RECYCLERS",frenchSubtitle:"Canette Aluminium 330 mL",behaviorRule:"Trier les emballages en m\xE9tal, en plastique et en carton ainsi que les papiers dans le bac de tri.",citeoTip:"L\u2019aluminium se recycle \xE0 l\u2019infini : d\xE9posez la canette vid\xE9e en vrac dans le BAC JAUNE !",optimalPortal:"BAC_JAUNE",homeArena:"TRI OR DIE",colorHex:"#F4FF00",colorInt:16056064,modelFile:"assets/models/char_01_can_hero08.glb",heightMeters:1,widthMeters:.66,accessoryAttachY:1,accessoryScale:.84,materialSfx:"impact_alu",animStyle:{bounceFreq:11.5,bounceAmp:.085,tiltSharpness:13,squashAmount:.14,wobbleDecay:6.5},skinNames:["Officiel 330","Danger Stripes","Damier Racing","Split Athl\xE9tique"]},{index:1,id:"02",slug:"pump",name:"THE RELOADERS",frenchSubtitle:"Flacon Pompe Rechargeable",behaviorRule:"Recharger dans le m\xEAme emballage pour limiter le plastique.",citeoTip:"Privil\xE9giez l\u2019\xE9co-recharge dans le m\xEAme flacon ! En fin de vie : direction le BAC JAUNE.",optimalPortal:"REEMPLOI",homeArena:"RECHARGE RUSH",colorHex:"#1062FF",colorInt:1073919,modelFile:"assets/models/char_02_pump.glb",heightMeters:1.18,widthMeters:.63,accessoryAttachY:1.17,accessoryScale:.88,materialSfx:"impact_plastic",animStyle:{bounceFreq:10.2,bounceAmp:.105,tiltSharpness:9.5,squashAmount:.18,wobbleDecay:5.5},skinNames:["Officiel Infini","Damier Cobalt","Ondes Hydro","Split Blanc"]},{index:2,id:"03",slug:"bottle",name:"THE COMEBACKS",frenchSubtitle:"Bouteille Verre Consign\xE9e",behaviorRule:"Pr\xE9f\xE9rer les emballages consign\xE9s pour le r\xE9emploi.",citeoTip:"Rapportez chaque bouteille consign\xE9e dans un point de retour du dispositif. D\xE9posez les emballages en verre non consign\xE9s dans le conteneur \xE0 verre.",optimalPortal:"REEMPLOI",homeArena:"CONSIGNE CIRCUIT",colorHex:"#00B878",colorInt:47224,modelFile:"assets/models/char_03_bottle.glb",heightMeters:1.45,widthMeters:.62,accessoryAttachY:1.44,accessoryScale:.78,materialSfx:"impact_glass",animStyle:{bounceFreq:9.2,bounceAmp:.065,tiltSharpness:7.5,squashAmount:.07,wobbleDecay:4.2},skinNames:["Officiel Consigne","Rayures \xC9meraude","Topo Verre","Split Pro"]},{index:3,id:"04",slug:"jar",name:"THE BULKERS",frenchSubtitle:"Bocal Verre pour le Vrac",behaviorRule:"R\xE9utiliser son propre bocal pour les achats en vrac.",citeoTip:"R\xE9employez vos bocaux en verre pour le vrac : z\xE9ro emballage jetable ! (Verre = jamais au bac jaune).",optimalPortal:"REEMPLOI",homeArena:"VRAC ATTACK",colorHex:"#FF7E0C",colorInt:16743948,modelFile:"assets/models/char_04_jar.glb",heightMeters:1.24,widthMeters:.86,accessoryAttachY:1.24,accessoryScale:1.22,materialSfx:"impact_glass",animStyle:{bounceFreq:8.8,bounceAmp:.06,tiltSharpness:8.2,squashAmount:.08,wobbleDecay:5.8},skinNames:["Officiel Vrac","Damier Silo","Sillons Grain","Split Ambre"]},{index:4,id:"05",slug:"yogurt",name:"THE NAKED PACKS",frenchSubtitle:"Pot Individuel Sans Suremballage",behaviorRule:"Pr\xE9f\xE9rer un produit sans carton de suremballage inutile.",citeoTip:"\xC9vitez le suremballage carton ! Une fois vid\xE9, pot de yaourt et opercule vont s\xE9par\xE9ment au BAC JAUNE.",optimalPortal:"BAC_JAUNE",homeArena:"UNPACK ZONE",colorHex:"#FA58A8",colorInt:16406696,modelFile:"assets/models/char_05_yogurt.glb",heightMeters:.66,widthMeters:.69,accessoryAttachY:.64,accessoryScale:1.02,materialSfx:"impact_plastic",animStyle:{bounceFreq:13.8,bounceAmp:.115,tiltSharpness:14.5,squashAmount:.19,wobbleDecay:7.2},skinNames:["Officiel Nu","Rubans Pop","Trame Halftone","Split Carbone"]},{index:5,id:"06",slug:"xxl",name:"THE BIG ONES",frenchSubtitle:"Sachet Souple Grand Format XXL",behaviorRule:"Choisir les grands formats adapt\xE9s pour r\xE9duire la mati\xE8re par portion.",citeoTip:"Le grand format r\xE9duit le poids d\u2019emballage ! Tous les sachets et films souples vont d\xE9sormais au BAC JAUNE.",optimalPortal:"BAC_JAUNE",homeArena:"XXL RUN",colorHex:"#8838FF",colorInt:8927487,modelFile:"assets/models/char_06_xxl_bag.glb",heightMeters:1.65,widthMeters:1.1,accessoryAttachY:1.67,accessoryScale:1.04,materialSfx:"impact_foil_bag",animStyle:{bounceFreq:9.6,bounceAmp:.095,tiltSharpness:8.8,squashAmount:.26,wobbleDecay:4.8},skinNames:["Officiel XXL","\xC9clairs Ultra","Ondes Souples","Split Titan"]}],os=[{id:"none",nodeName:null,label:"Aucun"},{id:"horns",nodeName:"acc_horns",label:"Cornes \xC9lectriques"},{id:"cap",nodeName:"acc_cap",label:"Casquette 3R"},{id:"headphones",nodeName:"acc_headphones",label:"Casque Pro"},{id:"crown",nodeName:"acc_crown",label:"Couronne Or"},{id:"tophat",nodeName:"acc_tophat",label:"Haut-de-Forme"},{id:"ribbon",nodeName:"acc_ribbon",label:"Bandeau Sport"},{id:"wings",nodeName:"acc_wings",label:"Ailes A\xE9ro"}],Dh=[{callsign:"ALU_TURBO",profile:"AGGRESSIVE"},{callsign:"HYDRO_FLOW",profile:"BALANCED"},{callsign:"PUMP_PULSE",profile:"CAUTIOUS"},{callsign:"VERRE_VITESSE",profile:"RISK_TAKER"},{callsign:"RETOUR_PRO",profile:"BALANCED"},{callsign:"SILO_SPRINT",profile:"AGGRESSIVE"},{callsign:"GRAIN_FORCE",profile:"INCONSISTENT"},{callsign:"ZERO_CARTON",profile:"RISK_TAKER"},{callsign:"MINI_POT",profile:"BALANCED"},{callsign:"MAXI_PACK",profile:"CAUTIOUS"},{callsign:"ULTRA_SACHET",profile:"AGGRESSIVE"},{callsign:"TRI_CHAMP",profile:"BALANCED"}];var b_={flag:'<path d="M4 21V4m0 1c5-4 10 4 16 0v10c-6 4-11-4-16 0"/><path d="M9 4v10m6-8v10M4 10c5-4 10 4 16 0"/>',arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',go:'<path d="M6 18 18 6H7m11 0v11"/>',trophy:'<path d="M7 3h10v5c0 4-2 6-5 6s-5-2-5-6V3zm5 11v5m-5 2h10M7 5H3v2c0 3 1 4 5 4m9-6h4v2c0 3-1 4-5 4"/>',sliders:'<path d="M3 6h9m4 0h5M3 17h3m4 0h11"/><circle cx="14" cy="6" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h2m2 0h2m2 0h2m2 0h2M5 12h2m2 0h2m2 0h2m2 0h2M7 15h10"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',team:'<path d="m12 3 4 7-4 3-4-3zM5 11l4 3-1 6H2zm14 0 3 9h-6l-1-6z"/>',circuit:'<path d="m5 5 12-2 4 6-2 7-6 4-4-4H4l-2-6z"/><path d="m5 5 3 3"/>',cross:'<path d="M12 5v14M5 12h14"/>',rotate:'<path d="M3 13c0-3 4-5 9-5s9 2 9 5-4 5-9 5m-7-3-3-2 3-3"/><path d="m12 3 4 2v5l-4 2-4-2V5z"/>',bolt:'<path d="m14 2-9 12h6l-1 8 10-13h-6z"/>'};function tn(s,e=18){return`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${b_[s]}</svg>`}var E_='<svg class="pa-mark" viewBox="0 0 52 40" aria-hidden="true"><path fill="currentColor" d="M12 2h23l4 7-7 13H19l-8 15H0zm8 7-4 7h11l4-7z" fill-rule="evenodd"/><path fill="var(--emerald)" d="m32 16 10-2 9 22H39l-2-6H23l5-8h6z"/></svg>',Fa=`<span class="pa-lockup">${E_}<b>PACK ATTACK<sup>\xAE</sup></b></span>`,rr=s=>s?"disabled":"";function za(s,e){return`<main class="race-home" aria-label="Menu principal">
    <header class="pa-mast"><div class="pa-signature">${Fa}<i></i><span>CITEO <em>ARCADE</em></span></div>
      <nav class="mast-nav" aria-label="Menu du jeu">
        <button id="btn-records" aria-label="Classement" ${rr(s)}>${tn("trophy")}<span>Classement</span></button>
        <button id="btn-options" aria-label="Options" ${rr(s)}>${tn("sliders")}<span>Options</span></button>
        <button class="mast-sound" id="btn-sound" aria-label="${e?"Activer":"Couper"} le son" aria-pressed="${e}" ${rr(s)}>${tn(e?"mute":"sound")}</button>
      </nav>
    </header>
    <section class="race-poster" aria-labelledby="poster-title">
      <div class="poster-ink" aria-hidden="true"></div>
      <span class="print-register r-one" aria-hidden="true"></span><span class="print-register r-two" aria-hidden="true"></span>
      <div class="poster-copy">
        <div class="poster-kicker"><b><i class="racing-slashes"></i> AR\xC8NE 01</b><span></span> TRI OR DIE</div>
        <h1 id="poster-title"><span>PACK</span><span>ATTACK<sup>\xAE</sup></span></h1>
        <p class="poster-desc">La course d\u2019obstacles o\xF9 l\u2019emballage est le pilote.</p>
        <div class="race-facts"><span>${tn("flag",15)}12 COUREURS</span><i></i><span>${tn("circuit",15)}9 SECTEURS</span></div>
        <div class="poster-actions"><button class="launch-button" id="btn-play" ${rr(s)}>${s?"CHARGEMENT":"JOUER"} ${tn("arrow",25)}</button>
          <button class="manual-button" id="btn-help" ${rr(s)}>${tn("keys",19)} Commandes</button></div>
        ${s?'<div class="boot-status" aria-live="polite"><div id="boot-bar"></div><span id="boot-lbl">PR\xC9PARATION DE L\u2019AR\xC8NE\u2026</span></div>':""}
      </div>
      <div class="poster-spec"><span class="spec-num">01</span><div><small>FACTION \xC0 L\u2019HONNEUR</small><b>THE RECYCLERS</b></div><span class="spec-bars" aria-hidden="true"></span></div>
      <span class="poster-print-id">PA\u201401 &nbsp; / &nbsp; S\xC9RIE \xC9MERAUDE</span>
    </section>
    <section class="team-deck" aria-label="S\xE9lection rapide d\u2019une faction"><div class="deck-legend"><h2><i></i> LES FACTIONS</h2><span class="legend-rule"></span><small>GRILLE DE D\xC9PART <b>/ 06</b></small></div>
      <div class="team-row">${Zt.map((t,n)=>`<button class="team-pass" data-team="${n}" style="--livery:${t.colorHex}" ${rr(s)} aria-label="Ouvrir le garage : ${t.name}">
        <span class="team-ghost" aria-hidden="true">${t.id}</span><span class="team-id">F\u2014${t.id}</span>${tn("go",13)}
        <img src="${Hn(`assets/art/roster/${t.id}.webp`)}" alt="" width="256" height="284" draggable="false"><strong>${t.name.replace("THE ","")}</strong>
      </button>`).join("")}</div>
    </section>
    <footer class="pa-colophon"><span><i></i> ${s?"INITIALISATION":"SYST\xC8ME PR\xCAT"}</span><span class="colophon-rule"></span><span>R\xC9DUIRE <em>/</em> R\xC9EMPLOYER <em>/</em> RECYCLER</span><i class="end-check" aria-hidden="true"></i></footer>
  </main>`}function or(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new lt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Lf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Lf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Lf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new gt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Nh(s,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Jr||e===Na){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Jr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ha=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);o=Vi.resolveURL(l,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Zr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Bf){try{o[nt.KHR_BINARY_GLTF]=new nu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new lu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new zh;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new iu(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new su;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new ru;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function M_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fh=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],en);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ir(h),l.distance=u;break;case"spot":l=new Pa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},zh=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(e,t,n){let i=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,qe))}return Promise.all(i)}},Hh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new j(a,a)}return Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,qe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(a[0],a[1],a[2],en),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,qe)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},jh=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qh=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},eu=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},tu=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==In.TRIANGLES&&l.mode!==In.TRIANGLE_STRIP&&l.mode!==In.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new Ge,g=new L,p=new vt,E=new L(1,1,1),v=new ua(m.geometry,m.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&E.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(g,p,E));for(let _ in c)if(_==="_COLOR_0"){let D=c[_];v.instanceColor=new An(D.array,D.itemSize,D.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Lt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Bf="glTF",Qr=12,Df={JSON:1313821514,BIN:5130562},nu=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Qr,r=new DataView(e,Qr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Df.JSON){let l=new Uint8Array(e,Qr+o,a);this.content=n.decode(l)}else if(c===Df.BIN){let l=Qr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=au[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=au[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ar[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,en,d)})})}},su=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ru=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},ka=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,E=1-g,v=p-d+u;for(let _=0;_!==a;_++){let D=o[x+_+a],T=o[x+_+c]*h,A=o[m+_+a],S=o[m+_]*h;r[_]=E*D+v*T+g*A+p*S}return r}},S_=new vt,ou=class extends ka{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return S_.fromArray(r).normalize().toArray(r),r}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nf={9728:Gt,9729:Kt,9984:yh,9985:Cr,9986:Ds,9987:Yn},Uf={33071:Sn,33648:Ur,10497:Yt},Uh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T_={CUBICSPLINE:void 0,LINEAR:qs,STEP:Ys},Oh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function w_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),s.DefaultMaterial}function as(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function A_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function R_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function C_(s){let e,t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bh(t.attributes):e=s.indices+":"+Bh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Bh(s.targets[n]);return e}function Bh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function cu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var I_=new Ge,lu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new tr(this.options.manager):this.textureLoader=new La(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return as(r,a,i),gi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Vi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Uh[i.type],a=ar[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new gt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Uh[i.type],l=ar[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(E);v||(x=new l(a,p*f,i.count*f/h),v=new Hr(x,f/h),t.cache.add(E,v)),g=new kr(v,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new gt(x,c,m);if(i.sparse!==void 0){let p=Uh.SCALAR,E=ar[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,D=new E(o[1],v,i.sparse.count*p),T=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,S=D.length;A<S;A++){let y=D[A];if(g.setX(y,T[A*c]),c>=2&&g.setY(y,T[A*c+1]),c>=3&&g.setZ(y,T[A*c+2]),c>=4&&g.setW(y,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Nf[d.magFilter]||Kt,h.minFilter=Nf[d.minFilter]||Yn,h.wrapS=Uf[d.wrapS]||Yt,h.wrapT=Uf[d.wrapT]||Yt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==Kt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new qt(x);g.needsUpdate=!0,d(g)}),t.load(Vi.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),gi(u,o),u.userData.mimeType=o.mimeType||P_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Wr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Vr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return fe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=i[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],en),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,qe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nt);let h=r.alphaMode||Oh.OPAQUE;if(h===Oh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Oh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new j(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Rt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rt){let u=r.emissiveFactor;a.emissive=new ue().setRGB(u[0],u[1],u[2],en)}return r.emissiveTexture!==void 0&&o!==Rt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,qe)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&as(i,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Of(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=C_(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Of(new lt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?w_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,E=l[f];if(g.mode===In.TRIANGLES||g.mode===In.TRIANGLE_STRIP||g.mode===In.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ca(x,E):new Me(x,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===In.TRIANGLE_STRIP?p.geometry=Nh(p.geometry,Na):g.mode===In.TRIANGLE_FAN&&(p.geometry=Nh(p.geometry,Jr));else if(g.mode===In.LINES)p=new pa(x,E);else if(g.mode===In.LINE_STRIP)p=new Qs(x,E);else if(g.mode===In.LINE_LOOP)p=new ma(x,E);else if(g.mode===In.POINTS)p=new ga(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&R_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gi(p,r),g.extensions&&as(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&as(i,u[0],r),u[0];let d=new ht;r.extensions&&as(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(Pe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Bi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ge;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ha(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,E=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let E=0,v=d.length;E<v;E++){let _=d[E],D=f[E],T=m[E],A=x[E],S=g[E];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let y=n._createAnimationTracks(_,D,T,A,S);if(y)for(let b=0;b<y.length;b++)p.push(y[b])}return new Ra(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,I_)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Gr:l.length>1?h=new ht:l.length===1?h=l[0]:h=new Lt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),gi(h,r),r.extensions&&as(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ht;n.name&&(r.name=i.createUniqueName(n.name)),gi(r,n),n.extensions&&as(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof dn||d instanceof qt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Xi[r.path]===Xi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Xi[r.path]){case Xi.weights:l=di;break;case Xi.rotation:l=fi;break;case Xi.position:case Xi.scale:l=pi;break;default:switch(n.itemSize){case 1:l=di;break;case 2:case 3:default:l=pi;break}break}let h=i.interpolation!==void 0?T_[i.interpolation]:qs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Xi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof fi?ou:ka;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function L_(s,e,t){let n=e.attributes,i=new un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=cu(ar[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=cu(ar[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new an;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Of(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=au[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return st.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),gi(s,e),L_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?A_(s,e.targets,t):s})}var hu=new WeakMap;async function Ff(){let s=await fetch(Hn("assets/art/plant/field-indices.bin"));if(!s.ok)throw Error("Index de d\xE9tail indisponible");let e=await s.arrayBuffer(),t=new DataView(e).getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,t-8)));return(i,r)=>r.scene.traverse(o=>{if(!(o instanceof Me)||hu.has(o.geometry))return;let a=r.parser.associations.get(o),c=a&&n[`${i}:${a.meshes}:${a.primitives??0}`];if(!c)return;let l=o.geometry,h=new lt;for(let[x,g]of Object.entries(l.attributes))h.setAttribute(x,g);let[u,d,f]=c,m=f===2?new Uint16Array(e,t+u,d):new Uint32Array(e,t+u,d);h.setIndex(new gt(m,1)),l.boundingSphere||l.computeBoundingSphere(),h.boundingSphere=l.boundingSphere,h.boundingBox=l.boundingBox,hu.set(l,h)})}var Ga=class{surfaces=[];proxies=new WeakMap;staticSlots=[];actorSlots=[];glass=new Set;portrait=!1;fluid=!1;proxy=e=>{if(!(e instanceof fe))return e;let t=this.proxies.get(e);if(t)return t;let n=new wa({color:e.color,map:e.map,vertexColors:e.vertexColors,emissive:e.emissive,emissiveMap:e.emissiveMap,emissiveIntensity:e.emissiveIntensity,lightMap:e.lightMap,lightMapIntensity:e.lightMapIntensity,transparent:e.transparent,opacity:e.opacity,depthWrite:e.depthWrite,side:e.side,alphaMap:e.alphaMap,alphaTest:e.alphaTest,polygonOffset:e.polygonOffset,polygonOffsetFactor:e.polygonOffsetFactor,polygonOffsetUnits:e.polygonOffsetUnits});return n.name=e.name+" / fluide",this.proxies.set(e,n),n};slot(e){let t=e.geometry,n=hu.get(t);if(!n)return null;let i=t.boundingSphere;return{mesh:e,hi:t,lo:n,center:i.center.clone().applyMatrix4(e.matrixWorld),distance:35+i.radius*1.4}}plant(e){e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(!(t instanceof Me))return;this.surfaces.push({mesh:t,hi:t.material});let n=this.slot(t);n&&this.staticSlots.push(n)}),this.setFluid(this.fluid)}cast(e,t=!1){this.actorSlots=[],this.glass.clear(),this.portrait=t;for(let n of e)n.traverse(i=>{if(!(i instanceof Me))return;let r=this.slot(i);r&&(r.center=n.position,r.distance=16,this.actorSlots.push(r));for(let o of Array.isArray(i.material)?i.material:[i.material])o instanceof ot&&(o.transmission>0||o.userData.clearGlass)&&(o.userData.clearGlass??=o.transmission,this.glass.add(o))});this.glassQuality()}glassQuality(){let e=this.portrait&&!this.fluid;for(let t of this.glass)t.transmission=e?t.userData.clearGlass:0,t.opacity=e?1:.85,t.transparent=!e,t.depthWrite=e,t.needsUpdate=!0}setFluid(e){this.fluid=e,this.glassQuality();for(let t of this.surfaces)e&&!t.lo&&(t.lo=Array.isArray(t.hi)?t.hi.map(this.proxy):this.proxy(t.hi)),t.mesh.material=e?t.lo:t.hi}update(e){for(let t of this.staticSlots)t.mesh.geometry=this.fluid||e.position.distanceToSquared(t.center)>t.distance**2?t.lo:t.hi;for(let t of this.actorSlots)t.mesh.geometry=!this.portrait&&(this.fluid||e.position.distanceToSquared(t.center)>t.distance**2)?t.lo:t.hi}};var D_=["precast_color","precast_normal","precast_orm","powder_color","powder_normal","powder_orm","alloy_color","alloy_normal","alloy_orm","rubber_normal","rubber_orm"],zf=D_.map(s=>({key:`industrial_${s}`,file:`assets/textures/env/pass04/${s}.png`,linear:!s.endsWith("_color")}));function Hf(s){function e(f){let m=`industrial_${f}`,x=s.get(m);if(!x)throw new Error(`Missing industrial surface texture ${m}`);return x}let t=e("precast_orm"),n=new fe({name:"Precast concrete",map:e("precast_color"),normalMap:e("precast_normal"),normalScale:new j(.62,.62),roughness:1,roughnessMap:t,aoMap:t,aoMapIntensity:.78,metalness:0,envMapIntensity:.9}),i=n.clone();i.name="Warm precast concrete",i.color.setHex(15656149);let r={map:e("powder_color"),normalMap:e("powder_normal"),roughnessMap:e("powder_orm"),metalness:.06,envMapIntensity:1.08},o=new fe({...r,name:"Textured charcoal powder coat",color:4411729,normalScale:new j(.68,.68),roughness:1}),a=new ot({...r,name:"Emerald machine enamel",color:Pn.emeraldGreenInt,normalScale:new j(.39,.39),roughness:.78,clearcoat:.34,clearcoatRoughness:.28}),c=new fe({...r,name:"Safety yellow powder coat",color:16760601,normalScale:new j(.34,.34),roughness:.76}),l=new ot({...r,name:"Industrial white folded cladding",color:14804191,normalScale:new j(.38,.38),roughness:.88,clearcoat:.19,clearcoatRoughness:.39}),h=new ot({name:"Directional brushed alloy",color:14804198,map:e("alloy_color"),normalMap:e("alloy_normal"),normalScale:new j(.46,.68),roughness:.85,roughnessMap:e("alloy_orm"),metalness:.92,anisotropy:.37,envMapIntensity:1.42}),u=new ot({name:"Solar-control industrial glazing",color:3560026,roughness:.175,ior:1.54,specularIntensity:1,clearcoat:.47,clearcoatRoughness:.145,envMapIntensity:1.56}),d=new fe({name:"Moulded industrial rubber",color:2436395,normalMap:e("rubber_normal"),normalScale:new j(.68,.68),roughness:1,roughnessMap:e("rubber_orm"),metalness:0,envMapIntensity:.58});return{concrete:n,concreteWarm:i,structure:o,enamel:a,safety:c,alloy:h,cladding:l,glass:u,rubber:d}}var N_=["Kit_Crate_Yellow","Kit_Crate_Emerald","Kit_Pipe_Cluster","Kit_Floodlight_Mast","Kit_Speaker_Mast","Kit_Conveyor_End","Kit_Curved_Viaduct_Arch"],Va=class{gltfLoader=new Ha;texLoader=new tr;async loadAll(e){let t=new Map,n=new Map,i=new Map,r=new Map,o=new Map,a=[...zf,{key:"mill_transfers",file:"assets/art/plant/mill-transfers.webp"},{key:"mill_finish",file:"assets/art/plant/mill-finish.png",linear:!0},{key:"start07_bounce_grid",file:"assets/textures/env/start07-bounce-grid.png",clampV:!0},{key:"start07_bounce_ramp",file:"assets/textures/env/start07-bounce-ramp.png",clampV:!0},{key:"concrete_track_norm",file:"assets/textures/env/concrete_track_norm.png",linear:!0},{key:"concrete_track_rough",file:"assets/textures/env/concrete_track_rough.png",linear:!0},{key:"concrete_wall",file:"assets/textures/env/concrete_wall.png"},{key:"concrete_wall_norm",file:"assets/textures/env/concrete_wall_norm.png",linear:!0},{key:"window_industrial_glow",file:"assets/textures/env/window_industrial_glow.png"},{key:"foil_crinkle_norm",file:"assets/textures/env/foil_crinkle_norm.png",linear:!0},{key:"sweeper_zone_decal",file:"assets/textures/env/sweeper_zone_decal.png"},{key:"sky_atmosphere",file:"assets/art/plant/valley-dome.webp",clampV:!0},{key:"plant_atlas",file:"assets/art/plant/enamel-atlas.webp",clampV:!0},{key:"parcel_stock",file:"assets/art/plant/parcel-stock.webp"},{key:"finish_checkered",file:"assets/textures/env/finish_checkered.png"},{key:"conveyor_belt",file:"assets/art/plant/rollers-drive.webp"},{key:"conveyor_belt_norm",file:"assets/art/plant/rollers-normal.png",linear:!0},{key:"conveyor_reverse",file:"assets/art/plant/rollers-return.webp"},{key:"boost_pad",file:"assets/textures/env/boost_pad.png"},{key:"hazard_stripes",file:"assets/textures/env/hazard_stripes.png"},{key:"sign_chevrons",file:"assets/textures/env/sign_chevrons.png"},{key:"billboard_pack_attack",file:"assets/textures/env/billboard_pack_attack.png"}],c=Zt.length+11+Zt.length*4+a.length,l=0,h=S=>{l+=1,e?.(Math.min(100,Math.round(l/c*100)),S)},u=await Ff();await Promise.all(Zt.map(async S=>{let y=await this.gltfLoader.loadAsync(S.modelFile);u(S.modelFile.split("/").pop().replace(".glb",""),y),t.set(S.id,y.scene),h(`Mod\xE8le ${S.name}`)}));let[d,f,m,x,g,p,E,v,_,D,T]=await Promise.all([this.gltfLoader.loadAsync("assets/models/accessories.glb").then(S=>(h("Accessoires"),S)),this.gltfLoader.loadAsync("assets/models/toolroom_02.glb").then(S=>(h("Outillages articul\xE9s"),S)),this.gltfLoader.loadAsync("assets/models/fan_propeller.glb").then(S=>(h("Ventilateur G\xE9ant"),S)),this.gltfLoader.loadAsync("assets/models/industrial_kit.glb").then(S=>(h("Architecture Industrielle"),S)),this.gltfLoader.loadAsync("assets/models/descent_receiving_drum.glb").then(S=>(h("Tambour de r\xE9ception"),S)),this.gltfLoader.loadAsync("assets/models/descent_granulator.glb").then(S=>(h("Granulateur"),S)),this.gltfLoader.loadAsync("assets/models/start06_banks.glb").then(S=>(h("Terrasses de tri"),S)),this.gltfLoader.loadAsync("assets/models/start08_arch.glb").then(S=>(h("Portique TRI OR DIE"),S)),this.gltfLoader.loadAsync("assets/models/start08_robots.glb").then(S=>(h("Bras de tri de la grille"),S)),this.gltfLoader.loadAsync("assets/models/cyclone_cy03.glb").then(S=>(h("S\xE9parateurs cycloniques"),S)),this.gltfLoader.loadAsync("assets/models/baler_pc02.glb").then(S=>(h("Presses \xE0 balles"),S))]);for(let[S,y]of[["toolroom_02",f],["start06_banks",E],["start08_arch",v],["start08_robots",_],["cyclone_cy03",D],["baler_pc02",T],["descent_granulator",p],["descent_receiving_drum",g]])u(S,y);for(let S of os){if(!S.nodeName)continue;let y=d.scene.getObjectByName(S.nodeName);y&&n.set(S.id,y)}for(let S of N_){let y=x.scene.getObjectByName(S);y&&(y.position.set(0,0,0),i.set(S,y))}let A=[];for(let S of Zt)for(let y=0;y<4;y++){let b=`${S.id}_${y}`,M=S.slug==="can"&&y===0?"skin_01_hero08.png":`skin_${b}.png`;A.push(this.texLoader.loadAsync(`assets/textures/skins/${M}`).then(P=>{P.colorSpace=qe,P.flipY=!1,P.wrapS=Yt,P.wrapT=Sn,P.anisotropy=8,r.set(b,P),h(`Skin ${b}`)}))}return await Promise.all(A),await Promise.all(a.map(async S=>{let y=await this.texLoader.loadAsync(S.file);y.colorSpace=S.linear?Mn:qe,y.wrapS=Yt,y.wrapT=S.clampV?Sn:Yt,y.anisotropy=8,o.set(S.key,y),h(S.key)})),{characterTemplates:t,accessoryTemplates:n,toolroom:f.scene,fanTemplate:m.scene,startingGrid:{banks:E.scene,arch:v.scene,robots:_.scene},cyclone:D.scene,baler:T.scene,descentReceiver:g.scene,descentGranulator:p.scene,industrialKit:i,skinTextures:r,envTextures:o}}};var Wa=class{ctx=null;masterGain=null;musicGain=null;sfxGain=null;buffers=new Map;currentMusicSource=null;currentMusicKey=null;windSource=null;windGain=null;masterVol=.85;musicVol=.58;sfxVol=.82;muted=!1;audioFiles={music_menu:"assets/audio/music_menu.mp3",music_race:"assets/audio/music_race.mp3",impact_alu:"assets/audio/impact_alu.mp3",impact_glass:"assets/audio/impact_glass.mp3",impact_plastic:"assets/audio/impact_plastic.mp3",impact_foil_bag:"assets/audio/impact_foil_bag.mp3",jump:"assets/audio/jump.mp3",land:"assets/audio/land.mp3",dash:"assets/audio/dash.mp3",boost_pad:"assets/audio/boost_pad.mp3",sort_success:"assets/audio/sort_success.mp3",sort_wrong:"assets/audio/sort_wrong.mp3",countdown_beep:"assets/audio/countdown_beep.mp3",countdown_go:"assets/audio/countdown_go.mp3",checkpoint:"assets/audio/checkpoint.mp3",respawn:"assets/audio/respawn.mp3",finish_fanfare:"assets/audio/finish_fanfare.mp3",ui_hover:"assets/audio/ui_hover.mp3",ui_click:"assets/audio/ui_click.mp3",wind_descent:"assets/audio/wind_descent.mp3"};rawArrayBuffers=new Map;async preload(){await Promise.all(Object.entries(this.audioFiles).map(async([t,n])=>{try{let i=await fetch(Hn(n));i.ok&&this.rawArrayBuffers.set(t,await i.arrayBuffer())}catch{}}));let e=()=>{this.ensureContext()};window.addEventListener("pointerdown",e,{once:!1}),window.addEventListener("keydown",e,{once:!1})}ensureContext(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.syncGains(),this.decodeAllLoaded()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}async decodeAllLoaded(){if(this.ctx){for(let[e,t]of this.rawArrayBuffers.entries())if(!this.buffers.has(e))try{let n=await this.ctx.decodeAudioData(t.slice(0));this.buffers.set(e,n)}catch{}this.currentMusicKey&&!this.currentMusicSource&&this.playMusic(this.currentMusicKey)}}syncGains(){if(!this.masterGain||!this.musicGain||!this.sfxGain||!this.ctx)return;let e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,e,.02),this.musicGain.gain.setTargetAtTime(this.musicVol,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVol,e,.02)}playMusic(e){if(this.currentMusicKey=e,!this.ensureContext()||!this.ctx||!this.musicGain)return;let t=this.buffers.get(e);if(!t)return;if(this.currentMusicSource){try{this.currentMusicSource.stop()}catch{}this.currentMusicSource.disconnect(),this.currentMusicSource=null}let n=this.ctx.createBufferSource();n.buffer=t,n.loop=!0,n.connect(this.musicGain),n.start(0),this.currentMusicSource=n}playSfx(e,t=1,n=1){if(!this.ensureContext()||!this.ctx||!this.sfxGain)return;let i=this.buffers.get(e);if(!i)return;let r=this.ctx.createBufferSource();r.buffer=i,r.playbackRate.value=n;let o=this.ctx.createGain();o.gain.value=t,r.connect(o),o.connect(this.sfxGain),r.start(0)}updateSpeedWind(e,t){if(!this.ctx||!this.sfxGain)return;let n=this.buffers.get("wind_descent");if(!n)return;(!this.windSource||!this.windGain)&&(this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,this.windGain.connect(this.sfxGain),this.windSource=this.ctx.createBufferSource(),this.windSource.buffer=n,this.windSource.loop=!0,this.windSource.connect(this.windGain),this.windSource.start(0));let i=Math.max(0,Math.min(1,(e-14.5)/11)),r=t?Math.max(.28,i*.65):i*.35;this.windGain.gain.setTargetAtTime(r,this.ctx.currentTime,.08),this.windSource.playbackRate.setTargetAtTime(.85+i*.55,this.ctx.currentTime,.08)}};var eo=[[42,0],[102,-52],[157,5],[230,5],[304,-86],[403,-86],[490,-176],[591,-176],[675,-85],[778,-85],[866,0],[965,0],[1023,54],[1083,-29],[1157,78],[1230,92],[1420,92]];function uu(s){for(let e=1;e<eo.length;e++){let[t,n]=eo[e];if(s>t)continue;let[i,r]=eo[e-1],o=Math.max(0,(s-i)/(t-i)),a=o*o*(3-2*o);return(r+(n-r)*a)*Math.PI/180}return eo[eo.length-1][1]*Math.PI/180}var Yi=new Float64Array(1379),cr=new Float64Array(Yi.length);cr[0]=-42;for(let s=1;s<Yi.length;s++){let e=uu(42+s-.5);Yi[s]=Yi[s-1]-Math.sin(e),cr[s]=cr[s-1]-Math.cos(e)}function fn(s){let e=-s;if(e<=42)return{x:0,z:s,yaw:0};let t=Math.min(Yi.length-2,Math.floor(e)-42),n=e-42-t;return{x:Yi[t]+(Yi[t+1]-Yi[t])*n,z:cr[t]+(cr[t+1]-cr[t])*n,yaw:uu(e)}}function kn(s){return-s<=42?0:uu(-s)}function bt(s,e,t,n){let i=fn(n);return s.set(i.x+Math.cos(i.yaw)*e,t,i.z-Math.sin(i.yaw)*e),s}function lr(s,e){let t=(kn(e-.35)-kn(e+.35))/.7;return Math.max(.55,1+s*t)}var du=[{id:1,name:"GRILLE DE D\xC9PART",subtitle:"TRI OR DIE \xB7 AR\xC8NE 01",zStart:19,zEnd:-36},{id:2,name:"CHICANES M\xC9CANIQUES",subtitle:"CELLULES DE COMPRESSION",zStart:-36,zEnd:-158},{id:3,name:"CONVOYEURS CROIS\xC9S",subtitle:"CONTREFLUX ET PASSERELLE EXPRESS",zStart:-158,zEnd:-296},{id:4,name:"GALERIES DE LEVAGE",subtitle:"PONTS MOBILES ET VOIES LAT\xC9RALES",zStart:-296,zEnd:-434},{id:5,name:"USINE DE TRI ROBOTIS\xC9E",subtitle:"PORTIQUES CITEO 3R",zStart:-434,zEnd:-604},{id:6,name:"VIRAGES DU COMPACTEUR",subtitle:"CROISEMENTS \xC0 ROULEAUX",zStart:-604,zEnd:-796},{id:7,name:"ASCENSION M\xC9CANIQUE",subtitle:"ESCALADE +32 M\xC8TRES",zStart:-796,zEnd:-964},{id:8,name:"LA DESCENTE \xC9CRASANTE",subtitle:"PLONG\xC9E HAUTE VITESSE",zStart:-964,zEnd:-1156},{id:9,name:"SPRINT FINAL & ARRIV\xC9E",subtitle:"QUALIFICATION FINALE",zStart:-1156,zEnd:-1385}],fu=12,Gf=-6.65,kf=7.8,Vf=[4,2,6,0,7,8,10,1,3,5,9,11],Xa=[...[-3.99,-2.66,-1.33,0,1.33,2.66,3.99].map(s=>({x:s,z:10.6})),...[-5.68,-3.42,-1.14,1.16,3.35].map(s=>({x:s,z:6.5}))],Tt=-1335;function Oe(s,e,t,n,i,r,o,a,c=0,l="LR",h=!1,u=0){let d=c<0||u!==0?"conveyor_fwd":c>0?"conveyor_rev":h?"downhill":"concrete";return{id:s,section:e,xCenter:i,width:r,zStart:t,zEnd:n,yStart:o,yEnd:a,surface:d,conveyorVelZ:c,conveyorVelX:u,hasLeftRail:l.includes("L"),hasRightRail:l.includes("R"),isDownhill:h}}var Pt=[{id:"s1_start",section:1,xCenter:0,width:2*kf,zStart:19,zEnd:-10,yStart:0,yEnd:0,surface:"start_grid",hasLeftRail:!0,hasRightRail:!0},{id:"s1_ascent",section:1,xCenter:0,width:2*kf,zStart:-10,zEnd:-23,yStart:0,yEnd:3,surface:"start_ramp",hasLeftRail:!0,hasRightRail:!0},{id:"s1_land",section:1,xCenter:0,width:22,zStart:-23,zEnd:-36,yStart:3,yEnd:3,surface:"concrete",hasLeftRail:!0,hasRightRail:!0},Oe("s2_drop",2,-36,-56,0,15,3,0),Oe("s2_machine_run",2,-56,-102,-.8,13.8,0,0),Oe("s2_cross_load",2,-102,-122,0,14,0,0,0,"LR",!1,2.8),Oe("s2_roller_rise",2,-122,-144,1.2,13.8,0,2),Oe("s2_split_apron",2,-144,-162,0,17.4,2,2),Oe("s3_conv_L",3,-162,-250,-5.5,5.9,2,2,-3.25,"L"),Oe("s3_conv_R",3,-162,-203,5.5,6.2,2,2,-1.5,"R"),Oe("s3_conv_R_reverse",3,-208,-250,5.5,6.2,2,2,1.75,"R"),Oe("s3_transfer",3,-202.9,-208.1,2.4,12.3,2,2,0,"R",!1,-2.9),Oe("s3_short_launch",3,-162,-186,0,4.6,2,3.2,-3.6,""),Oe("s3_short_span",3,-190,-224,0,4.6,3.48,3.65,-4.8,""),Oe("s3_short_return",3,-228,-254,0,4.6,3.4,2.35,-4.4,""),Oe("s3_lower_feed",3,-250,-270,0,17.4,2,4),Oe("s3_gate_deck",3,-270,-298,0,19,4,4),...[-4.9,4.9].flatMap((s,e)=>[Oe(`s4_gallery_${e}`,4,-298,-337,s,5.8,4,4.6,e?-1.5:-2,e?"R":"L"),Oe(`s4_gallery_rise_${e}`,4,-337,-382,s,5.8,4.6,6.5,0,e?"R":"L"),Oe(`s4_gallery_out_${e}`,4,-382,-405,s,6.1,6.5,6.6,-2.1,e?"R":"L")]),Oe("s4_short_in",4,-298,-321,0,4.5,4,5.1,-3.5,""),Oe("s4_short_bridge",4,-354,-375,0,4.6,5.8,6.4,-4.4,""),Oe("s4_short_out",4,-379,-407,0,4.6,6.48,6.6,-4.2,""),Oe("s4_factory_dock",4,-405,-434,0,20.4,6.6,7),Oe("s5_hall_in",5,-434,-516,0,20.8,7,7),Oe("s5_belt_C",5,-439,-522,0,4.8,7.07,7.07,-3.2,""),Oe("s5_hall_gates",5,-516,-574,0,26,7,7),...[-8.5,8.5].map((s,e)=>Oe(`s5_belt_feed_${e}`,5,-516,-545,s,4.9,7.05,7.26,-2.25,"")),Oe("s5_exit_ramp",5,-574,-604,0,16,7,9),Oe("s6_approach",6,-604,-640,.9,14.3,9,9.5),Oe("s6_cross_A",6,-640,-652,.9,14.3,9.5,9.7,0,"LR",!1,-3.6),Oe("s6_collar",6,-652,-689,2.3,13.5,9.7,10.2),Oe("s6_transfer_pit",6,-689,-716,0,17,10.2,10.5),Oe("s6_cross_B",6,-716,-729,-1.3,14.5,10.5,10.6,0,"LR",!1,4),Oe("s6_outfeed",6,-729,-765,-1.3,13.5,10.6,11),Oe("s6_service_dock",6,-765,-796,0,15.8,11,11),...[-4.6,4.6].map((s,e)=>Oe(`s7_hoist_lower_${e}`,7,-796,-844,s,6.3,11,18,e?-3.3:-3.8,e?"R":"L")),Oe("s7_short_lift_in",7,-796,-817,0,3.7,11,14.45,-4.5,""),Oe("s7_short_lift_out",7,-821,-844,0,3.7,14.65,18,-4.5,""),Oe("s7_terrace",7,-844,-867,0,16,18,18),Oe("s7_stairs_left",7,-867,-916,-4.3,6.4,18,25,-3.9,"L"),Oe("s7_stairs_right",7,-867,-916,4.3,6.4,18,25,-2.4,"R"),Oe("s7_upper_exchange",7,-916,-931,0,15.9,25,25),Oe("s7_hoist_ramp",7,-931,-950,-.8,13.2,25,32,-3.5),Oe("s7_summit",7,-950,-964,0,16.4,32,32),Oe("s8_crest",8,-964,-983,0,16.4,32,29.8,0,"LR",!0),Oe("s8_bank_L",8,-983,-1044,-4.5,6.8,29.8,18.1,0,"L",!0),Oe("s8_bank_R",8,-983,-1044,4.5,6.8,29.8,18.1,-2.2,"R",!0),Oe("s8_short_drop",8,-987,-1008,0,3.8,29.12,25,-4,"",!0),Oe("s8_short_land",8,-1012,-1046,0,3.8,23.85,17.6,-4,"",!0),Oe("s8_exchange",8,-1044,-1074,0,16.3,18.1,12.35,0,"LR",!0),Oe("s8_sluice",8,-1074,-1118,1.3,14.1,12.35,3.85,0,"LR",!0),Oe("s8_runoff",8,-1118,-1141,-.8,15.1,3.85,2.15,0,"LR",!0),Oe("s8_final_collar",8,-1141,-1156,0,17,2.15,2),Oe("s9_entry",9,-1156,-1188,0,17,2,2),Oe("s9_side_L",9,-1188,-1248,-5.35,6.1,2,2,-1.1,"L"),Oe("s9_side_R",9,-1188,-1248,5.35,6.1,2,2,-1.1,"R"),Oe("s9_short_C",9,-1192.2,-1243.8,0,4.2,2.55,2.55,-4.6,""),Oe("s9_rise",9,-1248,-1320,0,20.6,2,4),{...Oe("s9_finish",9,-1320,-1385,0,22,4,4),surface:"finish"}],xi=[{id:"mp_short_shuttle",xBase:0,yBase:5.27,zStart:-324.3,zEnd:-337.5,width:4.5,moveAxis:"x",amplitude:1.18,freq:.31,phase:.3},{id:"mp_short_lift",xBase:0,yBase:5.49,zStart:-340.7,zEnd:-351,width:4.55,moveAxis:"y",amplitude:.31,freq:.45,phase:1.1}],cs=[{id:"b_s2_1",x:-4.5,yBase:1.65,z:-45,width:4.6,height:1.9,depth:1.5,style:"hazard"},{id:"b_s2_2",x:4.6,yBase:0,z:-72,width:4.5,height:1.9,depth:1.5,style:"hazard"},{id:"b_s2_3",x:-3.9,yBase:0,z:-96,width:3.7,height:1.2,depth:1.5,style:"emerald"},{id:"b_s3_h1",x:-5.5,yBase:2,z:-186,width:3.25,height:.82,depth:.8,style:"hazard"},{id:"b_s3_h2",x:-5.6,yBase:2,z:-230,width:3.75,height:.82,depth:.8,style:"hazard"},{id:"b_s3_h3",x:0,yBase:3.55,z:-212,width:3.1,height:.65,depth:.8,style:"emerald"},{id:"b_s5_divL",x:-4.2,yBase:7,z:-550,width:1.1,height:4.8,depth:18,style:"divider"},{id:"b_s5_divR",x:4.2,yBase:7,z:-550,width:1.1,height:4.8,depth:18,style:"divider"},{id:"b_s6_1",x:6.5,yBase:9.9,z:-668,width:3.2,height:2,depth:1.6,style:"hazard"},{id:"b_s6_2",x:-5.8,yBase:10.75,z:-746,width:3.25,height:2,depth:1.6,style:"hazard"},{id:"b_s8_1",x:-6.65,yBase:26.9,z:-998,width:2.4,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_2",x:6.6,yBase:21.96,z:-1024,width:2.4,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_3",x:0,yBase:16.56,z:-1052,width:3.8,height:2.2,depth:1.6,style:"emerald"},{id:"b_s8_4L",x:-4.8,yBase:10.8,z:-1082,width:2.7,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_4R",x:6.7,yBase:10.8,z:-1082,width:2.5,height:2.2,depth:1.6,style:"hazard"}],ls=[{id:"sw_s2_1",x:0,yBase:3,z:-30,armRadius:4.15,angularVel:1.75},{id:"sw_s2_2",x:-2.9,yBase:0,z:-84,armRadius:2.35,angularVel:-1.85},{id:"sw_s3_R",x:6.7,yBase:2,z:-216,armRadius:2.05,angularVel:2.05,scale:.76},{id:"sw_s6_E",x:-2.4,yBase:9.75,z:-656,armRadius:2.75,angularVel:-1.9},{id:"sw_s6_W",x:2.9,yBase:10.66,z:-735,armRadius:2.55,angularVel:1.9},{id:"sw_s7_1",x:-4.7,yBase:18,z:-854,armRadius:2.8,angularVel:1.95},{id:"sw_s8_1",x:-5.8,yBase:24.43,z:-1011,armRadius:2.25,angularVel:2.15},{id:"sw_s8_2",x:4.2,yBase:13.51,z:-1068,armRadius:3.2,angularVel:-2.2},{id:"sw_s9_L",x:-6.7,yBase:2,z:-1218,armRadius:2,angularVel:2.1,scale:.78},{id:"sw_s9_R",x:6.7,yBase:2,z:-1218,armRadius:2,angularVel:-2.1,scale:.78}],yi=[{id:"cargo_s3_merge",cargo:"CARDBOARD",xBase:.2,yBase:2,z:-206,width:1.85,height:.8,depth:1.4,amplitudeX:4.8,freq:.31,phase:.8},{id:"cargo_s3_left",cargo:"CARDBOARD",xBase:-5.7,yBase:2,z:-177,width:1.35,height:.82,depth:1.35,amplitudeX:1.4,freq:.34,phase:1.4},{id:"pb_s2_1",cargo:"CARDBOARD",xBase:-1.1,yBase:0,z:-111,width:2.25,height:.91,depth:1.45,amplitudeX:4.2,freq:.32,phase:0},{id:"pb_s2_2",cargo:"CARDBOARD",xBase:1.4,yBase:0,z:-120,width:2.45,height:.92,depth:1.5,amplitudeX:3.9,freq:.37,phase:3.14},{id:"pb_s5_1",cargo:"CARDBOARD",xBase:-6,yBase:7,z:-464,width:2.6,height:1,depth:1.6,amplitudeX:4.5,freq:.5,phase:.5},{id:"pb_s5_2",cargo:"CARDBOARD",xBase:6,yBase:7,z:-504,width:2.4,height:.94,depth:1.6,amplitudeX:4.5,freq:.5,phase:3.6},{id:"pb_s6_C",xBase:0,yBase:10.55,z:-722,width:2.65,height:.88,depth:1.55,amplitudeX:5.1,freq:.3,phase:1.2},{id:"pb_s7_1",cargo:"CARDBOARD",xBase:-4.8,yBase:19.86,z:-880,width:1.8,height:.8,depth:1.25,amplitudeX:1.4,freq:.35,phase:0},{id:"pb_s7_2",cargo:"CARDBOARD",xBase:4.8,yBase:22.43,z:-898,width:1.8,height:.8,depth:1.25,amplitudeX:1.4,freq:.35,phase:3.14},{id:"pb_s7_3",cargo:"CARDBOARD",xBase:0,yBase:25,z:-922,width:2.45,height:.9,depth:1.5,amplitudeX:4.5,freq:.35,phase:1.57},{id:"pb_s8_cargo",cargo:"CARDBOARD",xBase:2.5,yBase:7.71,z:-1098,width:2,height:.81,depth:1.5,amplitudeX:4.4,freq:.34,phase:2.2}],hs=[{id:"rol_s6_E",x:5.5,yCenter:10.29,z:-680,width:5.8,radius:.52,spinSpeed:5.5},{id:"rol_s6_W",x:-4.5,yCenter:11.25,z:-758,width:5.6,radius:.52,spinSpeed:-5.5},{id:"rol_s7_1",x:4.6,yCenter:14.05,z:-814,width:4.2,radius:.54,spinSpeed:5.5},{id:"rol_s7_2",x:-4.6,yCenter:16.65,z:-832,width:4.2,radius:.54,spinSpeed:-5.5}],us=[{id:"rob_start_L",xBase:-13.2,yBase:2.2,zBase:-9.5,facingYaw:-1.15,sweepAmpYaw:.45,freq:.35,phase:0,reachRadius:3.6,decorativeOnly:!0},{id:"rob_start_R",xBase:13.2,yBase:2.2,zBase:-9.5,facingYaw:1.15,sweepAmpYaw:.45,freq:.35,phase:2.1,reachRadius:3.6,decorativeOnly:!0},{id:"rob_s5_1",xBase:-8.6,yBase:7,zBase:-454,facingYaw:Math.PI*.5,sweepAmpYaw:.72,freq:.46,phase:0,reachRadius:3.5},{id:"rob_s5_2",xBase:8.6,yBase:7,zBase:-480,facingYaw:-Math.PI*.5,sweepAmpYaw:.72,freq:.46,phase:1.8,reachRadius:3.5},{id:"rob_s5_3",xBase:-8.6,yBase:7,zBase:-508,facingYaw:Math.PI*.5,sweepAmpYaw:.75,freq:.5,phase:3.1,reachRadius:3.5},{id:"rob_s5_4",xBase:0,yBase:7,zBase:-528,facingYaw:0,sweepAmpYaw:.95,freq:.54,phase:.9,reachRadius:3.4}],to=[{id:"fan_s2_scenic",x:-14.2,yBase:1,z:-68,rotY:1.35,spinSpeed:4.2,windForceX:0,windForceZ:0,windRange:0},{id:"fan_s4_L",x:-13.5,yBase:4.2,z:-338,rotY:1.57,spinSpeed:4.8,windForceX:2.4,windForceZ:0,windRange:14},{id:"fan_s4_R",x:13.5,yBase:5.4,z:-366,rotY:-1.57,spinSpeed:4.8,windForceX:-2.4,windForceZ:0,windRange:14},{id:"fan_s6_E",x:20.5,yBase:9.8,z:-668,rotY:-1.57,spinSpeed:5.2,windForceX:-3.2,windForceZ:0,windRange:15},{id:"fan_s7_wind",x:-12.8,yBase:18,z:-854,rotY:1.57,spinSpeed:5.4,windForceX:3.4,windForceZ:0,windRange:16},{id:"fan_s8_L",x:-14.5,yBase:20,z:-1036,rotY:.85,spinSpeed:6.2,windForceX:0,windForceZ:0,windRange:0},{id:"fan_s8_R",x:14.5,yBase:10,z:-1090,rotY:-.85,spinSpeed:6.2,windForceX:0,windForceZ:0,windRange:0}],ds=[{id:"bp_s2_apex",x:-3.2,y:.04,z:-70,width:3.4,length:4.8},{id:"bp_s3_mid",x:0,y:3.02,z:-236,width:3.6,length:4.8},{id:"bp_s4_risk",x:0,y:6.13,z:-364,width:3.4,length:4.6},{id:"bp_s6_apex",x:4.1,y:9.96,z:-668,width:3.4,length:4.8},{id:"bp_s7_top",x:0,y:32.04,z:-958,width:4.4,length:4.8},{id:"bp_s8_1",x:5.6,y:28.1,z:-992,width:3.6,length:5.4,slopePitchRad:-.19},{id:"bp_s8_2",x:-5.6,y:19.67,z:-1036,width:3.6,length:5.4,slopePitchRad:-.19},{id:"bp_s8_3",x:1.3,y:10.28,z:-1085,width:4,length:5.6,slopePitchRad:-.19},{id:"bp_s9_short",x:0,y:2.65,z:-1218,width:3.6,length:5},{id:"bp_s9_finL",x:-5.4,y:3.72,z:-1308,width:3.6,length:5,slopePitchRad:.028},{id:"bp_s9_finR",x:5.4,y:3.72,z:-1308,width:3.6,length:5,slopePitchRad:.028}],ln=[{id:"sp_s3_jaune",x:-5.5,yBase:4,z:-286,width:7.4,height:4.6,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s3_reemploi",x:5.5,yBase:4,z:-286,width:7.4,height:4.6,kind:"REEMPLOI",label:"R\xC9EMPLOI"},{id:"sp_s5_jaune",x:-8.5,yBase:7,z:-550,width:7.4,height:5.2,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s5_optique",x:0,yBase:7,z:-550,width:7.2,height:5.2,kind:"OPTIQUE",label:"TRI OPTIQUE"},{id:"sp_s5_reemploi",x:8.5,yBase:7,z:-550,width:7.4,height:5.2,kind:"REEMPLOI",label:"R\xC9EMPLOI"},{id:"sp_s9_jaune",x:-5.8,yBase:3,z:-1282,width:7.8,height:4.8,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s9_reemploi",x:5.8,yBase:3,z:-1282,width:7.8,height:4.8,kind:"REEMPLOI",label:"R\xC9EMPLOI"}],no=[{id:"tok_01",x:4.2,y:2.675,z:-42},{id:"tok_02",x:-4.2,y:.8,z:-70},{id:"tok_03",x:0,y:2.8,z:-140},{id:"tok_04",x:-7.6,y:2.9,z:-172},{id:"tok_05",x:7.6,y:2.9,z:-192},{id:"tok_06",x:0,y:2.9,z:-220},{id:"tok_07",x:-6.4,y:5.2,z:-312},{id:"tok_08",x:6.4,y:5.2,z:-312},{id:"tok_09",x:0,y:6.5,z:-364},{id:"tok_10",x:-5.2,y:7.9,z:-468},{id:"tok_11",x:5.2,y:7.9,z:-498},{id:"tok_12",x:0,y:7.9,z:-518},{id:"tok_13",x:9,y:10.6,z:-662},{id:"tok_14",x:-9,y:11.6,z:-742},{id:"tok_15",x:-7.8,y:15.2,z:-820},{id:"tok_16",x:7.8,y:15.2,z:-820},{id:"tok_17",x:0,y:22.2,z:-888},{id:"tok_18",x:-4.5,y:24.8,z:-1006},{id:"tok_19",x:4.5,y:15.5,z:-1058},{id:"tok_20",x:0,y:3.5,z:-1218}],vi=[{index:0,name:"Grille de D\xE9part",zTrigger:16,respawnX:0,respawnY:.6,respawnZ:10},{index:1,name:"Sortie des Chicanes",zTrigger:-142,respawnX:0,respawnY:2.6,respawnZ:-140},{index:2,name:"Ponts Convoyeurs",zTrigger:-278,respawnX:0,respawnY:4.6,respawnZ:-276},{index:3,name:"Usine de Tri CITEO",zTrigger:-422,respawnX:0,respawnY:7.6,respawnZ:-420},{index:4,name:"Virages du Compacteur",zTrigger:-594,respawnX:0,respawnY:9.6,respawnZ:-592},{index:5,name:"Pied de l\u2019Ascension",zTrigger:-788,respawnX:0,respawnY:11.6,respawnZ:-786},{index:6,name:"Sommet +32m (Descente)",zTrigger:-954,respawnX:0,respawnY:32.6,respawnZ:-954},{index:7,name:"Sprint Final",zTrigger:-1150,respawnX:0,respawnY:2.6,respawnZ:-1150}];var U_=new Bi(-1,1,1,-1,0,1),pu=class extends lt{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},O_=new pu,hr=class{constructor(e){this._mesh=new Me(O_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,U_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mu=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,B_=`
  varying vec2 vUv;
  uniform sampler2D cameraDepth;
  uniform mat4 inverseProjection;
  uniform vec2 depthPixel;
  uniform vec2 projectionScale;
  uniform float startContact;

  vec3 viewPosition(vec2 uv, float depth) {
    vec4 p = inverseProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }

  vec2 pixelCenter(vec2 uv) {
    vec2 cell = floor(uv / depthPixel + 0.0001);
    return clamp((cell + 0.5) * depthPixel, depthPixel * 0.5, 1.0 - depthPixel * 0.5);
  }

  vec3 depthOffset(vec2 uv, vec3 p, vec2 axis) {
    vec2 ab = pixelCenter(uv + axis);
    vec2 ba = pixelCenter(uv - axis);
    vec3 a = viewPosition(ab, texture2D(cameraDepth, ab).x) - p;
    vec3 b = p - viewPosition(ba, texture2D(cameraDepth, ba).x);
    return abs(a.z) < abs(b.z) ? a : b;
  }

  void main() {
    vec2 centerUv = pixelCenter(vUv);
    float centerDepth = texture2D(cameraDepth, centerUv).x;
    if (centerDepth >= 0.99995) {
      gl_FragColor = vec4(1.0);
      return;
    }
    vec3 p = viewPosition(centerUv, centerDepth);
    vec3 dx = depthOffset(centerUv, p, vec2(depthPixel.x, 0.0));
    vec3 dy = depthOffset(centerUv, p, vec2(0.0, depthPixel.y));
    vec3 normal = normalize(cross(dx, dy));
    const float rotation = 0.29;
    float occlusion = 0.0;
    float separation = mix(0.035, 0.022, startContact);
    float radius = mix(1.22, 0.92, startContact);
    vec2 stride = projectionScale * radius / max(-p.z * 2.0, 0.05);
    for (int i = 0; i < 12; i++) {
      float angle = float(i) * 0.52359878 + rotation;
      float shell = mod(float(i), 2.0) == 0.0 ? 0.42 : 0.94;
      vec2 probe = centerUv + vec2(cos(angle), sin(angle)) * stride * shell;
      if (any(lessThan(probe, depthPixel)) || any(greaterThan(probe, 1.0 - depthPixel))) continue;
      vec2 uv = pixelCenter(probe);
      vec3 offset = viewPosition(uv, texture2D(cameraDepth, uv).x) - p;
      float range = length(offset);
      float above = max(dot(normal, offset) - separation, 0.0) / max(range, 0.04);
      occlusion += above * (1.0 - smoothstep(0.13, radius, range));
    }
    float contact = 1.0 - min(0.43, occlusion * mix(0.23, 0.28, startContact));
    contact = mix(contact, 1.0, smoothstep(65.0, 112.0, -p.z));
    contact = mix(1.0, contact, smoothstep(0.0, 0.028, vUv.y));
    gl_FragColor = vec4(contact, contact, contact, 1.0);
  }
`,F_=`
  varying vec2 vUv;
  uniform sampler2D sceneColor;
  uniform sampler2D sceneDepth;
  uniform mat4 inverseProjection;
  uniform mat4 projection;
  uniform mat4 cameraWorld;
  uniform vec2 depthPixel;

  vec2 centerOf(vec2 uv) {
    vec2 cell = floor(uv / depthPixel + 0.0001);
    return clamp((cell + 0.5) * depthPixel, depthPixel * 0.5, 1.0 - depthPixel * 0.5);
  }

  vec3 viewPosition(vec2 uv) {
    vec4 p = inverseProjection * vec4(uv * 2.0 - 1.0, texture2D(sceneDepth, uv).x * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }

  vec2 project(vec3 p) {
    vec4 q = projection * vec4(p, 1.0);
    return q.xy / q.w * 0.5 + 0.5;
  }

  // The coatings are applied to these racing slabs only. Their planes are
  // data-driven so a platform change cannot shade props above the course.
  uniform vec4 deckPlanes[20]; // centre XYZ and half length
  uniform vec4 deckFrames[20]; // cos yaw, sin yaw, half width and grade
  uniform int deckCount;

  void main() {
    vec2 uv = centerOf(vUv);
    vec3 p = viewPosition(uv);
    vec3 world = (cameraWorld * vec4(p, 1.0)).xyz;
    if (-p.z > 85.0) discard;
    vec3 floorNormal = vec3(0.0, 1.0, 0.0);
    float amount = 0.0;
    for (int i = 0; i < 20; i++) {
      if (i >= deckCount) break;
      vec4 d = deckPlanes[i];
      vec4 basis = deckFrames[i];
      vec2 delta = world.xz - d.xz;
      float localX = dot(delta, vec2(basis.x, -basis.y));
      float localZ = dot(delta, vec2(basis.y, basis.x));
      if (abs(localZ) >= d.w || abs(localX) > basis.z) continue;
      float deckY = d.y + basis.w * localZ;
      if (abs(world.y - deckY) > 0.035) continue;
      floorNormal = vec3(-basis.y * basis.w, 1.0, -basis.x * basis.w);
      amount = world.z > -24.0 ? 0.29 : 0.38;
      break;
    }
    if (amount < 0.01) discard;

    vec3 normal = normalize(transpose(mat3(cameraWorld)) * floorNormal);
    vec3 ray = reflect(normalize(p), normal);
    float travel = 0.40;
    float lastTravel = travel;
    for (int i = 0; i < 15; i++) {
      travel += 0.38 + float(i) * 0.26;
      vec3 samplePos = p + ray * travel;
      if (samplePos.z > -0.32) break;
      vec2 target = project(samplePos);
      if (any(lessThan(target, vec2(0.006))) || any(greaterThan(target, vec2(0.994)))) break;
      float depthDelta = viewPosition(centerOf(target)).z - samplePos.z;
      if (depthDelta >= 0.0 && depthDelta < 1.25 + travel * 0.037) {
        float lo = lastTravel;
        float hi = travel;
        for (int step = 0; step < 3; step++) {
          float t = (lo + hi) * 0.5;
          vec3 rayP = p + ray * t;
          if (viewPosition(centerOf(project(rayP))).z - rayP.z > 0.0) hi = t; else lo = t;
        }
        target = project(p + ray * hi);
        vec2 edge = min(target, 1.0 - target);
        float edgeFade = smoothstep(0.008, 0.14, min(edge.x, edge.y));
        float fresnel = 0.41 + 0.59 * pow(1.0 - clamp(dot(normal, normalize(-p)), 0.0, 1.0), 4.0);
        float mask = edgeFade * fresnel * amount * (1.0 - smoothstep(7.0, 24.0, travel));
        vec3 sampleColor = texture2D(sceneColor, target).rgb;
        gl_FragColor = vec4(sampleColor * mask, mask);
        return;
      }
      lastTravel = travel;
    }
    discard;
  }
`,z_=`
  varying vec2 vUv;
  uniform sampler2D sceneColor;
  uniform sampler2D sceneDepth;
  uniform sampler2D contactLight;
  uniform sampler2D floorReflection;
  uniform vec2 reflectionPixel;
  uniform vec2 contactPixel;
  uniform float nearClip;
  uniform float farClip;
  uniform vec2 depthPixel;
  uniform vec3 focusBand;

  float viewDistance(vec2 uv) {
    float z = texture2D(sceneDepth, uv).x;
    return nearClip * farClip / (farClip - (farClip - nearClip) * z);
  }

  vec3 colorWithDepthOfField(float distance) {
    vec3 sharp = texture2D(sceneColor, vUv).rgb;
    if (focusBand.z <= 0.0 || distance <= focusBand.x) return sharp;

    float defocus = smoothstep(focusBand.x, focusBand.y, distance);
    vec2 spread = depthPixel * (focusBand.z * defocus);
    float tolerance = max(0.70, distance * 0.027);
    vec3 total = sharp * 2.0;
    float weight = 2.0;
    // Depth-gate the gathers to prevent the foreground bleeding into the halo.
    const vec2 diagonal = vec2(0.70710678);
    const vec2 directions[8] = vec2[8](
      vec2(1.0,0.0), vec2(-1.0,0.0), vec2(0.0,1.0), vec2(0.0,-1.0),
      diagonal, -diagonal, vec2(diagonal.x,-diagonal.y), vec2(-diagonal.x,diagonal.y)
    );
    for (int i = 0; i < 8; i++) {
      vec2 uv = clamp(vUv + directions[i] * spread, depthPixel * 0.5, 1.0 - depthPixel * 0.5);
      float delta = abs(distance - viewDistance(uv));
      float sameLayer = 1.0 - smoothstep(tolerance, tolerance * 2.6, delta);
      total += texture2D(sceneColor, uv).rgb * sameLayer;
      weight += sameLayer;
    }
    return mix(sharp, total / weight, defocus);
  }

  void main() {
    vec2 grid = vUv / contactPixel - 0.5;
    vec2 cell = (floor(grid) + 0.5) * contactPixel;
    vec2 fraction = fract(grid);
    float distance = viewDistance(vUv);
    float value = 0.0;
    float weight = 0.0;
    for (int x = 0; x <= 1; x++) {
      for (int y = 0; y <= 1; y++) {
        vec2 offset = vec2(float(x),float(y));
        vec2 uv = cell + offset * contactPixel;
        vec2 weights = mix(1.0 - fraction, fraction, offset);
        float w = weights.x * weights.y;
        w *= exp(-abs(distance - viewDistance(uv)) * (9.0 / max(1.0, distance * 0.025)));
        value += texture2D(contactLight, uv).r * w;
        weight += w;
      }
    }
    float ao = weight > 0.0001 ? value / weight : 1.0;
    // The seal coat is satin. Broaden the low-resolution reflection lobe
    // instead of exposing isolated ray hits as sharp mirrored markings.
    vec2 spread = reflectionPixel * vec2(2.25, 1.55);
    vec4 reflected = texture2D(floorReflection, vUv) * 0.28;
    reflected += texture2D(floorReflection, vUv + vec2(spread.x, 0.0)) * 0.12;
    reflected += texture2D(floorReflection, vUv - vec2(spread.x, 0.0)) * 0.12;
    reflected += texture2D(floorReflection, vUv + vec2(0.0, spread.y)) * 0.12;
    reflected += texture2D(floorReflection, vUv - vec2(0.0, spread.y)) * 0.12;
    reflected += texture2D(floorReflection, vUv + spread) * 0.06;
    reflected += texture2D(floorReflection, vUv - spread) * 0.06;
    reflected += texture2D(floorReflection, vUv + vec2(spread.x, -spread.y)) * 0.06;
    reflected += texture2D(floorReflection, vUv + vec2(-spread.x, spread.y)) * 0.06;
    vec3 color = colorWithDepthOfField(distance);
    color = color * (1.0 - reflected.a * 0.23) + reflected.rgb * 0.51;
    vec3 shaded = color * mix(vec3(0.96,0.97,1.0), vec3(1.0), ao) * ao;
    gl_FragColor = vec4(shaded, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Ya=class{color=new xn(1,1,{type:Wi,samples:4,depthTexture:new js(1,1,hi)});contact=new xn(1,1,{minFilter:Gt,magFilter:Gt,depthBuffer:!1});reflection=new xn(1,1,{type:Wi,depthBuffer:!1,minFilter:Kt,magFilter:Kt});reflectionMaterial;gloss;clearColor=new ue;depthPixel=new j;contactPixel=new j;reflectionPixel=new j;focusBand=new L;blurBand=new L;blurPixelDensity=1;projectionScale=new j;ambient;output;deckProbes=Pt.filter(e=>e.surface==="start_grid"||e.surface==="start_ramp"||e.isDownhill).flatMap(e=>{let t=e.zStart-e.zEnd,n=e.isDownhill?Math.ceil(t/4):1,i=(e.yEnd-e.yStart)/-t;return Array.from({length:n},(r,o)=>{let a=e.zStart-t*(o+.5)/n,c=bt(new L,e.xCenter,e.yStart+i*(a-e.zStart),a),l=kn(a);return{station:a,center:new rt(c.x,c.y,c.z,t*.5/n+.16),frame:new rt(Math.cos(l),Math.sin(l),e.width*.5,i)}})});station=0;probeBand=1/0;constructor(e){this.ambient=new hr(new Ft({vertexShader:mu,fragmentShader:B_,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{cameraDepth:{value:this.color.depthTexture},inverseProjection:{value:e.projectionMatrixInverse},depthPixel:{value:this.depthPixel},projectionScale:{value:this.projectionScale},startContact:{value:0}}})),this.reflectionMaterial=new Ft({vertexShader:mu,fragmentShader:F_,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{sceneColor:{value:this.color.texture},sceneDepth:{value:this.color.depthTexture},inverseProjection:{value:e.projectionMatrixInverse},projection:{value:e.projectionMatrix},cameraWorld:{value:e.matrixWorld},depthPixel:{value:this.depthPixel},deckPlanes:{value:Array.from({length:20},()=>new rt)},deckFrames:{value:Array.from({length:20},()=>new rt)},deckCount:{value:0}}}),this.gloss=new hr(this.reflectionMaterial),this.output=new hr(new Ft({vertexShader:mu,fragmentShader:z_,depthTest:!1,depthWrite:!1,uniforms:{sceneColor:{value:this.color.texture},sceneDepth:{value:this.color.depthTexture},contactLight:{value:this.contact.texture},contactPixel:{value:this.contactPixel},floorReflection:{value:this.reflection.texture},reflectionPixel:{value:this.reflectionPixel},nearClip:{value:e.near},farClip:{value:e.far},depthPixel:{value:this.depthPixel},focusBand:{value:this.blurBand}}}))}setCourseStation(e){this.station=e;let t=Math.floor(e/7);if(t===this.probeBand)return;this.probeBand=t;let n=e-13,i=this.deckProbes.filter(o=>Math.abs(o.station-n)<38).sort((o,a)=>Math.abs(o.station-n)-Math.abs(a.station-n)).slice(0,20),r=this.reflectionMaterial.uniforms;r.deckCount.value=i.length,i.forEach((o,a)=>{r.deckPlanes.value[a].copy(o.center),r.deckFrames.value[a].copy(o.frame)})}setFocusBand(e,t,n){this.focusBand.set(e,t,n)}resize(e,t){this.blurPixelDensity=t/1080;let n=Math.ceil(e/2),i=Math.ceil(t/2);this.color.setSize(e,t),this.contact.setSize(n,i),this.reflection.setSize(Math.ceil(e/3),Math.ceil(t/3)),this.reflectionPixel.set(1/this.reflection.width,1/this.reflection.height),this.depthPixel.set(1/e,1/t),this.contactPixel.set(1/n,1/i)}render(e,t,n,i){let r=e.info.autoReset;e.info.autoReset=!1,e.info.reset();try{e.setRenderTarget(this.color),e.render(t,n);let o=n.projectionMatrix.elements;this.projectionScale.set(o[0],o[5]),this.ambient.material.uniforms.startContact.value=Pe.smoothstep(this.station,-48,-20),e.setRenderTarget(this.contact),this.ambient.render(e),e.setRenderTarget(this.reflection),e.getClearColor(this.clearColor);let a=e.getClearAlpha();if(e.setClearColor(0,0),e.clear(),e.setClearColor(this.clearColor,a),this.station>-38||this.station<-938&&this.station>-1140){let c=e.autoClear;e.autoClear=!1;try{this.gloss.render(e)}finally{e.autoClear=c}}e.setRenderTarget(null),this.blurBand.copy(this.focusBand),this.blurBand.z*=i?this.blurPixelDensity:0,this.output.render(e)}finally{e.setRenderTarget(null),e.info.autoReset=r}}};var qa=class{renderer;scene;camera;sunLight;rimLight;hemiLight;quality="HIGH";detail=new Ga;softwareGL;depthOfFieldEnabled=!0;contactLighting;practical=new ir(16757598,0,18,2);locations=[{x:0,y:8.4,z:-5.28,power:105},{x:-3.5,y:14.6,z:-513,power:86},{x:0,y:14.54,z:-548.86,power:89},{x:-3,y:31.7,z:-1094,power:120},{x:0,y:13.36,z:-1123.2,power:105}];drawingBuffer=new j;sunOffset=new L(-43,47,26);startSunOffset=new L(-34,32,29);sunBaseColor=new ue(16772558);startSunColor=new ue(16772046);skyBaseColor=new ue(15529727);startSkyColor=new ue(13756159);bounceBaseColor=new ue(8492679);startBounceColor=new ue(12299410);constructor(e){this.renderer=new oa({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});let t=this.renderer.getContext(),n=t.getExtension("WEBGL_debug_renderer_info"),i=n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):"";this.softwareGL=/swiftshader|llvmpipe|softpipe|software rasterizer/i.test(i),this.renderer.outputColorSpace=qe,this.renderer.toneMapping=xh,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mh,this.scene=new zr,this.scene.background=new ue(2656492),this.scene.fog=new aa(12310236,.0036),this.camera=new kt(55,16/9,.25,2800),this.contactLighting=new Ya(this.camera),this.hemiLight=new Ca(15529727,10525068,.78),this.scene.add(this.hemiLight),this.sunLight=new rs(16773596,2.76),this.sunLight.position.copy(this.sunOffset),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=165;let r=31;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-3e-4,this.sunLight.shadow.normalBias=.018,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new rs(14478079,.57),this.rimLight.position.set(42,23,-31),this.scene.add(this.rimLight,this.practical),this.buildProceduralEnvironmentMap(),this.softwareGL?this.setQuality("PERFORMANCE"):this.handleResize(),window.addEventListener("resize",()=>this.handleResize())}buildProceduralEnvironmentMap(){let e=new Js(this.renderer);e.compileEquirectangularShader();let t=new zr,n=new ui(42,32,20),i=n.attributes.position,r=[],o=new ue(3635387),a=new ue(8959459),c=new ue(14479615),l=new ue(3554629),h=new ue(47224),u=new ue;for(let g=0;g<i.count;g++){let p=i.getY(g)/42,E=i.getX(g)/42;p>=0?p<.25?u.copy(c).lerp(a,p/.25):u.copy(a).lerp(o,Math.pow((p-.25)/.75,.75)):(u.copy(c).lerp(l,Math.min(1,Math.abs(p)*3.2)),Math.abs(E)>.52&&u.lerp(h,.16)),r.push(u.r,u.g,u.b)}n.setAttribute("color",new Xe(r,3));let d=new Rt({vertexColors:!0,side:Bt});t.add(new Me(n,d));let f=new Me(new ui(4.4,16,12),new Rt({color:new ue(7.2,6.6,5.2)}));f.position.set(19,28,20),t.add(f);let m=new Rt({color:new ue(1.65,1.72,1.82),side:Nt});for(let[g,p,E,v]of[[-24,10,-18,.6],[26,9,-20,-.6],[0,12,-32,0]]){let _=new Me(new Ze(18,6),m);_.position.set(g,p,E),_.rotation.y=v,t.add(_)}let x=e.fromScene(t,.02);this.scene.environment=x.texture,this.scene.environmentIntensity=.53,n.dispose(),d.dispose(),m.dispose(),e.dispose()}setQuality(e){this.quality=e,this.detail.setFluid(e==="PERFORMANCE"),e==="HIGH"?(this.renderer.shadowMap.enabled=!0,this.sunLight.shadow.mapSize.set(2048,2048)):e==="MEDIUM"?(this.renderer.shadowMap.enabled=!0,this.sunLight.shadow.mapSize.set(1024,1024)):this.renderer.shadowMap.enabled=!1,this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null,this.handleResize()}updateSunTarget(e,t,n){this.contactLighting.setCourseStation(n);let i=Math.round(e*2)*.5,r=Math.round(t*2)*.5,o=Math.round(n*2)*.5-9;bt(this.sunLight.target.position,i,r,o),this.sunLight.target.updateMatrixWorld();let a=Pe.smoothstep(n,-44,-13);this.sunLight.position.copy(this.sunOffset).lerp(this.startSunOffset,a),this.sunLight.position.add(this.sunLight.target.position),this.sunLight.color.copy(this.sunBaseColor).lerp(this.startSunColor,a),this.sunLight.intensity=Pe.lerp(2.76,3.05,a),this.hemiLight.color.copy(this.skyBaseColor).lerp(this.startSkyColor,a),this.scene.environmentRotation.y=-1.34*a,this.hemiLight.groundColor.copy(this.bounceBaseColor).lerp(this.startBounceColor,a);let c=this.locations[0];for(let l of this.locations)Math.abs(n-l.z)<Math.abs(n-c.z)&&(c=l);bt(this.practical.position,c.x,c.y,c.z),this.practical.intensity=c.power*(1-Pe.smoothstep(Math.abs(n-c.z),21,43))}handleResize(){let e=window.innerWidth||1920,t=window.innerHeight||1080;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix();let n=this.quality==="HIGH"?2:this.quality==="MEDIUM"?1.5:1,i=this.quality==="HIGH"?3686400:this.quality==="MEDIUM"?2304e3:this.softwareGL?32e4:1048576;if(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n,Math.sqrt(i/(e*t)))),this.renderer.setSize(e,t,!1),this.quality==="HIGH"){let r=this.renderer.getDrawingBufferSize(this.drawingBuffer);this.contactLighting.resize(r.x,r.y)}}setDepthOfField(e,t=0,n=0){if(e==="off"){this.contactLighting.setFocusBand(0,0,0);return}if(e==="garage"){this.contactLighting.setFocusBand(8,36,5.2);return}let i=Math.min(n,35);this.contactLighting.setFocusBand(Pe.lerp(65+.65*i,38,t),Pe.lerp(145+1.4*i,87,t),Pe.lerp(1.55,4.6,t))}render(){this.detail.update(this.camera),this.quality==="HIGH"?this.contactLighting.render(this.renderer,this.scene,this.camera,this.depthOfFieldEnabled):this.renderer.render(this.scene,this.camera)}};var ve={fixedDt:.016666666666666666,substeps:2,colliderRadius:.46,colliderHeight:1.2,runSpeed:12.6,backwardSpeed:7.2,groundAccel:58,groundBrake:68,airAccel:26,lateralResponsiveness:15,gravityUp:26,gravityDown:29.5,jumpVelocity:9.3,coyoteTime:.11,jumpBufferTime:.12,dashSpeed:26,dashDuration:.2,dashCooldown:1.5,padBoostSpeed:23.2,padBoostDuration:.85,portalSuperBoostSpeed:24.8,portalSuperBoostDuration:1.25,downhillTargetSpeed:20.8,downhillMaxBoostSpeed:25.8,downhillSlopeGravityPush:16.5,groundSnapDistance:.42,racerBounceRestitution:.52,racerPushImpulse:6.2,maxKnockbackSpeed:18.5,hitStunDuration:.22,fallAbyssMargin:9.5};function io(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=Math.sin(t),i=Math.cos(t)*s.freq*Math.PI*2,r=s.moveAxis==="x"?s.xBase+n*s.amplitude:s.xBase,o=s.moveAxis==="y"?s.yBase+n*s.amplitude:s.yBase,a=s.moveAxis==="x"?i*s.amplitude:0,c=s.moveAxis==="y"?i*s.amplitude:0;return{x:r,y:o,vx:a,vy:c}}function so(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=s.xBase+Math.sin(t)*s.amplitudeX,i=Math.cos(t)*s.freq*Math.PI*2*s.amplitudeX;return{x:n,vx:i}}function ro(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=s.facingYaw+Math.sin(t)*s.sweepAmpYaw,i=.5+.5*Math.sin(t*2),r=s.reachRadius*(.82+.18*Math.cos(t)),o=Math.sin(n),a=Math.cos(n),c=s.xBase+o*r,l=s.zBase+a*r,h=s.yBase+.65+(1-i)*1.45;return{yaw:n,dip:i,clawX:c,clawY:h,clawZ:l,dirX:o,dirZ:a}}function yn(s,e,t,n=1/0){let i=-9999,r=!1,o=0,a=0,c=0,l=0,h=!1,u=0,d=.26;for(let f=0;f<Pt.length;f++){let m=Pt[f];if(e<=m.zStart+d&&e>=m.zEnd-d){let x=m.width*.5+d;if(Math.abs(s-m.xCenter)<=x){let g=m.zStart-m.zEnd,p=g>.001?Math.min(1,Math.max(0,(m.zStart-e)/g)):0,E=m.yStart+p*(m.yEnd-m.yStart);E>=i&&E<=n&&(i=E,r=!0,o=m.conveyorVelX??0,a=m.conveyorVelZ??0,c=0,l=0,h=!!m.isDownhill,u=g>.001?(m.yEnd-m.yStart)/-g:0)}}}for(let f=0;f<xi.length;f++){let m=xi[f];if(e<=m.zStart+d&&e>=m.zEnd-d){let x=io(m,t);Math.abs(s-x.x)<=m.width*.5+d&&x.y>=i&&x.y<=n&&(i=x.y,r=!0,o=0,a=0,c=x.vx,l=x.vy,h=!1,u=0)}}return{found:r,y:i,convVx:o,convVz:a,platVx:c,platVy:l,isDownhill:h,slopeDyDz:u}}var Ka=class{events=[];createRacerState(e,t,n,i,r,o,a,c){return{index:e,isPlayer:t,callsign:n,faction:Zt[i],skinIndex:r,accessoryIndex:o,x:a,y:0,z:c,vx:0,vy:0,vz:0,facingYaw:0,grounded:!0,onDownhill:!1,coyoteTimer:ve.coyoteTime,jumpBufferTimer:0,dashTimer:0,dashCooldownTimer:0,boostTimer:0,boostTargetSpeed:0,hitStunTimer:0,obstacleRecoveryTimer:0,respawnInvulnTimer:0,boostEnergy:2,draftStrength:0,triScore:0,correctSorts:0,checkpointIndex:0,bestProgressZ:c,progressMetric:0,finished:!1,finishTime:0,finalRank:0,liveRank:e+1,usedPortals:new Set,collectedTokens:new Set,impactWobble:0,squash:0,bumpCooldown:0}}step(e,t,n,i,r){this.events.length=0;let o=i/ve.substeps;r&&this.updateDraft(e,i);for(let a=0;a<ve.substeps;a++){let c=n-i+(a+1)*o;for(let l=0;l<e.length;l++)this.stepSingleRacer(e[l],t[l],c,o,r&&a===0,r);this.resolveRacerToRacerCollisions(e)}return this.updateRankings(e),this.events}updateDraft(e,t){for(let n of e){let i=0;if(!n.finished&&n.grounded&&n.vz<-8&&n.hitStunTimer<=0)for(let r of e){let o=n.z-r.z,a=Math.abs(r.x-n.x);o<2||o>8||a>=.9||Math.abs(r.y-n.y)>=1.4||r.finished||r.vz>-9||(i=Math.max(i,(1-a/.9)*Math.min(1,(8-o)/2)))}n.draftStrength+=(i-n.draftStrength)*Math.min(1,5*t)}}stepSingleRacer(e,t,n,i,r,o){if(e.dashCooldownTimer=Math.max(0,e.dashCooldownTimer-i),e.hitStunTimer=Math.max(0,e.hitStunTimer-i),e.obstacleRecoveryTimer=Math.max(0,e.obstacleRecoveryTimer-i),e.respawnInvulnTimer=Math.max(0,e.respawnInvulnTimer-i),e.bumpCooldown=Math.max(0,e.bumpCooldown-i),e.impactWobble=Math.max(0,e.impactWobble-i*e.faction.animStyle.wobbleDecay),e.squash+=(0-e.squash)*Math.min(1,i*12),o&&!e.finished&&(e.boostEnergy=Math.min(5,e.boostEnergy+i*.14)),!o){let A=yn(e.x,e.z,n);A.found&&(e.y=A.y),e.vx=0,e.vy=0,e.vz=0;return}if(e.finished){e.vx*=Math.max(0,1-i*2.8),e.vz*=Math.max(0,1-i*1.9),e.x+=e.vx*i,e.z=Math.max(-1380,e.z+e.vz*i);let A=yn(e.x,e.z,n);A.found&&e.y<=A.y+.4?(e.y=A.y,e.vy=0,e.grounded=!0):(e.vy-=ve.gravityDown*i,e.y+=e.vy*i);return}r&&(t.jumpPressed&&(e.jumpBufferTimer=ve.jumpBufferTime),t.dashPressed&&e.dashTimer<=0&&e.hitStunTimer<=0&&(e.dashCooldownTimer<=0||e.boostEnergy>=1)&&(e.dashCooldownTimer>0&&e.boostEnergy>=1?e.boostEnergy-=1:e.boostEnergy>=.65&&(e.boostEnergy-=.65),e.dashTimer=ve.dashDuration,e.dashCooldownTimer=ve.dashCooldown,e.squash=-.22,this.events.push({racerIndex:e.index,kind:"DASH",x:e.x,y:e.y,z:e.z}))),e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-i),e.grounded?e.coyoteTimer=ve.coyoteTime:e.coyoteTimer=Math.max(0,e.coyoteTimer-i);let a=t.moveX,c=t.moveZ,l=Math.hypot(a,c);l>1&&(a/=l,c/=l);let h=Math.cos(t.cameraYaw),u=Math.sin(t.cameraYaw),d=a*h+c*u,f=-a*u+c*h,m=l>.05,x=ve.runSpeed;if(c>.2&&Math.abs(a)<.5&&(x=ve.backwardSpeed),e.onDownhill&&(x=Math.max(x,ve.downhillTargetSpeed)),e.grounded&&!e.onDownhill&&f<-.85&&(x+=e.draftStrength*1.6),e.boostTimer>0&&(e.boostTimer=Math.max(0,e.boostTimer-i),x=Math.max(x,e.boostTargetSpeed)),e.dashTimer>0){e.dashTimer=Math.max(0,e.dashTimer-i);let A=m?Math.atan2(-d,-f):e.facingYaw;e.vx=-Math.sin(A)*ve.dashSpeed,e.vz=-Math.cos(A)*ve.dashSpeed,e.vy<0&&(e.vy*=.5)}else if(e.hitStunTimer<=0){let A=e.grounded?ve.groundAccel:ve.airAccel;if(m){let S=d*x,y=f*x;e.onDownhill&&y>-ve.downhillTargetSpeed*.78&&(y=Math.min(y,-ve.downhillTargetSpeed*.85)),e.vx+=Math.max(-A*i,Math.min(A*i,S-e.vx)),e.vz+=Math.max(-A*i,Math.min(A*i,y-e.vz));let M=Math.atan2(-d,-f)-e.facingYaw;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;e.facingYaw+=M*Math.min(1,i*14)}else if(e.grounded)if(e.onDownhill)e.vz=Math.max(-ve.downhillTargetSpeed,e.vz-ve.downhillSlopeGravityPush*i),e.vx*=Math.max(0,1-i*4);else{let S=Math.hypot(e.vx,e.vz);if(S>.001){let y=Math.min(S,ve.groundBrake*i),b=(S-y)/S;e.vx*=b,e.vz*=b}}}if(e.jumpBufferTimer>0&&e.coyoteTimer>0&&e.hitStunTimer<=0&&(e.vy=ve.jumpVelocity,e.grounded=!1,e.coyoteTimer=0,e.jumpBufferTimer=0,e.squash=-.24,this.events.push({racerIndex:e.index,kind:"JUMP",x:e.x,y:e.y,z:e.z})),!e.grounded){let A=e.vy>0?ve.gravityUp:ve.gravityDown;e.vy-=A*i}for(let A=0;A<to.length;A++){let S=to[A];if(S.windRange>0){let y=Math.abs(e.z-S.z),b=Math.abs(e.x-S.x);if(y<3.6&&b<S.windRange&&Math.abs(e.y-S.yBase)<4.5){let M=1-b/S.windRange;e.vx+=S.windForceX*(.5+.5*M)*i*8}}}let g=e.grounded,p=yn(e.x,e.z,n,e.y+.42),E=g&&p.found?p.convVx+p.platVx:0,v=g&&p.found?p.convVz:0,_=lr(e.x,e.z),D=e.y;e.x+=(e.vx+E)*i,e.z+=(e.vz+v)*i/_,e.y+=e.vy*i,e.z>16.8&&(e.z=16.8,e.vz>0&&(e.vz=0)),this.resolveDeckRailings(e);let T=yn(e.x,e.z,n,Math.max(D,e.y)+(g?ve.groundSnapDistance:.08));if(T.found){let A=g&&e.vy<=.6?ve.groundSnapDistance:.08;e.y<=T.y+A&&e.y>=T.y-1.15&&e.vy<=2.5?(!g&&e.vy<-3.5&&(e.squash=Math.min(.28,Math.abs(e.vy)*.022),this.events.push({racerIndex:e.index,kind:"LAND",x:e.x,y:T.y,z:e.z})),e.y=T.y,e.vy=Math.max(0,T.platVy),e.grounded=!0,e.onDownhill=T.isDownhill):(e.y>T.y+A,e.grounded=!1,e.onDownhill=!1)}else e.grounded=!1,e.onDownhill=!1;this.resolveStaticBarriers(e),e.respawnInvulnTimer<=0&&(this.resolveSweepers(e,n),this.resolvePushers(e,n),this.resolveRollers(e),this.resolveRobotArms(e,n)),this.checkTriggers(e,n)}resolveDeckRailings(e){let t=ve.colliderRadius;for(let n=0;n<Pt.length;n++){let i=Pt[n];if(e.z<=i.zStart+.2&&e.z>=i.zEnd-.2){let r=i.zStart-i.zEnd,o=r>.001?Math.min(1,Math.max(0,(i.zStart-e.z)/r)):0,a=i.yStart+o*(i.yEnd-i.yStart);if(e.y>=a-.5&&e.y<=a+2.2){let c=i.xCenter-i.width*.5+t,l=i.xCenter+i.width*.5-t;i.hasLeftRail&&e.x<c&&e.x>c-1.5&&(e.x=c,e.vx<0&&(e.vx=-e.vx*.35)),i.hasRightRail&&e.x>l&&e.x<l+1.5&&(e.x=l,e.vx>0&&(e.vx=-e.vx*.35))}}}}resolveStaticBarriers(e){let t=ve.colliderRadius;for(let n=0;n<cs.length;n++){let i=cs[n],r=i.yBase+i.height;if(e.y+ve.colliderHeight<i.yBase||e.y>=r-.08){e.vy<=0&&e.y>=r-.16&&e.y<=r+.16&&Math.abs(e.x-i.x)<i.width*.5+t*.7&&Math.abs(e.z-i.z)<i.depth*.5+t*.7&&(e.y=r,e.vy=0,e.grounded=!0);continue}let o=i.width*.5,a=i.depth*.5,c=Math.max(i.x-o,Math.min(i.x+o,e.x)),l=Math.max(i.z-a,Math.min(i.z+a,e.z)),h=e.x-c,u=e.z-l,d=h*h+u*u;if(d<t*t){let f=Math.sqrt(d);if(f>1e-4){let m=h/f,x=u/f,g=t-f;e.x+=m*g,e.z+=x*g;let p=e.vx*m+e.vz*x;p<0&&(e.vx-=m*p*1.25,e.vz-=x*p*1.25)}else e.z+=t}}}applyObstacleKnockback(e,t,n,i=3.6){e.obstacleRecoveryTimer>0||(e.vx=Math.max(-ve.maxKnockbackSpeed,Math.min(ve.maxKnockbackSpeed,t)),e.vz=Math.max(-ve.maxKnockbackSpeed,Math.min(ve.maxKnockbackSpeed,n)),e.vy=Math.max(e.vy,i),e.grounded=!1,e.hitStunTimer=ve.hitStunDuration,e.obstacleRecoveryTimer=ve.hitStunDuration+.24,e.impactWobble=1,e.squash=.28,this.events.push({racerIndex:e.index,kind:"OBSTACLE_HIT",x:e.x,y:e.y,z:e.z}))}resolveSweepers(e,t){let n=ve.colliderRadius;for(let i=0;i<ls.length;i++){let r=ls[i],o=r.scale??1,a=r.yBase+.78*o,c=.32*o;if(Math.abs(e.z-r.z)>r.armRadius+1.2||Math.abs(e.x-r.x)>r.armRadius+1.2)continue;let l=e.x-r.x,h=e.z-r.z,u=Math.hypot(l,h),d=.72*o+n;if(u<d&&e.y<r.yBase+1.35*o&&u>1e-4&&(e.x=r.x+l/u*d,e.z=r.z+h/u*d),e.y>a+c-.04||e.y+ve.colliderHeight<a-c)continue;let f=t*r.angularVel;for(let m=0;m<4;m++){let x=f+m*(Math.PI*.5),g=Math.cos(x),p=-Math.sin(x),E=Math.max(.55*o,Math.min(r.armRadius,l*g+h*p)),v=r.x+g*E,_=r.z+p*E,D=e.x-v,T=e.z-_,A=Math.hypot(D,T),S=n+c;if(A<S){let y=A>1e-4?D/A:-p,b=A>1e-4?T/A:g;e.x=v+y*(S+.06),e.z=_+b*(S+.06);let M=Math.sign(r.angularVel),P=p*M,C=-g*M,R=Math.min(13.5,Math.abs(r.angularVel)*E*1.35+5.5);this.applyObstacleKnockback(e,P*R+y*4.5,C*R+b*4.5,3.8);break}}}}resolvePushers(e,t){let n=ve.colliderRadius;for(let i=0;i<yi.length;i++){let r=yi[i];if(Math.abs(e.z-r.z)>r.depth*.5+n+.5||e.y>r.yBase+r.height||e.y+ve.colliderHeight<r.yBase)continue;let o=so(r,t),a=r.width*.5,c=r.depth*.5,l=Math.max(o.x-a,Math.min(o.x+a,e.x)),h=Math.max(r.z-c,Math.min(r.z+c,e.z)),u=e.x-l,d=e.z-h,f=Math.hypot(u,d);if(f<n){let m=f>1e-4?u/f:Math.sign(o.vx||1),x=f>1e-4?d/f:0;e.x=l+m*(n+.05),e.z=h+x*(n+.05),this.applyObstacleKnockback(e,m*8.5+o.vx*.85,x*6.5,2.8)}}}resolveRollers(e){let t=ve.colliderRadius;for(let n=0;n<hs.length;n++){let i=hs[n];if(Math.abs(e.x-i.x)>i.width*.5+t)continue;let r=e.y+.45-i.yCenter,o=e.z-i.z,a=Math.hypot(r,o),c=i.radius+t*.85;a<c&&(r>i.radius*.45?(e.y=i.yCenter+i.radius+.05,e.vy=Math.max(e.vy,5.2)):(e.z=i.z+Math.max(.4,o/Math.max(.01,a))*(c+.08),this.applyObstacleKnockback(e,e.vx*.5,7.5,3.2)))}}resolveRobotArms(e,t){let n=ve.colliderRadius;for(let i=0;i<us.length;i++){let r=us[i];if(r.decorativeOnly||Math.abs(e.z-r.zBase)>r.reachRadius+2)continue;let o=e.x-r.xBase,a=e.z-r.zBase,c=Math.hypot(o,a);c<1.05+n&&e.y<r.yBase+2.5&&c>1e-4&&(e.x=r.xBase+o/c*(1.05+n),e.z=r.zBase+a/c*(1.05+n));let l=ro(r,t);if(e.y+ve.colliderHeight<l.clawY-.55||e.y>l.clawY+.85)continue;let h=e.x-l.clawX,u=e.z-l.clawZ,d=Math.hypot(h,u);if(d<n+.68){let f=d>1e-4?h/d:l.dirX,m=d>1e-4?u/d:l.dirZ;e.x=l.clawX+f*(n+.74),e.z=l.clawZ+m*(n+.74),this.applyObstacleKnockback(e,f*10.5,m*8.5,4)}}}checkTriggers(e,t){for(let r=0;r<ds.length;r++){let o=ds[r];if(Math.abs(e.x-o.x)<=o.width*.5+.35&&Math.abs(e.z-o.z)<=o.length*.5+.35&&Math.abs(e.y-o.y)<=1.5&&e.boostTimer<ve.padBoostDuration*.65){let a=e.onDownhill?ve.downhillMaxBoostSpeed:ve.padBoostSpeed;e.boostTimer=ve.padBoostDuration,e.boostTargetSpeed=a,e.vz=Math.min(e.vz,-a),e.boostEnergy=Math.min(5,e.boostEnergy+1),e.squash=-.18,this.events.push({racerIndex:e.index,kind:"BOOST_PAD",x:e.x,y:e.y,z:e.z})}}for(let r=0;r<no.length;r++){let o=no[r];e.collectedTokens.has(o.id)||Math.abs(e.x-o.x)<1.15&&Math.abs(e.z-o.z)<1.15&&Math.abs(e.y+.6-o.y)<1.35&&(e.collectedTokens.add(o.id),e.boostEnergy=Math.min(5,e.boostEnergy+1.25),e.triScore+=5,this.events.push({racerIndex:e.index,kind:"TOKEN",x:o.x,y:o.y,z:o.z,pointsDelta:5}))}for(let r=0;r<ln.length;r++){let o=ln[r];if(!e.usedPortals.has(o.id)&&Math.abs(e.z-o.z)<1.8&&Math.abs(e.x-o.x)<o.width*.5&&e.y>=o.yBase-.6&&e.y<=o.yBase+o.height)if(e.usedPortals.add(o.id),o.kind===e.faction.optimalPortal){e.triScore+=25,e.correctSorts+=1,e.boostEnergy=Math.min(5,e.boostEnergy+2),e.boostTimer=ve.portalSuperBoostDuration,e.boostTargetSpeed=ve.portalSuperBoostSpeed,e.vz=Math.min(e.vz,-ve.portalSuperBoostSpeed);let a=o.kind==="BAC_JAUNE"?"TRI BAC JAUNE PARFAIT !":"FILI\xC8RE R\xC9EMPLOI VALID\xC9E !";this.events.push({racerIndex:e.index,kind:"OPTIMAL_SORT",x:e.x,y:e.y,z:e.z,message:`${a} +25 PTS`,subMessage:e.faction.citeoTip,pointsDelta:25})}else if(o.kind==="OPTIQUE")e.triScore+=15,e.correctSorts+=1,e.boostEnergy=Math.min(5,e.boostEnergy+1),e.boostTimer=.85,e.boostTargetSpeed=21,e.vz=Math.min(e.vz,-21),this.events.push({racerIndex:e.index,kind:"OPTIQUE_SORT",x:e.x,y:e.y,z:e.z,message:"TRI OPTIQUE CITEO ! +15 PTS",subMessage:"Capteurs optiques haute pr\xE9cision : flux orient\xE9 !",pointsDelta:15});else{e.vz*=.68;let c=o.kind==="BAC_JAUNE"&&(e.faction.slug==="bottle"||e.faction.slug==="jar")?"ERREUR : LE VERRE NE VA PAS AU BAC JAUNE !":o.kind==="BAC_JAUNE"?"PRIVIL\xC9GIEZ LA STATION RECHARGE !":"EMBALLAGE \xC0 TRIER AU BAC JAUNE !";this.events.push({racerIndex:e.index,kind:"WRONG_SORT",x:e.x,y:e.y,z:e.z,message:c,subMessage:e.faction.citeoTip,pointsDelta:0})}}let n=vi[e.checkpointIndex+1];if(n&&this.crossedSupportedGate(e,n.zTrigger,t)&&(e.checkpointIndex=n.index,this.events.push({racerIndex:e.index,kind:"CHECKPOINT",x:e.x,y:e.y,z:e.z,message:`CHECKPOINT \xB7 ${n.name.toUpperCase()}`})),e.checkpointIndex===vi.length-1&&this.crossedSupportedGate(e,Tt,t)){e.finished=!0,e.finishTime=t,this.events.push({racerIndex:e.index,kind:"FINISH",x:e.x,y:e.y,z:e.z});return}let i=this.estimateReferenceFloorY(e.z);e.y<i-ve.fallAbyssMargin?this.respawnAtCheckpoint(e):n&&e.checkpointIndex<n.index&&e.z<n.zTrigger-12&&this.respawnAtCheckpoint(e)}crossedSupportedGate(e,t,n){if(e.z>t||e.z<t-2||e.vz>=0)return!1;let i=yn(e.x,t,n,e.y+.35);return i.found&&e.y>=i.y-.3&&e.y<=i.y+2.35}respawnAtCheckpoint(e){let t=vi[e.checkpointIndex]??vi[0],n=(e.index%5-2)*1.45;e.x=t.respawnX+n,e.y=t.respawnY,e.z=t.respawnZ,e.vx=0,e.vy=0,e.vz=-4,e.facingYaw=0,e.grounded=!1,e.hitStunTimer=0,e.obstacleRecoveryTimer=0,e.dashTimer=0,e.draftStrength=0,e.respawnInvulnTimer=1.15,this.events.push({racerIndex:e.index,kind:"RESPAWN",x:e.x,y:e.y,z:e.z,message:"RETOUR CHECKPOINT"})}estimateReferenceFloorY(e){let t=9999;for(let n=0;n<Pt.length;n++){let i=Pt[n];if(e<=i.zStart+12&&e>=i.zEnd-12){let r=Math.min(i.yStart,i.yEnd);r<t&&(t=r)}}return t<9e3?t:0}resolveRacerToRacerCollisions(e){let t=ve.colliderRadius*2,n=t*t;for(let i=0;i<e.length;i++){let r=e[i];if(!r.finished)for(let o=i+1;o<e.length;o++){let a=e[o];if(a.finished||Math.abs(r.y-a.y)>1.15)continue;let c=a.x-r.x,l=a.z-r.z,h=c*c+l*l;if(h<n){let u=Math.sqrt(h),d=u>1e-4?c/u:1,f=u>1e-4?l/u:0,m=(t-u)*.5;r.x-=d*m,r.z-=f*m,a.x+=d*m,a.z+=f*m;let x=a.vx-r.vx,g=a.vz-r.vz,p=x*d+g*f;if(p<0){let E=-(1+ve.racerBounceRestitution)*p*.5,v=Math.min(ve.racerPushImpulse,E+1.35);r.vx-=d*v,r.vz-=f*v*.65,a.vx+=d*v,a.vz+=f*v*.65,r.impactWobble=Math.max(r.impactWobble,.55),a.impactWobble=Math.max(a.impactWobble,.55),r.bumpCooldown<=0&&a.bumpCooldown<=0&&Math.abs(p)>3.2&&(r.bumpCooldown=.28,a.bumpCooldown=.28,this.events.push({racerIndex:r.isPlayer?r.index:a.index,kind:"RACER_BUMP",x:(r.x+a.x)*.5,y:(r.y+a.y)*.5,z:(r.z+a.z)*.5}))}}}}}updateRankings(e){let t=0;for(let r=0;r<e.length;r++)e[r].finalRank>t&&(t=e[r].finalRank);let n=e.filter(r=>r.finished&&r.finalRank===0);if(n.length>0){n.sort((r,o)=>r.finishTime-o.finishTime);for(let r of n)t+=1,r.finalRank=t}for(let r=0;r<e.length;r++){let o=e[r];o.bestProgressZ=Math.min(o.bestProgressZ,o.z),o.progressMetric=o.checkpointIndex*2e3+(18-o.z)}let i=[...e].sort((r,o)=>r.finished&&o.finished?r.finalRank-o.finalRank:r.finished?-1:o.finished?1:o.progressMetric-r.progressMetric);for(let r=0;r<i.length;r++)i[r].liveRank=i[r].finished?i[r].finalRank:r+1}};var Za=class{currentYaw=0;smoothFocus=new L(0,1.6,8);smoothPos=new L(0,3.2,17);smoothFov=55;shakeTimer=0;shakeIntensity=0;boostBlend=0;descentBlend=0;bank=0;desiredFocus=new L;desiredPos=new L;worldFocus=new L;triggerImpactShake(e=.22,t=.18){this.shakeIntensity=Math.max(this.shakeIntensity,e),this.shakeTimer=Math.max(this.shakeTimer,t)}snapStartingGrid(){this.smoothPos.set(0,2.12,16.36),this.smoothFocus.set(0,1.14,-13),this.smoothFov=50}snapBehindRacer(e){this.currentYaw=0;let t=Math.max(0,e.faction.heightMeters-1.1)*.65;this.smoothFocus.set(e.x,e.y+1.52+t*.35,e.z-6.4),this.smoothPos.set(e.x,e.y+2.52+t*.55,e.z+5.45+t),this.smoothFov=55,this.boostBlend=0,this.descentBlend=0,this.bank=0,this.shakeTimer=0,this.shakeIntensity=0}updateGameplay(e,t,n,i,r,o,a){if(o){this.snapStartingGrid(),e.fov=this.smoothFov,e.updateProjectionMatrix(),e.position.copy(this.smoothPos),e.lookAt(this.smoothFocus);return}this.currentYaw=n;let c=Math.hypot(t.vx,t.vz),l=Math.max(0,t.faction.heightMeters-1.1)*.65,h=t.dashTimer>0||t.boostTimer>0;this.boostBlend=Pe.damp(this.boostBlend,h?1:0,h?16:5,a);let u=t.z<-954&&t.z>-964&&t.vz<-4;this.descentBlend=Pe.damp(this.descentBlend,t.onDownhill||u?1:0,5,a);let d=Pe.smoothstep(t.z,-44,-10),f=Math.min(73,Pe.lerp(55,52,d)+Math.max(0,c-12.2)*.69+this.descentBlend*5.5+this.boostBlend*7.5);this.smoothFov+=(f-this.smoothFov)*Math.min(1,a*7.5),Math.abs(e.fov-this.smoothFov)>.05&&(e.fov=this.smoothFov,e.updateProjectionMatrix());let m=Pe.lerp(Pe.lerp(5.25,4.1,d),5.8,this.descentBlend)+l-this.boostBlend*.32,x=Pe.lerp(Pe.lerp(2.44,1.86,d),3.38,this.descentBlend)+l*.55+i*3.4,g=-6.6-this.descentBlend*5-this.boostBlend*.8,p=Pe.lerp(Pe.lerp(1.52,1.64,d),-.58,this.descentBlend)+l*.35,E=Math.max(-.85,Math.min(.85,t.vx*.055)),v=this.desiredFocus.set(t.x+E-Math.sin(this.currentYaw)*(-g*.35),t.y+p,t.z+Math.cos(this.currentYaw)*g),_=this.desiredPos.set(t.x+E*.35+Math.sin(this.currentYaw)*m,t.y+x,t.z+Math.cos(this.currentYaw)*m),D=Pe.smoothstep(_.z,-31,-23),T=Pe.lerp(18.5,7.39,D);_.x=Pe.clamp(_.x,-T,T);let A=Math.min(1,a*12),S=t.grounded?Math.min(1,a*10.5):Math.min(1,a*5.8);this.smoothPos.x+=(_.x-this.smoothPos.x)*A,this.smoothPos.z+=(_.z-this.smoothPos.z)*A,this.smoothPos.y+=(_.y-this.smoothPos.y)*S,this.smoothFocus.lerp(v,Math.min(1,a*13.5));let y=yn(this.smoothPos.x,this.smoothPos.z,r,t.y+4.1),b=y.found?Math.max(this.smoothPos.y,y.y+1):this.smoothPos.y;if(bt(e.position,this.smoothPos.x,b,this.smoothPos.z),this.shakeTimer>0){this.shakeTimer=Math.max(0,this.shakeTimer-a);let P=this.shakeIntensity*(this.shakeTimer/.18);e.position.x+=Math.sin(r*57)*P,e.position.y+=Math.cos(r*63)*P*.7,this.shakeTimer===0&&(this.shakeIntensity=0)}bt(this.worldFocus,this.smoothFocus.x,this.smoothFocus.y,this.smoothFocus.z),e.lookAt(this.worldFocus);let M=Pe.clamp(t.vx*-.0025,-.022,.022);this.bank=Pe.damp(this.bank,M,5,a),e.rotateZ(this.bank)}};function _i(s,e){let t=new Map;for(let n of s){let[i,r]=e(n),o={source:n,start:i,end:r};for(let a=Math.floor(r/8);a<=Math.floor(i/8);a++){let c=t.get(a);c||t.set(a,c=[]),c.push(o)}}return n=>t.get(Math.floor(n/8))??[]}var Xf=_i(Pt,s=>[s.zStart+.18,s.zEnd-.18]),Yf=_i(xi,s=>[s.zStart+.18,s.zEnd-.18]),H_=_i(cs,s=>[s.z+s.depth/2+.9,s.z-s.depth/2-.9]),k_=_i(yi,s=>[s.z+s.depth/2+1,s.z-s.depth/2-1]),xu=_i(ls,s=>[s.z+s.armRadius+.9,s.z-s.armRadius-.9]),G_=_i(hs,s=>[s.z+s.radius+.8,s.z-s.radius-.8]),V_=_i(us.filter(s=>!s.decorativeOnly),s=>[s.zBase+s.reachRadius+1.3,s.zBase-s.reachRadius-1.3]),W_=_i(ds,s=>[s.z+s.length/2,s.z-s.length/2]),qf=_i(ln,s=>[s.z+4,s.z-4]),fs=(s,e)=>s<=e.start&&s>=e.end,Ja=(s,e,t)=>Math.min(t,Math.max(e,s));function Kf(s,e){let t=Ja((s.zStart-e)/(s.zStart-s.zEnd),0,1);return{y:s.yStart+(s.yEnd-s.yStart)*t,left:s.xCenter-s.width/2,right:s.xCenter+s.width/2,conveyorX:s.conveyorVelX??0,conveyorZ:s.conveyorVelZ??0,downhill:!!s.isDownhill,moving:!1}}function Zf(s,e){let t=io(s,e);return{y:t.y,left:t.x-s.width/2,right:t.x+s.width/2,conveyorX:t.vx,conveyorZ:0,downhill:!1,moving:!0}}function yu(s,e){let t=[];for(let n of Xf(s))fs(s,n)&&t.push(Kf(n.source,s));for(let n of Yf(s))fs(s,n)&&t.push(Zf(n.source,e));return t}function ur(s,e,t,n){let i;for(let r of Xf(e)){let o=r.source;if(!fs(e,r)||Math.abs(s-o.xCenter)>o.width/2-.04)continue;let a=Kf(o,e);a.y<=n&&(!i||a.y>=i.y)&&(i=a)}for(let r of Yf(e)){if(!fs(e,r))continue;let o=Zf(r.source,t);s>=o.left+.04&&s<=o.right-.04&&o.y<=n&&(!i||o.y>=i.y)&&(i=o)}return i}function oo(s,e,t,n){let i=0;for(let r of H_(t)){let o=r.source;fs(t,r)&&Math.abs(s-o.x)<o.width/2+.63&&e+1.2>=o.yBase&&(i=Math.max(i,o.yBase+o.height-e))}for(let r of k_(t)){let o=r.source;fs(t,r)&&Math.abs(s-so(o,n).x)<o.width/2+.64&&e+1.2>=o.yBase&&(i=Math.max(i,o.yBase+o.height-e))}for(let r of G_(t)){let o=r.source;Math.abs(s-o.x)<o.width/2+.6&&Math.abs(t-o.z)<o.radius+.6&&e+1.2>=o.yCenter-o.radius&&(i=Math.max(i,o.yCenter+o.radius-e))}for(let r of V_(t)){let o=r.source;if(!fs(t,r)||Math.abs(o.xBase-s)>o.reachRadius+1.6)continue;if(Math.hypot(o.xBase-s,o.zBase-t)<1.76&&e<o.yBase+2.5)return 4;let a=ro(o,n);e+1.2>=a.clawY-.55&&Math.hypot(a.clawX-s,a.clawZ-t)<1.42&&(i=Math.max(i,a.clawY+.85-e))}for(let r of xu(t)){let o=r.source,a=o.scale??1,c=s-o.x,l=t-o.z,h=Math.hypot(c,l);if(!(h>o.armRadius+.9||e+1.2<o.yBase)){h<.72*a+.65&&(i=Math.max(i,o.yBase+1.37*a-e));for(let u=0;u<4;u++){let d=n*o.angularVel+u*Math.PI/2,f=Math.cos(d),m=-Math.sin(d),x=Ja(c*f+l*m,.55*a,o.armRadius);Math.hypot(c-f*x,l-m*x)<.32*a+.65&&(i=Math.max(i,o.yBase+1.14*a-e))}}}return i}function $f(s,e,t){let n=0;for(let i of xu(t)){let r=i.source;Math.abs(e-r.yBase)>1.05||(n=Math.max(n,r.armRadius+.9-Math.hypot(s-r.x,t-r.z)))}return n}var $a=3.8,X_=6,gu=ve.colliderRadius,vn=(s,e,t)=>s+(e-s)*t;function Y_(s){let e=ve.jumpVelocity/ve.gravityUp;if(s<=e)return ve.jumpVelocity*s-.5*ve.gravityUp*s*s;let t=s-e;return .5*ve.jumpVelocity*e-.5*ve.gravityDown*t*t}function q_(s,e,t){let n=new Set;for(let i of yu(s,e)){let r=i.left+gu+.22,o=i.right-gu-.22;if(o<r)continue;let a=(r+o)*.5;n.add(Math.round(a*10)/10),n.add(Math.round(Ja(t,r,o)*10)/10);for(let c=r;c<=o;c+=1.55)n.add(Math.round(c*10)/10);n.add(Math.round(o*10)/10)}for(let i of qf(s))n.add(i.source.x);return[...n]}function K_(s,e,t,n,i){let r=0;for(let o of qf(n)){let a=o.source;if(i.usedPortals.has(a.id)||a.z>=s.z||a.z<n)continue;let c=vn(s.x,e,(s.z-a.z)/(s.z-n)),l=vn(s.y,t,(s.z-a.z)/(s.z-n));Math.abs(c-a.x)<a.width/2-.22&&l>a.yBase-.5&&l<a.yBase+a.height&&(r+=a.kind===i.faction.optimalPortal?-1.05:a.kind==="OPTIQUE"?-.54:.61)}for(let o of W_(n)){let a=o.source;a.z<s.z&&a.z>=n&&Math.abs(e-a.x)<a.width/2&&Math.abs(t-a.y)<.85&&i.boostTimer<.2&&(r-=.38)}return r}function Z_(s,e,t,n,i,r,o,a){let c=s.z-t,l=e-s.x;if(Math.abs(l)>c*(i?.62:.92))return null;let h=s.ground?.downhill?ve.downhillTargetSpeed:n,u=Math.max(5,h-(i?0:s.ground?.conveyorZ??0)),d=c*lr((s.x+e)*.5,(s.z+t)*.5),f=Math.hypot(d,l-(s.ground?.conveyorX??0)*d/u)/u,m=s.time+f,x=i?1.43:.61+c*.32,g=ur(e,t,m,s.y+x);if(!g||g.y-s.y>x||s.y-g.y>(i?3:.7+c*.42))return null;let p=Math.min(e-g.left,g.right-e);if(p<gu-.08)return null;let E=0,v=!1,_=s.y,D=s.ground,T=i?8:4,A=Math.min(.72,Math.max(.5,f+.06));for(let B=1;B<=T;B++){let N=B/T,z=vn(s.x,e,N),U=vn(s.z,t,N),H=vn(s.time,m,N),W=vn(s.y,g.y,N),X=ur(z,U,H,Math.max(_+.72,W+.34)),Q=X&&X.y-_>.43,ce=X&&D&&Math.max(X.left,D.left)-Math.min(X.right,D.right)>.08,q=!X||Q||ce||!i&&_-X.y>.76,ne=X?.y??W,he=oo(z,ne,U,H);if(!i&&q)return null;if(i){(q||he>.08)&&(v=!0);let ie=A*N,Se=s.y+Y_(ie);if(he>.15&&ne+he>Se-.13||B<T&&X&&X.y>Se+.23)return null}else{if(he>=1.45)return null;he>.08&&(E+=.22+he*(.95-a.risk*.4)),E+=$f(z,ne,U)*(.22-a.risk*.065)}_=ne,D=X}if(i&&!v&&Math.abs(g.y-s.y)<.58)return null;let S=0;for(let B of o){if(B===r||B.finished||Math.abs(B.z-r.z)>16)continue;let N=m-s.time,z=B.z+B.vz*N;Math.abs(z-t)<1.65&&Math.abs(B.y-g.y)<1.25&&Math.abs(B.x-e)<1.2&&B.vz>r.vz-1.5&&(S+=a.blocking*.11)}let y=Math.abs(l/c-s.xControl)*.24+Math.abs(l)*.026,b=Math.max(0,1.05-p)*(.25-a.risk*.09),M=a.recovery??0,P=i?.2-a.risk*.14+M*.52:0,C=g.moving?.12-a.risk*.1+M*.26:0,R=Math.abs(e-a.laneBias)*.003;return{x:e,y:g.y,z:t,time:m,ground:g,xControl:l/c,parent:s,jump:i,cost:s.cost+f+E+y+b+P+C+S+R+K_(s,e,g.y,t,r)}}function Wf(s,e){let t=`${Math.round(e.x/.95)}:${Math.round(e.y/1.2)}`,n=s.get(t);(!n||e.cost<n.cost)&&s.set(t,e)}function $_(s){return ln.find(t=>t.kind===s.faction.optimalPortal&&t.z<s.z&&s.z-t.z<=18&&!s.usedPortals.has(t.id))?.x}function Jf(s,e,t){let n=[Math.min(t,4),2,.7,0];for(let i of n){let r=s.z-i,o=yu(r,e+i/12).filter(h=>h.y<s.y+1.1&&h.y>s.y-3);if(!o.length)continue;let a=$_(s)??s.x,c,l=1/0;for(let h of o){let u=Ja(a,h.left+.88,h.right-.88);for(let d of[u,(h.left+h.right)/2,h.left+.94,h.right-.94]){let f=Math.abs(d-s.x)*.18;for(let m=.25;m<=1;m+=.25)f+=oo(vn(s.x,d,m),vn(s.y,h.y,m),s.z-i*m,e+i*m/8)*2;f<l&&(l=f,c={x:d,y:h.y,z:r})}}if(c)return c}return{x:s.x,y:s.y,z:s.z-.3}}function jf(s,e,t){let n=yu(s.z,e).filter(o=>Math.abs(o.y-s.y)<2.4&&s.x>=o.left-.8&&s.x<=o.right+.8),i,r=1/0;for(let o of n){let a=s.z-2.8;for(let c of[o.left+.92,o.right-.92,(o.left+o.right)/2]){let l=ur(c,a,e+.4,s.y+1.05);if(!l)continue;let h=oo(c,l.y,a,e+.4)*2.2;for(let u of xu(a)){let d=u.source;Math.abs(l.y-d.yBase)<.85&&(h+=Math.max(0,d.armRadius+.9-Math.abs(c-d.x))*.8)}h+=Math.abs(c-t)*.025,h-=Math.min(Math.abs(s.x-c),4)*.06,h<r&&(r=h,i={x:c,y:l.y,z:a})}}return i??Jf(s,e,$a)}function Qf(s,e,t,n){let i=ve.runSpeed,r=ur(s.x,s.z,t,s.y+.68),o={x:s.x,y:r?r.y:s.y,z:s.z,ground:r,time:t,cost:0,xControl:s.vx/Math.max(8,-s.vz),parent:null,jump:!1},a=Array.from({length:n.lookahead+1},()=>new Map);Wf(a[0],o);let c=o;for(let m=0;m<n.lookahead;m++){let x=[...a[m].values()].sort((g,p)=>g.cost-p.cost).slice(0,X_);for(let g of x)for(let p=1;p<=2&&m+p<=n.lookahead;p++){let E=p===2;if(E&&!g.ground)continue;let v=o.z-(m+p)*$a;if(v<Tt-5)continue;let _=g.time+p*$a/i;for(let D of q_(v,_,g.x)){let T=Z_(g,D,v,i,E,s,e,n);T&&Wf(a[m+p],T)}}}for(let m=a.length-1;m>0;m--){let x=[...a[m].values()].sort((g,p)=>g.cost-p.cost);if(x.length){c=x[0];break}}let l=[];for(let m=c;m?.parent;m=m.parent)l.unshift(m);let h=l[0],u=l[1],d=h?{x:h.x,y:h.y,z:h.z}:Jf(s,t,$a);h&&u&&!h.jump&&!u.jump&&Math.abs(h.xControl-u.xControl)<.5&&(d={x:vn(h.x,u.x,.36),y:vn(h.y,u.y,.36),z:vn(h.z,u.z,.36)});let f=e.find(m=>m!==s&&!m.finished&&s.z-m.z>.7&&s.z-m.z<6&&Math.abs(m.x-s.x)<1.15&&Math.abs(m.y-s.y)<1.25);return{target:d,jump:!!h?.jump,safeDash:!!(u&&!h.jump&&!u.jump&&Math.abs(h.x-s.x)<.9&&Math.abs(u.x-s.x)<1.1&&Math.abs(h.y-s.y)<.8&&vu(s,t,Math.abs(h.x-s.x)*.3+s.x)),overtaking:!!f&&Math.abs(d.x-f.x)>1}}function vu(s,e,t){for(let i of[1.8,3.6,5.4,7.2,9.4]){let r=s.z-i,o=vn(s.x,t,Math.min(1,i/5)),a=e+i*lr(o,r)/ve.dashSpeed,c=ur(o,r,a,s.y+i*.35+.3);if(!c||c.y<s.y-i*.35-.38||Math.min(o-c.left,c.right-o)<.68||$f(o,c.y,r)>.12||oo(o,c.y,r,a)>.12)return!1}let n=vi[s.checkpointIndex+1];return!n||s.z-n.zTrigger>.1}function ep(s,e,t){if(!s.grounded||s.hitStunTimer>0||s.dashTimer>0)return!1;let n=Math.max(7,-s.vz)/lr(s.x,s.z);for(let i of[.18,.26,.34]){let r=s.z-n*i,o=vn(s.x,t,i*1.2),a=ur(o,r,e+i,s.y+1.1);if(!a)continue;let c=oo(o,a.y,r,e+i);if(c>.12&&c<1.33)return!0}return!1}var bu=class{state;constructor(e){this.state=e>>>0||1}next(){let e=this.state;return e^=e<<13,e^=e>>>17,e^=e<<5,this.state=e>>>0,this.state/4294967295}range(e,t){return e+this.next()*(t-e)}},J_={AGGRESSIVE:{reactionSeconds:.15,throttle:1,lookahead:7,risk:.61,blocking:1.15,laneHold:.92,boostReserve:.28,boostRepeatAfter:.43,jumpAccuracy:.99},RISK_TAKER:{reactionSeconds:.18,throttle:1,lookahead:7,risk:.95,blocking:1.05,laneHold:.82,boostReserve:.12,boostRepeatAfter:.32,jumpAccuracy:.94},BALANCED:{reactionSeconds:.2,throttle:.99,lookahead:7,risk:.53,blocking:.97,laneHold:.86,boostReserve:.96,boostRepeatAfter:.56,jumpAccuracy:.97},CAUTIOUS:{reactionSeconds:.25,throttle:.97,lookahead:7,risk:.18,blocking:1.05,laneHold:.85,boostReserve:1.55,boostRepeatAfter:.82,jumpAccuracy:.98},INCONSISTENT:{reactionSeconds:.27,throttle:.95,lookahead:6,risk:.42,blocking:.66,laneHold:.79,boostReserve:.75,boostRepeatAfter:.62,jumpAccuracy:.88}},_u=(s,e,t)=>Math.min(t,Math.max(e,s)),ao=class{racerIndex;profile;style;rng;bias;tempoPhase;line=null;replanAt=0;nextDashDecision=0;nextJumpDecision=0;lastProgressZ=1/0;stalledTime=0;wasRespawning=!1;wasGrounded=!0;landingX=null;lastHit=0;retreatUntil=0;retreatCooldownUntil=0;failedCheckpoint=-1;repeatFalls=0;constructor(e,t,n){this.racerIndex=e,this.profile=t,this.rng=new bu(n+e*7919),this.style=J_[t],this.bias=this.rng.range(-6.5,6.5),this.tempoPhase=this.rng.range(0,Math.PI*2)}computeInput(e,t,n,i,r){if(e.finished)return{moveX:0,moveZ:0,jumpPressed:!1,dashPressed:!1,cameraYaw:0};let o=e.respawnInvulnTimer>0;if(o&&!this.wasRespawning&&(this.line=null,this.landingX=null,this.lastProgressZ=e.z,this.stalledTime=0,this.retreatUntil=0,this.repeatFalls=e.checkpointIndex===this.failedCheckpoint?this.repeatFalls+1:1,this.failedCheckpoint=e.checkpointIndex),this.wasRespawning=o,e.z<this.lastProgressZ-.54?(this.lastProgressZ=e.z,this.stalledTime=0):this.stalledTime+=i,e.grounded&&!this.wasGrounded&&(this.landingX=null,this.replanAt=n),this.wasGrounded=e.grounded,e.hitStunTimer>this.lastHit+.1&&(this.landingX=null,this.replanAt=n),this.lastHit=e.hitStunTimer,!this.line||n>=this.replanAt){let S=Math.sin(n*2.3+this.tempoPhase)>0?1:-1;if(this.stalledTime>.72&&this.landingX===null){let y=jf(e,n,S*13);this.line={target:y,jump:!1,safeDash:!1,overtaking:!1}}else{let y=e.checkpointIndex===this.failedCheckpoint?Math.min(3,this.repeatFalls):0;this.line=Qf(e,t,n,{...this.style,laneBias:this.bias,recovery:y})}this.replanAt=n+this.style.reactionSeconds*this.rng.range(.88,1.12)}let a=this.line;if(!e.onDownhill&&this.stalledTime>1.55&&n>=this.retreatCooldownUntil&&(this.retreatUntil=n+.54,this.retreatCooldownUntil=n+2.5,this.landingX=null),n<this.retreatUntil)return{moveX:_u((a.target.x-e.x-e.vx*.075)*.4,-.46,.46),moveZ:.94,jumpPressed:e.grounded,dashPressed:!1,cameraYaw:0};let c=this.landingX??a.target.x,l=c-e.x,h=Math.max(1.1,e.z-a.target.z),u=e.grounded?this.style.laneHold:.71,d=_u(l*u/Math.max(2.2,h*.73)-e.vx*.032,-.92,.92);e.onDownhill&&(d=_u(d,-.86,.86));let f=!1;if(n>=this.nextJumpDecision&&e.grounded&&e.hitStunTimer<=0&&e.dashTimer<=0){let S=a.jump&&e.vz<-6,y=!S&&ep(e,n,c);(S||y)&&(f=S||this.rng.next()<this.style.jumpAccuracy,this.nextJumpDecision=n+(f?.3:.072),S&&f&&(this.landingX=c)),this.stalledTime>.95&&Math.abs(l)>.75&&(f=!0)}let m=e.z<Tt+43,x=ve.dashCooldown-e.dashCooldownTimer,g=e.dashCooldownTimer<=0||e.boostEnergy>=1&&x>=this.style.boostRepeatAfter,p=m||a.overtaking?0:this.style.boostReserve,E=e.boostEnergy>=p+(e.dashCooldownTimer>0?1:0),v=-e.vz>(e.onDownhill?16:8.5)&&e.boostTimer<=.08,_=a.safeDash&&Math.abs(d)<(a.overtaking?.38:.18),D=a.overtaking&&Math.abs(d)<.31&&Math.abs(l)<1.5,T=!1;if(n>=this.nextDashDecision&&e.grounded&&!f&&!a.jump&&e.dashTimer<=0&&e.hitStunTimer<=0&&e.z<-14&&v&&(_||D)&&g&&E){let S=e.x+d*ve.dashSpeed*ve.dashDuration;T=vu(e,n,S),this.nextDashDecision=n+(T?this.style.boostRepeatAfter:.12)}let A=this.style.throttle;return this.profile==="INCONSISTENT"&&(A*=.97+.03*Math.sin(n*1.3+this.tempoPhase)),Math.abs(l)>h*.85&&!e.onDownhill&&(A*=.72),{moveX:d,moveZ:-A,jumpPressed:f,dashPressed:T,cameraYaw:0}}};var ja=class{keys=new Set;jumpQueued=!1;dashQueued=!1;cameraYawOffset=0;cameraPitchOffset=0;isDraggingMouse=!1;lastMouseX=0;lastMouseY=0;onRestartRequested=null;onPauseRequested=null;gameplayActive=!1;constructor(e){let t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",n=>{if(!this.gameplayActive){!n.repeat&&(n.code==="Escape"||n.code==="KeyP")&&this.onPauseRequested?.();return}t.has(n.code)&&n.preventDefault(),this.keys.has(n.code)||(n.code==="Space"&&(this.jumpQueued=!0),(n.code==="ShiftLeft"||n.code==="ShiftRight"||n.code==="KeyE")&&(this.dashQueued=!0),n.code==="KeyR"&&this.gameplayActive&&this.onRestartRequested?.(),(n.code==="Escape"||n.code==="KeyP")&&this.onPauseRequested?.()),this.keys.add(n.code)},{passive:!1}),window.addEventListener("keyup",n=>{this.keys.delete(n.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.isDraggingMouse=!1}),e.addEventListener("mousedown",n=>{this.gameplayActive&&(this.isDraggingMouse=!0,this.lastMouseX=n.clientX,this.lastMouseY=n.clientY)}),window.addEventListener("mouseup",()=>{this.isDraggingMouse=!1}),window.addEventListener("mousemove",n=>{if(this.gameplayActive){if(document.pointerLockElement===e)this.cameraYawOffset-=n.movementX*.0028,this.cameraPitchOffset=Math.max(-.28,Math.min(.38,this.cameraPitchOffset+n.movementY*.0022));else if(this.isDraggingMouse){let i=n.clientX-this.lastMouseX,r=n.clientY-this.lastMouseY;this.lastMouseX=n.clientX,this.lastMouseY=n.clientY,this.cameraYawOffset-=i*.0042,this.cameraPitchOffset=Math.max(-.28,Math.min(.38,this.cameraPitchOffset+r*.0032))}}})}resetCameraOffsets(){this.cameraYawOffset=0,this.cameraPitchOffset=0}sampleInput(e,t){let n=0,i=0;(this.keys.has("ArrowUp")||this.keys.has("KeyW")||this.keys.has("KeyZ"))&&(i-=1),(this.keys.has("ArrowDown")||this.keys.has("KeyS"))&&(i+=1),(this.keys.has("ArrowLeft")||this.keys.has("KeyA")||this.keys.has("KeyQ"))&&(n-=1),(this.keys.has("ArrowRight")||this.keys.has("KeyD"))&&(n+=1),!this.isDraggingMouse&&i<-.1&&(this.cameraYawOffset*=Math.max(0,1-t*2.2));let r=this.jumpQueued||this.keys.has("Space"),o=this.dashQueued;return this.jumpQueued=!1,this.dashQueued=!1,{moveX:n,moveZ:i,jumpPressed:r,dashPressed:o,cameraYaw:e}}};var tp=new WeakMap,Qa=null,ec=null;function j_(){if(Qa)return Qa;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,61);return t.addColorStop(0,"rgba(5, 8, 12, 0.78)"),t.addColorStop(.38,"rgba(8, 12, 16, 0.52)"),t.addColorStop(.72,"rgba(10, 14, 20, 0.18)"),t.addColorStop(1,"rgba(10, 14, 20, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Qa=new _t(s),Qa}function Q_(){if(ec)return ec;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d");return e.strokeStyle="#F4FF00",e.lineWidth=6,e.setLineDash([20,11]),e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.stroke(),ec=new _t(s),ec}function co(s,e,t,n){let i=new ht,r=new ht;i.add(r);let o=s.characterTemplates.get(e.id);if(!o)return{root:i,animPivot:r};let a=o.clone(!0),c=`${e.id}_${t%4}`,l=s.skinTextures.get(c)??null,h=s.envTextures.get("foil_crinkle_norm")??null;a.traverse(d=>{if(d.isMesh){let f=d;f.castShadow=!0,f.receiveShadow=!0;let m=g=>{let p=g;if(p.name.startsWith("Mat_Body_Wrap"))if(e.slug==="can"){let v=p.clone();return v.map=l,v.envMapIntensity=1.24,v}else return e.slug==="xxl"?new ot({name:p.name,map:l,color:16777215,metalness:.23,roughness:.34,normalMap:h,normalScale:new j(.17,.17),anisotropy:.37,anisotropyRotation:Math.PI*.5,clearcoat:.57,clearcoatRoughness:.2,envMapIntensity:1.32}):e.slug==="bottle"?new ot({name:p.name,map:l,color:16777215,metalness:.035,roughness:.26,clearcoat:.64,clearcoatRoughness:.13,envMapIntensity:1.4}):e.slug==="jar"?new fe({name:p.name,map:l,roughness:.73,envMapIntensity:.74}):new ot({name:p.name,map:l,color:16777215,metalness:.02,roughness:.39,clearcoat:.31,clearcoatRoughness:.24,envMapIntensity:1.15});else if(p.name.startsWith("Mat_Glass_Clear")||p.name.startsWith("Mat_Glass_Rim")){let v=p.name.startsWith("Mat_Glass_Rim"),_=new ot({name:p.name,color:v?12967640:14807533,transparent:!0,opacity:v?.46:.15,roughness:.085,clearcoat:1,clearcoatRoughness:.055,ior:1.5,depthWrite:!1,envMapIntensity:1.48});return _.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
              float grazing = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
              diffuseColor.a += (1.0 - diffuseColor.a) * 0.74 * grazing * grazing;`)},f.castShadow=!1,f.receiveShadow=!1,_}else{if(p.name.startsWith("Mat_Glass_Emerald"))return new ot({name:p.name,color:29745,roughness:.12,transmission:.32,thickness:.08,attenuationColor:new ue(1279044),attenuationDistance:.19,metalness:.02,clearcoat:1,clearcoatRoughness:.08,ior:1.51,envMapIntensity:1.62});if(p.name.startsWith("Mat_Foil_Silver")){let v=p.clone();return v.metalness=.84,v.roughness=.33,v.normalMap=h,v.normalScale=new j(.28,.28),v.envMapIntensity=1.54,v}else if(p.name.startsWith("Mat_Raw_Alu")){let v=p.clone();return v.metalness=.82,v.roughness=.27,v.envMapIntensity=1.44,v}else if(p.name.startsWith("Mat_Gold_Lid")){let v=p.clone();return v.color.setHex(16762146),v.metalness=.62,v.roughness=.32,v.envMapIntensity=1.42,v}else if(p.name.startsWith("Mat_Bag_Seal"))return new ot({name:p.name,color:p.color.clone(),metalness:.28,roughness:.34,normalMap:h,normalScale:new j(.24,.24),clearcoat:.55,envMapIntensity:1.32})}let E=p.clone();return E.envMapIntensity=1.15,E},x=g=>{/^Mat_Glass_(Clear|Rim)/.test(g.name)&&(f.castShadow=f.receiveShadow=!1);let p=tp.get(g);p||tp.set(g,p=new Map);let E=g.name.startsWith("Mat_Body_Wrap")?c:"",v=p.get(E);return v||p.set(E,v=m(g)),v};Array.isArray(f.material)?f.material=f.material.map(x):f.material&&(f.material=x(f.material))}}),a.rotation.y=Math.PI,r.add(a);let u=os[n]??os[0];if(u.nodeName){let d=s.accessoryTemplates.get(u.id);if(d){let f=d.clone(!0);f.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),f.position.set(0,e.accessoryAttachY,0),f.rotation.y=Math.PI,f.scale.setScalar(e.accessoryScale),r.add(f)}}return{root:i,animPivot:r}}var tc=class{state;root;animPivot;shadowMesh;playerRing=null;runCycle=0;constructor(e,t,n){this.state=t;let i=co(e,t.faction,t.skinIndex,t.accessoryIndex);this.root=i.root,this.animPivot=i.animPivot,n.add(this.root);let r=new Ze(t.faction.widthMeters*1.55,t.faction.widthMeters*1.55);r.rotateX(-Math.PI*.5);let o=new Rt({map:j_(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});if(this.shadowMesh=new Me(r,o),n.add(this.shadowMesh),t.isPlayer){let a=new Ze(1.48,1.48);a.rotateX(-Math.PI*.5);let c=new Rt({map:Q_(),transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});this.playerRing=new Me(a,c),n.add(this.playerRing)}this.syncVisuals(0,0)}syncVisuals(e,t,n=0){let i=this.state,r=i.faction.animStyle,o=Math.hypot(i.vx,i.vz),a=Math.min(1.5,o/12.6);bt(this.root.position,i.x,i.y,i.z);let c=kn(i.z);this.root.rotation.y=i.facingYaw+c;let l=i.isPlayer&&i.faction.slug==="can";if(this.root.scale.setScalar(l?1+.14*n:1),i.finished){this.runCycle+=t*9.5;let u=Math.abs(Math.sin(this.runCycle))*.36;this.animPivot.position.y=u,this.animPivot.rotation.set(Math.sin(this.runCycle*2)*.12,this.runCycle*.9,Math.cos(this.runCycle)*.14),this.animPivot.scale.set(1,1,1)}else{i.grounded&&o>.6?this.runCycle+=t*r.bounceFreq*(.58+.56*a):i.grounded||(this.runCycle+=t*4.2);let u=i.grounded&&o>.6?Math.abs(Math.sin(this.runCycle))*r.bounceAmp*Math.min(1.22,a):0,d=Math.cos(i.facingYaw),f=Math.sin(i.facingYaw),m=-i.vx*f-i.vz*d,x=i.vx*d-i.vz*f,g=i.dashTimer>0?-.14:0,p=-Math.max(-.22,Math.min(.32,m*.016))+(i.onDownhill?-.15:0)+g,E=-Math.max(-.32,Math.min(.32,x*.026))+(i.grounded&&o>1.2?Math.sin(this.runCycle)*.082:0),v=i.impactWobble*.36,_=Math.sin(e*28+i.index)*v,D=Math.cos(e*25+i.index)*v;this.animPivot.position.y+=(u-this.animPivot.position.y)*Math.min(1,t*18+.25),this.animPivot.rotation.x+=(p+_-this.animPivot.rotation.x)*Math.min(1,t*r.tiltSharpness+.2),this.animPivot.rotation.z+=(E+D-this.animPivot.rotation.z)*Math.min(1,t*r.tiltSharpness+.2),this.animPivot.rotation.y=0;let T=i.grounded&&o>1?Math.cos(this.runCycle*2)*r.squashAmount*.3*Math.min(1,a):0,S=1-Math.max(-.32,Math.min(.34,i.squash*(r.squashAmount/.14)+T)),y=1/Math.sqrt(Math.max(.55,S));this.animPivot.scale.set(y,S,y)}let h=yn(i.x,i.z,e,i.y+.16);if(h.found&&i.y>=h.y-.5){let u=Math.max(0,i.y-h.y),d=Math.max(.35,1-u*.14);this.shadowMesh.visible=!0,bt(this.shadowMesh.position,i.x,h.y+.03,i.z),this.shadowMesh.rotation.order="YXZ",this.shadowMesh.rotation.y=c,this.shadowMesh.rotation.x=-Math.atan(h.slopeDyDz),this.shadowMesh.scale.setScalar(d),this.shadowMesh.material.opacity=Math.max(.2,.92-u*.16)}else this.shadowMesh.visible=!1;this.playerRing&&(this.playerRing.visible=this.shadowMesh.visible&&n<.75,bt(this.playerRing.position,i.x,(h.found?h.y:i.y)+.045,i.z),this.playerRing.rotation.order="YXZ",this.playerRing.rotation.x=this.shadowMesh.rotation.x,this.playerRing.rotation.y=c+e*1.4)}dispose(e){e.remove(this.root);for(let t of[this.shadowMesh,this.playerRing])t&&(e.remove(t),t.geometry.dispose(),t.material.dispose())}};var nc=class{count=384;cursor=0;positions=new Float32Array(this.count*3);velocities=new Float32Array(this.count*3);colors=new Float32Array(this.count*3);ages=new Float32Array(this.count);pos=new An(this.positions,3).setUsage(jr);vel=new An(this.velocities,3).setUsage(jr);rgb=new An(this.colors,3).setUsage(jr);age=new An(this.ages,1).setUsage(jr);p=new L;tint=new ue;mesh;constructor(e){let t=new Ia,n=new Ze(1,1);t.setAttribute("position",n.attributes.position),t.setAttribute("uv",n.attributes.uv),t.setIndex(n.index),t.setAttribute("origin",this.pos),t.setAttribute("velocity",this.vel),t.setAttribute("tint",this.rgb),t.setAttribute("remaining",this.age),t.instanceCount=this.count;let i=new Ft({transparent:!0,depthWrite:!1,side:Nt,blending:Hs,vertexShader:`attribute vec3 origin,velocity,tint;attribute float remaining;varying vec2 coord;varying vec3 hue;varying float gain;
      void main(){coord=uv;hue=tint;gain=smoothstep(0.,.24,remaining);if(remaining<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
      vec4 v=viewMatrix*vec4(origin,1.);vec2 travel=(viewMatrix*vec4(velocity,0.)).xy*.032;
      vec2 ortho=normalize(vec2(-travel.y+.00001,travel.x));v.xy+=travel*(uv.y-1.)+ortho*(uv.x-.5)*.065*(.4+.6*gain);gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 coord;varying vec3 hue;varying float gain;void main(){float d=abs(coord.x-.5)*2.;float core=exp(-8.*d*d);float tip=smoothstep(0.,.7,coord.y)*(1.-smoothstep(.91,1.,coord.y));gl_FragColor=vec4(mix(hue,vec3(1.,.94,.68),core*.58),gain*tip*(.75*core+.25*exp(-3.*d)));
      #include <colorspace_fragment>
      }`});this.mesh=new Me(t,i),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}burst(e,t,n,i,r,o){bt(this.p,e,t+.18,n),this.tint.setHex(i),this.mesh.visible=!0;for(let a=0;a<r;a++){let c=this.cursor,l=c*3;this.cursor=(c+1)%this.count;let h=(a+Math.random()*.55)/r*Math.PI*2,u=o*(.55+Math.random()*.65);this.positions[l]=this.p.x+.11*Math.cos(h),this.positions[l+1]=this.p.y,this.positions[l+2]=this.p.z+.11*Math.sin(h),this.velocities[l]=Math.cos(h)*u,this.velocities[l+1]=1.4+Math.random()*3.6,this.velocities[l+2]=Math.sin(h)*u,this.tint.toArray(this.colors,l),this.ages[c]=.28+Math.random()*.23}this.pos.needsUpdate=this.vel.needsUpdate=this.rgb.needsUpdate=this.age.needsUpdate=!0}update(e){if(!this.mesh.visible)return;let t=!1;for(let n=0;n<this.count;n++){if(this.ages[n]<=0)continue;this.ages[n]-=e,t||=this.ages[n]>0;let i=n*3;this.velocities[i+1]-=e*12;for(let r=0;r<3;r++)this.positions[i+r]+=e*this.velocities[i+r]}this.mesh.visible=t,this.pos.needsUpdate=this.vel.needsUpdate=this.age.needsUpdate=!0}clear(){this.ages.fill(0),this.age.needsUpdate=!0,this.mesh.visible=!1}};var ic=class{scene;sparks;rings=[];ringGeo;boostTrail;boostGlow=0;constructor(e){this.scene=e,this.sparks=new nc(e),this.ringGeo=new Ta(.96,1.05,48),this.ringGeo.rotateX(-Math.PI*.5);let t=new Ze(1.72,1);t.rotateX(-Math.PI/2),t.translate(0,0,.5),this.boostTrail=new Me(t,new Ft({transparent:!0,depthWrite:!1,side:Nt,blending:Hs,uniforms:{strength:{value:0},time:{value:0}},vertexShader:`
        varying vec2 trailUv;
        void main() {
          trailUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float strength;
        uniform float time;
        varying vec2 trailUv;
        void main() {
          float d = 1.0 - trailUv.y;
          float x = trailUv.x - 0.5;
          float lines = 0.0;
          for (int i = -2; i <= 2; i++) {
            float side = float(i);
            float center = side * mix(0.047, 0.13, d);
            float distanceToLine = abs(x - center);
            float width = mix(0.022, 0.009, d) / (1.0 + abs(side) * 0.36);
            float pulse = 0.74 + 0.26 * sin(d * 22.0 - time * 39.0 + side * 2.7);
            lines += (1.0 - smoothstep(width * 0.2, width, distanceToLine)) * pulse;
          }
          float envelope = smoothstep(0.0, 0.05, d) * (1.0 - smoothstep(0.36, 1.0, d));
          float glow = exp(-abs(x) * 10.0) * 0.29;
          vec3 color = mix(vec3(1.0, 0.39, 0.022), vec3(1.0, 0.9, 0.51), min(lines, 1.0));
          gl_FragColor = vec4(color, envelope * (glow + lines * 0.78) * strength);
          #include <colorspace_fragment>
        }`})),this.boostTrail.visible=!1,this.boostTrail.rotation.order="YXZ",e.add(this.boostTrail)}updateBoost(e,t,n){let i=Math.hypot(e.vx,e.vz),r=e.finished||e.dashTimer<=0&&e.boostTimer<=0?0:Pe.smoothstep(i,13,23);this.boostGlow=Pe.damp(this.boostGlow,r,r>this.boostGlow?24:9,n);let o=this.boostTrail;if(o.visible=this.boostGlow>.012,!o.visible)return;o.material.uniforms.strength.value=this.boostGlow,o.material.uniforms.time.value=t,bt(o.position,e.x,e.y+.23,e.z);let a=i>7?Math.atan2(-e.vx,-e.vz):e.facingYaw;o.rotation.y=a+kn(e.z),o.rotation.x=e.onDownhill?-.18*Math.cos(a):0,o.scale.z=2.8+this.boostGlow*4.2}spawnBurst(e,t,n,i,r=12,o=6.5){this.sparks.burst(e,t,n,i,r,o)}spawnShockRing(e,t,n,i,r=3.8){let o=new Rt({color:i,transparent:!0,opacity:.92,side:Nt,depthWrite:!1}),a=new Me(this.ringGeo,o);bt(a.position,e,t+.08,n),this.scene.add(a),this.rings.push({mesh:a,life:.55,maxLife:.55,maxScale:r})}update(e){this.sparks.update(e);for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(t,1);continue}let i=1-n.life/n.maxLife,r=.6+i*n.maxScale;n.mesh.scale.setScalar(r),n.mesh.material.opacity=(1-i)*.9}}clear(){this.boostGlow=0,this.boostTrail.visible=!1,this.sparks.clear();for(let e of this.rings)this.scene.remove(e.mesh),e.mesh.material.dispose();this.rings.length=0}};function np(){let s=new ht;s.name="Parc ferm\xE9 / plateau photo",s.position.set(0,0,6);let e=new Me(new ui(26,32,16),new Ft({side:Bt,depthWrite:!1,uniforms:{base:{value:new ue(1121303)},wash:{value:new ue(4677452)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 base;uniform vec3 wash;void main(){vec3 n=normalize(v);float pool=exp(-4.*abs(n.y+.04)-1.2*abs(n.x));gl_FragColor=vec4(mix(base,wash,pool),1.);
    #include <colorspace_fragment>
    }`}));e.renderOrder=-2,s.add(e);let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d");n.fillStyle="#29382d",n.fillRect(0,0,256,256),n.strokeStyle="#334538",n.lineWidth=1;for(let x=0;x<256;x+=32)n.beginPath(),n.moveTo(x,0),n.lineTo(x,256),n.moveTo(0,x),n.lineTo(256,x),n.stroke();n.fillStyle="#657262",n.fillRect(123,127,11,1),n.fillRect(128,122,1,11);let i=new _t(t);i.colorSpace=qe,i.wrapS=i.wrapT=Yt,i.repeat.set(42,42),i.anisotropy=8;let r=new Me(new Ze(55,55).rotateX(-Math.PI/2),new fe({map:i,roughness:.82,metalness:.08}));r.position.y=-.06,r.receiveShadow=!0,s.add(r);let o=new fe({color:8950411,roughness:.28,metalness:.83}),a=new fe({color:2304807,roughness:.75}),c=new fe({color:16764466,roughness:.46,metalness:.12});function l(x,g,p,E,v){let _=new Me(new tt(g,p,E,80),v);_.position.y=x,_.receiveShadow=!0,_.castShadow=!0,s.add(_)}l(.027,.94,.99,.15,a),l(.109,.92,.94,.032,o),l(.154,.899,.923,.062,c),l(.22,.868,.9,.102,a),l(.276,.857,.867,.012,o);let h=document.createElement("canvas");h.width=h.height=768;let u=h.getContext("2d");u.translate(384,384),u.fillStyle="#45564a",u.fillRect(-384,-384,768,768);for(let[x,g]of[[356,"#c2cabc"],[310,"#7c8d7b"],[265,"#677a69"]])u.beginPath(),u.arc(0,0,x,0,Math.PI*2),u.lineWidth=2,u.strokeStyle=g,u.stroke();for(let x=0;x<120;x++)u.save(),u.rotate(x/120*Math.PI*2),u.fillStyle=x%10?"#9da99a":"#ffcf33",u.fillRect(-1,-356,x%10?2:5,x%10?9:21),u.restore();let d=u.createRadialGradient(0,0,75,0,0,240);d.addColorStop(0,"#15261c"),d.addColorStop(1,"#45564a00"),u.fillStyle=d,u.fillRect(-245,-245,490,490);let f=new _t(h);f.colorSpace=qe,f.anisotropy=8;let m=new Me(new Sa(.856,80).rotateX(-Math.PI/2),new fe({map:f,roughness:.58,metalness:.27}));return m.position.y=.283,m.receiveShadow=!0,s.add(m),s}var lo=new L;function Ln(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();let l=.5*o/(o+a),h=1-lo.angleTo(s)/c;return Math.sign(lo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var at=class extends ke{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new L,x=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Ln(m,c,"z","y",r,n),d[p+1]=1-Ln(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[p+0]=1-Ln(m,c,"z","y",r,n),d[p+1]=1-Ln(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[p+0]=1-Ln(m,c,"x","z",r,e),d[p+1]=Ln(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[p+0]=1-Ln(m,c,"x","z",r,e),d[p+1]=1-Ln(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[p+0]=1-Ln(m,c,"x","y",r,e),d[p+1]=1-Ln(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[p+0]=Ln(m,c,"x","y",r,e),d[p+1]=1-Ln(m,c,"y","x",r,t);break}}};function sc(s){let e=document.createElement("canvas"),t=e.width=1024,n=e.height=1024,i=e.getContext("2d"),r={concrete:[83,91,93],industrial:[87,98,94],descent:[75,88,90]}[s],o=4939629,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296),c=document.createElement("canvas");c.width=t,c.height=n;let l=c.getContext("2d"),h=i.createImageData(t,n),u=l.createImageData(t,n),d=s==="descent";for(let x=0;x<n;x++){let g=x/n,p=Math.sin(g*Math.PI*5)*.55+Math.cos(g*Math.PI*16)*.45;for(let E=0;E<t;E++){let v=E/t,_=(x*t+E)*4,D=(a()+a()-1)*8,T=p*Math.cos(v*Math.PI*9)+Math.sin(g*11+v*24)*.48,A=Math.max(Math.cos(v*Math.PI*6)-.15,0),S=T*(d?7:4)-A*4;for(let b=0;b<3;b++)h.data[_+b]=r[b]+D+S;let y=(d?154:165)-A*68+T*22+D*1.35;u.data[_]=y,u.data[_+1]=y,u.data[_+2]=y,u.data[_+3]=h.data[_+3]=255}}if(i.putImageData(h,0,0),l.putImageData(u,0,0),s!=="descent"){i.fillStyle="#00000026";for(let x of[208,512,814])i.fillRect(x,0,2,n);for(let x of[0,342,684])i.fillRect(0,x,t,3);i.fillStyle="#ffffff18";for(let x of[3,345,687])i.fillRect(0,x,t,1)}for(let x of[0,947])if(i.fillStyle=s==="descent"?"#263b3e":"#a5a9a5",i.fillRect(x,0,77,n),i.fillStyle=s==="descent"?"#e7f12d":"#dfdfd4",i.fillRect(x===0?74:947,0,s==="descent"?9:4,n),s==="descent"){i.fillStyle="#e8e9de";for(let g=0;g<n;g+=171)i.fillRect(x+(x===0?21:42),g,17,20)}for(let x of[0,1]){let g=x?973:18;i.fillStyle="#566563",i.fillRect(g-4,0,34,n);for(let p=4;p<n;p+=16)i.fillStyle="#34423f",i.fillRect(g,p,26,7),i.fillStyle="#a5aba0",i.fillRect(g,p+7,26,1);for(let p=56;p<n;p+=256)i.fillStyle="#d6b553",i.fillRect(x?929:82,p,13,36),i.fillRect(x?929:82,p+43,13,8)}if(s==="descent"){for(let x of[0,342,683])i.fillStyle="#505857",i.fillRect(0,x,t,4),i.fillStyle="#a1a59f",i.fillRect(0,x+4,t,2),l.fillStyle="#c0c0c0",l.fillRect(0,x,t,4),l.fillStyle="#6a6a6a",l.fillRect(0,x+4,t,2);i.fillStyle="#d8ddd5";for(let x of[64,402,744]){i.fillRect(507,x,10,89);for(let g of[271,740])i.fillRect(g,x+25,13,34)}}let f=new _t(e);f.colorSpace=qe;let m=new _t(c);for(let x of[f,m])x.wrapS=x.wrapT=Yt,x.anisotropy=8;return{map:f,roughnessMap:m}}var ip="#EBECE6",sp="#F4FF00",rp="#101010";function me(s,e,t,n,i=0){let r=i>0?new at(...t,2,i):new ke(...t);s(r,e,n)}function xt(s,e,t,n,i,r=i){let o=new L(...t),a=new L(...n),c=a.clone().sub(o),l=new ke(i,c.length(),r);l.applyQuaternion(new vt().setFromUnitVectors(new L(0,1,0),c.normalize()));let h=o.lerp(a,.5);s(l,e,[h.x,h.y,h.z])}function nn(s,e,t,n,i,r,o=n){let a=new tt(o,n,i,18);r==="x"&&a.rotateZ(Math.PI/2),r==="z"&&a.rotateX(Math.PI/2),s(a,e,t)}function op(s,e,t,n,i,r,o,a=0,c=!1){let l=document.createElement("canvas");l.width=1024,l.height=256;let h=l.getContext("2d");h.fillStyle=c?ip:"#123B34",h.fillRect(0,0,1024,256),h.fillStyle=sp,h.beginPath(),h.moveTo(0,0),h.lineTo(236,0),h.lineTo(171,256),h.lineTo(0,256),h.fill(),h.fillStyle=rp,h.font='italic 900 114px "Arial Black", Arial, sans-serif',h.fillText(i,26,167,149),h.fillStyle=c?rp:ip,h.font='italic 900 79px "Arial Black", Arial, sans-serif',h.fillText(r,251,130,707),h.fillStyle=c?"#345950":sp,h.font="bold 29px monospace",h.fillText(o,258,195,695),h.fillRect(255,151,707,3);let u=new _t(l);u.colorSpace=qe,u.anisotropy=8;let d=new fe({map:u,emissiveMap:u,emissive:16777215,emissiveIntensity:.18,roughness:.72,metalness:0}),f=new Ze(t,n);f.rotateY(a),s(f,d,e,!1,!0)}function e1(){return new ot({color:3698551,roughness:.27,metalness:.54,clearcoat:.5,clearcoatRoughness:.26})}function t1(s,e,t,n,i=7.25){for(let r of[-1,1])me(s,e.concrete,[2.6,3.9,4.2],[r*15.1,i,t],.12),me(s,e.alloy,[2.8,.29,4.4],[r*15.1,i+1.98,t],.04),xt(s,e.structure,[r*15.15,i+2.15,t],[r*14.95,n-3.15,t],1.64,2.1),xt(s,e.enamel,[r*14.95,n-3.15,t],[r*10.55,n,t],1.88,2.08);me(s,e.enamel,[22.24,1.88,2.08],[0,n,t],.14),me(s,e.structure,[21,.29,1.98],[0,n-.87,t],.06)}function Eu(s,e){let t=Pt.find(n=>n.section===e&&n.zStart>=s&&n.zEnd<=s);if(!t)throw new Error(`Architecture outside section ${e} at Z=${s}`);return Pe.lerp(t.yStart,t.yEnd,(t.zStart-s)/(t.zStart-t.zEnd))}function n1(s,e,t,n,i,r,o){let a=i-12,c=t*17.6;me(s,e.concrete,[8.5,9.4,10],[c+t*2.6,a,n],.16);for(let l of[-4.75,4.75])xt(s,e.structure,[c+t*4.2,a+3.7,n+l],[c,r,n+l*.38],1.32,1.58),xt(s,e.enamel,[c-t*2.4,a+3.7,n+l],[c,r,n+l*.38],1.25,1.45),me(s,e.safety,[2.05,.48,1.7],[c,r+.23,n+l*.38],.065);me(s,e.structure,[3,3.3,6.4],[c,r+1.72,n],.19),me(s,e.enamel,[3.35,.52,6.67],[c,r+3.6,n],.1),nn(s,e.alloy,[c-t*1.53,r+1.62,n],.84,.34,"x"),nn(s,e.safety,[c-t*1.76,r+1.62,n],.4,.17,"x"),op(s,[c,r+1.81,n+3.22],2.65,1.1,o,"LEVAGE","ASCENSION",0)}function ap(s,e){let t=e1(),n=[-821,-860,-909,-951].map((i,r)=>{let o=Eu(i,7),a=o+(r===3?9.4:8.1+r%2*3.2);return{z:i,deck:o,high:a}});for(let i of[-1,1]){n.forEach(({z:r,deck:o,high:a},c)=>{n1(s,e,i,r,o,a,String(c+1).padStart(2,"0"))});for(let r=0;r<n.length-1;r++){let o=n[r],a=n[r+1],c=i*16.36,l=(o.z+a.z)/2,h=(o.high+a.high)/2-.15;xt(s,e.alloy,[c,o.high+1.63,o.z],[c,h,l],.16),xt(s,e.alloy,[c,h,l],[c,a.high+1.63,a.z],.16),xt(s,e.structure,[c,o.high+1.14,o.z],[c,h-.49,l],.105),xt(s,e.structure,[c,h-.49,l],[c,a.high+1.14,a.z],.105)}for(let[r,o]of[[-796,-844],[-844,-864],[-864,-912],[-912,-926],[-926,-950]]){let a=Eu(r,7)+2.2,c=Eu(o,7)+2.2,l=i*15.3,h=Math.hypot(o-r,c-a),u=new ke(2,.37,h);u.rotateX(Math.atan2(c-a,Math.abs(o-r))),s(u,e.structure,[l,(a+c)*.5,(r+o)*.5]),xt(s,e.safety,[l-i*.94,a+1.15,r],[l-i*.94,c+1.15,o],.11),xt(s,e.enamel,[l-i*.94,a+.55,r],[l-i*.94,c+.55,o],.095);for(let d=r;d>o-.01;d-=5){let f=Pe.lerp(a,c,(r-d)/(r-o));xt(s,e.safety,[l-i*.94,f,d],[l-i*.94,f+1.15,d],.085)}}}t1(s,e,-961,40.1,31.2),me(s,e.structure,[15.2,2.83,.66],[0,39.35,-959.88],.16),op(s,[0,39.35,-959.53],14.65,2.49,"+32","SOMMET","DESCENTE \xC9CRASANTE  /  08");for(let i of[-1,1])me(s,e.concrete,[5.4,12.2,7.3],[i*16.4,27.5,-962.2],.16),me(s,t,[.27,2.5,4.66],[i*13.62,31.76,-961.95],.058),me(s,e.enamel,[5.8,.68,7.74],[i*16.4,34.1,-962.2],.09)}function cp(s,e){let t=new Map,n=new fe({color:16773072,emissive:16767892,emissiveIntensity:1.35});function i(r){let o=t.get(r.kind);if(o)return o;let a=r.kind==="BAC_JAUNE",c=r.kind==="OPTIQUE",l=document.createElement("canvas");l.width=1024,l.height=288;let h=l.getContext("2d"),u=a?"#f5d02d":c?"#154da7":"#007252",d=a?"#14251d":"#fafbef";h.fillStyle=u,h.fillRect(0,0,1024,288),h.fillStyle=d,h.font="bold 24px monospace",h.fillText(c?"LECTURE  /  3R":a?"LIGNE A  /  MATI\xC8RE":"LIGNE B  /  RETOUR",34,42),h.fillRect(34,58,957,3),h.font="italic 900 119px PackDisplay",h.fillText(a?"BAC JAUNE":c?"TRI OPTIQUE":"R\xC9EMPLOI",28,187,910),h.fillStyle=a?"#243627":c?"#11346c":"#09553c",h.fillRect(0,213,1024,75),h.fillStyle="#f2f2df",h.font="bold 28px monospace",h.fillText(a?"01  /  05  /  06":c?"TOUTES FACTIONS":"02  /  03  /  04",34,259);for(let x=0;x<3;x++){let g=902+x*29;h.beginPath(),h.moveTo(g,232),h.lineTo(g+15,232),h.lineTo(g+4,257),h.lineTo(g-11,257),h.fill()}let f=new _t(l);f.colorSpace=qe,f.anisotropy=8;let m=new fe({map:f,roughness:.48,metalness:.07,emissiveMap:f,emissive:16777215,emissiveIntensity:.13});return t.set(r.kind,m),m}return(r,o)=>{let{x:a,z:c,width:l,height:h,yBase:u}=r,d=l/2+.415,f=l/2-.355,m=h+2.38,x=h-.145,g=new Qt().moveTo(-d,0).lineTo(-d,m-.55).lineTo(-d+.55,m).lineTo(d-.55,m).lineTo(d,m-.55).lineTo(d,0).lineTo(f,0).lineTo(f,x-.21).lineTo(f-.21,x).lineTo(-f+.21,x).lineTo(-f,x-.21).lineTo(-f,0).closePath(),p=new Zn(g,{depth:2.34,bevelEnabled:!0,bevelThickness:.038,bevelSize:.035,bevelSegments:2,curveSegments:1});s(p,o,[a,u+.015,c-1.67]);for(let E of[-1,1]){let v=a+E*l/2;me(s,e.structure,[.7,h*.53,2.46],[v,u+h*.265,c-.49],.07),me(s,e.alloy,[.69,.16,2.48],[v,u+h*.53,c-.49],.035),me(s,e.rubber,[.55,1.36,.13],[v,u+1.29,c+.79],.055);for(let _=0;_<4;_++)me(s,e.alloy,[.37,.052,.08],[v,u+1+_*.17,c+.886]);me(s,e.structure,[.53,.63,.14],[v,u+h-.76,c+.73],.052),me(s,n,[.11,.43,.06],[v,u+h-.76,c+.827],.024)}me(s,e.structure,[l-.04,2.12,.23],[a,u+h+1.03,c+.73],.09),s(new Ze(l-.3,1.93),i(r),[a,u+h+1.03,c+.853],!1,!0),s(new Ze(l-.3,1.93).rotateY(Math.PI),i(r),[a,u+h+1.03,c-1.723],!1,!0),me(s,e.structure,[l*.59,.29,1.31],[a,u+x-.085,c-.62],.09),me(s,n,[l*.49,.07,.28],[a,u+x-.24,c-.31],.025);for(let E of[-1,1])me(s,e.alloy,[.39,.23,2.16],[a+E*l*.4,u+m+.1,c-.49],.04)}}var Ut=-10.47,$n=418375,sn=2966594,bi=15460047,dr=10137257,ps=16760603,rc=12236967,lp=2109742,ho=5466983,hp=new ke(1,1,1),up=new L(0,1,0);function i1(){let s=[];for(let e=19;e>=-1385;e-=1.5){let t=Pt.filter(r=>r.zStart>=e&&r.zEnd<=e);if(!t.length)continue;let n=Math.min(...t.map(r=>r.xCenter-r.width/2))-2.1,i=Math.max(...t.map(r=>r.xCenter+r.width/2))+2.1;s.push([bt(new L,n,0,e),bt(new L,i,0,e)])}return s}function dp(s,e,t,n,i,r){let o=Math.cos(n),a=Math.sin(n),c=(s.x-t.x)*o-(s.z-t.z)*a,l=(s.x-t.x)*a+(s.z-t.z)*o,h=(e.x-s.x)*o-(e.z-s.z)*a,u=(e.x-s.x)*a+(e.z-s.z)*o,d=0,f=1;for(let[m,x,g]of[[c,h,i/2+.3],[l,u,r/2+.3]])if(Math.abs(x)<1e-7){if(Math.abs(m)>g)return!1}else{let p=(-g-m)/x,E=(g-m)/x;d=Math.max(d,Math.min(p,E)),f=Math.min(f,Math.max(p,E))}return d<=f}function fp(s,e){let t=new fe({name:"Printed vitreous enamel",map:e.envTextures.get("plant_atlas"),roughness:.54,metalness:.07}),n=new fe({name:"Satin structural paint",vertexColors:!0,roughness:.64,metalness:.1}),i=new fe({name:"Spun zinc",vertexColors:!0,roughness:.35,metalness:.71}),r=new fe({name:"Warm worklights",vertexColors:!0,emissive:16768674,emissiveIntensity:.98}),o=i1(),a=[],c=new Map,l=[],h=(M,P)=>{let C=c.get(P);C||c.set(P,C=[]),C.push(M)};function u(M,P,C=n){let R=M.index?M.toNonIndexed():M;R!==M&&M.dispose();let B=R.getAttribute("position"),N=R.getAttribute("normal"),z=new ue(P),U=new Float32Array(B.count*3);for(let H=0;H<B.count;H++){let W=.92+.08*N.getY(H);U[H*3]=z.r*W,U[H*3+1]=z.g*W,U[H*3+2]=z.b*W}R.setAttribute("color",new gt(U,3)),R.deleteAttribute("uv"),h(R,C)}let d=(M,P,C,R,B,N,z,U=n)=>u(hp.clone().scale(R,B,N).translate(M,P,C),z,U);function f(M,P,C,R,B){let N=new L(...M),z=new L(...P).sub(N),U=hp.clone().scale(C,z.length(),R);U.applyQuaternion(new vt().setFromUnitVectors(up,z.normalize())),u(U.translate((M[0]+P[0])/2,(M[1]+P[1])/2,(M[2]+P[2])/2),B)}function m(M,P,C,R,B=!1,N=C,z=18){let U=new L(...M),H=new L(...P).sub(U),W=new tt(N,C,H.length(),z);W.applyQuaternion(new vt().setFromUnitVectors(up,H.normalize())),u(W.translate((M[0]+P[0])/2,(M[1]+P[1])/2,(M[2]+P[2])/2),R,B?i:n)}function x(M,P,C,R,B,N,z=0){let U=new Ze(R,B),H=U.getAttribute("uv");for(let W=0;W<H.count;W++)H.setXY(W,(N%4+.007+.986*H.getX(W))/4,(3-Math.floor(N/4)+.014+.972*H.getY(W))/4);h(U.rotateY(z).translate(M,P,C),t)}function g(M,P,C,R){for(let B of[.49,1.02])m([M,P+B,C-R/2],[M,P+B,C+R/2],.067,ps,!1,.067,8);for(let B=0,N=Math.ceil(R/2.8);B<=N;B++)d(M,P+.49,C+R*(B/N-.5),.105,1.06,.11,ps)}function p(M,P,C,R=345){let B=new ht;B.name=M,B.position.copy(P),B.rotation.y=C;for(let[N,z]of c){let U=or(z);z.forEach(W=>W.dispose());let H=new Me(U,N);H.castShadow=N!==t&&N!==r,H.receiveShadow=!0,B.add(H)}l.length&&B.add(...l),c=new Map,l=[],s.add(B),a.push({g:B,distance:R})}function E(M,P,C,R,B){let N=fn(M).yaw;for(let z=0;z<20;z++){let U=bt(new L,P*(C+R/2+2*z),0,M);if(!o.some(([H,W])=>dp(H,W,U,N,R,B)))return U}return null}function v(M,P,C,R,B){let N=e.cyclone.clone(!0);N.position.set(M,P,C),N.rotation.y=B,N.scale.setScalar(R),N.traverse(z=>{z instanceof Me&&(z.castShadow=!0,z.receiveShadow=!0)}),l.push(N)}function _(M,P,C,R,B,N,z,U,H){let W=E(M,P,C,R+3.3,B+1.4);if(!W)return;let X=-P*R/2,Q=B/2,ce=N+z,q=N-Ut,ne=Q+.07;d(0,Ut+q/2,0,R,q,B,rc),d(0,N+.25,0,R+.42,.52,B+.39,bi),d(0,(N+ce)/2,0,R,z,B,H==="shed"?9675674:$n);let he=Math.max(2,Math.round(B/8)),ie=B/he,Se=-P*Math.PI/2;for(let He=0;He<he;He++){let J=B/2-(He+.5)*ie;d(X,N-1.8,J+ie*.5,.62,3.6,.62,8885129),x(X-P*.06,N+z*.38,J,ie*.82,z*.48,He===1?U:He%3===2?12:10,Se),x(X-P*.06,ce-.86,J,ie-.34,1.24,11,Se),d(X-P*.13,N+z*.44,J+ie*.5,.36,z*.83,.23,sn)}d(X-P*.63,N+.66,0,1.54,.28,B+.35,sn),g(X-P*1.31,N+.8,0,B-.3),d(0,ce,0,R+.53,.43,B+.65,sn),d(0,ce+.29,0,R+.7,.18,B+.84,bi);let Fe=Math.min(R*.81,12),ze=Math.min(z*.48,4.8);x(0,N+z*.54,ne,Fe,ze,U),d(0,ce-.81,Q+.09,R*.9,.31,.4,ps);for(let He of[-R*.44,R*.44])d(He,N+z*.44,Q+.06,.43,z*.82,.38,sn);if(H==="filter"){let He=Math.min(1.12,R/10);v(0,ce+.39,Q*.15,He,-P*.25);let J=P*R*.39;m([J,N+.89,ne+.47],[J,ce+.2,ne+.47],.4,$n);for(let oe=N+1.5;oe<ce;oe+=2.35)m([J,oe,ne+.47],[J,oe+.16,ne+.47],.5,dr,!0)}else if(H==="shed")for(let He=0;He<he;He++){let J=Q-He*ie,oe=new Qt().moveTo(-ie/2,0).lineTo(ie/2,0).lineTo(ie/2,2.45).closePath(),F=new Zn(oe,{depth:R+.22,bevelEnabled:!1});F.translate(0,0,-(R+.22)/2).rotateY(-Math.PI/2),u(F.translate(0,ce+.36,J-ie*.5),ho),x(0,ce+1.42,J+.04,R*.9,1.79,11),d(0,ce+2.83,J,R+.48,.21,.28,bi)}else d(0,ce+1.86,0,R*.77,3.02,B*.58,bi),x(0,ce+1.85,B*.29+.015,R*.67,1.9,11),d(0,ce+3.42,0,R*.84,.36,B*.63,$n),m([P*R*.27,ce+3.5,0],[P*R*.27,ce+6.7,0],.11,sn),d(P*R*.27,ce+6.64,0,2.15,.39,.36,sn),d(P*R*.27,ce+6.62,.19,1.89,.22,.04,16772530,r);p(`Halle ${U} \u2022 ${M}`,W,fn(M).yaw)}_(-39,-1,11.2,10,17,2.4,3.8,0,"filter"),_(-53,1,12.5,13,25,.9,5.1,1,"dispatch"),_(-104,-1,13.2,14,36,-.9,6.7,2,"shed"),_(-127,1,13.4,11.5,22,-.6,4.4,2,"filter"),_(-178,-1,11.2,14,36,.6,7.1,3,"dispatch"),_(-222,1,12.5,14,47,.4,8.9,13,"shed"),_(-259,-1,12.8,15,28,2,4.8,3,"filter"),_(-339,1,16,12,44,3.3,7.7,4,"shed"),_(-396,-1,11.7,14,37,4.4,5.7,4,"dispatch"),_(-551,-1,17.7,12,34,5.1,7.9,5,"filter"),_(-564,1,17.4,13,45,5.8,7.9,1,"shed"),_(-651,1,14.5,13,47,6.3,7.6,6,"shed"),_(-726,-1,13.8,14,34,7.4,7,6,"filter"),_(-815,1,15,12,40,7.8,7.6,7,"dispatch"),_(-890,-1,14.4,15,36,9.7,8.4,7,"filter"),_(-936,1,16,18,32,17,10,7,"shed"),_(-1016,1,16.3,20,32,9,11,8,"filter"),_(-1080,-1,16,17,32,1.4,8,8,"shed"),_(-1169,1,15,18,30,.5,6.3,9,"dispatch"),_(-1218,-1,14,14,56,-1.2,7.4,9,"shed"),_(-1288,1,14,12,26,1.2,4.8,14,"filter");function D(M,P,C,R,B){let N=-C/2,z=C/2,U=0;for(let H of[N,z]){let W=P+(H-N)*R;d(H,(W+Ut)/2,U,2.4,W-Ut,4.6,rc);for(let X of[-1.84,1.84])f([H,W-4.1,X],[H*.79,W+(H<0?1:-1)*C*.105*R,X],.56,.52,sn);d(H,W-1.6,U,2.6,.68,4.82,$n),d(H,W+1.8,U,3.15,3.6,4.3,ho),x(H,W+1.84,2.18,2.63,1.78,12)}for(let H of[-1.63,1.63]){for(let X of[0,2.75])f([N,P+X,H],[z,P+X+C*R,H],.32,.34,sn);let W=Math.ceil(C/3.5);for(let X=0;X<W;X++){let Q=N+C*X/W,ce=Q+C/W,q=P+(Q-N)*R;f([Q,q+(X%2?2.74:0),H],[ce,q+C/W*R+(X%2?0:2.74),H],.17,.24,bi)}}f([N,P+.32,0],[z,P+.32+C*R,0],.48,3.44,$n),f([N,P+2.92,0],[z,P+2.92+C*R,0],.25,3.92,ho);for(let H of[-.89,.89])m([N,P+.83,H],[z,P+.83+C*R,H],.24,dr,!0);for(let H=2;H<C;H+=6.6){let W=P+H*R;d(N+H,W-.19,0,1.32,.13,.53,16772541,r)}d(N+5,P+5*R+1.4,1.85,6,2.36,.16,$n),x(N+5,P+5*R+1.4,1.96,5.76,2.18,B),p("Transport a\xE9rien \u2022 "+M,bt(new L,0,0,M),fn(M).yaw)}D(-108,9.1,37,.064,2),D(-204,11.7,34,.095,13),D(-383,15.5,31,-.043,4),D(-572,17.7,43,.071,5),D(-718,21.5,36,-.066,6),D(-886,31.4,35,.022,7),D(-1230,13.4,36,.07,9);function T(M,P){let R=P+1.4,B=13.2,N=11,z=(U,H,W)=>[Math.cos(U)*(B+H),R+Math.sin(U)*(N+H),W];for(let U of[-4.7,0,4.7])for(let H=0;H<14;H++){let W=H*Math.PI/14,X=(H+1)*Math.PI/14;f(z(W,0,U),z(X,0,U),.57,.76,sn),f(z(W,1.06,U),z(X,1.06,U),.63,.82,$n),f(z(W,0,U),z(W,1.06,U),.28,.62,dr)}for(let U=0;U<=14;U++){let H=U*Math.PI/14;if(f(z(H,1.02,-4.9),z(H,1.02,4.9),.38,.37,bi),U===14)continue;let W=(U+1)*Math.PI/14;for(let X of[-2.4,2.4]){if(U>2&&U<11&&(U%3===1||X<0))continue;let Q=[z(H,.79,X-2.15),z(W,.79,X-2.15),z(W,.79,X+2.15),z(H,.79,X+2.15)],ce=new lt().setFromPoints([Q[0],Q[1],Q[2],Q[0],Q[2],Q[3],Q[0],Q[2],Q[1],Q[0],Q[3],Q[2]].map(q=>new L(...q)));ce.computeVertexNormals(),u(ce,U<3||U>10?$n:ho)}if(U%4===2){let[X,Q]=z(H,-.22,0);d(X,Q,0,.36,.14,3.3,16767648,r)}}for(let U of[-1,1]){let H=U*13.54;d(H,(Ut+R)/2,0,3.06,R-Ut,10.4,rc),d(H,R-.54,0,3.32,1.05,10.8,ps),d(H,R+.38,0,3.18,.78,10.6,sn),x(H,R-2.39,5.24,2.72,1.5,12)}p("Collecteur segment\xE9 \u2022 plong\xE9e",bt(new L,0,0,M),fn(M).yaw)}T(-979,29.8),T(-1047,18);function A(M,P,C,R,B){let N=E(M,P,C,B?18:10,12);if(N){for(let z of B?[-1,1]:[0]){let U=z*4.3,H=z>0?3.25:3.8,W=R+(z>0?-2.7:0);m([U,Ut,0],[U,-1.5,0],H+.38,rc,!1,H+.38,32),m([U,-1.51,0],[U,W,0],H,$n,!1,H,40);for(let X of[1.5,4.4,W-3.55,W-.75])m([U,X,0],[U,X+.15,0],H+.15,dr,!0,H+.15,32);m([U,W-4.02,0],[U,W-2.85,0],H+.075,bi,!1,H+.075,40),m([U,W-.05,0],[U,W+.6,0],H+.32,ps,!1,H+.32,40),m([U,W+.6,0],[U,W+1.85,0],H+.09,5403755,!0,H*.53,40),m([U,W+1.84,0],[U,W+2.84,0],H*.34,$n,!1,H*.34,26);for(let X=0;X<18;X++){let Q=X*Math.PI/9,ce=(X+1)*Math.PI/9,q=H+.16,ne=U+q*Math.cos(Q),he=q*Math.sin(Q);d(ne,W+1.08,he,.1,.98,.1,ps);for(let ie of[.5,.99])m([ne,W+.6+ie,he],[U+q*Math.cos(ce),W+.6+ie,q*Math.sin(ce)],.065,ps,!1,.065,8)}d(U,W-2.19,H-.08,3.18,2.83,.49,bi),x(U,W-2.19,H+.18,3.07,2.65,0);for(let X of[U-H*.62,U-H*.62+.62])m([X,.15,H-.49],[X,W+.96,H-.49],.063,dr,!0,.063,8);for(let X=.42;X<W+.86;X+=.43)m([U-H*.62,X,H-.49],[U-H*.62+.62,X,H-.49],.041,dr,!0,.041,8);z<=0&&(m([U,W+2.83,0],[U,W+6.8,0],.13,sn),d(U,W+6.68,0,2.5,.67,.48,sn),d(U,W+6.7,.26,2.17,.48,.06,16771518,r))}p("Batterie de lavage \u2022 "+M,N,fn(M).yaw)}}A(-81,-1,16.5,12,!0),A(-145,1,17.3,16,!1),A(-359,-1,16.5,14,!0),A(-600,1,25.2,20,!1),A(-864,1,17.8,24,!0),A(-1109,1,20.5,17,!0),A(-1302,-1,21,16,!1),[[-61,0,-50],[-40,0,-171],[33,0,-309],[109,0,-327],[157,0,-89],[243,0,-296],[291,0,-87],[351,0,-205],[493,0,-120],[501,0,-300],[449,0,-441],[309,0,-459],[210,0,-449],[96,0,-439],[-40,0,-385]].forEach(([M,,P],C)=>{let R=new L(M,0,P),B=C%3*.26;if(o.some(([z,U])=>dp(z,U,R,B,52,40)))return;let N=9+C%4*2;d(0,Ut+N/2,0,49,N,34,9346199),d(0,Ut+N+.32,0,50,.74,35,ho);for(let z=0;z<5;z++)x(-19+z*9.5,Ut+3.2,17.07,7.1,5.4,10),d(-23+z*10,Ut+N+1.48,-1,5.8,2.2,26,10661543);for(let z=0;z<2+C%2;z++){let U=-14+z*7.4,H=3.32,W=Ut+N+3.4,X=W+5+(C+z)%4*2;m([U,Ut+N,0],[U,X,0],H,11056300,!0,H,20),m([U,X,0],[U,X+1.52,0],H,6584689,!0,H*.45),m([U,X-1.64,0],[U,X-1.39,0],H+.1,sn)}C%3===0&&(m([17,Ut,3],[17,Ut+34+C%4*2,3],1.28,13552045,!1,.88),m([17,Ut+30+C%4*2,3],[17,Ut+32+C%4*2,3],1,12357198)),p("R\xE9serve mati\xE8res \u2022 "+C,R,B,670)});function y(M,P,C,R,B){let N=Ut+.19;d(0,N-.09,0,14.5,.2,C+5,7898493);for(let z of[-3.4,3.4]){d(z,N+.04,0,3.7,.13,C,5660764);for(let U=-C/2+1;U<C/2;U+=1.25)d(z,N+.13,U,2.77,.12,.32,4999489);for(let U of[-1,1])d(z+U*.76,N+.255,0,.1,.16,C,10003360,i)}for(let z=0;z<B;z++){let U=z%2===0?-3.4:3.4,H=-C*.37+z*10.1,W=z%3?4815202:13014349;d(U,N+1,H,2.78,.49,8.75,sn),d(U,N+1.38,H,2.72,.27,8.68,lp);for(let X of[-1,1]){d(U+X*1.4,N+2.02,H,.15,1.77,8.88,W),d(U+X*1.4,N+2.95,H,.21,.13,8.98,bi),d(U,N+2.06,H+X*4.37,2.81,1.85,.17,W);for(let Q of[-3.62,-1.81,0,1.81,3.62])d(U+X*1.52,N+1.98,H+Q,.14,1.79,.14,sn);for(let Q of[-2.8,-2,2,2.8])m([U+X*.7,N+.62,H+Q],[U+X*1.04,N+.62,H+Q],.36,lp,!1,.36,12)}if(z%3!==1)for(let X=0;X<3;X++)d(U+.08*(X%2),N+2.03,H-2.76+X*2.63,2.38,1.18+X*.09,2.42,12430469),d(U,N+2.65+X*.045,H-2.76+X*2.63,.13,.07,2.46,sn)}p("Voie de retour \u2022 parc mati\xE8res",new L(M,0,P),R,430)}y(418,-317,169,-.22,10),y(79,-197,147,.1,8),y(307,-367,138,1.28,6);let b=[[11,17],[-22,-132],[22,-270],[196,-293],[268,-167],[393,-119],[482,-195],[484,-349],[380,-418],[151,-415]];for(let M=1;M<b.length;M++){let[P,C]=b[M-1],[R,B]=b[M],N=Math.hypot(R-P,B-C);d(0,Ut+.03,0,8,.12,N+.5,6516329);for(let z of[-1,1])d(z*3.62,Ut+.098,0,.14,.01,N,12764078);for(let z=-N/2+2;z<N/2;z+=7)d(0,Ut+.103,z,.13,.012,2.7,13289132);p("Acc\xE8s service",new L((P+R)/2,0,(C+B)/2),Math.atan2(R-P,B-C),430)}return M=>{for(let{g:P,distance:C}of a)P.visible=P.position.distanceToSquared(M)<C*C}}var ms=[-1,1];function pp(s,e,t){let n=new fe({color:1188384,roughness:.82}),i=e.rubber,r=new fe({color:16313795,emissive:16770982,emissiveIntensity:1.4,roughness:.4}),o=new fe({color:16757811,emissive:16740118,emissiveIntensity:.76,roughness:.38}),a=new fe({color:15068969,roughness:.74});function c(y,b=0){let M=Pt.filter(N=>N.zStart>=y-b&&N.zEnd<=y+b);if(!M.length)return;let P=1/0,C=-1/0,R=1/0,B=-1/0;for(let N of M){P=Math.min(P,N.xCenter-N.width*.5),C=Math.max(C,N.xCenter+N.width*.5);for(let z of[y-b,y+b]){let U=Pe.clamp((N.zStart-z)/(N.zStart-N.zEnd),0,1),H=Pe.lerp(N.yStart,N.yEnd,U);R=Math.min(R,H),B=Math.max(B,H)}}return{left:P,right:C,low:R,high:B,x:(C+P)*.5}}function l(y,b,M,P,C){let R=document.createElement("canvas");R.width=768,R.height=192;let B=R.getContext("2d");B.fillStyle="#132c27",B.fillRect(0,0,768,192),B.strokeStyle="#57a991",B.lineWidth=5,B.strokeRect(7,7,754,178),B.fillStyle="#f4ff00",B.beginPath(),B.moveTo(8,8),B.lineTo(198,8),B.lineTo(153,184),B.lineTo(8,184),B.closePath(),B.fill(),B.fillStyle="#101c18",B.font="italic 900 96px PackDisplay, sans-serif",B.fillText(M,29,125,112),B.fillStyle="#f1f7ed",B.font="italic 900 58px PackDisplay, sans-serif",B.fillText(P,208,90,527),B.fillStyle="#f4ff00",B.font="bold 28px monospace",B.fillText(C,214,143,501);let N=new _t(R);N.colorSpace=qe,N.anisotropy=8;let z=new fe({map:N,emissiveMap:N,emissive:16777215,emissiveIntensity:.27,metalness:0,roughness:.7}),U=b*.25;me(s,n,[b+.16,U+.17,.17],[y[0],y[1],y[2]-.09]),s(new Ze(b,U),z,y,!1,!0)}function h(y,b){s(new ke(...y),r,b,!1)}function u(y,b,M,P){let C=Pt.find(Q=>Q.zStart>=b&&Q.zEnd<=b&&Math.abs(y-Q.xCenter)<=Q.width*.5);if(!C)return;let R=C.zStart-C.zEnd,B=(C.yEnd-C.yStart)/R,N=C.yStart+B*(C.zStart-b)+.07,z=document.createElement("canvas");z.width=512,z.height=256;let U=z.getContext("2d");U.fillStyle="#ffda42",U.fillRect(0,0,512,256),U.fillStyle="#252520";for(let Q=-60;Q<552;Q+=60)U.beginPath(),U.moveTo(Q,0),U.lineTo(Q+32,0),U.lineTo(Q+70,36),U.lineTo(Q+38,36),U.closePath(),U.fill();U.textAlign="center",U.font="italic 900 101px PackDisplay, sans-serif",U.fillText(M,256,177,451);let H=new _t(z);H.colorSpace=qe;let W=new fe({map:H,roughness:.78}),X=new Ze(P,2.2).rotateX(-Math.PI*.5+Math.atan(B));s(X,W,[y,N,b],!1,!0)}function d(y,b){let M=c(y,4.6);if(!M)return;let P=b<0?M.left-.76:M.right+.76,C=P+b*1.36,R=M.high;me(s,e.structure,[2.6,5.4,7.6],[C,R+2,y],.12),me(s,e.enamel,[2.72,.68,7.95],[C,R+4.55,y],.12);let B=P-b*.02;for(let N of[-3.5,0,3.5])me(s,e.alloy,[.17,3.3,.18],[B,R+1.73,y+N],.025);me(s,e.safety,[.16,.22,7.6],[B,R+.44,y],.024),me(s,e.enamel,[.15,1.14,7.5],[B,R+3.75,y],.034),h([.12,.13,6.03],[B-b*.1,R+3,y])}function f(y,b){let M=Math.hypot(b[0]-y[0],b[2]-y[2]),P=Math.max(1,Math.ceil(M/2.1));for(let C of[.58,1.1])xt(s,e.safety,[y[0],y[1]+C,y[2]],[b[0],b[1]+C,b[2]],.11);for(let C=0;C<=P;C++){let R=C/P,B=Pe.lerp(y[0],b[0],R),N=Pe.lerp(y[1],b[1],R),z=Pe.lerp(y[2],b[2],R);me(s,e.safety,[.11,1.16,.12],[B,N+.57,z])}}function m(y,b){let M=c(y,4.8);if(!M)return;let P=(b<0?M.left:M.right)+b*2.55,C=M.low-.2;t(P,C,y)}function x(y,b,M,P,C){let R=c(y,3.65);if(!R)return;let B=R.left-1.28,N=R.right+1.28,z=N-B,U=R.high+(C==="drop"?5.7:C==="bridge"?5.9:4.7),H=R.low-1.8,W=C==="bridge"?4.4:2.8,X=C==="drop"?1.05:1.43;for(let Q of ms){let ce=Q<0?B:N;me(s,e.concrete,[2.15,1.68,3.48],[ce,H+.9,y],.14),me(s,e.enamel,[1.76,U-H-1.4,2.65],[ce,(U+H+1.4)*.5,y],.16),me(s,e.structure,[1.17,2.45,.18],[ce,R.low+1.8,y+1.35],.04),me(s,e.safety,[1.61,.26,2.71],[ce,R.low+.42,y],.05);for(let q of[1.62,2.21,2.8])me(s,e.alloy,[.69,.092,.15],[ce,R.low+q,y+1.47]);xt(s,e.structure,[ce,U-.42,y+.88],[ce-Q*1.78,U+.78,y+.88],.32,.33),me(s,o,[.34,.3,.08],[ce-Q*.75,U-.58,y+1.42],.032)}if(me(s,e.structure,[z+1.25,X,W],[R.x,U+X*.5,y],.13),me(s,e.enamel,[z+1.65,.37,W+.4],[R.x,U+X+.14,y],.07),me(s,e.safety,[z+1.26,.17,.22],[R.x,U+X-.01,y+W*.52],.024),h([z*.78,.09,.28],[R.x,U-.035,y+W*.28]),l([R.x,U+.65,y+W*.51+.15],Math.min(10.8,z*.7),b,M,P),C==="bridge"){let Q=U+X+.35;f([B,Q,y-1.58],[N,Q,y-1.58]);for(let ce of ms)me(s,e.cladding,[1,1.1,2],[R.x+ce*z*.42,Q+.54,y])}}function g(y,b,M,P){let C=M+1.95;me(s,e.concrete,[3.42,.71,4.04],[y,b+.31,M],.09),me(s,e.enamel,[3.03,2.59,3.53],[y,b+1.94,M],.15),me(s,e.safety,[3.25,.25,3.77],[y,b+3.28,M],.04),me(s,n,[2.31,1.44,.33],[y,b+1.76,C-.17],.14),me(s,i,[1.96,.18,.62],[y,b+1.09,C+.17],.026),me(s,e.alloy,[2.16,.15,.17],[y,b+2.45,C+.02],.024),me(s,o,[.4,.25,.17],[y-P*1.05,b+2.86,C-.02],.03),nn(s,e.enamel,[y+P*.85,b+3.73,M],.38,.73,"y"),nn(s,e.alloy,[y+P*.85,b+4.18,M],.51,.18,"y")}function p(y,b,M,P,C){let R=c(y,2.5);if(!R)return;let B=Math.min(R.left-.95,M-P-C*.5),N=Math.max(R.right+.95,M+P+C*.5);for(let z of ms){let U=(z<0?B:N)+z*1.63;g(U,b-.36,y,z);let H=(z<0?B:N)+z*.54;me(s,e.structure,[1.12,.26,2.37],[H,b+.05,y],.05),nn(s,e.alloy,[H,b+.19,y],.18,2.04,"z"),h([.12,.1,1.34],[H-z*.3,b+.24,y])}if(R.high-R.low<.16)for(let z of ms){let U=z<0?R.left:R.right;for(let H of[-1.65,1.65]){let W=new ke(1.13,.012,.2);W.rotateY(z*-.48),s(W,a,[U-z*.77,b+.026,y+H],!1)}}}function E(y,b,M,P,C){let R=b-P*.43,B=b+P*.43;for(let N of[R,B]){let z=y-C*.5,U=y+C*.5;xt(s,e.enamel,[N,M-2.18,z],[N,M-2.18,U],.25);let H=Math.ceil(C/2.1);for(let W=0;W<H;W++){let X=U-W*C/H,Q=U-(W+1)*C/H,ce=W%2?.86:2.17;xt(s,e.structure,[N,M-ce,X],[N,M-(3.03-ce),Q],.15)}}me(s,e.concrete,[Math.min(3.5,P*.63),3.8,2.6],[b,M-3.49,y],.14),me(s,e.safety,[Math.min(3.76,P*.66),.23,2.73],[b,M-1.56,y],.047);for(let N of ms){let z=N<0?R:B;xt(s,e.structure,[b,M-3.2,y],[z,M-1.45,y],.23)}}function v(y,b){let M=c(y,4);if(!M)return;let P=(b<0?M.left:M.right)+b*2.42,C=M.low-6.5,R=M.high+4.1;me(s,e.concrete,[3.33,3.62,3.8],[P,C,y],.14);for(let B of[-1.22,1.22])me(s,e.structure,[1.66,R-C,.58],[P,(R+C)/2,y+B],.07),me(s,e.enamel,[1.83,.56,.64],[P,R-2.4,y+B],.08);xt(s,e.enamel,[P,C+2.2,y-1.2],[P,R-1.1,y+1.2],.28,.3),me(s,e.enamel,[3.38,1.45,3.8],[P,R,y],.19),me(s,e.cladding,[3.62,.27,3.99],[P,R+.74,y],.08),nn(s,e.alloy,[P-b*1.77,R,y],.63,.34,"x"),nn(s,e.safety,[P-b*1.98,R,y],.36,.17,"x"),nn(s,n,[P-b*1.27,R-3.5,y],.07,5.64,"y"),me(s,e.safety,[.48,1.13,1.28],[P-b*1.32,R-4.55,y],.06),h([.13,.11,2],[P-b*1.46,R+.57,y])}function _(y,b){let M=c(y,1.9);if(!M)return;let P=(b<0?M.left:M.right)+b*1.18,C=M.high;me(s,e.structure,[.84,1.36,1.73],[P,C+.61,y],.09),me(s,e.safety,[.92,.22,1.82],[P,C+1.25,y],.08);for(let R of[-.46,0,.46])me(s,o,[.13,.37,.24],[P-b*.46,C+.88,y+R],.02)}function D(){for(let y of xi){let b=y.width*.5;for(let M of[.23,.76]){let P=Pe.lerp(y.zStart,y.zEnd,M),C=y.yBase-1.12-(y.moveAxis==="y"?y.amplitude:0),R=y.moveAxis==="x"?y.amplitude:0;me(s,e.enamel,[y.width+R*2,.38,1.65],[y.xBase,C,P],.08),me(s,e.safety,[y.width+R*2,.14,.17],[y.xBase,C+.15,P+.76]);for(let B of ms){let N=y.xBase+B*(b-.42);me(s,e.structure,[.58,4.1,.68],[N,C-2.21,P],.06),nn(s,e.alloy,[N,C-1.15,P],.19,2.11,"y"),me(s,e.concrete,[1.24,.55,1.2],[N,C-4.18,P],.08)}}}}function T(y,b,M,P){let C=y-3.4,R=b+7.8;me(s,e.enamel,[P,.46,4.35],[M,R,C],.16),me(s,e.structure,[P-.48,.65,3.97],[M,R-.53,C],.1),me(s,e.safety,[P-.2,.16,.21],[M,R+.072,C+2.18],.04),h([P-1.3,.06,.2],[M,R-.89,C+1.06]);for(let B of ms){let N=M+B*(P*.33),z=M+B*(P*.5+2);nn(s,e.alloy,[N,R+.62,C],.62,1.26,"y"),nn(s,e.enamel,[N,R+1.19,C],.72,.28,"y"),xt(s,e.enamel,[N,R+1.2,C],[z,R+1.2,C-.85],1.01,.88),xt(s,e.structure,[z,R+1.25,C-.85],[z,b-1.1,C-.85],1.27)}}function A(y,b){let M=c(y,4.4);if(!M)return;let C=(b<0?M.left:M.right)+b*3.04,R=M.high+3.4,B=y+2.94;me(s,e.structure,[3.25,8.2,6.26],[C,R-4.96,y],.2),me(s,e.enamel,[5.23,5.54,5.79],[C,R,y],.24),me(s,e.cladding,[5.47,.43,6.02],[C,R+2.85,y],.105),me(s,e.safety,[5.57,.26,6.1],[C,R-2.49,y],.07),nn(s,e.structure,[C,R+.23,B],1.68,.22,"z"),nn(s,e.alloy,[C,R+.23,B+.13],1.47,.24,"z"),nn(s,n,[C,R+.23,B+.26],1.25,.12,"z");for(let N=0;N<5;N++){let z=N*Math.PI*.4;xt(s,e.alloy,[C,R+.21,B+.38],[C+Math.sin(z)*1.15,R+.21+Math.cos(z)*1.15,B+.38],.12)}nn(s,e.safety,[C,R+.23,B+.41],.29,.15,"z"),h([.22,.15,3.59],[C-b*2.41,R-2.13,y-.14])}x(-67,"02","COMPRESSION","CHICANE","intake");for(let[y,b]of[[-82,-1],[-96,1],[-119,-1],[-139,1]])m(y,b);x(-151,"03","CONVOYEURS","ROULEAUX  /  TRANSFERT","intake"),m(-176,-1),m(-218,1);for(let y of[-175,-182,-189,-196])d(y,1);for(let y of[-220,-227,-234])d(y,-1);x(-239,"03","COLLECTE","REGROUPEMENT DES VOIES","bridge"),x(-299,"04","LEVAGE","PASSERELLES  /  SAUTS","bridge");for(let y of[-332,-339,-346])d(y,-1);D(),x(-417,"04","D\xC9CHARGEMENT","VERS LE TRI","bridge");for(let y of Pt){if(y.section!==4&&y.section!==7&&y.section!==9)continue;let b=y.zStart-y.zEnd,M=Math.max(1,Math.floor(b/14));for(let P=0;P<M;P++){let C=(P+.5)/M,R=Math.min(7.8,b*.78),B=Math.abs(y.yEnd-y.yStart)*R/(2*b);E(Pe.lerp(y.zStart,y.zEnd,C),y.xCenter,Pe.lerp(y.yStart,y.yEnd,C)-B,y.width,R)}}x(-612,"06","TRANSFERT","CONVOYEURS TRANSVERSAUX","intake"),m(-679,1),m(-702,-1),x(-745,"06","AIGUILLAGE","CONTOURNEMENT","bridge"),x(-801,"07","ASCENSION","PLATEFORMES M\xC9CANIQUES","bridge");for(let[y,b]of[[-825,-1],[-847,1],[-872,1],[-905,-1],[-929,1],[-951,-1]])v(y,b);x(-960,"08","PLONG\xC9E","DESCENTE HAUTE VITESSE","drop"),A(-1008,-1),A(-1055,1),A(-1102,-1);for(let[y,b]of[[-983,-1],[-1004,1],[-1034,-1],[-1058,1],[-1081,-1],[-1111,1],[-1134,-1]])_(y,b);x(-1143,"09","EXP\xC9DITION","S\xC9PARATION DES VOIES","intake"),x(-1190,"09","RACCOURCI","VOIE CENTRALE  /  SAUT","bridge"),x(-1256,"09","SPRINT FINAL","DERNIER TRI","bridge");for(let[y,b,M,P]of[[0,-157,"EXPRESS",3.9],[0,-183.8,"SAUT",3.8],[0,-221.8,"SAUT",3.8],[5.5,-211,"CONTREFLUX",4.8],[0,-294.5,"PONT MOBILE",4.3],[0,-318.5,"SAUT",3.8],[0,-372.8,"SAUT",3.8],[0,-814.8,"SAUT",3.3],[0,-1005.8,"SAUT",3.4],[0,-1185.4,"SAUT",3.9],[0,-1241.4,"SAUT",3.7]])u(y,b,M,P);for(let y of yi)y.cargo&&p(y.z,y.yBase,y.xBase,y.amplitudeX,y.width);let S=new Set(ln.map(y=>y.z));for(let y of S){let b=ln.filter(C=>C.z===y);if(b.length!==2)continue;let[M,P]=b;T(y,Math.max(M.yBase,P.yBase),(M.x+P.x)*.5,P.x-M.x+(M.width+P.width)*.5+1.4)}}var Mu=8.1,Su=5.65;function Tu(s,e,t,n,i){let r=new Qt,o=2.25,a=1.3;return r.moveTo(-s,0),r.lineTo(-s,e-o),r.quadraticCurveTo(-s,e,-s+o,e),r.lineTo(s-o,e),r.quadraticCurveTo(s,e,s,e-o),r.lineTo(s,0),r.lineTo(t,0),r.lineTo(t,n-a),r.quadraticCurveTo(t,n,t-a,n),r.lineTo(-t+a,n),r.quadraticCurveTo(-t,n,-t,n-a),r.lineTo(-t,0),r.closePath(),new Zn(r,{depth:i,bevelEnabled:!0,bevelThickness:.085,bevelSize:.085,bevelSegments:2,curveSegments:12})}function s1(s){let e=document.createElement("canvas");e.width=2048,e.height=320;let t=e.getContext("2d");t.fillStyle=Pn.electricYellow;for(let i of[135,251,1700,1816])t.beginPath(),t.moveTo(i,77),t.lineTo(i+64,77),t.lineTo(i+132,160),t.lineTo(i+64,243),t.lineTo(i,243),t.lineTo(i+68,160),t.fill();t.fillRect(568,265,912,9),t.fillStyle=Pn.industrialWhite,t.textAlign="center",t.textBaseline="middle",t.font="italic 900 210px PackDisplay, sans-serif",t.fillText(s,1024,167,1110);let n=new _t(e);return n.colorSpace=qe,n.anisotropy=8,n}function mp(s,e){let t=e+2.14,n=e+.29,i=new ht,r=new fe({color:36449,metalness:.22,roughness:.35}),o=new fe({color:1130037,metalness:.38,roughness:.47}),a=new fe({color:7570557,metalness:.76,roughness:.28}),c=new fe({color:3160368,metalness:.24,roughness:.55}),l=new fe({color:15335168,roughness:.39}),h=new fe({color:16777186,emissive:16770464,emissiveIntensity:1.3,roughness:.25}),u=(f,m,x,g,p)=>{let E=new Me(f,m);return E.position.set(x,g,p),E.castShadow=!0,E.receiveShadow=!0,i.add(E),E};u(Tu(t,Mu,n,Su,1.98),r,0,.14,-1.045),u(Tu(t-.2,Mu-.18,n+.22,Su+.2,.14),o,0,.16,.99),u(Tu(t-.31,Mu-.29,n+.34,Su+.31,.045),r,0,.16,1.17);let d=u(new Ze(17.6,2.02),new fe({map:s1(s),alphaTest:.48,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-1}),0,6.97,1.31);d.castShadow=!1;for(let f of[-1,1]){let m=f*(e+1.42);u(new at(2.65,.34,3.1,2,.1),a,m,.17,-.03),u(new at(2.42,.46,2.55,2,.08),c,m,.5,-.05),u(new at(2.62,.13,2.69,1,.033),l,m,.77,-.05);for(let x of[1.12,3.55,5.15]){u(new ke(1.56,.026,.031),o,m,x,1.291);for(let g of[-.69,.69]){let p=u(new tt(.054,.054,.035,6),a,m+g,x+.12,1.307);p.rotation.x=Math.PI*.5}}u(new at(.105,2.25,.07,1,.025),l,m-f*.58,2.16,1.33),u(new at(1,.28,.18,1,.05),c,m,4.09,1.31),u(new ke(.75,.08,.05),h,m,4.09,1.42)}return u(new at(4.1,.22,.45,1,.06),c,0,5.63,.59),u(new ke(3.73,.075,.06),h,0,5.63,.83),i}function gp(s,e){let t=document.createElement("canvas");t.width=2048,t.height=Math.min(4096,Math.round(2048*e/s));let n=t.getContext("2d"),i=Math.round(2.75/s*t.width),r=Math.round(2.9/e*t.height);for(let l=0,h=0;l<t.height;l+=r,h++)for(let u=-i/2,d=0;u<t.width;u+=i,d++){let f=79+(h*7+d*11)%13,m=n.createLinearGradient(u,l,u+i,l+r);m.addColorStop(0,`rgb(${f-3},${f},${f+8})`),m.addColorStop(1,`rgb(${f+9},${f+9},${f+13})`),n.fillStyle=m,n.fillRect(u,l,i+1,r+1),n.strokeStyle="#4e5560",n.lineWidth=2,n.strokeRect(u,l,i,r)}let o=1582,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);for(let l=0;l<23e3;l++)n.fillStyle=l%2?"rgba(197,194,179,.12)":"rgba(26,34,46,.11)",n.fillRect(a()*t.width,a()*t.height,1+a()*3.2,1+a()*3.7);let c=new _t(t);return c.colorSpace=qe,c.anisotropy=8,{canvas:t,ctx:n,texture:c}}function xp(s,e,t){let{canvas:n,ctx:i,texture:r}=gp(s,e-t),o=h=>(h/s+.5)*n.width,a=h=>(h-t)/(e-t)*n.height,c=(h,u,d,f,m)=>{i.fillStyle=h,i.fillRect(o(u),a(d),f/s*n.width,m/(e-t)*n.height)};for(let h of[-1,1])c("#cfcfca",h*(s*.5-.29)-.055,t,.11,e-t);for(let[h,{x:u,z:d}]of Xa.entries()){let f=h===3,m=f?"#fff4a3":"#e6e9ea",x=.67,g=.85;if(f){i.shadowBlur=30,i.shadowColor="#ffc000";let p="#ffbf13";c(p,u-x-.032,d-g,.15,2*g),c(p,u+x-.112,d-g,.15,2*g),c(p,u-x,d+g-.11,2*x,.15)}c(m,u-x,d-g,.081,2*g),c(m,u+x-.077,d-g,.081,2*g),c(m,u-x,d+g-.08,2*x,.08),f&&(c(m,u-x,d-g,.34,.088),c(m,u+x-.34,d-g,.34,.088)),i.shadowBlur=0}let l=32;for(let h=0;h<l;h++){let u=s/l;for(let d=0;d<2;d++)c((h+d)%2===0?"#eeede7":"#313b45",(h-l/2)*u,11.28+d*.32,u,.32)}for(let h of[3.55,.18,-3.78,-7.8]){i.fillStyle="#f2c416",i.beginPath();for(let[u,d]of[[-1.33,.56],[0,-.5],[1.33,.56],[1.33,1.03],[0,-.02],[-1.33,1.03]])i.lineTo(o(u),a(h+d));i.fill()}return r}function yp(){let{canvas:s,ctx:e,texture:t}=gp(15.6,13),n=s.width,i=s.height;e.fillStyle="#edbf16",e.fillRect(n*.005,0,n*.085,i),e.fillRect(n*.91,0,n*.085,i);for(let r of[.2,.4,.6,.8]){e.beginPath();for(let[o,a]of[[.4,.046],[.5,-.048],[.6,.046],[.6,.092],[.5,0],[.4,.092]])e.lineTo(n*o,i*(r+a));e.fill()}return t}var uo={ink:2309180,iron:4743785,jade:555099,leaf:43640,white:15132636,cream:14735039,zinc:11780546,gold:15972901,orange:15173180,blue:5539482,glass:4221047,tyre:2700337,red:11880247};var Gn=s=>new L(...s),vp=new Map;function _p(s){let e=s.envTextures.get("mill_finish");return new fe({name:"Atelier 02 \u2022 \xE9mail, zinc, verre, EPDM et transferts",vertexColors:!0,map:s.envTextures.get("mill_transfers"),roughnessMap:e,metalnessMap:e,metalness:1,roughness:1,envMapIntensity:1.08})}var fr=class{pos=[];nor=[];col=[];uv=[];idx=[];vertex(e,t,n,i,r,o,a){let c=this.pos.length/3;this.pos.push(...e),this.nor.push(...t);let l=vp.get(n);return l||(l=new ue(n),vp.set(n,l)),this.col.push(l.r,l.g,l.b),a<0?this.uv.push(.75+(i+.5)/16,.125):this.uv.push((a%4+.006+.988*r)/4,(3-Math.floor(a/4)+.008+.984*o)/4),c}quad(e,t,n,i,r,o=0,a=-1){let c=Gn(t).sub(Gn(e)).cross(Gn(i).sub(Gn(e))).normalize().toArray(),l=this.vertex(e,c,r,o,0,0,a);this.vertex(t,c,r,o,1,0,a),this.vertex(n,c,r,o,1,1,a),this.vertex(i,c,r,o,0,1,a),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,t,n,i,r,o,a,c=0){this.solid(new ke(i,r,o).translate(e,t,n),a,c)}span(e,t,n,i,r,o=0){let a=Gn(e),c=Gn(t).sub(a);this.solid(new ke(n,c.length(),i,1,Math.max(1,Math.ceil(Math.abs(t[2]-e[2])/5)),1).applyQuaternion(new vt().setFromUnitVectors(new L(0,1,0),c.normalize())).translate(...a.lerp(Gn(t),.5).toArray()),r,o)}rod(e,t,n,i,r=n,o=16,a=0){let c=Gn(e),l=Gn(t).sub(c);this.solid(new tt(r,n,l.length(),o).applyQuaternion(new vt().setFromUnitVectors(new L(0,1,0),l.normalize())).translate(...c.lerp(Gn(t),.5).toArray()),i,a)}lathe(e,t,n,i,r,o=28,a=0){this.solid(new Fi(i.map(([c,l])=>new j(c,l)),o).translate(e,t,n),r,a)}hose(e,t,n,i=8){this.solid(new zi(new Kn(e.map(Gn)),(e.length-1)*5,t,i,!1),n,2)}web(e,t,n,i,r=.03){let o=new Qt;e.forEach(([a,c],l)=>l?o.lineTo(a,c):o.moveTo(a,c)),o.closePath(),this.solid(new Zn(o,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,curveSegments:4}).translate(0,0,t-n/2),i)}front(e,t,n,i,r,o,a=0){let c=Math.cos(a)*i/2,l=-Math.sin(a)*i/2;this.quad([e-c,t-r/2,n-l],[e+c,t-r/2,n+l],[e+c,t+r/2,n+l],[e-c,t+r/2,n-l],16777215,0,o)}solid(e,t,n=0){let i=e.getAttribute("position"),r=e.getAttribute("normal"),o=this.pos.length/3;for(let a=0;a<i.count;a++)this.vertex([i.getX(a),i.getY(a),i.getZ(a)],[r.getX(a),r.getY(a),r.getZ(a)],t,n,0,0,-1);if(e.index)for(let a=0;a<e.index.count;a++)this.idx.push(o+e.index.getX(a));else for(let a=0;a<i.count;a++)this.idx.push(o+a);e.dispose()}finish(e,t,n=!1){if(n)for(let o=0;o<this.pos.length;o+=3){let a=this.pos[o],c=fn(this.pos[o+2]),l=Math.cos(c.yaw),h=Math.sin(c.yaw),u=this.nor[o],d=this.nor[o+2];this.pos[o]=c.x+l*a,this.pos[o+2]=c.z-h*a,this.nor[o]=l*u+h*d,this.nor[o+2]=-h*u+l*d}let i=new lt;i.setAttribute("position",new Xe(this.pos,3)),i.setAttribute("normal",new Xe(this.nor,3)),i.setAttribute("color",new ta(this.col.map(o=>Math.round(255*o)),3,!0)),i.setAttribute("uv",new Xe(this.uv,2)),i.setIndex(this.idx),i.computeBoundingSphere();let r=new Me(i,e);return r.name=t,r.castShadow=r.receiveShadow=!0,r}};function Ei(s,e){let t=s.getObjectByName(e);if(!t)throw Error("Outillage absent : "+e);let n=t.clone();return n.castShadow=n.receiveShadow=!0,n}function bp(s){let e=[0,1,2].map(t=>{let n=new fr,i=13146465,r=10120768,o=14467991,a=.012;function c(x,g,p,E,v){let _=D=>[D[0],D[1]-a,D[2]];n.quad(x,g,p,E,16777215,0,v),n.quad(_(E),_(p),_(g),_(x),r);for(let[D,T]of[[x,g],[g,p],[p,E],[E,x]])n.quad(D,_(D),_(T),T,o)}let l=-.497,h=.497,u=-.496,d=.496,f=-.49,m=t===1?.33:.461;n.box(0,f+.018,0,.98,.037,.98,r,2);for(let x of[-1,1]){let g=x*d,p=x*h;n.box(0,(f+m)/2,g-x*.009,.99,m-f,.017,i,2),n.box(p-x*.009,(f+m)/2,0,.017,m-f,.966,i,2),n.front(0,(m+f)/2,g+x*.001,.985,m-f,8+t,x<0?Math.PI:0),n.front(p+x*.001,(m+f)/2,0,.964,m-f,8+(t+1)%3,x*Math.PI/2);let E=x*.23;if(c([-.47,m-.012,E],[.47,m-.012,E],[.483,m-.013,g],[-.483,m-.013,g],11),t===1)for(let v=0;v<34;v++){let _=-.47+v*.028;n.box(_,m-.002,g,.012,.006,.018,r)}}if(t===1){for(let x of[-1,1]){let g=x*.485,p=x*.35;c([g,m,-.48],[g,m,.48],[p,.494,.448],[p,.494,-.445],11)}for(let x of[-.21,0,.21])for(let g of[-.1,.11])n.lathe(x,-.3,g,[[.08,0],[.082,.61],[.059,.61],[.059,.56]],12688236,12,2)}else{for(let x of[-1,1]){let g=x*.491,p=x*(t===0?.009:.022),E=Math.min(g,p),v=Math.max(g,p);c([E,.48,.485],[v,.477,.485],[v,.485,-.487],[E,.483,-.487],11)}if(t===0){n.box(0,.488,0,.098,.01,.979,o);for(let x of[-1,1])n.box(0,.34,x*.499,.098,.29,.007,o)}else for(let x of[-.31,.31]){n.box(x,.494,0,.031,.009,.99,4215628);for(let g of[-1,1])n.box(x,-.002,g*.499,.031,.98,.008,4215628)}}return n.finish(s,["Colis scell\xE9","Bac \xE0 mandrins","Caisse cercl\xE9e"][t])});return(t,n,i,r)=>{let o=e[t%3].clone();return o.scale.set(n,i,r),o}}var r1=new tt(.082,.082,1,14),o1=new tt(.149,.16,1,18),a1=new fe({color:13029839,roughness:.24,metalness:.89}),c1=new fe({color:2512460,roughness:.35,metalness:.31});function Ep(s,e,t,n,i=1){let r=new ht;r.name="Manipulateur "+e.id,r.position.set(e.xBase,e.yBase,e.zBase),r.scale.setScalar(i);let o=(S,y,b=0,M=0,P=0)=>{let C=Ei(s,y);return C.position.set(b,M,P),S.add(C),C};r.add(Ei(s,"Base_TR"));let a=o(r,"Turret_TR",0,.92),c=o(a,n?"Lift_V":"Lift_G",0,1.22),l=n?2.94:3.18,h=n?2.64:2.48,u=o(c,n?"Reach_V":"Reach_G",0,l),d=o(u,"Coupler",0,0,h);o(d,n?"Vacuum_tool":"Parallel_tool");let f=n?[]:[o(d,"Finger_L",-.33,-.58),o(d,"Finger_R",.33,-.58)];if(e.id==="rob_s5_3"){let S=t(2,.82,.53,.71);S.position.y=-1.26,d.add(S)}let x=new Me(o1,c1),g=new Me(r1,a1);x.castShadow=g.castShadow=!0,a.add(x,g);let p=new L(.5,.32,.48),E=new L,v=new L,_=new L(0,1,0),D=fn(e.zBase),T=Math.cos(D.yaw),A=Math.sin(D.yaw);return{arm:r,wrist:d,spec:e,size:i,pose(S){let y=ro(e,S),b=fn(y.clawZ),M=b.x+Math.cos(b.yaw)*y.clawX-(D.x+T*e.xBase),P=b.z-Math.sin(b.yaw)*y.clawX-(D.z-A*e.xBase);a.rotation.y=Math.atan2(M*T-P*A,M*A+P*T);let C=Math.hypot(M,P)/i,R=(y.clawY-e.yBase)/i+1-2.14,B=Math.hypot(C,R),N=Math.atan2(C,R)-Math.acos(Pe.clamp((l*l+B*B-h*h)/(2*l*B),-1,1));c.rotation.x=N,u.rotation.x=Math.atan2(C-l*Math.sin(N),R-l*Math.cos(N))-N-Math.PI/2,d.rotation.x=-N-u.rotation.x,E.set(.5,1.62,.16).applyEuler(c.rotation).add(c.position),v.subVectors(E,p);let z=v.length();v.multiplyScalar(1/z),x.position.copy(p).addScaledVector(v,z*.29),x.scale.y=z*.58,x.quaternion.setFromUnitVectors(_,v),g.position.copy(p).addScaledVector(v,z*.77),g.scale.y=z*.46,g.quaternion.copy(x.quaternion),f.forEach((U,H)=>{U.position.x=(H?1:-1)*(.22+.16*y.dip)})}}}function l1(s,e){let{cladding:t,glass:n,rubber:i}=e,r=new fe({color:16771787,emissive:16771015,emissiveIntensity:2.1,roughness:.44}),o=new fe({color:10469326,emissive:10469326,emissiveIntensity:.32,roughness:.35,side:Nt}),a=i;function c(v,_,D,T=!0){s(new ke(..._),v,D,T)}function l(v,_,D,T,A=T){let S=new L(..._),y=new L(...D),b=y.clone().sub(S),M=new ke(T,b.length(),A);M.applyQuaternion(new vt().setFromUnitVectors(new L(0,1,0),b.normalize()));let P=S.lerp(y,.5);s(M,v,[P.x,P.y,P.z])}function h(v,_,D,T,A=T){let S=new L(..._),y=new L(...D),b=y.clone().sub(S),M=new tt(A,T,b.length(),16);M.applyQuaternion(new vt().setFromUnitVectors(new L(0,1,0),b.normalize()));let P=S.lerp(y,.5);s(M,v,[P.x,P.y,P.z])}function u(v,_,D,T){let A=Math.atan2(_[1]-v[1],_[0]-v[0]),S=Math.hypot(_[0]-v[0],_[1]-v[1]),y=new ke(S+.2,.21,T);y.rotateZ(A),s(y,t,[(v[0]+_[0])/2,(v[1]+_[1])/2,D])}function d(v,_,D,T,A=0){let S=document.createElement("canvas");S.width=1024,S.height=192;let y=S.getContext("2d");if(!y)return;y.fillStyle=Pn.industrialWhite,y.fillRect(0,0,1024,192),y.fillStyle=Pn.electricYellow,y.beginPath(),y.moveTo(0,0),y.lineTo(223,0),y.lineTo(171,192),y.lineTo(0,192),y.fill(),y.fillStyle=Pn.carbonBlack,y.font="italic 900 136px PackDisplay, sans-serif",y.fillText(D,21,140,147),y.font="italic 900 103px PackDisplay, sans-serif",y.fillText(T,224,131,768);let b=new _t(S);b.colorSpace=qe,b.anisotropy=8;let M=new fe({map:b,emissive:14543071,emissiveMap:b,emissiveIntensity:.29,roughness:.58}),P=new Ze(..._);P.rotateY(A),s(P,M,v,!1,!0)}function f(){c(e.concrete,[5.2,17.8,5.3],[-16.4,9.4,-441]),c(e.concrete,[6,23,6.2],[17.6,11.8,-444]),c(e.structure,[5.7,.65,5.7],[-16.4,18.48,-441]),c(t,[8.8,1.25,14.5],[-18.4,17.6,-445]),c(t,[13.6,7.3,18.5],[22,20.82,-451]),c(e.enamel,[.6,8.6,18.8],[15.19,20.75,-451]);for(let v=0;v<4;v++){let _=16.75+v*2.8;c(i,[2.5,4,.55],[_,21,-441.5]),c(n,[2.26,3.67,.42],[_,21,-441.17])}l(e.structure,[-17,17.8,-440],[17.1,18.9,-440],1.1,2.05),l(t,[-17,18.49,-440],[17.1,19.59,-440],.65,2.18),c(i,[12.3,3.4,.78],[-5.8,16.35,-438.76]),d([-5.8,16.35,-438.35],[11.95,2.94],"05","USINE DE TRI");for(let v of[-12,-1.5,9,13.2])c(r,[2.7,.1,.42],[v,17.17+.032*(v+17),-439.3]);c(e.concrete,[8.7,.75,18.5],[-17.9,6.9,-445.7]),c(e.concrete,[10.45,.75,16],[19.05,6.9,-448.1])}function m(){let v=[-18.9,17.1,0],_=[-7.6,20.25,0],D=[-7.6,25.95,0],T=[18.7,17.3,0],A=[-450,-461,-473,-486,-499,-511];for(let S of A){for(let y of[-17.5,17.4]){let b=Math.sign(y);c(e.concrete,[2.4,4.75,2.35],[y,8.6,S]),l(e.structure,[y,10.95,S],[y+b*.75,17.45,S],.8,.93),l(t,[y+b*.75,17.45,S],[y-b*3,15.45,S],.49,.7)}l(e.structure,[v[0],v[1],S],[_[0],_[1],S],.71,.8),l(e.enamel,[_[0],_[1],S],[D[0],D[1],S],.71,.71),l(e.structure,[D[0],D[1],S],[T[0],T[1],S],.83,.85),l(e.alloy,[-6.9,20.25,S],[17.4,16.91,S],.37,.44);for(let[y,b,M,P]of[[-6.9,20.25,0,23.45],[0,19.3,6,21.45],[6,18.45,12,19.49]])l(t,[y,b,S],[M,P,S],.18,.31)}for(let[S,y]of[[-18.9,17.2],[-7.6,20.32],[-7.6,25.97],[18.7,17.33]])c(e.enamel,[.58,.5,62.3],[S,y,-480.5]);for(let S=0;S<A.length-1;S++){let y=A[S],b=A[S+1],M=(y+b)*.5,P=y-b;if(!(S===0||S===3)){u(v,_,M,P),u(D,T,M,P);for(let C=0;C<4;C++){let R=y-(C+.5)*P/4,B=new Ze(P/4-.18,5.26);B.rotateY(-Math.PI/2),s(B,o,[-7.55,23.05,R],!1),c(e.alloy,[.19,5.52,.18],[-7.62,23.08,R-P/8])}for(let C of[-6,7.8]){let R=C<0?19.2:17.4;c(i,[.54,.42,P-.6],[C,R,M]),c(r,[.32,.12,P-.82],[C,R-.24,M])}}}}function x(){c(e.concrete,[7.3,1.18,45.2],[20,10.95,-477]),c(e.structure,[7.58,.3,45.5],[19.9,11.64,-477]),c(t,[7.6,.62,45.6],[19.91,15.59,-477]),c(e.enamel,[.38,.3,45.8],[16.08,15.92,-477]),c(i,[.31,3.75,45.3],[16.32,13.56,-477]),c(e.concrete,[.64,4.8,45.2],[23.3,13.42,-477]);for(let v=0;v<9;v++){let _=-457-v*5;c(n,[.26,3.16,4.72],[16.13,13.63,_]),c(e.alloy,[.38,.12,4.76],[15.97,12.83,_]),c(t,[.4,3.88,.2],[15.97,13.57,_+2.45])}for(let v of[-459,-475,-492])c(e.concrete,[2.65,6.9,2.45],[22.05,7.18,v]),l(e.structure,[21.6,8.3,v],[16.3,10.81,v],.66,.97),c(r,[.63,.12,3.05],[17.2,10.31,v]);d([15.98,12.38,-472],[9.2,1.32],"01","CONTR\xD4LE",-Math.PI/2),h(e.enamel,[16.2,8.3,-466],[16.2,8.3,-523],.42),h(e.alloy,[17.48,8.05,-467],[17.48,8.05,-523],.2);for(let v of[-467,-474,-481,-488,-495,-502,-509,-516,-523])h(i,[16.2,8.3,v-.18],[16.2,8.3,v+.18],.48),l(e.structure,[18.5,7.2,v],[15.78,8.05,v],.27,.31)}function g(){c(e.concrete,[15.35,1.27,65],[-21.1,6.4,-479]);for(let[T,A]of[-456.2,-470.8,-489].entries()){c(e.concrete,[5.15,2.4,6.15],[-21-2.8,7.85,A]),h(t,[-21,9.5,A],[-21,15.45,A],1.35,3.72),h(e.structure,[-21,15.45,A],[-21,16,A],3.93),h(e.enamel,[-21,8.75,A],[-21,10.45,A],1.45);for(let S of[-3.15,3.15])l(e.structure,[-24,7.1,A+S],[-21-1.87,15.72,A+S],.57,.72),l(e.structure,[-18,7.1,A+S],[-21+1.87,15.72,A+S],.57,.72);c(e.enamel,[5,.69,.61],[-21,14.3,A+3.3]),c(n,[2.7,.99,.2],[-21,14.24,A+3.625]),T===1&&d([-21+3.19,14.85,A],[4.4,1.15],"02","R\xC9CEPTION",Math.PI/2)}let _=[-24.9,8.9,-451.9],D=[-24.9,17.55,-522.8];l(a,_,D,3.4,.25);for(let T of[-1.74,1.74])l(t,[_[0]+T,_[1]-.36,_[2]],[D[0]+T,D[1]-.36,D[2]],.36,.67);for(let T=0;T<=30;T++){let A=T/30,S=Pe.lerp(_[1],D[1],A),y=Pe.lerp(_[2],D[2],A);h(e.alloy,[-26.42,S+.08,y],[-23.39,S+.08,y],.115),T%6===0&&(l(e.structure,[-27,6.6,y+1.3],[-25.5,S-.33,y],.41,.61),l(e.structure,[-22.45,6.6,y+1.3],[-24.2,S-.33,y],.41,.61))}}function p(){c(e.concrete,[5.55,18.9,8.6],[-20.1,9.2,-522.6]),c(e.concrete,[6.3,20.8,10],[19.55,10.1,-522.6-.8]),c(e.structure,[6.94,4.15,10.6],[19.4,19.9,-522.6-.8]),c(e.enamel,[7.16,.44,10.65],[19.4,22.12,-522.6-.8]),c(n,[.27,2.18,5.85],[15.78,20.02,-522.6-.8]),c(e.structure,[35.65,.65,3.91],[-1.45,15.1,-522.6]),c(a,[35.52,.24,2.3],[-1.45,15.64,-522.6]),c(t,[35.65,.24,4],[-1.45,18.65,-522.6]);for(let _ of[-1,1]){let D=-522.6+_*1.84;c(e.enamel,[35.8,.46,.3],[-1.45,18.46,D]),c(t,[35.8,.25,.3],[-1.45,15.66,D]);for(let T=0;T<8;T++){let A=-18.98+T*4.36,S=T%2===0?15.7:18.45,y=T%2===0?18.45:15.7;l(e.alloy,[A,S,D],[A+4.36,y,D],.29,.33)}}c(i,[8.9,1.83,.32],[-8.5,16.81,-522.6+2]),d([-8.5,16.81,-522.6+2.19],[8.52,1.42],"03","TRANSFERT");for(let _ of[-11.3,-3.5,4.3,12.1])c(r,[3.15,.09,.46],[_,14.74,-522.6]);for(let _ of[-8.5,0,8.5])l(e.alloy,[_,18.9,-548],[_,14.7,-570.8],2.9,2.9),l(i,[_,18.4,-548],[_,14.2,-570.8],2.5,.42);for(let _ of[-1,1])c(e.concrete,[5.09,16.7,8.8],[_*16.5,7.2,-569]),c(e.enamel,[6.15,.48,9.1],[_*16.5,15.8,-569]);c(e.structure,[32.1,.63,2.34],[0,15.21,-570])}function E(){for(let D of[-1,1])c(e.concrete,[2.5,8.5,3.25],[D*14.85,10.05,-550]),l(e.enamel,[D*15,13.5,-550],[D*12.3,18.7,-550],1.1,1.08),c(e.structure,[3.6,.72,3.7],[D*14.85,14.52,-550]);c(e.structure,[28.15,1.03,2.83],[0,15.3,-550]),c(t,[25.2,.75,2.82],[0,18.64,-550]),c(e.enamel,[25.35,.29,.42],[0,18.76,-550+1.53]),c(i,[13.2,2.82,.46],[0,17.22,-550+.93]),d([0,17.22,-550+1.19],[12.54,2.53],"3R","STATION DE TRI");for(let D of[-9.78,0,9.78])c(r,[3.21,.1,.42],[D,14.75,-550+1.14]);let _={BAC_JAUNE:new fe({color:14543408,roughness:.74,emissive:4475401,emissiveIntensity:.32}),OPTIQUE:new fe({color:4096199,roughness:.74,emissive:1654118,emissiveIntensity:.42}),REEMPLOI:new fe({color:42878,roughness:.74,emissive:677181,emissiveIntensity:.36})};for(let D of ln.filter(T=>T.z===-550)){let T=D.x,A=_[D.kind];for(let S of[-1,1]){let y=T+S*(D.width*.5-1.1),b=new Ze(.28,11.8).rotateX(-Math.PI/2);s(b,A,[y,D.yBase+.016,D.z+6.25],!1)}for(let S of[-537.7,-541,-544.3]){let y=new Qt;y.moveTo(-1.15,-.52),y.lineTo(0,.12),y.lineTo(1.15,-.52),y.lineTo(1.15,-.14),y.lineTo(0,.5),y.lineTo(-1.15,-.14),y.closePath();let b=new er(y).rotateX(-Math.PI/2);s(b,A,[T,D.yBase+.017,S],!1)}}}return{intake:f,sortingHallShell:m,controlGallery:x,feedCells:g,transferBridge:p,scanStation:E}}function Mp(s,e){let t=l1(s,e);t.intake(),t.sortingHallShell(),t.controlGallery(),t.feedCells(),t.transferBridge(),t.scanStation()}function Sp(s,e,t,n){let i=new lt,r=[];for(let l of[0,n])for(let[h,u,d]of t)r.push(h,u-l,d);let o=[],a=t.length;for(let l=1;l<a-1;l++)o.push(0,l,l+1,a,a+l+1,a+l);for(let l=0;l<a;l++){let h=(l+1)%a;o.push(l,h+a,h,l,l+a,h+a)}i.setAttribute("position",new Xe(r,3)),i.setIndex(o);let c=i.toNonIndexed();i.dispose(),c.computeVertexNormals(),s(c,e,[0,0,0])}function h1(s,e,t,n){let i=new L(...t[0]),r=new Kn(t.map(o=>new L(...o).sub(i)));s(new zi(r,(t.length-1)*6,n,14,!1),e,t[0])}function wu(s,e,t,n){let i=([l,h,u],d)=>[l,h+d,u];xt(s,e.alloy,i(t,1.03),i(n,1.03),.088,.09),xt(s,e.alloy,i(t,.54),i(n,.54),.059,.065);let r=Math.hypot(t[0]-n[0],t[2]-n[2]),o=Math.max(1,Math.round(r/3.5)),a=new L(...t),c=new L(...n);for(let l=0;l<=o;l++){let h=a.clone().lerp(c,l/o);me(s,e.structure,[.115,1.06,.114],[h.x,h.y+.53,h.z])}}function Tp(s,e){let i=[[17.3,10.1,-1035],[38.6,10.1,-1040],[42.8,3.45,-1097],[19.4,3.45,-1097]],r=[[41.5,2.8,-1032],[64.1,2.8,-1035-.4],[61.9,-4.8,-1104],[45.2,-4.8,-1099]];Sp(s,e.concrete,i,1.18),Sp(s,e.concreteWarm,r,1.28),wu(s,e,i[0],i[3]),wu(s,e,i[1],i[2]),wu(s,e,r[1],r[2]);for(let o of[.12,.31,.5,.69,.88]){let a=Pe.lerp(-1035,-1097,o),c=Pe.lerp(10.1,3.45,o),l=Pe.lerp(17.3,19.4,o);me(s,e.concrete,[24.2,1,2],[l+10.7,c-1.19,a],.085),me(s,e.concreteWarm,[2.82,1.08,3.4],[l+1.96,-9.92,a],.13),xt(s,e.cladding,[l+1.95,-9.5,a],[l+6.7,c-1.68,a],1.36,1.1),xt(s,e.structure,[l+19.4,-10.1,a],[l+19.1,c-1.3,a],1.16,1.4),me(s,e.structure,[4,2.3,4.7],[l+16.5,c+1.1,a],.14),me(s,e.cladding,[4.13,.14,4.85],[l+16.5,c+2.28,a],.04);for(let h=0;h<4;h++)me(s,e.alloy,[.12,.11,3.42],[l+14.44,c+.82+.25*h,a])}for(let o of[0,2.1]){let a=[[25+o,6.9,-1037],[28+o,7,-1052],[32+o,4,-1076],[34+o,2.2,-1097],[37.5+o,1.6,-1111]];h1(s,o===0?e.alloy:e.enamel,a,.58);for(let[c,l,h]of a.slice(1,-1)){let u=new tt(.73,.73,.27,20).rotateX(Math.PI*.5);s(u,e.structure,[c,l,h])}}xt(s,e.structure,[-26.5,2.5,-1078.5],[24.5,4.7,-1072],3.8,2.7),xt(s,e.cladding,[-26.5,3.55,-1078.5],[24.5,5.75,-1072],3.65,.82);for(let o of[-19.9,20.2])xt(s,e.concrete,[o,-10.3,-1075.1],[o,3.32,-1075.1],2.6,3.3),me(s,e.structure,[3.01,.24,4.04],[o,3.42,-1075.1],.06)}var Vn=-10.5;function _n(s,e,t,n,i=!0){s(new ke(...t),e,n,i)}function zt(s,e,t,n,i,r=i,o=!0){let a=new L(...t),c=new L(...n).sub(a),l=new ke(i,c.length(),r);l.applyQuaternion(new vt().setFromUnitVectors(new L(0,1,0),c.normalize()));let h=a.lerp(new L(...n),.5);s(l,e,[h.x,h.y,h.z],o)}function pr(s,e,t,n,i,r){let o=new L(...t),a=new L(...n),c=a.clone().sub(o),l=c.length();c.normalize();let h=new L().crossVectors(new L(0,1,0),c).normalize(),u=new L().crossVectors(c,h),d=new ke(i,r,l+.04);d.applyMatrix4(new Ge().makeBasis(h,u,c)),o.lerp(a,.5),s(d,e,[o.x,o.y,o.z])}function gs(s,e,t,n,i=32,r=!0,o=Math.PI*2,a=0){let c=n.map(([l,h])=>new j(l,h));s(new Fi(c,i,a,o),e,t,r)}function oc(s,e,t,n,i=!0){let r=new L(...t[Math.floor(t.length/2)]),o=new Kn(t.map(a=>new L(...a).sub(r)));s(new zi(o,(t.length-1)*6,n,9,!1),e,[r.x,r.y,r.z],i)}function Au(s,e,t,n,i){zt(s,e,t,n,.105,.1,!1);let r=([o,a,c])=>[o,a-.57,c];zt(s,e,r(t),r(n),.075,.07,!1);for(let o=0;o<=i;o++){let a=o/i,c=Pe.lerp(t[0],n[0],a),l=Pe.lerp(t[1],n[1],a),h=Pe.lerp(t[2],n[2],a);zt(s,e,[c,l-1.1,h],[c,l,h],.12,.12,!1)}}function ac(s,e,t,n,i,r,o){let a=document.createElement("canvas");a.width=1024,a.height=256;let c=a.getContext("2d");c.fillStyle="#112824",c.fillRect(0,0,1024,256),c.fillStyle="#F4FF00",c.beginPath(),c.moveTo(0,0),c.lineTo(230,0),c.lineTo(176,256),c.lineTo(0,256),c.closePath(),c.fill(),c.fillStyle="#101010",c.font="italic 900 133px PackDisplay, Arial, sans-serif",c.fillText(i,18,166,148),c.fillStyle="#EBECE6",c.font="italic 900 90px PackDisplay, Arial, sans-serif",c.fillText(r,236,127,720),c.font="700 33px PackBold, Arial, sans-serif",c.fillText(o,243,196,700),c.fillStyle="#00b878",c.fillRect(237,225,725,4);let l=new _t(a);l.colorSpace=qe,l.anisotropy=8;let h=new fe({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.22,roughness:.68}),u=new Ze(...t);u.rotateY(n),s(u,h,e,!1,!0)}function u1(s,e){let t=[[-24,12.7,-1075],[-26.6,10.2,-1063],[-26.7,7.5,-1052],[-31.1,6.65,-1046]];for(let n=0;n<t.length-1;n++){let i=t[n],r=t[n+1],o=(a,c,l)=>[a[0]+c,a[1]+l,a[2]];pr(s,e.structure,i,r,3.4,.42),Au(s,e.alloy,o(i,1.55,1.3),o(r,1.55,1.3),4),Au(s,e.alloy,o(i,-1.55,1.3),o(r,-1.55,1.3),4)}_n(s,e.structure,[14.45,3.4,1.15],[-36.3,16.9,-1065.1]),ac(s,[-36.3,16.9,-1064.51],[13.6,2.85],0,"08","LA PLONG\xC9E","TRANSFERT DES MATI\xC8RES")}function d1(s,e,t,n,i,r,o){let[a,c,l]=i;gs(s,e.concrete,i,[[0,0],[r*1.22,0],[r*1.22,4],[r,6.2],[r,o*.43],[0,o*.43]],24),gs(s,t,i,[[r*.48,7.1],[r,o*.44],[r,o*.78],[r*.85,o*.91],[r*.72,o*.91],[r*.88,o*.77]],28),gs(s,e.enamel,i,[[r,o*.78],[r*1.04,o*.806],[r*.99,o*.842],[r*.936,o*.85]],28),gs(s,n,i,[[r*.83,o*.9],[r*.83,o*.99],[r*.75,o]],28),gs(s,e.concrete,i,[[0,o+.1],[r*.87,o+.1],[r*.84,o+1.2],[r*.74,o+1.5],[0,o+1.5]],28);for(let h=0;h<8;h++){let u=h*Math.PI/4,d=(f,m)=>[a+f*Math.sin(u),c+m,l+f*Math.cos(u)];zt(s,e.alloy,d(r*.85,o*.9),d(r*.85,o+.25),.24,.2,!1),zt(s,e.structure,d(r*1.025,o*.49),d(r*1.025,o*.78),.39,.38,!1)}}function f1(s,e,t,n){for(let[c,l,h,u]of[[35,-1117,8.6,43],[52.5,-1143,9.2,50],[70,-1173,7.1,39]])d1(s,e,t,n,[c,Vn,l],h,u);let i=[20.4,12.5,-1100],r=[66.6,17.1,-1172];pr(s,e.concrete,i,r,7.8,3.9),pr(s,n,[19.8,15,-1100],[67,19.6,-1172],7.66,2.55),pr(s,e.structure,[20.4,16.7,-1100],[66.6,21.3,-1172],8.4,.85);for(let c=0;c<10;c++){let l=c/10,h=Pe.lerp(i[0],r[0],l),u=Pe.lerp(i[2],r[2],l),d=Pe.lerp(i[1],r[1],l);zt(s,e.concrete,[h+5.1,Vn,u],[h-1.5,d-1,u-1.8],1.7,2.1),zt(s,e.alloy,[h-3.1,d+1.22,u+1.1],[h-3.1,d+4.21,u+1.1],.22,.26,!1)}let o=[[29,28,-1111],[38,23.7,-1119],[49,22.5,-1139],[62,27.9,-1162],[68.7,29,-1177]],a=[[31,23,-1111],[39,20.6,-1118],[50,20.2,-1137],[62,24.7,-1158],[69,26,-1177]];oc(s,e.alloy,o,1.15),oc(s,e.enamel,a,.92),_n(s,e.structure,[5.6,2.15,.6],[32.6,16,-1099.9]),ac(s,[32.6,16,-1099.57],[5.25,1.88],0,"R","GRANULATION","MATI\xC8RE SECONDAIRE")}function p1(s,e,t,n){let i=new Kn([new L(-42,20.7,-1083),new L(-27,30,-1081),new L(-11,35,-1086),new L(8,34,-1099),new L(27,28,-1110),new L(35,25.7,-1117)]),r=l=>{let h=i.getPointAt(l),u=i.getTangentAt(l),d=new L(-u.z,0,u.x).normalize();return{center:h,side:d}},o=(l,h,u)=>{let{center:d,side:f}=r(l);return[d.x+f.x*h,d.y+u,d.z+f.z*h]},a=13;for(let l=0;l<a;l++){let h=(l+1)/a,u=l/a;pr(s,e.concrete,o(u,0,-1.7),o(h,0,-1.7),6.9,.85),pr(s,t,o(u,0,1.55),o(h,0,1.55),6.7,.58),zt(s,n,o(u,0,-2.16),o(u+.042,0,-2.16),.13,.32,!1);for(let d of[-1,1]){zt(s,e.enamel,o(u,d*3.35,-1.3),o(h,d*3.35,-1.3),.5,.49),zt(s,e.alloy,o(u,d*3.25,1.31),o(h,d*3.25,1.31),.33,.34),zt(s,e.structure,o(u,d*3.34,-1.12),o(u,d*3.18,1.29),.31,.37);let f=l%2===0;zt(s,e.alloy,o(u,d*3.25,f?-1.12:1.29),o(h,d*3.25,f?1.29:-1.12),.23,.23)}}for(let l of[.25,.77]){let h=i.getPointAt(l);for(let u of[-4.5,4.5])zt(s,e.concrete,[h.x+Math.sign(h.x)*6.2,Vn,h.z+u],[h.x,h.y-2,h.z],2.45,2.6)}let c=o(.465,4.17,-.4);_n(s,e.structure,[12.2,2.8,.45],c),ac(s,[c[0],c[1],c[2]+.235],[11.9,2.52],0,"3R","TRANSFERT","CENTRALE DE VALORISATION")}function m1(s,e,t){for(let[r,o,a]of[[-16.8,19.6,-1036],[15.4,9.7,-1090]]){let c=Math.sign(r);_n(s,e.structure,[5.7,.89,6.5],[r+c*1.1,o-.4,a]);for(let l of[-2.05,2.05])zt(s,e.concrete,[r+c*8,Vn,a+l*1.6],[r+c*.8,o-.84,a+l],1.8,1.8)}let n=-1122.5,i=14.35;for(let r of[-1,1])_n(s,e.concrete,[5.8,4.3,6.9],[r*16.15,3.5,n]),zt(s,e.structure,[r*16,5.2,n],[r*13.8,i,n],1.5,2.9),zt(s,e.concrete,[r*15.4,7.4,n],[r*12.85,i,n],1.12,1.5);_n(s,e.concrete,[30.5,1.65,4.2],[0,i,n]),_n(s,e.structure,[31.35,.38,4.45],[0,i+.96,n]),_n(s,t,[21.6,.096,.28],[0,i-.86,n-.7],!1),Au(s,e.alloy,[-14.8,i+2.3,n+1.87],[14.8,i+2.3,n+1.87],11),ac(s,[0,i+.28,n+2.12],[10.8,1.89],0,"09","SPRINT FINAL","VERS LA LIGNE D\u2019ARRIV\xC9E")}function g1(s,e,t,n){let i=[[-67,15,-1103],[-65,11,-1136],[-58,10,-1193],[-76,18,-1240]],r=[[-69,13,-1103],[-67,8.7,-1136],[-60,8.7,-1193],[-78,16.5,-1240]];oc(s,e.alloy,i,.9,!1),oc(s,e.enamel,r,.68,!1);for(let a=0;a<i.length;a++){let[c,l,h]=i[a];zt(s,e.concrete,[c-2,Vn,h],[c-2,l-2,h],1.85,1.8,!1),zt(s,e.structure,[c-3.7,l-2,h],[c+1.3,l-2,h],.74,.8,!1)}for(let[a,c,l,h,u]of[[-81,-1183,31,3,10],[82,-1211,40,4,13],[-66,-1251,37,4,14]]){let f=13*h;_n(s,e.concrete,[l,u-Vn,f],[a,(Vn+u)/2,c],!1);for(let m=0;m<h;m++){let x=c+f*.5-m*13,g=u+4.7,p=Math.atan2(4,13-.6),E=new ke(l+1.2,.78,Math.hypot(13,4));E.rotateX(-p),s(E,t,[a,u+2.3,x-13*.5],!1),_n(s,n,[l*.86,3.8,.19],[a,g-2.3,x],!1),_n(s,e.structure,[l+1.4,.26,.25],[a,g-.2,x],!1);for(let v of[-.34,-.17,0,.17,.34])_n(s,e.alloy,[.2,3.6,.21],[a+l*v,g-2.3,x+.11],!1)}}for(let[a,c,l,h]of[[-89,-1166,3.2,48],[-98,-1174,2.7,57],[-106,-1210,5.7,34],[88,-1197,2.5,54],[97,-1204,2.9,63],[114,-1220,4,46]])gs(s,e.concrete,[a,Vn,c],[[0,0],[l*1.4,0],[l*1.4,5],[l,8],[l*.72,h],[l*.53,h],[l*.58,h-2]],18,!1),gs(s,e.alloy,[a,Vn,c],[[l*.75,h-2],[l*.77,h-1.85],[l*.77,h+.2]],18,!1);let o=new fe({color:6850443,metalness:.28,roughness:.76});for(let[a,c,l,h]of[[-115,-1241,38,37],[111,-1276,43,40]]){for(let u of[-1,1])zt(s,o,[a+u*l*.5,Vn,c],[a+u*11,h,c],5.1,5.4,!1);_n(s,o,[l+25,3.4,4.1],[a+7,h,c],!1),zt(s,o,[a+14,h,c],[a+14,h-11.5,c],.54,.54,!1)}}function wp(s,e,t,n,i){for(let[c,l,h]of[[t,-42.5,-1084],[n,35,-1117]]){let u=c.clone(!0);u.position.set(l,Vn,h),u.traverse(d=>{d instanceof Me&&(d.castShadow=!0,d.receiveShadow=!0)}),i.add(u)}let{glass:r,cladding:o}=e,a=new fe({color:16774622,emissive:16768161,emissiveIntensity:1.1,roughness:.62});u1(s,e),f1(s,e,o,r),p1(s,e,o,a),m1(s,e,a),g1(s,e,o,r),Tp(s,e)}var Ap=Math.PI/2,Ru=3.06,Mi=3.56,x1=new ot({color:14858520,metalness:.36,roughness:.31,clearcoat:.42,clearcoatRoughness:.25}),fo=new fe({color:3226426,roughness:.48,metalness:.61}),mr=new ot({color:10596265,roughness:.35,metalness:.85,anisotropy:.46}),Cu=new fe({color:1185557,roughness:.84}),y1=new ot({color:30040,metalness:.39,roughness:.33,clearcoat:.52,clearcoatRoughness:.25});function gr(s,e=0,t=Math.PI*2){return new Fi(s.map(([n,i])=>new j(n,i)),56,e,t).rotateX(Ap)}function cc(s,e,t=20){return new tt(s,s,e,t).rotateX(Ap)}function v1(){let s=[],e=[];for(let a=0;a<=12;a++){let c=a/12,l=.74+c*2.24,h=.59+.29*Math.sin(c*Math.PI*.84)-.18*c,u=.83-c*.54;for(let d=0;d<14;d++){let f=d*Math.PI*2/14,m=Math.cos(f),x=h*m*.5,g=Math.sin(f)*(.085-.035*c)*(.86-.29*m),p=.47*c**1.7;s.push(l,p+Math.cos(u)*x-Math.sin(u)*g,Math.sin(u)*x+Math.cos(u)*g+.13*c**2)}}for(let a=0;a<12;a++)for(let c=0;c<14;c++){let l=a*14+c,h=a*14+(c+1)%14;e.push(l,h,h+14,l,h+14,l+14)}let i=12*14;for(let a=1;a<13;a++)e.push(0,a+1,a,i,i+a,i+a+1);let r=new lt;r.setAttribute("position",new Xe(s,3)),r.setIndex(e),r.computeVertexNormals();let o=new Float32Array(s.length/3*2);for(let a=0;a<o.length/2;a++)o[a*2]=Math.floor(a/14)/12,o[a*2+1]=a%14/14;return r.setAttribute("uv",new gt(o,2)),r}var lc=class{parts=new Map;place(e,t,n,i,r){e.translate(n,i,r);let o=e.index?e.toNonIndexed():e;o!==e&&e.dispose();let a=this.parts.get(t)??[];a.push(o),this.parts.set(t,a)}finish(e){for(let[t,n]of this.parts){let i=or(n);for(let o of n)o.dispose();let r=new Me(i,t);r.castShadow=!0,r.receiveShadow=!0,e.add(r)}}};function Rp(){let s=new ht,e=new ht;e.name="Pivot_Rotor",e.position.y=Mi,s.add(e);let t=new lc;t.place(gr([[Ru,-.63],[Ru,.43],[3.13,.55],[3.29,.55],[3.38,.41],[3.38,-.62],[3.3,-.75],[3.15,-.75],[Ru,-.63]].reverse()),fo,0,Mi,0),t.place(gr([[3.27,.49],[3.26,.565],[3.12,.56],[3.06,.43]]),Cu,0,Mi,0),t.place(gr([[3.12,-.69],[3.27,-.76],[3.32,-.69],[3.32,-.65]]),mr,0,Mi,0);for(let i=0;i<8;i++){let r=Math.PI/4,o=i*r;t.place(gr([[3.37,-.7],[3.43,-.58],[3.43,.43],[3.38,.53],[3.2,.53]],o+.019,r-.038),x1,0,Mi,0);let a=Math.sin(o)*3.26,c=-Math.cos(o)*3.26;t.place(cc(.047,.095,6),mr,a,c+Mi,.585),t.place(cc(.047,.095,6),mr,a,c+Mi,-.752)}t.place(new at(4.03,.25,2.26,2,.081),fo,0,.14,-.38),t.place(new at(3.67,.14,1.9,2,.062),Cu,0,.31,-.38);for(let i of[-1,1]){t.place(new at(.33,1.78,1.12,2,.075).rotateZ(i*-.48),fo,i*1.53,.92,-.6);for(let r of[-1.1,.43])t.place(new tt(.114,.114,.075,6),mr,i*1.76,.32,r)}for(let i=0;i<4;i++){let r=i*Math.PI/2+.72,o=new j(Math.cos(r),Math.sin(r)).multiplyScalar(1.86),a=new at(2.37,.135,.36,2,.044).rotateZ(r);t.place(a,fo,o.x,Mi+o.y,-.56)}t.place(cc(.77,.54),Cu,0,Mi,-.62);let n=new lc;for(let i=0;i<7;i++){let r=i*Math.PI*2/7;n.place(v1().rotateZ(r),y1,0,0,0),n.place(cc(.045,.058,8),mr,Math.cos(r)*.654,Math.sin(r)*.654,.594)}return n.place(gr([[0,-.38],[.54,-.38],[.7,-.27],[.7,.43],[.62,.56],[.45,.56],[.45,.47],[0,.47]]),fo,0,0,0),n.place(gr([[.43,.46],[.445,.53],[.397,.65],[.31,.72],[0,.77]]),mr,0,0,0),t.finish(s),n.finish(e),s}function Cp(s,e,t=10,n=!1){let i=s.index?s.toNonIndexed():s.clone();i.applyMatrix4(e);for(let a of Object.keys(i.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&i.deleteAttribute(a);i.attributes.normal||i.computeVertexNormals();let r=i.attributes.position,o=i.attributes.normal;if(!n||!i.attributes.uv){let a=new Float32Array(r.count*2),c=1/t;for(let l=0;l<r.count;l++){let h=r.getX(l),u=r.getY(l),d=r.getZ(l),f=Math.abs(o.getX(l)),m=Math.abs(o.getY(l)),x=Math.abs(o.getZ(l));m>=f&&m>=x?(a[l*2]=h*c,a[l*2+1]=d*c):f>=x?(a[l*2]=d*c,a[l*2+1]=u*c):(a[l*2]=h*c,a[l*2+1]=u*c)}i.setAttribute("uv",new gt(a,2))}return i}var hc=class{root=new ht;skyDome;cullDistrict;distanceGroups=[];millPaint;stock;animatedSweepers=[];animatedPushers=[];animatedPlatforms=[];animatedRollers=[];animatedRobots=[];animatedFans=[];conveyorTextures=[];tokenMeshes=new Map;matConcrete;matConcreteWarm;matDarkSteel;matEmeraldSteel;matYellowSteel;matBrushedAlu;processingMaterials;matWindowGlow;staticBuckets=new Map;tmpMat4=new Ge;tmpQuat=new vt;tmpEuler=new cn;tmpPos=new L;tmpScale=new L;constructor(e,t){t.add(this.root),this.initSharedMaterials(e),this.millPaint=_p(e),this.stock=bp(this.millPaint),this.skyDome=this.buildSkyDome(e),t.add(this.skyDome),this.buildIndustrialBasinAndGround(e),this.buildDecksAndGuardrails(e),this.buildStartingGridComplex(e),this.buildSortingFactoryComplex(e),this.buildFinishStadiumComplex(e),this.buildStaticBarriers(e),this.buildDynamicMachinery(e),this.buildBoostPadsAndTokens(e),this.buildCheckpointBanners(),pp(this.addProcessingMesh,this.processingMaterials,(n,i,r)=>{let o=e.baler.clone(!0);o.position.set(n,i,r),o.traverse(a=>{a instanceof Me&&(a.castShadow=a.receiveShadow=!0)}),this.addCourseObject(o)}),this.flushStaticBatches(),this.root.updateMatrixWorld(!0);for(let n of this.root.children){let i=new un().setFromObject(n).getBoundingSphere(new an);!i.isEmpty()&&i.radius<125&&!Array.from(this.tokenMeshes.values()).includes(n)&&this.distanceGroups.push({object:n,center:i.center,reach:i.radius+192})}this.cullDistrict=fp(this.root,e)}warpGeometry(e){let t=e.getAttribute("position"),n=e.getAttribute("normal");for(let i=0;i<t.count;i++){let r=t.getZ(i);if(r>=-42)continue;let o=fn(r),a=Math.cos(o.yaw),c=Math.sin(o.yaw),l=t.getX(i);if(t.setXYZ(i,o.x+a*l,t.getY(i),o.z-c*l),n){let h=n.getX(i),u=n.getZ(i);n.setXYZ(i,a*h+c*u,n.getY(i),-c*h+a*u)}}e.computeBoundingSphere()}addCourseObject(e){let{x:t,y:n,z:i}=e.position;bt(e.position,t,n,i),e.rotation.reorder("YXZ"),e.rotation.y+=kn(i),this.root.add(e)}addStaticPiece(e,t,n,i){this.warpGeometry(e);let r=Math.floor(n/56),o=this.staticBuckets.get(r);o||this.staticBuckets.set(r,o=new Map);let a=o.get(t);a||o.set(t,a={geos:[],castShadow:i}),a.castShadow||=i,a.geos.push(e)}cloneTiledTexture(e,t,n,i=!1){let r=e.clone();return r.colorSpace=i?Mn:qe,r.wrapS=Yt,r.wrapT=Yt,r.repeat.set(t,n),r.anisotropy=8,r.needsUpdate=!0,r}initSharedMaterials(e){this.processingMaterials=Hf(e.envTextures);let t=this.processingMaterials;this.matConcrete=t.concrete,this.matConcreteWarm=t.concreteWarm,this.matDarkSteel=t.structure,this.matEmeraldSteel=t.enamel,this.matYellowSteel=t.safety,this.matBrushedAlu=t.alloy;let n=this.cloneTiledTexture(e.envTextures.get("window_industrial_glow"),2,1);this.matWindowGlow=new fe({map:n,emissiveMap:n,emissive:new ue(16771e3),emissiveIntensity:.62,roughness:.18,metalness:.35})}pushStaticGeo(e,t,n,i,r,o=0,a=0,c=0,l=1,h=1,u=1,d=!0,f=9,m=!1){this.tmpEuler.set(o,a,c),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(n,i,r),this.tmpScale.set(l,h,u),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale);let x=Cp(e,this.tmpMat4,f,m);e.dispose(),this.addStaticPiece(x,t,r,d)}spawnKitBatched(e,t,n,i,r,o=0,a=1,c=0){let l=e.industrialKit.get(t);if(!l)return;let h=Array.isArray(a)?a[0]:a,u=Array.isArray(a)?a[1]:a,d=Array.isArray(a)?a[2]:a,f=new vt().setFromEuler(new cn(c,o,0)),m=new Ge().compose(new L(n,i,r),f,new L(h,u,d));l.updateWorldMatrix(!0,!0);let x=l.matrixWorld.clone().invert();l.traverse(g=>{if(g.isMesh){let p=g,E=new Ge().multiplyMatrices(x,p.matrixWorld),v=new Ge().multiplyMatrices(m,E),_=Array.isArray(p.material)?p.material[0]:p.material,D=Cp(p.geometry,v,4,!0);this.addStaticPiece(D,_,r,!0)}})}flushStaticBatches(){for(let e of this.staticBuckets.values())for(let[t,n]of e){let i=or(n.geos,!1);for(let o of n.geos)o.dispose();let r=new Me(i,t);r.castShadow=n.castShadow,r.receiveShadow=!0,this.root.add(r)}this.staticBuckets.clear()}buildSkyDome(e){let t=e.envTextures.get("sky_atmosphere"),n=new ui(1850,40,28);n.rotateY(-Math.PI*.35);let i=new Rt({map:t,side:Bt,fog:!1,depthWrite:!1,toneMapped:!1}),r=new Me(n,i);return r.renderOrder=-10,r}buildIndustrialBasinAndGround(e){let t=new Ze(3100,3100);t.rotateX(-Math.PI*.5);let n=new fe({color:8491914,roughness:.9,metalness:.04}),i=new Me(t,n);i.position.set(0,-10.65,-680),this.root.add(i);let r=this.cloneTiledTexture(e.envTextures.get("concrete_wall"),31,108,!1),o=this.cloneTiledTexture(e.envTextures.get("concrete_wall_norm"),31,108,!0),a=new fe({map:r,normalMap:o,normalScale:new j(.45,.45),color:7569030,roughness:.94,metalness:.08}),c=new Ze(1400,1100);c.rotateX(-Math.PI*.5);let l=new Me(c,a);l.position.set(160,-10.5,-210),l.receiveShadow=!0,this.root.add(l)}buildDecksAndGuardrails(e){let t={concrete:sc("concrete"),industrial:sc("industrial"),descent:sc("descent")},n=e.envTextures.get("concrete_track_norm"),i=e.envTextures.get("concrete_track_rough"),r=Pt[0],o=xp(r.width,r.zStart,r.zEnd),a=e.envTextures.get("finish_checkered"),c=e.envTextures.get("conveyor_belt"),l=e.envTextures.get("conveyor_reverse"),h=e.envTextures.get("conveyor_belt_norm"),u=new Map,d=(v,_)=>{let D=Math.max(1,Math.round(v/(_==="descent"?25:17))),T=`${D}_${_}`,A=u.get(T);if(!A){let S=this.cloneTiledTexture(t[_].map,1,D),y=this.cloneTiledTexture(n,1,D,!0),b=this.cloneTiledTexture(t[_].roughnessMap,1,D,!0);A=new ot({map:S,normalMap:y,normalScale:new j(.28,.28),roughnessMap:b,roughness:_==="descent"?.92:1,clearcoat:_==="descent"?.24:.11,clearcoatRoughness:.34,metalness:.04,color:16777215,envMapIntensity:_==="descent"?.9:.67}),u.set(T,A)}return A},f=this.cloneTiledTexture(n,1,2,!0),m=this.cloneTiledTexture(i,1,2,!0),x=new ot({map:o,normalMap:f,normalScale:new j(.26,.26),roughnessMap:m,roughness:.72,metalness:.09,clearcoat:.27,clearcoatRoughness:.26,envMapIntensity:.77,lightMap:e.envTextures.get("start07_bounce_grid"),lightMapIntensity:2.4}),g=x.clone();g.map=yp(),g.lightMap=e.envTextures.get("start07_bounce_ramp")??null;let p=new Map,E=(v,_,D,T)=>{let A=T!==0,S=Math.max(1,Math.round((A?_:v)/3.2)),y=A?T:-D,b=`${S}:${A}:${y}`,M=p.get(b);if(!M){let P=this.cloneTiledTexture(y>=0?c:l,1,S),C=this.cloneTiledTexture(h,1,S,!0);for(let R of[P,C])A&&(R.rotation=-Math.PI/2,R.center.set(.5,.5)),this.conveyorTextures.push({tex:R,speed:-y/3.2});M=new fe({map:P,normalMap:C,normalScale:new j(.37,.37),roughness:.4,metalness:.54,envMapIntensity:1.06}),p.set(b,M)}return M};for(let v of Pt){let _=v.zStart-v.zEnd,D=v.yEnd-v.yStart,T=Math.hypot(_,D),A=Math.atan2(D,_),S=(v.zStart+v.zEnd)*.5,y=(v.yStart+v.yEnd)*.5,b;if(v.surface==="start_grid")b=x;else if(v.surface==="start_ramp")b=g;else if(v.surface==="finish"){let Q=this.cloneTiledTexture(a,Math.max(1,Math.round(v.width/6)),Math.max(1,Math.round(T/6)));b=new fe({map:Q,normalMap:f,normalScale:new j(.35,.35),roughness:.52,metalness:.12})}else v.surface==="conveyor_fwd"||v.surface==="conveyor_rev"?b=E(T,v.width,v.conveyorVelZ??0,v.conveyorVelX??0):v.surface==="downhill"?b=d(T,"descent"):b=d(T,v.section===5||v.section===6?"industrial":"concrete");let M=v.id.includes("_belt_")||v.id.includes("_esc"),P=(v.surface==="conveyor_fwd"||v.surface==="conveyor_rev")&&!M&&v.width<=10,C=M?.16:.92,R=Math.max(1,Math.ceil(T/3)),B=new Ze(v.width,T+.08,1,R);B.rotateX(-Math.PI*.5+A),B.translate(v.xCenter,y,S),this.warpGeometry(B);let N=new Me(B,b);N.name=v.id,N.receiveShadow=!0,this.root.add(N);let z=P?this.matBrushedAlu:this.matConcreteWarm,U=y-Math.cos(A)*(C*.5+.005),H=S-Math.sin(A)*(C*.5+.005);this.pushStaticGeo(new ke(v.width,C,T+.06,1,1,R),z,v.xCenter,U,H,A,0,0,1,1,1,!M);let W=new vt().setFromEuler(new cn(A,0,0)),X=(Q,ce,q)=>new L(Q,ce,q).applyQuaternion(W).add(new L(v.xCenter,y,S));if(!M){for(let ne of[-1,1]){let he=X(ne*(v.width*.5+.04),-.18,0);this.pushStaticGeo(new ke(.18,.26,T,1,1,R),this.matDarkSteel,he.x,he.y,he.z,A)}let Q=X(0,-C-.46,0);this.pushStaticGeo(new ke(v.width*.8,.95,T,1,1,R),v.isDownhill?this.matEmeraldSteel:this.matDarkSteel,Q.x,Q.y,Q.z,A);let q=Math.max(1,Math.floor(T/24));for(let ne=0;ne<q;ne++){let he=(ne+.5)/q,ie=v.zStart-he*_,Se=v.yStart+he*D-1.55,Fe=Se- -10.5;if(Fe>1.2)if(v.width>14){for(let ze of[-v.width*.34,v.width*.34])this.pushStaticGeo(new ke(2.3,Fe,2.3),this.matConcreteWarm,v.xCenter+ze,-10.5+Fe*.5,ie);this.pushStaticGeo(new ke(v.width*.82,1.15,2.6),this.matDarkSteel,v.xCenter,Se-.35,ie)}else this.pushStaticGeo(new ke(2.1,Fe,2.1),this.matConcreteWarm,v.xCenter,-10.5+Fe*.5,ie)}}if(P){let Q=this.processingMaterials.alloy;for(let ce=-T*.5+.34;ce<T*.5-.25;ce+=.7){let q=X(0,-.098,ce),ne=new tt(.137,.137,v.width-.31,8).rotateZ(Math.PI*.5);this.pushStaticGeo(ne,Q,q.x,q.y,q.z,A,0,0,1,1,1,!1)}for(let ce of[-1,1]){let q=ce*(T*.5-.19),ne=X(0,-.292,q);this.pushStaticGeo(new tt(.274,.274,v.width-.32,24).rotateZ(Math.PI/2),Q,ne.x,ne.y,ne.z,A);for(let he of[-1,1]){let ie=X(he*(v.width/2-.11),-.295,q);this.pushStaticGeo(new at(.23,.55,.87,1,.08),this.matEmeraldSteel,ie.x,ie.y,ie.z,A);let Se=X(he*(v.width/2+.03),-.295,q);this.pushStaticGeo(new tt(.168,.168,.11,12).rotateZ(Math.PI/2),this.matYellowSteel,Se.x,Se.y,Se.z,A)}}}else if(v.conveyorVelX)for(let Q=-v.width*.5+.42;Q<v.width*.5-.3;Q+=.63){let ce=X(Q,-.1,0),q=new tt(.117,.117,T-.32,8,R).rotateX(Math.PI*.5);this.pushStaticGeo(q,this.processingMaterials.alloy,ce.x,ce.y,ce.z,A,0,0,1,1,1,!1)}if(!(v.surface==="start_grid"||v.surface==="start_ramp"))for(let Q of[-1,1]){if(Q<0&&!v.hasLeftRail||Q>0&&!v.hasRightRail)continue;let ce=Q*(v.width*.5-.16),q=X(ce,1.1,0),ne=new tt(.072,.072,T,8,R);ne.rotateX(Math.PI*.5),this.pushStaticGeo(ne,this.matYellowSteel,q.x,q.y,q.z,A);let he=X(ce,.58,0),ie=new tt(.052,.052,T,8,R);ie.rotateX(Math.PI*.5),this.pushStaticGeo(ie,this.matYellowSteel,he.x,he.y,he.z,A);let Fe=Math.max(2,Math.floor(T/4.8)+1);for(let ze=0;ze<Fe;ze++){let He=-T*.5+ze/(Fe-1)*T,J=X(ce,.56,He);this.pushStaticGeo(new tt(.065,.075,1.12,10),this.matYellowSteel,J.x,J.y,J.z,A);let oe=X(ce,.04,He);this.pushStaticGeo(new tt(.14,.16,.08,10),this.matDarkSteel,oe.x,oe.y,oe.z,A,0,0,1,1,1,!1)}}}}addIndustrialStaircase(e,t,n,i,r,o=!1){let a=Math.max(6,Math.round(i/.36)),c=o?-1:1;for(let u=0;u<a;u++){let d=(u+.5)/a;this.pushStaticGeo(new ke(1.55,.14,Math.abs(r)/a+.08),this.matDarkSteel,e,t+d*i,n+c*d*Math.abs(r))}let l=Math.hypot(i,r),h=Math.atan2(i,Math.abs(r))*(o?1:-1);for(let u of[-.78,.78])this.pushStaticGeo(new ke(.08,.08,l),this.matYellowSteel,e+u,t+i*.5+.92,n+c*Math.abs(r)*.5,h)}addElevatedCatwalk(e,t,n,i,r,o=0){this.pushStaticGeo(new ke(i,.34,r),this.matDarkSteel,e,t,n);let a=o===0?[-1,1]:[o];for(let c of a)this.pushStaticGeo(new ke(.09,.09,r),this.matYellowSteel,e+c*(i*.5-.08),t+1.05,n),this.pushStaticGeo(new ke(.07,.07,r),this.matYellowSteel,e+c*(i*.5-.08),t+.55,n)}buildStartingGridComplex(e){let t=e.startingGrid.banks.clone(!0),n=e.startingGrid.arch.clone(!0);n.position.z=Gf;let i=e.startingGrid.robots.clone(!0);for(let r of[t,n,i])r.traverse(o=>{o instanceof Me&&(o.castShadow=!0,o.receiveShadow=!0)}),this.root.add(r)}buildChicanesAndConveyorComplex(e){this.pushStaticGeo(new at(12,18,34,2,.24),this.matConcrete,-22.5,-1.5,-78),this.pushStaticGeo(new at(9,8.5,18,2,.2),this.matDarkSteel,-21,11.5,-82),this.pushStaticGeo(new at(13,21,28,2,.24),this.matEmeraldSteel,23.5,0,-118),this.addIndustrialStaircase(16.2,0,-108,7.2,11,!1),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",-28,-10.5,-195,Math.PI*.5,1.35),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",28,-10.5,-235,-Math.PI*.5,1.35),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",-30,-10.5,-340,Math.PI*.5,1.45),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",30,-10.5,-372,-Math.PI*.5,1.45);for(let t of[-172,-268]){let n=new tt(.72,.72,54,18);n.rotateZ(Math.PI*.5),this.pushStaticGeo(n,this.matEmeraldSteel,0,15.8,t);for(let i of[-1,1])this.pushStaticGeo(new at(1.8,26.5,1.8,2,.1),this.matDarkSteel,i*24.5,2.75,t)}for(let t of[-1,1])this.spawnKitBatched(e,"Kit_Floodlight_Mast",t*12.2,2,-144,t<0?-.5:.5,1.1),this.spawnKitBatched(e,"Kit_Speaker_Mast",t*11.8,4,-284,t<0?1.1:-1.1,1);this.spawnKitBatched(e,"Kit_Crate_Yellow",-9.6,2,-140,.25,.92),this.spawnKitBatched(e,"Kit_Crate_Emerald",9.6,4,-280,-.2,.92)}addProcessingMesh=(e,t,n,i=!0,r=!1)=>{this.pushStaticGeo(e,t,...n,0,0,0,1,1,1,i,9,r)};buildSortingFactoryComplex(e){Mp(this.addProcessingMesh,this.processingMaterials);let t=cp(this.addProcessingMesh,this.processingMaterials);for(let n of ln){let i=n.kind==="BAC_JAUNE"?16056064:n.kind==="REEMPLOI"?47224:1077503;if(n.z!==-550){let c=new Rt({color:i}),l=new Qt;l.moveTo(-1.24,-.46),l.lineTo(0,.07),l.lineTo(1.24,-.46),l.lineTo(1.24,-.16),l.lineTo(0,.39),l.lineTo(-1.24,-.16),l.closePath();for(let h of[4,8,12,16]){let u=n.z+h,d=yn(n.x,u,0),f=yn(n.x,u+.5,0).y-yn(n.x,u-.5,0).y;this.pushStaticGeo(new er(l),c,n.x,d.y+.028,u,-Math.PI/2+Math.atan(-f),0,0,1,1,1,!1)}}let r=new fe({color:i,roughness:.26,metalness:.24,emissive:new ue(i),emissiveIntensity:.14});t(n,r);let o=new Rt({color:i,transparent:!0,opacity:.055,side:Nt,depthWrite:!1}),a=new Me(new Ze(n.width-.65,n.height-.2),o);a.position.set(n.x,n.yBase+n.height*.5,n.z),this.addCourseObject(a)}}buildCompactorAndAscentSuperstructure(e){let t=e.envTextures.get("sign_chevrons"),n=new fe({map:t,emissiveMap:t,emissive:new ue(16777215),emissiveIntensity:.2,roughness:.32});this.pushStaticGeo(new at(11,26,56,2,.24),this.matDarkSteel,25.5,3,-668),this.pushStaticGeo(new Ze(18,3.2),n,19.9,13,-668,0,-Math.PI*.5,0,1,1,1,!1,9,!0),this.pushStaticGeo(new at(11,28,54,2,.24),this.matConcrete,-25.5,4,-746),this.pushStaticGeo(new Ze(18,3.2),n,-19.9,14,-746,0,Math.PI*.5,0,1,1,1,!1,9,!0),ap(this.addProcessingMesh,this.processingMaterials)}buildCrushingDescentComplex(e){wp(this.addProcessingMesh,this.processingMaterials,e.descentReceiver,e.descentGranulator,this.root)}buildFinishStadiumComplex(e){let t=Pt[Pt.length-1],n=mp("ARRIV\xC9E",t.width*.5);n.position.set(0,4,Tt),this.addCourseObject(n);let i=e.envTextures.get("billboard_pack_attack"),r=new fe({map:i,roughness:.28,emissiveMap:i,emissive:new ue(16777215),emissiveIntensity:.2});for(let o of[-1,1]){this.pushStaticGeo(new at(10.5,16.5,42,2,.24),this.matDarkSteel,o*18.8,-2,Tt-4),this.pushStaticGeo(new at(9.6,12.5,34,2,.24),this.matConcrete,o*19.6,12.4,Tt-4),this.pushStaticGeo(new Ze(26,3),this.matWindowGlow,o*14.75,12.2,Tt-4,0,o<0?Math.PI*.5:-Math.PI*.5,0,1,1,1,!1,9,!0),this.pushStaticGeo(new at(12.2,1.1,35.5,2,.14),this.matEmeraldSteel,o*18.2,19.1,Tt-4),this.pushStaticGeo(new at(12.6,.55,36,2,.08),this.matYellowSteel,o*18.2,19.9,Tt-4);let a=new Me(new Ze(14,3.5),r);a.position.set(o*13.5,8.2,Tt-4),a.rotation.y=o<0?Math.PI*.5:-Math.PI*.5,this.addCourseObject(a),this.spawnKitBatched(e,"Kit_Floodlight_Mast",o*13.4,4,Tt+14,o<0?-.45:.45,1.22),this.spawnKitBatched(e,"Kit_Floodlight_Mast",o*13.4,4,Tt-22,o<0?-.45:.45,1.22),this.spawnKitBatched(e,"Kit_Speaker_Mast",o*12.6,4,Tt+11.5,o<0?1.2:-1.2,1.02),this.spawnKitBatched(e,"Kit_Crate_Yellow",o*12.8,4,Tt-14,o*.2,1.05),this.spawnKitBatched(e,"Kit_Crate_Emerald",o*12.6,4,Tt-17,-o*.15,1)}this.pushStaticGeo(new at(28,26,14,2,.26),this.matDarkSteel,0,6,Tt-76),this.pushStaticGeo(new Ze(22,3.8),this.matWindowGlow,0,13.5,Tt-68.9,0,0,0,1,1,1,!1,9,!0),this.pushStaticGeo(new at(29,1.4,15,2,.14),this.matEmeraldSteel,0,19.5,Tt-76);for(let o of[-1,1])this.pushStaticGeo(new tt(5,5.2,36,24),this.matConcreteWarm,o*21,8,Tt-72),this.pushStaticGeo(new tt(5.3,5.3,1.8,24),this.matYellowSteel,o*21,26.2,Tt-72)}buildStaticBarriers(e){for(let t of cs){if(t.style==="divider"){this.pushStaticGeo(new at(t.width,t.height,t.depth,2,.1),this.matDarkSteel,t.x,t.yBase+t.height/2,t.z);continue}let n=Ei(e.toolroom,"Buffer_H2");n.name="But\xE9e \u2022 "+t.id,n.scale.set(t.width/3,t.height/1.5,t.depth/1.41),n.position.set(t.x,t.yBase,t.z),n.rotation.y=t.rotY??0,this.addCourseObject(n)}}buildDynamicMachinery(e){let t=e.envTextures.get("sign_chevrons"),n=e.envTextures.get("sweeper_zone_decal"),i=new fe({map:t,roughness:.34}),r=new Rt({map:n,transparent:!0,opacity:.59,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(let o of ls){let a=o.scale??1,c=new ht;c.name="R\xE9partiteur \u2022 "+o.id;let l=Ei(e.toolroom,"Bearing_DR");l.scale.setScalar(a),c.add(l);let h=new ht;h.position.y=.78*a,c.add(h);let u=Ei(e.toolroom,"Rotor_DR");u.scale.setScalar(a),h.add(u);for(let x=0;x<4;x++){let g=Ei(e.toolroom,"Wing_DR");g.rotation.y=x*Math.PI/2,g.scale.set(o.armRadius/3,a,a),h.add(g)}c.position.set(o.x,o.yBase,o.z),this.addCourseObject(c),this.animatedSweepers.push({spec:o,rotor:h});let d=o.armRadius*2.08,f=new Ze(d,d);f.rotateX(-Math.PI*.5);let m=new Me(f,r);m.position.set(o.x,o.yBase+.02,o.z),this.addCourseObject(m)}for(let[o,a]of yi.entries()){let c=new ht;if(c.name=(a.cargo?"Transfert colis \u2022 ":"Navette du compacteur \u2022 ")+a.id,a.cargo)c.add(this.stock(o,a.width,a.height,a.depth));else{let l=Ei(e.toolroom,"Buffer_H2");l.position.y=-a.height/2,l.scale.set(a.width/3,a.height/1.5,a.depth/1.41),c.add(l);for(let h of[-1,1])this.pushStaticGeo(new ke(a.amplitudeX*2+a.width,.035,.095),this.matBrushedAlu,a.xBase,a.yBase+.018,a.z+h*.48)}if(c.position.set(a.xBase,a.yBase+a.height*.5,a.z),this.addCourseObject(c),this.animatedPushers.push({spec:a,mesh:c}),this.pushStaticGeo(new ke(a.amplitudeX*2+a.width*.8,.06,a.cargo?1.3:.42),this.matDarkSteel,a.xBase,a.yBase+.03,a.z,0,0,0,1,1,1,!1),a.cargo)for(let l=-a.amplitudeX;l<=a.amplitudeX;l+=.62)this.pushStaticGeo(new tt(.085,.085,1.24,8),this.matBrushedAlu,a.xBase+l,a.yBase+.012,a.z,Math.PI/2,0,0,1,1,1,!1)}for(let o of xi){let a=new ht,c=o.zStart-o.zEnd,l=new Me(new at(o.width,.76,c,2,.08),[i,i,this.matYellowSteel,this.matDarkSteel,i,i]);l.position.y=-.38,l.castShadow=!0,l.receiveShadow=!0,a.add(l);let h=new Me(new ke(o.width*.82,.45,c*.88),this.matDarkSteel);h.position.y=-.92,a.add(h),a.position.set(o.xBase,o.yBase,(o.zStart+o.zEnd)*.5),this.addCourseObject(a),this.animatedPlatforms.push({spec:o,group:a})}for(let o of hs){let a=new fr,c=o.width,l=o.radius;a.rod([-c/2,0,0],[c/2,0,0],l*.81,uo.zinc,l*.81,28,1);for(let u=0;u<7;u++){let d=-c/2+c*u/7;a.rod([d+.028,0,0],[d+c/7-.028,0,0],l,u%3===1?uo.gold:uo.tyre,l,28,u%3===1?0:2)}for(let u=0;u<4;u++){let d=u*Math.PI/2;a.span([-c*.48,l*.99*Math.cos(d),l*.99*Math.sin(d)],[c*.48,l*.99*Math.cos(d),l*.99*Math.sin(d)],.05,.055,uo.cream)}let h=a.finish(this.millPaint,"Tambour de renvoi \u2022 "+o.id);h.position.set(o.x,o.yCenter,o.z),h.castShadow=!0,h.receiveShadow=!0,this.addCourseObject(h),this.animatedRollers.push({spec:o,mesh:h});for(let u of[-1,1])this.pushStaticGeo(new at(.62,1.55,1.35,2,.08),this.matDarkSteel,o.x+u*(o.width*.5+.28),o.yCenter-.35,o.z)}for(let o of us){if(o.id==="rob_start_L"||o.id==="rob_start_R")continue;let a=Ep(e.toolroom,o,this.stock,o.id.endsWith("_1")||o.id.endsWith("_3"));this.addCourseObject(a.arm),this.animatedRobots.push(a)}for(let o of to){let a=o.z<-970&&o.z>-1140&&o.windRange===0,c=a?Rp():e.fanTemplate.clone(!0);c.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)});let l=a?o.x+(o.x<0?-2.3:.9):o.x;c.position.set(l,o.yBase,o.z),c.rotation.y=o.rotY,this.addCourseObject(c);let h=c.getObjectByName("Pivot_Rotor")??c;this.animatedFans.push({spec:o,rotor:h})}}buildBoostPadsAndTokens(e){let t=e.envTextures.get("boost_pad"),n=new fe({map:t,roughness:.22,emissiveMap:t,emissive:new ue(16777215),emissiveIntensity:.44});for(let u of ds)this.pushStaticGeo(new at(u.width+.32,.12,u.length+.32,2,.04),this.matDarkSteel,u.x,u.y+.02,u.z,u.slopePitchRad??0,0,0,1,1,1,!1),this.pushStaticGeo(new ke(u.width,.14,u.length),n,u.x,u.y+.045,u.z,u.slopePitchRad??0,0,0,1,1,1,!1,4,!0);let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.fillStyle="#e5a420",r.fillRect(0,0,256,256),r.fillStyle="#f5ce43",r.beginPath(),r.arc(128,128,124,0,Math.PI*2),r.fill(),r.strokeStyle="#31523a",r.lineWidth=5,r.beginPath(),r.arc(128,128,102,0,Math.PI*2),r.stroke(),r.fillStyle="#174b37",r.textAlign="center",r.textBaseline="middle",r.font="italic 900 103px PackDisplay",r.fillText("3R",126,130);for(let u=0;u<24;u++)r.save(),r.translate(128,128),r.rotate(u*Math.PI/12),r.fillRect(-2,-117,4,8),r.restore();let o=new _t(i);o.colorSpace=qe;let a=new tt(.45,.45,.12,24).rotateX(Math.PI/2),c=a.getAttribute("uv"),l=a.getAttribute("normal");for(let u=0;u<l.count;u++)Math.abs(l.getZ(u))<.8&&c.setXY(u,.01,.01);let h=new fe({map:o,roughness:.29,metalness:.45,emissiveMap:o,emissive:16777215,emissiveIntensity:.19});for(let u of no){let d=new Me(a,h);d.position.set(u.x,u.y,u.z),d.castShadow=!0,this.addCourseObject(d),d.userData.startY=u.y,d.userData.heading=kn(u.z),this.tokenMeshes.set(u.id,d)}}buildCheckpointBanners(){let e=new fe({color:Pn.emeraldGreenInt,emissive:new ue(Pn.emeraldGreenInt),emissiveIntensity:.22,roughness:.3});for(let t of vi)if(t.index!==0)for(let n of[-1,1])this.pushStaticGeo(new tt(.14,.16,5.2,12),this.matDarkSteel,n*11.2,t.respawnY+2,t.zTrigger),this.pushStaticGeo(new at(1.85,.92,.14,2,.04),e,n*10.2,t.respawnY+4.1,t.zTrigger)}update(e,t,n,i,r=n.z){this.skyDome.position.set(n.x,n.y*.35,n.z),this.cullDistrict(n);for(let{object:o,center:a,reach:c}of this.distanceGroups)o.visible=n.distanceToSquared(a)<c*c;for(let o of this.conveyorTextures)o.tex.offset.y=(o.tex.offset.y+o.speed*t)%1;for(let o of this.animatedSweepers)o.rotor.rotation.y=e*o.spec.angularVel;for(let o of this.animatedPushers){let a=so(o.spec,e);bt(o.mesh.position,a.x,o.spec.yBase+o.spec.height*.5,o.spec.z)}for(let o of this.animatedPlatforms){let a=io(o.spec,e);bt(o.group.position,a.x,a.y,(o.spec.zStart+o.spec.zEnd)*.5)}for(let o of this.animatedRollers)o.mesh.rotation.x=e*o.spec.spinSpeed;for(let o of this.animatedRobots)o.pose(e);for(let o of this.animatedFans)o.rotor.rotation.z=e*o.spec.spinSpeed;for(let[o,a]of this.tokenMeshes.entries()){let c=i?i.has(o):!1;a.visible=!c,c||(a.rotation.y=a.userData.heading+e*1.85,a.position.y=a.userData.startY+Math.sin(e*3.6+a.position.z)*.075)}}};var uc=class{phase="TITLE";selectedFactionIdx=0;selectedSkinIdx=0;selectedAccessoryIdx=0;engine;assets;audio;world;physics=new Ka;arcadeCam=new Za;particles;controller;ui;racers=[];racerEntities=[];botBrains=[];autoPilotPlayer=!1;playerTestBrain=null;raceTime=0;countdownTimer=0;lastCountdownBeep=4;accumulator=0;raceSeed=2026;garageGroup=null;studio=np();garageOrbitYaw=.35;garageDragging=!1;garageLastX=0;showcaseGroup=null;frameTimesMs=[];cpuStepMs=[];constructor(e,t,n,i,r){this.engine=e,this.assets=t,this.audio=n,this.ui=i,this.world=new hc(t,e.scene),e.detail.plant(this.world.root),this.particles=new ic(e.scene),this.controller=new ja(r),this.ui.onPlayClicked=o=>{o!==void 0&&(this.selectedFactionIdx=o),this.enterGarage()},this.ui.onGarageChanged=(o,a,c)=>{this.selectedFactionIdx=o,this.selectedSkinIdx=a,this.selectedAccessoryIdx=c,this.rebuildGarageAvatar()},this.ui.onStartRaceClicked=()=>this.startRace(Date.now()&65535),this.ui.onBackToTitleClicked=()=>this.enterTitle(),this.ui.onReplayClicked=()=>this.startRace(this.raceSeed+137&65535),this.ui.onResumeClicked=()=>{this.phase==="PAUSED"&&(this.phase="RACING",this.controller.gameplayActive=!0)},this.controller.onRestartRequested=()=>{(this.phase==="RACING"||this.phase==="COUNTDOWN")&&this.startRace(this.raceSeed+31&65535)},this.controller.onPauseRequested=()=>{this.phase==="RACING"?(this.phase="PAUSED",this.controller.gameplayActive=!1,this.ui.showPauseModal()):this.phase==="PAUSED"&&(this.ui.hidePauseModal(),this.phase="RACING",this.controller.gameplayActive=!0)},r.addEventListener("pointerdown",o=>{this.phase==="GARAGE"&&(this.garageDragging=!0,this.garageLastX=o.clientX)}),window.addEventListener("pointerup",()=>{this.garageDragging=!1}),window.addEventListener("pointermove",o=>{if(this.phase==="GARAGE"&&this.garageDragging){let a=o.clientX-this.garageLastX;this.garageLastX=o.clientX,this.garageOrbitYaw+=a*.012}}),this.enterTitle()}clearActiveRacers(){for(let e of this.racerEntities)e.dispose(this.engine.scene);this.racerEntities.length=0,this.racers.length=0,this.botBrains.length=0,this.particles.clear(),this.engine.detail.cast([])}clearGarageAndShowcase(){this.garageGroup&&(this.engine.scene.remove(this.garageGroup),this.garageGroup=null),this.studio.removeFromParent(),this.world.root.visible=this.world.skyDome.visible=!0,this.engine.camera.view?.enabled&&this.engine.camera.clearViewOffset(),this.showcaseGroup&&(this.engine.scene.remove(this.showcaseGroup),this.showcaseGroup=null)}enterTitle(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="TITLE",this.engine.setDepthOfField("off"),this.controller.gameplayActive=!1,this.audio.updateSpeedWind(0,!1),this.audio.playMusic("music_menu"),this.ui.showTitleScreen(),this.engine.camera.fov=55,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,6.5,22),this.engine.camera.lookAt(0,4,-18),this.engine.updateSunTarget(0,2,-6)}enterGarage(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="GARAGE",this.engine.setDepthOfField("garage"),this.controller.gameplayActive=!1,this.audio.playMusic("music_menu"),this.world.root.visible=this.world.skyDome.visible=!1,this.engine.scene.add(this.studio),this.garageOrbitYaw=.28,this.rebuildGarageAvatar(),this.ui.showGarageScreen(this.selectedFactionIdx,this.selectedSkinIdx,this.selectedAccessoryIdx),this.engine.camera.fov=33,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,1.45,9.65),this.engine.camera.lookAt(0,.92,6),this.engine.updateSunTarget(0,1,5)}rebuildGarageAvatar(){this.garageGroup&&(this.engine.scene.remove(this.garageGroup),this.garageGroup=null);let e=Zt[this.selectedFactionIdx],t=co(this.assets,e,this.selectedSkinIdx,this.selectedAccessoryIdx);t.animPivot.rotation.y=Math.PI,t.root.position.set(0,.28,6),this.garageGroup=t.root,this.engine.detail.cast([t.root],!0),this.engine.scene.add(this.garageGroup)}startRace(e=2026){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.raceSeed=e,this.raceTime=0,this.countdownTimer=3.4,this.lastCountdownBeep=4,this.accumulator=0,this.controller.resetCameraOffsets(),this.controller.gameplayActive=!0;let t=[];t.push({factionIdx:this.selectedFactionIdx,skinIdx:this.selectedSkinIdx,accIdx:this.selectedAccessoryIdx,isPlayer:!0}),t.push({factionIdx:this.selectedFactionIdx,skinIdx:(this.selectedSkinIdx+1)%4,accIdx:(e+2)%7+1,isPlayer:!1});for(let o=0;o<6;o++){if(o===this.selectedFactionIdx)continue;let a=(e+o)%4,c=(a+1+o%2)%4;t.push({factionIdx:o,skinIdx:a,accIdx:o%7+1,isPlayer:!1}),t.push({factionIdx:o,skinIdx:c,accIdx:0,isPlayer:!1})}let n=Vf.map(o=>t[o]),i=0;for(let[o,a]of Xa.entries()){let c=n[o],l=Dh[i%Dh.length],h=c.isPlayer?"PLAYER_01":l.callsign;c.isPlayer||(i+=1);let u=this.physics.createRacerState(o,c.isPlayer,h,c.factionIdx,c.skinIdx,c.accIdx,a.x,a.z);this.racers.push(u),this.racerEntities.push(new tc(this.assets,u,this.engine.scene)),this.botBrains.push(c.isPlayer?null:new ao(o,l.profile,e))}this.playerTestBrain=new ao(this.getPlayerState().index,"AGGRESSIVE",e+999);let r=this.getPlayerState();this.engine.detail.cast(this.racerEntities.map(o=>o.root)),this.arcadeCam.snapStartingGrid(),this.phase="COUNTDOWN",this.audio.playMusic("music_race"),this.ui.showGameplayHUD(r.faction)}getPlayerState(){return this.racers.find(e=>e.isPlayer)??this.racers[0]}updateFrame(e){let t=Math.min(.05,Math.max(.001,e)),n=performance.now();if(this.phase==="TITLE")return;if(this.phase==="GARAGE"){this.raceTime+=t,this.garageDragging||(this.garageOrbitYaw+=t*.29),this.garageGroup&&(this.garageGroup.rotation.y=this.garageOrbitYaw);let f=Zt[this.selectedFactionIdx],m=innerWidth<=630&&innerHeight>=500,x=.28+f.heightMeters*.5,g=(2+f.heightMeters*1.65)*(m?2.12:1),p=this.engine.camera;m?p.setViewOffset(innerWidth,innerHeight,0,innerHeight*.235,innerWidth,innerHeight):p.view?.enabled&&p.clearViewOffset(),p.position.set(0,x+g*.19,6+g),p.lookAt(0,x,6),this.engine.render();return}if(this.phase==="SHOWCASE"){this.world.update(this.raceTime,0,this.engine.camera.position),this.engine.render();return}if(this.phase==="PAUSED"||this.phase==="RESULTS"){this.engine.render();return}let i=this.getPlayerState(),r=null;if(this.phase==="COUNTDOWN"){this.countdownTimer-=t;let f=Math.ceil(this.countdownTimer);f>=1&&f<=3?(r=String(f),f<this.lastCountdownBeep&&(this.lastCountdownBeep=f,this.audio.playSfx("countdown_beep",.85))):this.countdownTimer<=.4&&(r="GO !",this.lastCountdownBeep>0&&(this.lastCountdownBeep=0,this.audio.playSfx("countdown_go",.95))),this.countdownTimer<=0&&(this.phase="RACING",r=null,this.ui.showToast("TRI OR DIE \u2014 C\u2019EST PARTI !","Franchissez les bons portiques CITEO pour activer le Super Boost !",!1,2.5))}let o=this.phase==="RACING";this.accumulator+=t;let a=ve.fixedDt;for(;this.accumulator>=a;){this.accumulator-=a,o&&(this.raceTime+=a);let f=this.racers.map((x,g)=>x.isPlayer?this.autoPilotPlayer&&this.playerTestBrain?this.playerTestBrain.computeInput(x,this.racers,this.raceTime,a,this.physics):this.controller.sampleInput(this.arcadeCam.currentYaw,a):this.botBrains[g].computeInput(x,this.racers,this.raceTime,a,this.physics)),m=this.physics.step(this.racers,f,this.raceTime,a,o);this.handlePhysicsEvents(m,i)}let c=this.phase==="COUNTDOWN"?Pe.smoothstep(this.countdownTimer,.8,1.55):0;for(let f of this.racerEntities)f.syncVisuals(this.raceTime,t,c);let l=this.phase==="COUNTDOWN"&&this.countdownTimer>1.3;this.arcadeCam.updateGameplay(this.engine.camera,i,this.controller.cameraYawOffset,this.controller.cameraPitchOffset,this.phase==="COUNTDOWN"?3.4-this.countdownTimer:this.raceTime,l,t),this.engine.updateSunTarget(i.x,i.y,i.z),this.world.update(this.raceTime,o?t:0,this.engine.camera.position,i.collectedTokens,i.z),this.particles.update(t),this.particles.updateBoost(i,this.raceTime,t);let h=Math.hypot(i.vx,i.vz);this.engine.setDepthOfField("race",c,h),this.audio.updateSpeedWind(o?h:0,i.onDownhill),this.ui.updateHUD(this.racers,i,this.raceTime,r),i.finished&&this.raceTime-i.finishTime>=1.75&&(this.phase="RESULTS",this.controller.gameplayActive=!1,this.audio.updateSpeedWind(0,!1),this.ui.showResultsScreen(this.racers,i));let u=performance.now();this.engine.render();let d=performance.now();this.cpuStepMs.length<600&&(this.cpuStepMs.push(u-n),this.frameTimesMs.push(d-n))}handlePhysicsEvents(e,t){for(let n of e){let i=this.racers[n.racerIndex],r=Math.hypot(n.x-t.x,n.z-t.z),o=n.racerIndex===t.index||r<16;switch(n.kind){case"JUMP":n.racerIndex===t.index&&(this.audio.playSfx("jump",.68),this.particles.spawnBurst(n.x,n.y,n.z,15461606,6,3.8));break;case"LAND":n.racerIndex===t.index&&this.audio.playSfx("land",.55);break;case"DASH":o&&(this.audio.playSfx("dash",n.racerIndex===t.index?.82:.28),this.particles.spawnBurst(n.x,n.y+.4,n.z,16056064,10,6.5));break;case"BOOST_PAD":o&&(n.racerIndex===t.index&&this.audio.playSfx("boost_pad",.8),this.particles.spawnShockRing(n.x,n.y,n.z,16056064,3.4));break;case"TOKEN":n.racerIndex===t.index&&(this.audio.playSfx("ui_click",.65,1.35),this.particles.spawnBurst(n.x,n.y,n.z,47224,10,5));break;case"OPTIMAL_SORT":case"OPTIQUE_SORT":this.particles.spawnShockRing(n.x,n.y,n.z,47224,4.5),this.particles.spawnBurst(n.x,n.y+1,n.z,16056064,16,8),n.racerIndex===t.index&&(this.audio.playSfx("sort_success",.92),n.message&&this.ui.showToast(n.message,n.subMessage??"",!1,3));break;case"WRONG_SORT":n.racerIndex===t.index&&(this.audio.playSfx("sort_wrong",.85),n.message&&this.ui.showToast(n.message,n.subMessage??"",!0,3.2));break;case"CHECKPOINT":n.racerIndex===t.index&&(this.audio.playSfx("checkpoint",.72),n.message&&this.ui.showToast(n.message,"",!1,1.6));break;case"RESPAWN":n.racerIndex===t.index&&(this.audio.playSfx("respawn",.8),this.ui.showToast("RETOUR AU CHECKPOINT","",!0,1.6));break;case"OBSTACLE_HIT":case"RACER_BUMP":if(o){let a=n.racerIndex===t.index?.85:Math.max(.15,.5*(1-r/18));this.audio.playSfx(i.faction.materialSfx,a,.92+Math.random()*.16),this.particles.spawnBurst(n.x,n.y+.5,n.z,i.faction.colorInt,8,5.5),n.racerIndex===t.index&&this.arcadeCam.triggerImpactShake(n.kind==="OBSTACLE_HIT"?.24:.11,.18)}break;case"FINISH":this.particles.spawnBurst(n.x,n.y+1.2,n.z,16056064,26,9.5),this.particles.spawnBurst(n.x,n.y+1.5,n.z,47224,22,8.5),n.racerIndex===t.index&&(this.audio.playSfx("finish_fanfare",.95),this.ui.showToast("LIGNE D\u2019ARRIV\xC9E FRANCHIE !","",!1,2));break}}}stageHeroRoster6(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="SHOWCASE",this.engine.setDepthOfField("off"),document.getElementById("ui-layer").innerHTML="";let e=new ht,t=[-2.95,-1.85,-.78,.35,1.48,2.75];Zt.forEach((n,i)=>{let r=co(this.assets,n,0,0);r.animPivot.rotation.y=Math.PI+(i-2.5)*-.08,r.root.position.set(t[i],0,4),e.add(r.root)}),this.showcaseGroup=e,this.engine.scene.add(e),this.engine.camera.fov=42,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,1.38,10.6),this.engine.camera.lookAt(0,1.46,3.5),this.engine.updateSunTarget(0,1,2),this.world.update(2.4,0,this.engine.camera.position),this.engine.render()}stageSkinShowcase24(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="SHOWCASE",this.engine.setDepthOfField("off"),document.getElementById("ui-layer").innerHTML="";let e=new ht,t=[-4.2,-2.55,-.92,.72,2.35,4.15];for(let n=0;n<4;n++){let i=5.6-n*1.95,r=n*.58,o=new Me(new ke(10.8,.58,1.85),new fe({color:n%2===0?1711652:2501427,roughness:.45}));o.position.set(0,r-.29,i),o.receiveShadow=!0,n>0&&e.add(o),Zt.forEach((a,c)=>{let l=n===0?c%7+1:0,h=co(this.assets,a,n,l);h.animPivot.rotation.y=Math.PI,h.root.position.set(t[c],r,i),e.add(h.root)})}this.showcaseGroup=e,this.engine.scene.add(e),this.engine.camera.fov=42,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,3.85,13.8),this.engine.camera.lookAt(0,1.55,2.6),this.engine.updateSunTarget(0,2,2),this.world.update(1.2,0,this.engine.camera.position),this.engine.render()}fastForwardSimulation(e){let t=ve.fixedDt;this.phase="RACING",this.countdownTimer=0,this.autoPilotPlayer=!0;let n=this.getPlayerState();for(;this.raceTime<e&&!n.finished;){this.raceTime+=t;let i=this.racers.map((r,o)=>r.isPlayer?this.playerTestBrain.computeInput(r,this.racers,this.raceTime,t,this.physics):this.botBrains[o].computeInput(r,this.racers,this.raceTime,t,this.physics));this.physics.step(this.racers,i,this.raceTime,t,!0)}this.autoPilotPlayer=!1;for(let i of this.racerEntities)i.syncVisuals(this.raceTime,t);this.arcadeCam.snapBehindRacer(n),this.arcadeCam.updateGameplay(this.engine.camera,n,0,0,this.raceTime,!1,.1),this.engine.updateSunTarget(n.x,n.y,n.z),this.world.update(this.raceTime,.016,this.engine.camera.position,n.collectedTokens,n.z),this.ui.updateHUD(this.racers,n,this.raceTime,null),this.engine.setDepthOfField("race",0,Math.hypot(n.vx,n.vz)),this.engine.render()}};var Pp="pack_attack_citeo_records_v1";function dc(s){let e=Math.max(0,s),t=Math.floor(e/60),n=Math.floor(e%60),i=Math.floor(e*10%10);return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}.${i}`}var fc=class{root;speedOverlay;audio;engine;hudTimerEl=null;hudSectionEl=null;hudPosEl=null;hudStandingsEl=null;hudCountdownEl=null;hudToastEl=null;hudTriScoreEl=null;hudBoostFills=[];hudRouteEl=null;routeCue="";toastExpireAt=0;hudSpeedEl=null;hudDistanceEl=null;onPlayClicked=null;onGarageChanged=null;onStartRaceClicked=null;onBackToTitleClicked=null;onReplayClicked=null;onResumeClicked=null;constructor(e,t,n,i){this.root=e,this.speedOverlay=t,this.audio=n,this.engine=i}standingsSignature="";clearRoot(){this.standingsSignature="",this.root.innerHTML="",this.hudTimerEl=this.hudSpeedEl=this.hudDistanceEl=null,this.hudBoostFills=[],this.hudRouteEl=null,this.routeCue="",this.speedOverlay.classList.add("hidden")}showTitleScreen(){this.clearRoot(),this.root.innerHTML=za(!1,this.audio.muted),this.bindButton("#btn-play",()=>this.onPlayClicked?.()),this.root.querySelectorAll("[data-team]").forEach(e=>this.bindButton(`[data-team="${e.dataset.team}"]`,()=>this.onPlayClicked?.(Number(e.dataset.team)))),this.bindButton("#btn-options",()=>this.showOptionsModal(()=>this.showTitleScreen())),this.bindButton("#btn-records",()=>this.showRecordsModal(()=>this.showTitleScreen())),this.bindButton("#btn-help",()=>this.showHelpModal(()=>this.showTitleScreen())),this.bindButton("#btn-sound",()=>{this.audio.muted=!this.audio.muted,this.audio.syncGains();let e=this.root.querySelector("#btn-sound");e.innerHTML=tn(this.audio.muted?"mute":"sound"),e.setAttribute("aria-pressed",String(this.audio.muted)),e.setAttribute("aria-label",this.audio.muted?"Activer le son":"Couper le son")})}showGarageScreen(e,t,n){this.clearRoot();let i=Zt[e],r=document.createElement("div");r.className="garage-overlay",r.style.setProperty("--livery",i.colorHex),r.innerHTML=`
      <div class="garage-header"><div>${Fa}<span class="mast-divider">/</span><strong>PADDOCK</strong></div>
        <span class="garage-event">CHAMPIONNAT 3R <i></i> AR\xC8NE 01</span></div>
      <section class="garage-panel garage-roster"><div class="garage-eyebrow">01 &nbsp;/&nbsp; \xC9CURIE</div>
        <h2>LES FACTIONS</h2><div class="faction-grid">${Zt.map((o,a)=>`
          <button class="faction-card ${a===e?"active":""}" style="--team:${o.colorHex}" data-fac="${a}" aria-pressed="${a===e}">
            <img src="${Hn(`assets/art/roster/${o.id}.webp`)}" width="48" height="52" alt=""><div class="fac-meta"><small>FACTION ${o.id}</small><strong>${o.name}</strong></div></button>`).join("")}
        </div></section>
      <div class="inspection"><div class="inspect-title"><span>FICHE TECHNIQUE &nbsp; / &nbsp; F\u2014${i.id}</span><h1>${i.name.replace("THE ","")}</h1><small>${i.frenchSubtitle}</small></div>
        <div class="inspect-base">${tn("rotate")} <span>INSPECTION 360\xB0</span></div></div>
      <section class="garage-panel garage-tune"><div class="garage-eyebrow">02 &nbsp;/&nbsp; PR\xC9PARATION</div><h2>\xC9QUIPEMENT</h2>
        <h3>Livr\xE9e <span>04</span></h3><div class="skin-btn-grid">${i.skinNames.map((o,a)=>`<button class="option-chip skin-choice ${a===t?"active":""}" aria-pressed="${a===t}" data-skin="${a}"><i class="swatch swatch-${a}"></i>${o}</button>`).join("")}</div>
        <h3>Accessoire <span>08</span></h3><div class="skin-btn-grid">${os.map((o,a)=>`<button class="option-chip ${a===n?"active":""}" data-acc="${a}" aria-pressed="${a===n}">${o.label}</button>`).join("")}</div>
        <div class="citeo-box"><strong>CONSIGNE CITEO</strong><div>${i.behaviorRule}</div>
        <b class="gate-recommendation">${tn("go",14)} ${i.optimalPortal==="BAC_JAUNE"?"BAC JAUNE":"R\xC9EMPLOI & CONSIGNE"}</b></div></section>
      <div class="garage-footer"><button class="manual-button" id="btn-garage-back">\u2190 &nbsp; Accueil</button><span class="garage-circuit">${tn("circuit")} TRI OR DIE <b>/ 09 SECTEURS</b></span>
        <button class="launch-button" id="btn-start-race">EN PISTE ${tn("arrow",22)}</button></div>`,this.root.appendChild(r),r.querySelectorAll("[data-fac]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.fac);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(a,t,n),this.showGarageScreen(a,t,n)})}),r.querySelectorAll("[data-skin]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.skin);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(e,a,n),this.showGarageScreen(e,a,n)})}),r.querySelectorAll("[data-acc]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.acc);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(e,t,a),this.showGarageScreen(e,t,a)})}),this.bindButton("#btn-garage-back",()=>this.onBackToTitleClicked?.()),this.bindButton("#btn-start-race",()=>this.onStartRaceClicked?.())}showGameplayHUD(e){this.clearRoot();let t=document.createElement("div");t.className="hud-root on-grid",t.innerHTML=`
      <div>
        <div class="hud-top-row">
          <div class="hud-mode-box">
            <div class="arena-lbl"><i class="racing-slashes"></i> TRI OR DIE</div>
            <div class="round-lbl" id="hud-section-lbl">01 / 09 \xB7 GRILLE DE D\xC9PART</div>
          </div>

          <div class="hud-clock"><small>CHRONO</small><div id="hud-timer">00:00.0</div></div>

          <div class="hud-right-group">
            <div class="hud-home-badge">AVANTAGE TERRAIN <b>THE RECYCLERS</b></div>
            <div class="hud-pos-badge"><small>POSITION</small><strong id="hud-pos">01 / 12</strong></div>
          </div>
        </div>

        <div class="hud-standings-strip" id="hud-standings"></div>
        <div class="hud-route hidden" id="hud-route"></div>
      </div>

      <div class="hud-center-stage">
        <div class="countdown-banner hidden" id="hud-countdown">3</div>
        <div class="feedback-toast hidden" id="hud-toast">
          <div class="ft-main" id="hud-toast-main"></div>
          <div class="ft-sub" id="hud-toast-sub"></div>
        </div>
      </div>

      <div class="hud-bottom-row">
        <div class="hud-player-card" style="--livery:${e.colorHex}">
          <b class="hud-squad-no">${e.id}</b><div><div class="pc-top">PILOTE 01 <em>/</em> <span id="hud-tri-score">TRI : 0 PTS</span></div>
          <div class="pc-fac">${e.name}</div></div>
        </div>
        <div class="hud-course-meter"><span>PARCOURS</span><div><i id="hud-course-fill"></i></div><span>ARR.</span></div>
        <div class="hud-boost-cluster">
          <div class="boost-header"><span class="pace-readout"><b id="hud-speed">0</b> KM/H</span><span class="boost-key">${tn("bolt",14)} BOOST <kbd>MAJ</kbd></span></div>
          <div class="boost-segments">
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
          </div>
        </div>
      </div>
    `,this.root.appendChild(t),this.hudTimerEl=t.querySelector("#hud-timer"),this.hudSpeedEl=t.querySelector("#hud-speed"),this.hudDistanceEl=t.querySelector("#hud-course-fill"),this.hudSectionEl=t.querySelector("#hud-section-lbl"),this.hudPosEl=t.querySelector("#hud-pos"),this.hudStandingsEl=t.querySelector("#hud-standings"),this.hudCountdownEl=t.querySelector("#hud-countdown"),this.hudToastEl=t.querySelector("#hud-toast"),this.hudTriScoreEl=t.querySelector("#hud-tri-score"),this.hudBoostFills=Array.from(t.querySelectorAll(".boost-seg-fill")),this.hudRouteEl=t.querySelector("#hud-route")}showToast(e,t="",n=!1,i=2.4){if(!this.hudToastEl)return;let r=this.hudToastEl.querySelector("#hud-toast-main"),o=this.hudToastEl.querySelector("#hud-toast-sub");r&&(r.textContent=e),o&&(o.textContent=t),this.hudToastEl.classList.toggle("warn",n),this.hudToastEl.classList.remove("hidden"),this.toastExpireAt=performance.now()+i*1e3}updateHUD(e,t,n,i){if(this.hudTimerEl&&(this.hudTimerEl.textContent=dc(n)),this.hudPosEl&&(this.hudPosEl.textContent=`${String(t.liveRank).padStart(2,"0")} / ${e.length}`),this.hudTriScoreEl&&(this.hudTriScoreEl.textContent=`TRI : ${t.triScore} PTS`),this.hudSectionEl){let f=du[0];for(let m of du)if(t.z<=m.zStart&&t.z>=m.zEnd){f=m;break}this.hudSectionEl.textContent=`0${f.id} / 09 \xB7 ${f.name}`}this.hudTimerEl?.closest(".hud-root")?.classList.toggle("on-grid",n<=0),this.hudDistanceEl&&(this.hudDistanceEl.style.transform=`scaleX(${Math.max(0,Math.min(1,(fu-t.z)/(fu-Tt)))})`),this.hudCountdownEl&&(i?(this.hudCountdownEl.textContent=i,this.hudCountdownEl.classList.remove("hidden")):this.hudCountdownEl.classList.add("hidden")),this.hudToastEl&&!this.hudToastEl.classList.contains("hidden")&&performance.now()>this.toastExpireAt&&this.hudToastEl.classList.add("hidden");let r=t.z<-130&&t.z>-232||t.z<-270&&t.z>-407||t.z<-947&&t.z>-1050||t.z<-1146&&t.z>-1248;this.hudToastEl?.classList.toggle("is-route-toast",r);let o=ln.find(f=>f.kind===t.faction.optimalPortal&&t.z>f.z+1.8&&t.z<=f.z+58),a=t.z<-1146&&t.z>-1190,c=o?.id??(a?"shortcut":"");this.hudRouteEl&&this.routeCue!==c&&(this.routeCue=c,this.hudRouteEl.classList.toggle("hidden",c===""),this.hudRouteEl.classList.toggle("reuse",o?.kind==="REEMPLOI"),this.hudRouteEl.textContent=o?o.x<0?`\u2190 ${o.label} \xB7 SUPER BOOST`:`SUPER BOOST \xB7 ${o.label} \u2192`:"\u2191 RACCOURCI CENTRAL \xB7 SAUTER");for(let f=0;f<this.hudBoostFills.length;f++){let m=Math.max(0,Math.min(1,t.boostEnergy-f));this.hudBoostFills[f].style.width=`${Math.round(m*100)}%`}if(this.hudStandingsEl){let f=[...e].sort((x,g)=>x.liveRank-g.liveRank).slice(0,6),m=f.map(x=>x.index).join(",");m!==this.standingsSignature&&(this.standingsSignature=m,this.hudStandingsEl.innerHTML=f.map(x=>{let g=x.faction.index===0||x.faction.index===3||x.faction.index===4;return`
              <div class="standing-pill ${x.isPlayer?"is-player":""}">
                <span class="sp-fac" style="background:${x.faction.colorHex};color:${g?"#101010":"#FFF"};">
                  #${x.liveRank} \xB7 ${x.faction.id}
                </span>
                <span class="sp-name">${x.isPlayer?"VOUS":x.callsign}</span>
              </div>
            `}).join(""))}let l=Math.hypot(t.vx,t.vz);this.hudSpeedEl&&(this.hudSpeedEl.textContent=String(Math.round(l*3.6)));let h=t.dashTimer>0||t.boostTimer>0,u=Math.max(0,Math.min(1,(l-15)/11)),d=t.finished?0:Math.max(h?.47:0,u*.64,t.draftStrength*.22);this.speedOverlay.classList.remove("hidden"),this.speedOverlay.classList.toggle("boosting",h),this.speedOverlay.classList.toggle("active",d>0),this.speedOverlay.style.opacity=String(d)}showResultsScreen(e,t){this.savePlayerRecord(t),this.clearRoot();let n=[...e].sort((o,a)=>o.liveRank-a.liveRank),i=t.faction,r=document.createElement("div");r.className="modal-backdrop finish-backdrop",r.innerHTML=`
      <section class="finish-board" aria-labelledby="finish-title" style="--livery:${i.colorHex}">
        <header class="finish-mast"><span>${Fa}</span><span>CHAMPIONNAT 3R <i></i> AR\xC8NE 01</span></header>
        <div class="finish-data"><div class="finish-ticket">
          <div class="finish-overline"><i class="racing-slashes"></i> BULLETIN DE COURSE</div>
          <h1 id="finish-title">ARRIV\xC9E</h1><div class="finish-place"><strong>${t.liveRank}<sup>${t.liveRank===1?"er":"e"}</sup></strong><span>SUR ${e.length}</span></div>
          <div class="finish-team"><img src="${Hn(`assets/art/roster/${i.id}.webp`)}" width="65" height="70" alt=""><div><small>FACTION &nbsp; ${i.id}</small><b>${i.name}</b></div></div>
          <dl class="finish-splits"><div><dt>CHRONO OFFICIEL</dt><dd>${dc(t.finishTime)}</dd></div>
            <div><dt>SCORE TRI CITEO</dt><dd>${t.triScore} <small>PTS</small></dd></div></dl>
          <p class="finish-tip"><b>CONSIGNE CITEO &nbsp; / &nbsp; ${t.correctSorts} TRIS</b>${i.citeoTip}</p>
        </div><div class="finish-tower"><div class="finish-caption"><h2>CLASSEMENT</h2><small>TRI OR DIE</small></div>
          <table class="results-table"><thead><tr><th>RG</th><th>PILOTE</th><th>FACTION</th><th>TEMPS</th><th>PTS TRI</th></tr></thead><tbody>
            ${n.map(o=>`<tr class="${o.isPlayer?"is-player-row":""}"><td>${String(o.liveRank).padStart(2,"0")}</td>
              <td>${o.isPlayer?"VOUS":o.callsign}</td><td><i style="background:${o.faction.colorHex}"></i><span>${o.faction.id}</span> <b>${o.faction.name.replace("THE ","")}</b></td>
              <td>${o.finished?dc(o.finishTime):"<em>EN COURSE</em>"}</td><td>${o.triScore}</td></tr>`).join("")}
          </tbody></table></div></div>
        <footer class="finish-foot"><button class="manual-button" id="btn-res-menu">\u2190 &nbsp; Accueil</button>
          <b><i></i> DRAPEAU \xC0 DAMIER</b><button class="launch-button" id="btn-res-replay">REJOUER ${tn("arrow",21)}</button></footer>
      </section>`,this.root.appendChild(r),this.bindButton("#btn-res-menu",()=>this.onBackToTitleClicked?.()),this.bindButton("#btn-res-replay",()=>this.onReplayClicked?.())}showPauseModal(){if(this.root.querySelector("#pause-modal"))return;let t=document.createElement("div");t.id="pause-modal",t.className="modal-backdrop",t.innerHTML=`
      <div class="modal-card" style="max-width:580px;">
        <span class="panel-tag">COURSE EN PAUSE</span>
        <h2>PACK ATTACK \u2014 PAUSE</h2>
        ${this.getAudioAndQualityControlsHtml()}
        <div class="btn-row">
          <button class="nav-link-btn" id="btn-pause-menu">QUITTER VERS MENU</button>
          <button class="nav-link-btn" id="btn-pause-restart">RECOMMENCER (R)</button>
          <button class="cta-primary" id="btn-pause-resume" style="font-size:20px;padding:10px 32px;">REPRENDRE</button>
        </div>
      </div>
    `,this.root.appendChild(t),this.wireAudioAndQualityControls(t),this.bindButton("#btn-pause-resume",()=>{t.remove(),this.onResumeClicked?.()}),this.bindButton("#btn-pause-restart",()=>{t.remove(),this.onReplayClicked?.()}),this.bindButton("#btn-pause-menu",()=>{t.remove(),this.onBackToTitleClicked?.()})}hidePauseModal(){this.root.querySelector("#pause-modal")?.remove()}getAudioAndQualityControlsHtml(){return`
      <div class="slider-row">
        <span>Volume Principal</span>
        <input type="range" id="opt-master" min="0" max="100" value="${Math.round(this.audio.masterVol*100)}" />
      </div>
      <div class="slider-row">
        <span>Volume Musique</span>
        <input type="range" id="opt-music" min="0" max="100" value="${Math.round(this.audio.musicVol*100)}" />
      </div>
      <div class="slider-row">
        <span>Effets Sonores (Mat\xE9riaux & M\xE9caniques)</span>
        <input type="range" id="opt-sfx" min="0" max="100" value="${Math.round(this.audio.sfxVol*100)}" />
      </div>
      <div class="slider-row">
        <span>Couper le Son (Mute)</span>
        <button class="option-chip ${this.audio.muted?"active":""}" id="opt-mute">
          ${this.audio.muted?"SON COUP\xC9":"SON ACTIF"}
        </button>
      </div>
      <div class="slider-row">
        <span>Qualit\xE9 Graphique Temps R\xE9el</span>
        <div style="display:flex;gap:8px;">
          ${["HIGH","MEDIUM","PERFORMANCE"].map(e=>`
                <button class="option-chip ${this.engine.quality===e?"active":""}" data-qual="${e}">
                  ${e==="HIGH"?"HAUTE":e==="MEDIUM"?"MOYENNE":"FLUIDE"}
                </button>
              `).join("")}
        </div>
      </div>
    `}wireAudioAndQualityControls(e){let t=e.querySelector("#opt-master"),n=e.querySelector("#opt-music"),i=e.querySelector("#opt-sfx"),r=e.querySelector("#opt-mute");t?.addEventListener("input",()=>{this.audio.masterVol=Number(t.value)/100,this.audio.syncGains()}),n?.addEventListener("input",()=>{this.audio.musicVol=Number(n.value)/100,this.audio.syncGains()}),i?.addEventListener("input",()=>{this.audio.sfxVol=Number(i.value)/100,this.audio.syncGains()}),r?.addEventListener("click",()=>{this.audio.muted=!this.audio.muted,this.audio.syncGains(),r.classList.toggle("active",this.audio.muted),r.textContent=this.audio.muted?"SON COUP\xC9":"SON ACTIF"}),e.querySelectorAll("[data-qual]").forEach(o=>{o.addEventListener("click",()=>{let a=o.dataset.qual;this.engine.setQuality(a),e.querySelectorAll("[data-qual]").forEach(c=>c.classList.remove("active")),o.classList.add("active")})})}showOptionsModal(e){this.root.querySelector(".race-home")?.setAttribute("inert","");let t=document.createElement("div");t.className="modal-backdrop",t.innerHTML=`
      <div class="modal-card" style="max-width:620px;">
        <span class="panel-tag">PARAM\xC8TRES SYST\xC8ME</span>
        <h2>OPTIONS AUDIO & GRAPHIQUES</h2>
        ${this.getAudioAndQualityControlsHtml()}
        <div class="btn-row">
          <button class="cta-primary" id="btn-opt-close" style="font-size:20px;padding:10px 34px;">VALIDER</button>
        </div>
      </div>
    `,this.root.appendChild(t),this.wireAudioAndQualityControls(t),this.titleDialog(t,"#btn-opt-close",e)}showRecordsModal(e){this.root.querySelector(".race-home")?.setAttribute("inert","");let t=this.loadRecords(),n=document.createElement("div");n.className="modal-backdrop",n.innerHTML=`
      <div class="modal-card" style="max-width:760px;">
        <span class="panel-tag">PALMAR\xC8S LOCAL \xB7 TRI OR DIE</span>
        <h2>MEILLEURS CHRONOS & SCORES TRI</h2>
        ${t.length===0?'<p style="color:#D9D9D6;">Aucune course enregistr\xE9e pour le moment. Lancez TRI OR DIE pour \xE9tablir le premier record !</p>':`<table class="results-table">
                <thead>
                  <tr><th>#</th><th>\xC9QUIPE</th><th>RANG</th><th>CHRONO</th><th>SCORE TRI CITEO</th></tr>
                </thead>
                <tbody>
                  ${t.map((i,r)=>`
                        <tr>
                          <td>${r+1}</td>
                          <td>${i.factionName}</td>
                          <td>#${i.rank} / 12</td>
                          <td style="font-family:PackMono,monospace;">${dc(i.timeSec)}</td>
                          <td style="color:#00B878;font-family:PackMono,monospace;">${i.triScore} pts</td>
                        </tr>
                      `).join("")}
                </tbody>
              </table>`}
        <div class="btn-row">
          <button class="cta-primary" id="btn-rec-close" style="font-size:20px;padding:10px 34px;">RETOUR</button>
        </div>
      </div>
    `,this.root.appendChild(n),this.titleDialog(n,"#btn-rec-close",e)}showHelpModal(e){this.root.querySelector(".race-home")?.setAttribute("inert","");let t=document.createElement("div");t.className="modal-backdrop",t.innerHTML=`
      <div class="modal-card">
        <span class="panel-tag">GUIDE DE COMP\xC9TITION & CONSIGNES CITEO</span>
        <h2>COMMENT JOUER \xC0 PACK ATTACK\xAE</h2>
        <div class="results-summary-grid">
          <div class="stat-tile">
            <span>D\xC9PLACEMENT</span>
            <strong style="font-size:18px;">FL\xC8CHES / ZQSD / WASD</strong>
          </div>
          <div class="stat-tile">
            <span>SAUT & DASH</span>
            <strong style="font-size:18px;">ESPACE (SAUT) \xB7 SHIFT (DASH)</strong>
          </div>
          <div class="stat-tile">
            <span>CAM\xC9RA & COURSE</span>
            <strong style="font-size:18px;">SOURIS \xB7 R (RESTART) \xB7 \xC9CHAP</strong>
          </div>
        </div>
        <div class="citeo-box">
          <strong>M\xC9CANIQUE DES PORTIQUES DE TRI CITEO (LES 3R)</strong>
          <div>
            &bull; <b>PORTIQUE BAC JAUNE</b> (Emballages m\xE9tal, plastique, pots et sachets souples : 01 Canette, 05 Yaourt, 06 Sachet XXL) &rarr; <b>+25 PTS & SUPER BOOST</b>.<br/>
            &bull; <b>PORTIQUE R\xC9EMPLOI & CONSIGNE</b> (Contenants r\xE9employables : 02 Flacon Recharge, 03 Bouteille Consign\xE9e, 04 Bocal Vrac \u2014 rappel CITEO : <i>le verre ne va jamais au bac jaune !</i>) &rarr; <b>+25 PTS & SUPER BOOST</b>.<br/>
            &bull; <b>PORTIQUE TRI OPTIQUE</b> &rarr; Bonus universel <b>+15 PTS</b> au c\u0153ur de l\u2019usine robotis\xE9e !<br/>
            &bull; Profitez de l\u2019aspiration derri\xE8re un rival pour pr\xE9parer un d\xE9passement.
          </div>
        </div>
        <div class="btn-row">
          <button class="cta-primary" id="btn-help-close" style="font-size:20px;padding:10px 34px;">COMPRIS !</button>
        </div>
      </div>
    `,this.root.appendChild(t),this.titleDialog(t,"#btn-help-close",e)}titleDialog(e,t,n){e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label",e.querySelector("h2")?.textContent??"Menu"),this.bindButton(t,n),e.querySelector("button, input")?.focus({preventScroll:!0}),e.addEventListener("keydown",i=>{if(i.key==="Escape"&&(i.preventDefault(),n()),i.key!=="Tab")return;let r=e.querySelectorAll("button, input"),o=r[0],a=r[r.length-1];!i.shiftKey&&document.activeElement===a&&(i.preventDefault(),o.focus()),i.shiftKey&&document.activeElement===o&&(i.preventDefault(),a.focus())})}savePlayerRecord(e){try{let t=this.loadRecords();t.push({date:new Date().toISOString(),factionName:`${e.faction.id} \xB7 ${e.faction.name}`,rank:e.liveRank,timeSec:e.finishTime,triScore:e.triScore}),t.sort((n,i)=>n.timeSec-i.timeSec),localStorage.setItem(Pp,JSON.stringify(t.slice(0,8)))}catch{}}loadRecords(){try{let e=localStorage.getItem(Pp);return e?JSON.parse(e):[]}catch{return[]}}bindButton(e,t){let n=this.root.querySelector(e);n&&(n.addEventListener("mouseenter",()=>this.audio.playSfx("ui_hover",.45)),n.addEventListener("click",()=>{this.audio.playSfx("ui_click",.8),t()}))}};async function _1(){let s=document.getElementById("game-canvas"),e=document.getElementById("ui-layer"),t=document.getElementById("speed-lines-overlay");window.__PACK_DISK_ASSETS__&&Ph.setURLModifier(Hn),e.innerHTML=za(!0,!1),await new Promise(f=>setTimeout(f,0));let n=document.getElementById("boot-lbl"),i=document.getElementById("boot-bar"),r=new qa(s),o=new Wa,a=new Va,[c]=await Promise.all([a.loadAll((f,m)=>{i&&(i.style.width=`${f}%`),n&&(n.textContent=`CHARGEMENT ${f} % \xB7 ${m.toUpperCase()}`)}),o.preload(),document.fonts.load("italic 900 32px PackDisplay")]),l=new fc(e,t,o,r),h=new uc(r,c,o,l,s);window.__PACK_ATTACK__={ready:!0,manager:h,engine:r,getRendererStats:()=>({calls:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles,geometries:r.renderer.info.memory.geometries,textures:r.renderer.info.memory.textures})};let u=performance.now(),d=f=>{let m=(f-u)*.001;u=f,h.updateFrame(m),requestAnimationFrame(d)};requestAnimationFrame(d)}_1().catch(s=>{console.error("PACK ATTACK: \xE9chec de l\u2019initialisation",s);let e=document.getElementById("boot-lbl"),t=document.getElementById("boot-bar");e&&(e.textContent="INITIALISATION IMPOSSIBLE \xB7 V\xC9RIFIEZ WEBGL 2 ET RECHARGEZ LA PAGE."),t&&t.remove()});})();
