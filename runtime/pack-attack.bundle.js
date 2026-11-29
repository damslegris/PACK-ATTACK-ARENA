"use strict";(()=>{var Fe={production:"02",sourceRevision:"db413ce143c7cb9be442dd33619b853233f4d268"};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mh="170";var $p=0,qu=1,Jp=2;var mf=1,Eh=2,di=3,jn=0,Gt=1,Ft=2,Fi=0,Ws=1,Ks=2,Yu=3,Ku=4,Qp=5,cs=100,jp=101,em=102,tm=103,nm=104,im=200,sm=201,rm=202,om=203,sl=204,rl=205,am=206,cm=207,lm=208,hm=209,um=210,dm=211,fm=212,pm=213,mm=214,ol=0,al=1,cl=2,Zs=3,ll=4,hl=5,ul=6,dl=7,Sh=0,gm=1,xm=2,Hi=0,ym=1,vm=2,_m=3,bm=4,Mm=5,Em=6,Th=7,Zu="attached",Sm="detached",gf=300,$s=301,Js=302,fl=303,pl=304,Fa=306,Jt=1e3,Pn=1001,Wr=1002,Yt=1003,wh=1004;var ks=1005;var en=1006,zr=1007;var Qn=1008;var gi=1009,xf=1010,yf=1011,Xr=1012,Ah=1013,xi=1014,Xn=1015,$i=1016,Rh=1017,Ch=1018,Qs=1020,vf=35902,_f=1021,bf=1022,In=1023,Mf=1024,Ef=1025,Xs=1026,js=1027,Ph=1028,Ih=1029,Sf=1030,Lh=1031;var Dh=1033,jo=33776,ea=33777,ta=33778,na=33779,ml=35840,gl=35841,xl=35842,yl=35843,vl=36196,_l=37492,bl=37496,Ml=37808,El=37809,Sl=37810,Tl=37811,wl=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,ia=36492,Ol=36494,Bl=36495,Tf=36283,zl=36284,Fl=36285,Hl=36286;var er=2300,tr=2301,Ec=2302,$u=2400,Ju=2401,Qu=2402,Tm=2500;var wf=0,Ha=1,oo=2,wm=3200,Am=3201;var Nh=0,Rm=1,Cn="",Ye="srgb",cn="srgb-linear",ka="linear",Tt="srgb";var ws=7680;var ju=519,Cm=512,Pm=513,Im=514,Af=515,Lm=516,Dm=517,Nm=518,Um=519,kl=35044,fs=35048;var ed="300 es",pi=2e3,sa=2001,Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,Fr=Math.PI/180,nr=180/Math.PI;function Ln(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function Uh(s,e){return(s%e+e)%e}function Om(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Bm(s,e,t){return s!==e?(t-s)/(e-s):0}function Hr(s,e,t){return(1-t)*s+t*e}function zm(s,e,t,n){return Hr(s,e,1-Math.exp(-t*n))}function Fm(s,e=1){return e-Math.abs(Uh(s,e*2)-e)}function Hm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function km(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Gm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vm(s,e){return s+Math.random()*(e-s)}function Wm(s){return s*(.5-Math.random())}function Xm(s){s!==void 0&&(td=s);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qm(s){return s*Fr}function Ym(s){return s*nr}function Km(s){return(s&s-1)===0&&s!==0}function Zm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $m(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Re={DEG2RAD:Fr,RAD2DEG:nr,generateUUID:Ln,clamp:Xt,euclideanModulo:Uh,mapLinear:Om,inverseLerp:Bm,lerp:Hr,damp:zm,pingpong:Fm,smoothstep:Hm,smootherstep:km,randInt:Gm,randFloat:Vm,randFloatSpread:Wm,seededRandom:Xm,degToRad:qm,radToDeg:Ym,isPowerOfTwo:Km,ceilPowerOfTwo:Zm,floorPowerOfTwo:$m,setQuaternionFromProperEuler:Jm,normalize:bt,denormalize:Wn},ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],b=i[1],y=i[4],v=i[7],w=i[2],E=i[5],A=i[8];return r[0]=o*x+a*b+c*w,r[3]=o*p+a*y+c*E,r[6]=o*g+a*v+c*A,r[1]=l*x+h*b+u*w,r[4]=l*p+h*y+u*E,r[7]=l*g+h*v+u*A,r[2]=d*x+f*b+m*w,r[5]=d*p+f*y+m*E,r[8]=d*g+f*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new tt;function Rf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qm(){let s=qr("canvas");return s.style.display="block",s}var nd={};function Or(s){s in nd||(nd[s]=!0,console.warn(s))}function jm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function e0(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function t0(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Tt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Tt&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?ka:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var id=[.64,.33,.3,.6,.15,.06],sd=[.2126,.7152,.0722],rd=[.3127,.329],od=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[cn]:{primaries:id,whitePoint:rd,transfer:ka,toXYZ:od,fromXYZ:ad,luminanceCoefficients:sd,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:id,whitePoint:rd,transfer:Tt,toXYZ:od,fromXYZ:ad,luminanceCoefficients:sd,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var As,Gl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=qr("canvas")),As.width=e.width,As.height=e.height;let n=As.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n0=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Tc(i[o].image)):r.push(Tc(i[o]))}else r=Tc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i0=0,Qt=class s extends Gi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Pn,i=Pn,r=en,o=Qn,a=In,c=gi,l=s.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ln(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jt:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jt:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=gf;Qt.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,w=(g+1)/2,E=(h+d)/4,A=(u+x)/4,S=(m+p)/4;return y>v&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=A/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=S/r),this.set(n,i,r,t),this}let b=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends Gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let p=1-a,g=c*d+l*f+h*m+u*x,b=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,g*b);p=Math.sin(p*E)/w,a=Math.sin(a*E)/w}let v=a*b;if(c=c*p+d*v,l=l*p+f*v,h=h*p+m*v,u=u*p+x*v,p===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new D,cd=new ft,on=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),So.subVectors(this.max,Rr),Rs.subVectors(e.a,Rr),Cs.subVectors(e.b,Rr),Ps.subVectors(e.c,Rr),Li.subVectors(Cs,Rs),Di.subVectors(Ps,Cs),ts.subVectors(Rs,Ps);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ts.z,ts.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ts.z,0,-ts.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ts.y,ts.x,0];return!Ac(t,Rs,Cs,Ps,So)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,Rs,Cs,Ps,So))?!1:(To.crossVectors(Li,Di),t=[To.x,To.y,To.z],Ac(t,Rs,Cs,Ps,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new D,new D,new D,new D,new D,new D,new D,new D],kn=new D,Eo=new on,Rs=new D,Cs=new D,Ps=new D,Li=new D,Di=new D,ts=new D,Rr=new D,So=new D,To=new D,ns=new D;function Ac(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ns.fromArray(s,r);let a=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var s0=new on,Cr=new D,Rc=new D,pn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):s0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Rc)),this.expandByPoint(Cr.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new D,Cc=new D,wo=new D,Ni=new D,Pc=new D,Ao=new D,Ic=new D,ir=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cc.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=Ni.dot(this.direction),c=-Ni.dot(wo),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cc).addScaledVector(wo,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,r){Pc.subVectors(t,e),Ao.subVectors(n,e),Ic.crossVectors(Pc,Ao);let o=this.direction.dot(Ic),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let c=a*this.direction.dot(Ao.crossVectors(Ni,Ao));if(c<0)return null;let l=a*this.direction.dot(Pc.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(Ic);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,p)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r0,e,o0)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ui.crossVectors(n,bn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ui.crossVectors(n,bn)),Ui.normalize(),Ro.crossVectors(bn,Ui),i[0]=Ui.x,i[4]=Ro.x,i[8]=bn.x,i[1]=Ui.y,i[5]=Ro.y,i[9]=bn.y,i[2]=Ui.z,i[6]=Ro.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],b=n[3],y=n[7],v=n[11],w=n[15],E=i[0],A=i[4],S=i[8],_=i[12],M=i[1],T=i[5],P=i[9],R=i[13],C=i[2],B=i[6],N=i[10],F=i[14],O=i[3],k=i[7],V=i[11],q=i[15];return r[0]=o*E+a*M+c*C+l*O,r[4]=o*A+a*T+c*B+l*k,r[8]=o*S+a*P+c*N+l*V,r[12]=o*_+a*R+c*F+l*q,r[1]=h*E+u*M+d*C+f*O,r[5]=h*A+u*T+d*B+f*k,r[9]=h*S+u*P+d*N+f*V,r[13]=h*_+u*R+d*F+f*q,r[2]=m*E+x*M+p*C+g*O,r[6]=m*A+x*T+p*B+g*k,r[10]=m*S+x*P+p*N+g*V,r[14]=m*_+x*R+p*F+g*q,r[3]=b*E+y*M+v*C+w*O,r[7]=b*A+y*T+v*B+w*k,r[11]=b*S+y*P+v*N+w*V,r[15]=b*_+y*R+v*F+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+p*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+g*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],b=u*p*l-x*d*l+x*c*f-a*p*f-u*c*g+a*d*g,y=m*d*l-h*p*l-m*c*f+o*p*f+h*c*g-o*d*g,v=h*x*l-m*u*l+m*a*f-o*x*f-h*a*g+o*u*g,w=m*u*c-h*x*c-m*a*d+o*x*d+h*a*p-o*u*p,E=t*b+n*y+i*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=b*A,e[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*g-n*d*g)*A,e[2]=(a*p*r-x*c*r+x*i*l-n*p*l-a*i*g+n*c*g)*A,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*A,e[4]=y*A,e[5]=(h*p*r-m*d*r+m*i*f-t*p*f-h*i*g+t*d*g)*A,e[6]=(m*c*r-o*p*r-m*i*l+t*p*l+o*i*g-t*c*g)*A,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*A,e[8]=v*A,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*g-t*u*g)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*g+t*a*g)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=w*A,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*p+t*u*p)*A,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*p-t*a*p)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,p=o*u,g=a*u,b=c*l,y=c*h,v=c*u,w=n.x,E=n.y,A=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+v)*w,i[2]=(m-y)*w,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+g))*E,i[6]=(p+b)*E,i[7]=0,i[8]=(m+y)*A,i[9]=(p-b)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Is.set(i[0],i[1],i[2]).length(),o=Is.set(i[4],i[5],i[6]).length(),a=Is.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Gn.copy(this);let l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=pi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(a===pi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===sa)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=pi){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h,m,x;if(a===pi)m=(o+r)*u,x=-2*u;else if(a===sa)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Is=new D,Gn=new He,r0=new D(0,0,0),o0=new D(1,1,1),Ui=new D,Ro=new D,bn=new D,ld=new He,hd=new ft,mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hd.setFromEuler(this),this.setFromQuaternion(hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,ud=new D,Ls=new ft,ci=new He,Co=new D,Pr=new D,c0=new D,l0=new ft,dd=new D(1,0,0),fd=new D(0,1,0),pd=new D(0,0,1),md={type:"added"},h0={type:"removed"},Ds={type:"childadded",child:null},Lc={type:"childremoved",child:null},Ot=class s extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new mn,n=new ft,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new tt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(dd,e)}rotateY(e){return this.rotateOnAxis(fd,e)}rotateZ(e){return this.rotateOnAxis(pd,e)}translateOnAxis(e,t){return ud.copy(e).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dd,e)}translateY(e){return this.translateOnAxis(fd,e)}translateZ(e){return this.translateOnAxis(pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Pr,Co,this.up):ci.lookAt(Co,Pr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(ci),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(md),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h0),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(md),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new D(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new D,li=new D,Dc=new D,hi=new D,Ns=new D,Us=new D,gd=new D,Nc=new D,Uc=new D,Oc=new D,Bc=new ct,zc=new ct,Fc=new ct,ls=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vn.subVectors(e,t),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Vn.subVectors(i,t),li.subVectors(n,t),Dc.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(li),c=Vn.dot(Dc),l=li.dot(li),h=li.dot(Dc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Bc.setScalar(0),zc.setScalar(0),Fc.setScalar(0),Bc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(e,t,n,i){return Vn.subVectors(n,t),li.subVectors(e,t),Vn.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Vn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ns.subVectors(i,n),Us.subVectors(r,n),Nc.subVectors(e,n);let c=Ns.dot(Nc),l=Us.dot(Nc);if(c<=0&&l<=0)return t.copy(n);Uc.subVectors(e,i);let h=Ns.dot(Uc),u=Us.dot(Uc);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ns,o);Oc.subVectors(e,r);let f=Ns.dot(Oc),m=Us.dot(Oc);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Us,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return gd.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(gd,a);let g=1/(p+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Hc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var he=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ye){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Uh(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hc(o,r,e+1/3),this.g=Hc(o,r,e),this.b=Hc(o,r,e-1/3)}return at.toWorkingColorSpace(this,i),this}setStyle(e,t=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ye){let n=Cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ye){return at.fromWorkingColorSpace(rn.copy(this),e),Math.round(Xt(rn.r*255,0,255))*65536+Math.round(Xt(rn.g*255,0,255))*256+Math.round(Xt(rn.b*255,0,255))}getHexString(e=Ye){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(rn.copy(this),t);let n=rn.r,i=rn.g,r=rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Ye){at.fromWorkingColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,i=rn.b;return e!==Ye?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Po);let n=Hr(Oi.h,Po.h,t),i=Hr(Oi.s,Po.s,t),r=Hr(Oi.l,Po.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new he;he.NAMES=Cf;var u0=0,vn=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ln(),this.name="",this.blending=Ws,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=rl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends vn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new D,Io=new ee,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kl&&(e.usage=this.usage),e}};var ca=class extends xt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var la=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ha=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},d0=0,Rn=new He,kc=new Ot,Os=new D,Mn=new on,Ir=new on,$t=new D,ut=class s extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?ha:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Mn.min,Ir.min),Mn.expandByPoint($t),$t.addVectors(Mn.max,Ir.max),Mn.expandByPoint($t)):(Mn.expandByPoint(Ir.min),Mn.expandByPoint(Ir.max))}Mn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$t.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(e,l),$t.add(Os)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new D,c[S]=new D;let l=new D,h=new D,u=new D,d=new ee,f=new ee,m=new ee,x=new D,p=new D;function g(S,_,M){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,S),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[S].add(x),a[_].add(x),a[M].add(x),c[S].add(p),c[_].add(p),c[M].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let S=0,_=b.length;S<_;++S){let M=b[S],T=M.start,P=M.count;for(let R=T,C=T+P;R<C;R+=3)g(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new D,v=new D,w=new D,E=new D;function A(S){w.fromBufferAttribute(i,S),E.copy(w);let _=a[S];y.copy(_),y.sub(w.multiplyScalar(w.dot(_))).normalize(),v.crossVectors(E,_);let T=v.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,T)}for(let S=0,_=b.length;S<_;++S){let M=b[S],T=M.start,P=M.count;for(let R=T,C=T+P;R<C;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new He,is=new ir,Lo=new pn,yd=new D,Do=new D,No=new D,Uo=new D,Gc=new D,Oo=new D,vd=new D,Bo=new D,Se=class extends Ot{constructor(e=new ut,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Gc.fromBufferAttribute(u,e),o?Oo.addScaledVector(Gc,h):Oo.addScaledVector(Gc.sub(t),h))}t.add(Oo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Lo.containsPoint(is.origin)===!1&&(is.intersectSphere(Lo,yd)===null||is.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(xd.copy(r).invert(),is.copy(e.ray).applyMatrix4(xd),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=b,w=y;v<w;v+=3){let E=a.getX(v),A=a.getX(v+1),S=a.getX(v+2);i=zo(this,g,e,n,l,h,u,E,A,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);i=zo(this,o,e,n,l,h,u,b,y,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=b,w=y;v<w;v+=3){let E=v,A=v+1,S=v+2;i=zo(this,g,e,n,l,h,u,E,A,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=p,y=p+1,v=p+2;i=zo(this,o,e,n,l,h,u,b,y,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function f0(s,e,t,n,i,r,o,a){let c;if(e.side===Gt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===jn,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Bo);return l<t.near||l>t.far?null:{distance:l,point:Bo.clone(),object:s}}function zo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Do),s.getVertexPosition(c,No),s.getVertexPosition(l,Uo);let h=f0(s,e,t,n,Do,No,Uo,vd);if(h){let u=new D;ls.getBarycoord(vd,Do,No,Uo,u),i&&(h.uv=ls.getInterpolatedAttribute(i,a,c,l,u,new ee)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,c,l,u,new ee)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};ls.getNormal(Do,No,Uo,d.normal),h.face=d,h.barycoord=u}return h}var Ke=class s extends ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function m(x,p,g,b,y,v,w,E,A,S,_){let M=v/A,T=w/S,P=v/2,R=w/2,C=E/2,B=A+1,N=S+1,F=0,O=0,k=new D;for(let V=0;V<N;V++){let q=V*T-R;for(let Q=0;Q<B;Q++){let de=Q*M-P;k[x]=de*b,k[p]=q*y,k[g]=C,l.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[g]=E>0?1:-1,h.push(k.x,k.y,k.z),u.push(Q/A),u.push(1-V/S),F+=1}}for(let V=0;V<S;V++)for(let q=0;q<A;q++){let Q=d+q+B*V,de=d+q+B*(V+1),$=d+(q+1)+B*(V+1),re=d+(q+1)+B*V;c.push(Q,de,re),c.push(de,$,re),O+=6}a.addGroup(f,O,_),f+=O,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fn(s){let e={};for(let t=0;t<s.length;t++){let n=sr(s[t]);for(let i in n)e[i]=n[i]}return e}function p0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Pf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var m0={clone:sr,merge:fn},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends vn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ua=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new D,_d=new ee,bd=new ee,qt=class extends ua{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,_d,bd),t.subVectors(bd,_d)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=-90,zs=1,Xl=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(Bs,zs,e,t);i.layers=this.layers,this.add(i);let r=new qt(Bs,zs,e,t);r.layers=this.layers,this.add(r);let o=new qt(Bs,zs,e,t);o.layers=this.layers,this.add(o);let a=new qt(Bs,zs,e,t);a.layers=this.layers,this.add(a);let c=new qt(Bs,zs,e,t);c.layers=this.layers,this.add(c);let l=new qt(Bs,zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},da=class extends Qt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ql=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new da(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ke(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Fi});r.uniforms.tEquirect.value=t;let o=new Se(i,r),a=t.minFilter;return t.minFilter===Qn&&(t.minFilter=en),new Xl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Vc=new D,y0=new D,v0=new tt,fi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vc.subVectors(n,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v0.getNormalMatrix(e),i=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new pn,Fo=new D,Yr=class{constructor(e=new fi,t=new fi,n=new fi,i=new fi,r=new fi,o=new fi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],p=i[11],g=i[12],b=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,p-f,v-g).normalize(),n[1].setComponents(c+r,d+l,p+f,v+g).normalize(),n[2].setComponents(c+o,d+h,p+m,v+b).normalize(),n[3].setComponents(c-o,d-h,p-m,v-b).normalize(),n[4].setComponents(c-a,d-u,p-x,v-y).normalize(),t===pi)n[5].setComponents(c+a,d+u,p+x,v+y).normalize();else if(t===sa)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fo.x=i.normal.x>0?e.max.x:e.min.x,Fo.y=i.normal.y>0?e.max.y:e.min.y,Fo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function If(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function _0(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Qe=class s extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let b=g*d-o;for(let y=0;y<l;y++){let v=y*u-r;m.push(v,-b,0),x.push(0,0,1),p.push(y/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<a;b++){let y=b+l*g,v=b+l*(g+1),w=b+1+l*(g+1),E=b+1+l*g;f.push(y,v,E),f.push(v,w,E)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,vg=`struct PhysicalMaterial {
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
}`,_g=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,c1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,R1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,Y1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,J1=`uniform vec3 color;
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
}`,Q1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:b0,alphahash_pars_fragment:M0,alphamap_fragment:E0,alphamap_pars_fragment:S0,alphatest_fragment:T0,alphatest_pars_fragment:w0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:F0,color_fragment:H0,color_pars_fragment:k0,color_pars_vertex:G0,color_vertex:V0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:K0,emissivemap_fragment:Z0,emissivemap_pars_fragment:$0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:j0,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:fg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:cg,lightmap_pars_fragment:lg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:yg,lights_physical_pars_fragment:vg,lights_fragment_begin:_g,lights_fragment_maps:bg,lights_fragment_end:Mg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:wg,map_fragment:Ag,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ng,morphnormal_vertex:Ug,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:zg,normal_fragment_maps:Fg,normal_pars_fragment:Hg,normal_pars_vertex:kg,normal_vertex:Gg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:Kg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:Jg,dithering_fragment:Qg,dithering_pars_fragment:jg,roughnessmap_fragment:e1,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:s1,shadowmask_pars_fragment:r1,skinbase_vertex:o1,skinning_pars_vertex:a1,skinning_vertex:c1,skinnormal_vertex:l1,specularmap_fragment:h1,specularmap_pars_fragment:u1,tonemapping_fragment:d1,tonemapping_pars_fragment:f1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:x1,uv_vertex:y1,worldpos_vertex:v1,background_vert:_1,background_frag:b1,backgroundCube_vert:M1,backgroundCube_frag:E1,cube_vert:S1,cube_frag:T1,depth_vert:w1,depth_frag:A1,distanceRGBA_vert:R1,distanceRGBA_frag:C1,equirect_vert:P1,equirect_frag:I1,linedashed_vert:L1,linedashed_frag:D1,meshbasic_vert:N1,meshbasic_frag:U1,meshlambert_vert:O1,meshlambert_frag:B1,meshmatcap_vert:z1,meshmatcap_frag:F1,meshnormal_vert:H1,meshnormal_frag:k1,meshphong_vert:G1,meshphong_frag:V1,meshphysical_vert:W1,meshphysical_frag:X1,meshtoon_vert:q1,meshtoon_frag:Y1,points_vert:K1,points_frag:Z1,shadow_vert:$1,shadow_frag:J1,sprite_vert:Q1,sprite_frag:j1},ge={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Jn={basic:{uniforms:fn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:fn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new he(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:fn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:fn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:fn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new he(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:fn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:fn([ge.points,ge.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:fn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:fn([ge.common,ge.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:fn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:fn([ge.sprite,ge.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:fn([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:fn([ge.lights,ge.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Jn.physical={uniforms:fn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ho={r:0,b:0,g:0},rs=new mn,ex=new He;function tx(s,e,t,n,i,r,o){let a=new he(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1,v=m(b);v===null?g(a,c):v&&v.isColor&&(g(v,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(b,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===Fa)?(h===void 0&&(h=new Se(new Ke(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:sr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(y.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(rs)),h.material.toneMapped=at.getTransfer(v.colorSpace)!==Tt,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Se(new Qe(2,2),new Vt({name:"BackgroundMaterial",uniforms:sr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,y){b.getRGB(Ho,Pf(s)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,g(a,c)},render:x,addToRenderList:p}}function nx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,T,P,R,C){let B=!1,N=u(R,P,T);r!==N&&(r=N,l(r.object)),B=f(M,R,P,C),B&&m(M,R,P,C),C!==null&&e.update(C,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(M,T,P,R),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,T,P){let R=P.wireframe===!0,C=n[M.id];C===void 0&&(C={},n[M.id]=C);let B=C[T.id];B===void 0&&(B={},C[T.id]=B);let N=B[R];return N===void 0&&(N=d(c()),B[R]=N),N}function d(M){let T=[],P=[],R=[];for(let C=0;C<t;C++)T[C]=0,P[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:R,object:M,attributes:{},index:null}}function f(M,T,P,R){let C=r.attributes,B=T.attributes,N=0,F=P.getAttributes();for(let O in F)if(F[O].location>=0){let V=C[O],q=B[O];if(q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),V===void 0||V.attribute!==q||q&&V.data!==q.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function m(M,T,P,R){let C={},B=T.attributes,N=0,F=P.getAttributes();for(let O in F)if(F[O].location>=0){let V=B[O];V===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));let q={};q.attribute=V,V&&V.data&&(q.data=V.data),C[O]=q,N++}r.attributes=C,r.attributesNum=N,r.index=R}function x(){let M=r.newAttributes;for(let T=0,P=M.length;T<P;T++)M[T]=0}function p(M){g(M,0)}function g(M,T){let P=r.newAttributes,R=r.enabledAttributes,C=r.attributeDivisors;P[M]=1,R[M]===0&&(s.enableVertexAttribArray(M),R[M]=1),C[M]!==T&&(s.vertexAttribDivisor(M,T),C[M]=T)}function b(){let M=r.newAttributes,T=r.enabledAttributes;for(let P=0,R=T.length;P<R;P++)T[P]!==M[P]&&(s.disableVertexAttribArray(P),T[P]=0)}function y(M,T,P,R,C,B,N){N===!0?s.vertexAttribIPointer(M,T,P,C,B):s.vertexAttribPointer(M,T,P,R,C,B)}function v(M,T,P,R){x();let C=R.attributes,B=P.getAttributes(),N=T.defaultAttributeValues;for(let F in B){let O=B[F];if(O.location>=0){let k=C[F];if(k===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),k!==void 0){let V=k.normalized,q=k.itemSize,Q=e.get(k);if(Q===void 0)continue;let de=Q.buffer,$=Q.type,re=Q.bytesPerElement,xe=$===s.INT||$===s.UNSIGNED_INT||k.gpuType===Ah;if(k.isInterleavedBufferAttribute){let oe=k.data,De=oe.stride,Ze=k.offset;if(oe.isInstancedInterleavedBuffer){for(let ke=0;ke<O.locationSize;ke++)g(O.location+ke,oe.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ke=0;ke<O.locationSize;ke++)p(O.location+ke);s.bindBuffer(s.ARRAY_BUFFER,de);for(let ke=0;ke<O.locationSize;ke++)y(O.location+ke,q/O.locationSize,$,V,De*re,(Ze+q/O.locationSize*ke)*re,xe)}else{if(k.isInstancedBufferAttribute){for(let oe=0;oe<O.locationSize;oe++)g(O.location+oe,k.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let oe=0;oe<O.locationSize;oe++)p(O.location+oe);s.bindBuffer(s.ARRAY_BUFFER,de);for(let oe=0;oe<O.locationSize;oe++)y(O.location+oe,q/O.locationSize,$,V,q*re,q/O.locationSize*oe*re,xe)}}else if(N!==void 0){let V=N[F];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(O.location,V);break;case 3:s.vertexAttrib3fv(O.location,V);break;case 4:s.vertexAttrib4fv(O.location,V);break;default:s.vertexAttrib1fv(O.location,V)}}}}b()}function w(){S();for(let M in n){let T=n[M];for(let P in T){let R=T[P];for(let C in R)h(R[C].object),delete R[C];delete T[P]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let P in T){let R=T[P];for(let C in R)h(R[C].object),delete R[C];delete T[P]}delete n[M.id]}function A(M){for(let T in n){let P=n[T];if(P[M.id]===void 0)continue;let R=P[M.id];for(let C in R)h(R[C].object),delete R[C];delete P[M.id]}}function S(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function ix(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==In&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==gi&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xn&&!S)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function rx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fi,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):l();else{let b=r?0:n,y=b*4,v=g.clippingState||null;c.value=v,v=h(m,d,y,f);for(let w=0;w!==y;++w)v[w]=t[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function ox(s){let e=new WeakMap;function t(o,a){return a===fl?o.mapping=$s:a===pl&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fl||a===pl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ql(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vi=class extends ua{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gs=4,Md=[.125,.215,.35,.446,.526,.582],hs=20,Wc=new Vi,Ed=new he,Xc=null,qc=0,Yc=0,Kc=!1,as=(1+Math.sqrt(5))/2,Fs=1/as,Sd=[new D(-as,Fs,0),new D(as,Fs,0),new D(-Fs,0,as),new D(Fs,0,as),new D(0,as,-Fs),new D(0,as,Fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,qc,Yc),this._renderer.xr.enabled=Kc,e.scissorTest=!1,ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:$i,format:In,colorSpace:cn,depthBuffer:!1},i=Td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ax(r)),this._blurMaterial=cx(r,e,t)}return i}_compileMaterial(e){let t=new Se(this._lodPlanes[0],e);this._renderer.compile(t,Wc)}_sceneToCubeUV(e,t,n,i){let a=new qt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ed),h.toneMapping=Hi,h.autoClear=!1;let f=new Dt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new Se(new Ke,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(Ed),x=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):b===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let y=this._cubeSize;ko(i,b*y,g>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===$s||e.mapping===Js;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ko(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sd[(i-r-1)%Sd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Se(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):hs;p>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hs}`);let g=[],b=0;for(let A=0;A<hs;++A){let S=A/x,_=Math.exp(-S*S/2);g.push(_),A===0?b+=_:A<p&&(b+=2*_)}for(let A=0;A<g.length;A++)g[A]=g[A]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let v=this._sizeLods[i],w=3*v*(i>y-Gs?i-y+Gs:0),E=4*(this._cubeSize-v);ko(t,w,E,3*v,2*v),c.setRenderTarget(t),c.render(u,Wc)}};function ax(s){let e=[],t=[],n=[],i=s,r=s-Gs+1+Md.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Gs?c=Md[o-s+Gs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,p=2,g=1,b=new Float32Array(x*m*f),y=new Float32Array(p*m*f),v=new Float32Array(g*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,S=E>2?0:-1,_=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];b.set(_,x*m*E),y.set(d,p*m*E);let M=[E,E,E,E,E,E];v.set(M,g*m*E)}let w=new ut;w.setAttribute("position",new xt(b,x)),w.setAttribute("uv",new xt(y,p)),w.setAttribute("faceIndex",new xt(v,g)),e.push(w),i>Gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Td(s,e,t){let n=new En(s,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function cx(s,e,t){let n=new Float32Array(hs),i=new D(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function wd(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Ad(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function lx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fl||c===pl,h=c===$s||c===Js;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new rr(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new rr(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ux(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let p=0,g=x.length;p<g;p++)e.update(x[p],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let y=0,v=b.length;y<v;y+=3){let w=b[y+0],E=b[y+1],A=b[y+2];d.push(w,E,E,A,A,w)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,v=b.length/3-1;y<v;y+=3){let w=y+0,E=y+1,A=y+2;d.push(w,E,E,A,A,w)}}else return;let p=new(Rf(d)?ha:la)(d,1);p.version=x;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function dx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];t.update(p,n,1)}function u(d,f,m,x){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)l(d[g]/o,f[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let g=0;for(let b=0;b<m;b++)g+=f[b]*x[b];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function px(s,e,t){let n=new WeakMap,i=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*w*4*u),A=new oa(E,v,w,u);A.type=Xn,A.needsUpdate=!0;let S=y*4;for(let M=0;M<u;M++){let T=p[M],P=g[M],R=b[M],C=v*w*4*M;for(let B=0;B<T.count;B++){let N=B*S;f===!0&&(i.fromBufferAttribute(T,B),E[C+N+0]=i.x,E[C+N+1]=i.y,E[C+N+2]=i.z,E[C+N+3]=0),m===!0&&(i.fromBufferAttribute(P,B),E[C+N+4]=i.x,E[C+N+5]=i.y,E[C+N+6]=i.z,E[C+N+7]=0),x===!0&&(i.fromBufferAttribute(R,B),E[C+N+8]=i.x,E[C+N+9]=i.y,E[C+N+10]=i.z,E[C+N+11]=R.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new ee(v,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function mx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var or=class extends Qt{constructor(e,t,n,i,r,o,a,c,l,h=Xs){if(h!==Xs&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=xi),n===void 0&&h===js&&(n=Qs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yt,this.minFilter=c!==void 0?c:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Lf=new Qt,Rd=new or(1,1),Df=new oa,Nf=new Wl,Uf=new da,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function fr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Cd[i];if(r===void 0&&(r=new Float32Array(i),Cd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ga(s,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function gx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function _x(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Dd.set(n),s.uniformMatrix2fv(this.addr,!1,Dd),Zt(t,n)}}function bx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Ld.set(n),s.uniformMatrix3fv(this.addr,!1,Ld),Zt(t,n)}}function Mx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Id.set(n),s.uniformMatrix4fv(this.addr,!1,Id),Zt(t,n)}}function Ex(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function Tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function Ax(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function Cx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function Ix(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Rd.compareFunction=Af,r=Rd):r=Lf,t.setTexture2D(e||r,i)}function Lx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Nf,i)}function Dx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Uf,i)}function Nx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Df,i)}function Ux(s){switch(s){case 5126:return gx;case 35664:return xx;case 35665:return yx;case 35666:return vx;case 35674:return _x;case 35675:return bx;case 35676:return Mx;case 5124:case 35670:return Ex;case 35667:case 35671:return Sx;case 35668:case 35672:return Tx;case 35669:case 35673:return wx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}function Ox(s,e){s.uniform1fv(this.addr,e)}function Bx(s,e){let t=fr(e,this.size,2);s.uniform2fv(this.addr,t)}function zx(s,e){let t=fr(e,this.size,3);s.uniform3fv(this.addr,t)}function Fx(s,e){let t=fr(e,this.size,4);s.uniform4fv(this.addr,t)}function Hx(s,e){let t=fr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kx(s,e){let t=fr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Gx(s,e){let t=fr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vx(s,e){s.uniform1iv(this.addr,e)}function Wx(s,e){s.uniform2iv(this.addr,e)}function Xx(s,e){s.uniform3iv(this.addr,e)}function qx(s,e){s.uniform4iv(this.addr,e)}function Yx(s,e){s.uniform1uiv(this.addr,e)}function Kx(s,e){s.uniform2uiv(this.addr,e)}function Zx(s,e){s.uniform3uiv(this.addr,e)}function $x(s,e){s.uniform4uiv(this.addr,e)}function Jx(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Lf,r[o])}function Qx(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Nf,r[o])}function jx(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Uf,r[o])}function ey(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Df,r[o])}function ty(s){switch(s){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return Fx;case 35674:return Hx;case 35675:return kx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Kx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return ey}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ty(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Nd(s,e){s.seq.push(e),s.map[e.id]=e}function ny(s,e,t){let n=s.name,i=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),o=Zc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Nd(t,l===void 0?new Yl(a,s,e):new Kl(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Zl(a),Nd(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);ny(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ud(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var iy=37297,sy=0;function ry(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Od=new tt;function oy(s){at._getMatrix(Od,at.workingColorSpace,s);let e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case ka:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ry(s.getShaderSource(e),o)}else return i}function ay(s,e){let t=oy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cy(s,e){let t;switch(e){case ym:t="Linear";break;case vm:t="Reinhard";break;case _m:t="Cineon";break;case bm:t="ACESFilmic";break;case Em:t="AgX";break;case Th:t="Neutral";break;case Mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Go=new D;function ly(){at.getLuminanceCoefficients(Go);let s=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function uy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Br(s){return s!==""}function zd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(s){return s.replace(fy,my)}var py=new Map;function my(s,e){let t=it[e];if(t===void 0){let n=py.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $l(t)}var gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(s){return s.replace(gy,xy)}function xy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function yy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Eh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function vy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $s:case Js:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _y(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function by(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sh:e="ENVMAP_BLENDING_MULTIPLY";break;case gm:e="ENVMAP_BLENDING_MIX";break;case xm:e="ENVMAP_BLENDING_ADD";break}return e}function My(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ey(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=yy(t),l=vy(t),h=_y(t),u=by(t),d=My(t),f=hy(t),m=uy(r),x=i.createProgram(),p,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Br).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Br).join(`
`),g.length>0&&(g+=`
`)):(p=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),g=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?it.tonemapping_pars_fragment:"",t.toneMapping!==Hi?cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ay("linearToOutputTexel",t.outputColorSpace),ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),o=$l(o),o=zd(o,t),o=Fd(o,t),a=$l(a),a=zd(a,t),a=Fd(a,t),o=Hd(o),a=Hd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=b+p+o,v=b+g+a,w=Ud(i,i.VERTEX_SHADER,y),E=Ud(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(T){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x).trim(),R=i.getShaderInfoLog(w).trim(),C=i.getShaderInfoLog(E).trim(),B=!0,N=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,E);else{let F=Bd(i,w,"vertex"),O=Bd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+F+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(R===""||C==="")&&(N=!1);N&&(T.diagnostics={runnable:B,programLog:P,vertexShader:{log:R,prefix:p},fragmentShader:{log:C,prefix:g}})}i.deleteShader(w),i.deleteShader(E),S=new Ys(i,x),_=dy(i,x)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,iy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var Sy=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ql(e),t.set(e,n)),n}},Ql=class{constructor(e){this.id=Sy++,this.code=e,this.usedTimes=0}};function Ty(s,e,t,n,i,r,o){let a=new aa,c=new Jl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,T,P,R){let C=P.fog,B=R.geometry,N=_.isMeshStandardMaterial?P.environment:null,F=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),O=F&&F.mapping===Fa?F.image.height:null,k=m[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,q=V!==void 0?V.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let de,$,re,xe;if(k){let _t=Jn[k];de=_t.vertexShader,$=_t.fragmentShader}else de=_.vertexShader,$=_.fragmentShader,c.update(_),re=c.getVertexShaderID(_),xe=c.getFragmentShaderID(_);let oe=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),Ze=R.isInstancedMesh===!0,ke=R.isBatchedMesh===!0,qe=!!_.map,j=!!_.matcap,ae=!!F,H=!!_.aoMap,Be=!!_.lightMap,ce=!!_.bumpMap,Ae=!!_.normalMap,fe=!!_.displacementMap,Ve=!!_.emissiveMap,Te=!!_.metalnessMap,z=!!_.roughnessMap,I=_.anisotropy>0,Y=_.clearcoat>0,te=_.dispersion>0,se=_.iridescence>0,ne=_.sheen>0,Le=_.transmission>0,ye=I&&!!_.anisotropyMap,we=Y&&!!_.clearcoatMap,ot=Y&&!!_.clearcoatNormalMap,le=Y&&!!_.clearcoatRoughnessMap,Ce=se&&!!_.iridescenceMap,We=se&&!!_.iridescenceThicknessMap,$e=ne&&!!_.sheenColorMap,Pe=ne&&!!_.sheenRoughnessMap,ht=!!_.specularMap,nt=!!_.specularColorMap,At=!!_.specularIntensityMap,G=Le&&!!_.transmissionMap,ve=Le&&!!_.thicknessMap,J=!!_.gradientMap,ie=!!_.alphaMap,Ee=_.alphaTest>0,be=!!_.alphaHash,je=!!_.extensions,zt=Hi;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(zt=s.toneMapping);let nn={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:de,fragmentShader:$,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ke,batchingColor:ke&&R._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&R.instanceColor!==null,instancingMorph:Ze&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:cn,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:j,envMap:ae,envMapMode:ae&&F.mapping,envMapCubeUVHeight:O,aoMap:H,lightMap:Be,bumpMap:ce,normalMap:Ae,displacementMap:d&&fe,emissiveMap:Ve,normalMapObjectSpace:Ae&&_.normalMapType===Rm,normalMapTangentSpace:Ae&&_.normalMapType===Nh,metalnessMap:Te,roughnessMap:z,anisotropy:I,anisotropyMap:ye,clearcoat:Y,clearcoatMap:we,clearcoatNormalMap:ot,clearcoatRoughnessMap:le,dispersion:te,iridescence:se,iridescenceMap:Ce,iridescenceThicknessMap:We,sheen:ne,sheenColorMap:$e,sheenRoughnessMap:Pe,specularMap:ht,specularColorMap:nt,specularIntensityMap:At,transmission:Le,transmissionMap:G,thicknessMap:ve,gradientMap:J,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:Ee,alphaHash:be,combine:_.combine,mapUv:qe&&x(_.map.channel),aoMapUv:H&&x(_.aoMap.channel),lightMapUv:Be&&x(_.lightMap.channel),bumpMapUv:ce&&x(_.bumpMap.channel),normalMapUv:Ae&&x(_.normalMap.channel),displacementMapUv:fe&&x(_.displacementMap.channel),emissiveMapUv:Ve&&x(_.emissiveMap.channel),metalnessMapUv:Te&&x(_.metalnessMap.channel),roughnessMapUv:z&&x(_.roughnessMap.channel),anisotropyMapUv:ye&&x(_.anisotropyMap.channel),clearcoatMapUv:we&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:We&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(_.sheenRoughnessMap.channel),specularMapUv:ht&&x(_.specularMap.channel),specularColorMapUv:nt&&x(_.specularColorMap.channel),specularIntensityMapUv:At&&x(_.specularIntensityMap.channel),transmissionMapUv:G&&x(_.transmissionMap.channel),thicknessMapUv:ve&&x(_.thicknessMap.channel),alphaMapUv:ie&&x(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ae||I),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(qe||ie),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:R.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nn.vertexUv1s=l.has(1),nn.vertexUv2s=l.has(2),nn.vertexUv3s=l.has(3),l.clear(),nn}function g(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)M.push(T),M.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(b(M,_),y(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function y(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let M=m[_.type],T;if(M){let P=Jn[M];T=m0.clone(P.uniforms)}else T=_.uniforms;return T}function w(_,M){let T;for(let P=0,R=h.length;P<R;P++){let C=h[P];if(C.cacheKey===M){T=C,++T.usedTimes;break}}return T===void 0&&(T=new Ey(s,M,_,r),h.push(T)),T}function E(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function A(_){c.remove(_)}function S(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:S}}function wy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ay(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,p){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},s[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),e++,g}function a(u,d,f,m,x,p){let g=o(u,d,f,m,x,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function c(u,d,f,m,x,p){let g=o(u,d,f,m,x,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function l(u,d){t.length>1&&t.sort(u||Ay),n.length>1&&n.sort(d||Gd),i.length>1&&i.sort(d||Gd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Ry(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Vd,s.set(n,[o])):i>=r.length?(o=new Vd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Cy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new he};break;case"SpotLight":t={position:new D,direction:new D,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Py(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Iy=0;function Ly(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Dy(s){let e=new Cy,t=Py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new He,o=new He;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,b=0,y=0,v=0,w=0,E=0,A=0;l.sort(Ly);for(let _=0,M=l.length;_<M;_++){let T=l[_],P=T.color,R=T.intensity,C=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=P.r*R,u+=P.g*R,d+=P.b*R;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],R);A++}else if(T.isDirectionalLight){let N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,O=t.get(T);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=T.shadow.matrix,b++}n.directional[f]=N,f++}else if(T.isSpotLight){let N=e.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(P).multiplyScalar(R),N.distance=C,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[x]=N;let F=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,F.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[x]=F.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,v++}x++}else if(T.isRectAreaLight){let N=e.get(T);N.color.copy(P).multiplyScalar(R),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=N,p++}else if(T.isPointLight){let N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let F=T.shadow,O=t.get(T);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=T.shadow.matrix,y++}n.point[m]=N,m++}else if(T.isHemisphereLight){let N=e.get(T);N.skyColor.copy(T.color).multiplyScalar(R),N.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[g]=N,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==p||S.hemiLength!==g||S.numDirectionalShadows!==b||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==w||S.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,S.directionalLength=f,S.pointLength=m,S.spotLength=x,S.rectAreaLength=p,S.hemiLength=g,S.numDirectionalShadows=b,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=w,S.numLightProbes=A,n.version=Iy++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,b=l.length;g<b;g++){let y=l[g];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Wd(s){let e=new Dy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ny(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Wd(s),e.set(i,[a])):r>=o.length?(a=new Wd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jl=class extends vn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eh=class extends vn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`;function By(s,e,t){let n=new Yr,i=new ee,r=new ee,o=new ct,a=new jl({depthPacking:Am}),c=new eh,l={},h=t.maxTextureSize,u={[jn]:Gt,[Gt]:jn,[Ft]:Ft},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Uy,fragmentShader:Oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ut;m.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let g=this.type;this.render=function(E,A,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Fi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=g!==di&&this.type===di,C=g===di&&this.type!==di;for(let B=0,N=E.length;B<N;B++){let F=E[B],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let k=O.getFrameExtents();if(i.multiply(k),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,O.mapSize.y=r.y)),O.map===null||R===!0||C===!0){let q=this.type!==di?{minFilter:Yt,magFilter:Yt}:{};O.map!==null&&O.map.dispose(),O.map=new En(i.x,i.y,q),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let V=O.getViewportCount();for(let q=0;q<V;q++){let Q=O.getViewport(q);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),P.viewport(o),O.updateMatrices(F,q),n=O.getFrustum(),v(A,S,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===di&&b(O,S),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(_,M,T)};function b(E,A){let S=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,S,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,S,f,x,null)}function y(E,A,S,_){let M=null,T=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)M=T;else if(M=S.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let P=M.uuid,R=A.uuid,C=l[P];C===void 0&&(C={},l[P]=C);let B=C[R];B===void 0&&(B=M.clone(),C[R]=B,A.addEventListener("dispose",w)),M=B}if(M.visible=A.visible,M.wireframe=A.wireframe,_===di?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=s.properties.get(M);P.light=S}return M}function v(E,A,S,_,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===di)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let R=e.update(E),C=E.material;if(Array.isArray(C)){let B=R.groups;for(let N=0,F=B.length;N<F;N++){let O=B[N],k=C[O.materialIndex];if(k&&k.visible){let V=y(E,k,_,M);E.onBeforeShadow(s,E,A,S,R,V,O),s.renderBufferDirect(S,null,R,V,E,O),E.onAfterShadow(s,E,A,S,R,V,O)}}}else if(C.visible){let B=y(E,C,_,M);E.onBeforeShadow(s,E,A,S,R,B,null),s.renderBufferDirect(S,null,R,B,E,null),E.onAfterShadow(s,E,A,S,R,B,null)}}let P=E.children;for(let R=0,C=P.length;R<C;R++)v(P[R],A,S,_,M)}function w(E){E.target.removeEventListener("dispose",w);for(let S in l){let _=l[S],M=E.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var zy={[ol]:al,[cl]:ul,[ll]:dl,[Zs]:hl,[al]:ol,[ul]:cl,[dl]:ll,[hl]:Zs};function Fy(s,e){function t(){let G=!1,ve=new ct,J=null,ie=new ct(0,0,0,0);return{setMask:function(Ee){J!==Ee&&!G&&(s.colorMask(Ee,Ee,Ee,Ee),J=Ee)},setLocked:function(Ee){G=Ee},setClear:function(Ee,be,je,zt,nn){nn===!0&&(Ee*=zt,be*=zt,je*=zt),ve.set(Ee,be,je,zt),ie.equals(ve)===!1&&(s.clearColor(Ee,be,je,zt),ie.copy(ve))},reset:function(){G=!1,J=null,ie.set(-1,0,0,0)}}}function n(){let G=!1,ve=!1,J=null,ie=null,Ee=null;return{setReversed:function(be){if(ve!==be){let je=e.get("EXT_clip_control");ve?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let zt=Ee;Ee=null,this.setClear(zt)}ve=be},getReversed:function(){return ve},setTest:function(be){be?oe(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(be){J!==be&&!G&&(s.depthMask(be),J=be)},setFunc:function(be){if(ve&&(be=zy[be]),ie!==be){switch(be){case ol:s.depthFunc(s.NEVER);break;case al:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case ll:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ie=be}},setLocked:function(be){G=be},setClear:function(be){Ee!==be&&(ve&&(be=1-be),s.clearDepth(be),Ee=be)},reset:function(){G=!1,J=null,ie=null,Ee=null,ve=!1}}}function i(){let G=!1,ve=null,J=null,ie=null,Ee=null,be=null,je=null,zt=null,nn=null;return{setTest:function(_t){G||(_t?oe(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(_t){ve!==_t&&!G&&(s.stencilMask(_t),ve=_t)},setFunc:function(_t,Fn,si){(J!==_t||ie!==Fn||Ee!==si)&&(s.stencilFunc(_t,Fn,si),J=_t,ie=Fn,Ee=si)},setOp:function(_t,Fn,si){(be!==_t||je!==Fn||zt!==si)&&(s.stencilOp(_t,Fn,si),be=_t,je=Fn,zt=si)},setLocked:function(_t){G=_t},setClear:function(_t){nn!==_t&&(s.clearStencil(_t),nn=_t)},reset:function(){G=!1,ve=null,J=null,ie=null,Ee=null,be=null,je=null,zt=null,nn=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,b=null,y=null,v=null,w=null,E=null,A=new he(0,0,0),S=0,_=!1,M=null,T=null,P=null,R=null,C=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=F>=2);let k=null,V={},q=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),de=new ct().fromArray(q),$=new ct().fromArray(Q);function re(G,ve,J,ie){let Ee=new Uint8Array(4),be=s.createTexture();s.bindTexture(G,be),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let je=0;je<J;je++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ve,0,s.RGBA,1,1,ie,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ve+je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return be}let xe={};xe[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(s.DEPTH_TEST),o.setFunc(Zs),ce(!1),Ae(qu),oe(s.CULL_FACE),H(Fi);function oe(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function De(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function Ze(G,ve){return u[G]!==ve?(s.bindFramebuffer(G,ve),u[G]=ve,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ve),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ve),!0):!1}function ke(G,ve){let J=f,ie=!1;if(G){J=d.get(ve),J===void 0&&(J=[],d.set(ve,J));let Ee=G.textures;if(J.length!==Ee.length||J[0]!==s.COLOR_ATTACHMENT0){for(let be=0,je=Ee.length;be<je;be++)J[be]=s.COLOR_ATTACHMENT0+be;J.length=Ee.length,ie=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ie=!0);ie&&s.drawBuffers(J)}function qe(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let j={[cs]:s.FUNC_ADD,[jp]:s.FUNC_SUBTRACT,[em]:s.FUNC_REVERSE_SUBTRACT};j[tm]=s.MIN,j[nm]=s.MAX;let ae={[im]:s.ZERO,[sm]:s.ONE,[rm]:s.SRC_COLOR,[sl]:s.SRC_ALPHA,[um]:s.SRC_ALPHA_SATURATE,[lm]:s.DST_COLOR,[am]:s.DST_ALPHA,[om]:s.ONE_MINUS_SRC_COLOR,[rl]:s.ONE_MINUS_SRC_ALPHA,[hm]:s.ONE_MINUS_DST_COLOR,[cm]:s.ONE_MINUS_DST_ALPHA,[dm]:s.CONSTANT_COLOR,[fm]:s.ONE_MINUS_CONSTANT_COLOR,[pm]:s.CONSTANT_ALPHA,[mm]:s.ONE_MINUS_CONSTANT_ALPHA};function H(G,ve,J,ie,Ee,be,je,zt,nn,_t){if(G===Fi){x===!0&&(De(s.BLEND),x=!1);return}if(x===!1&&(oe(s.BLEND),x=!0),G!==Qp){if(G!==p||_t!==_){if((g!==cs||v!==cs)&&(s.blendEquation(s.FUNC_ADD),g=cs,v=cs),_t)switch(G){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ks:s.blendFunc(s.ONE,s.ONE);break;case Yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ku:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ks:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ku:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,y=null,w=null,E=null,A.set(0,0,0),S=0,p=G,_=_t}return}Ee=Ee||ve,be=be||J,je=je||ie,(ve!==g||Ee!==v)&&(s.blendEquationSeparate(j[ve],j[Ee]),g=ve,v=Ee),(J!==b||ie!==y||be!==w||je!==E)&&(s.blendFuncSeparate(ae[J],ae[ie],ae[be],ae[je]),b=J,y=ie,w=be,E=je),(zt.equals(A)===!1||nn!==S)&&(s.blendColor(zt.r,zt.g,zt.b,nn),A.copy(zt),S=nn),p=G,_=!1}function Be(G,ve){G.side===Ft?De(s.CULL_FACE):oe(s.CULL_FACE);let J=G.side===Gt;ve&&(J=!J),ce(J),G.blending===Ws&&G.transparent===!1?H(Fi):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ie=G.stencilWrite;a.setTest(ie),ie&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ve(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(G){M!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),M=G)}function Ae(G){G!==$p?(oe(s.CULL_FACE),G!==T&&(G===qu?s.cullFace(s.BACK):G===Jp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),T=G}function fe(G){G!==P&&(N&&s.lineWidth(G),P=G)}function Ve(G,ve,J){G?(oe(s.POLYGON_OFFSET_FILL),(R!==ve||C!==J)&&(s.polygonOffset(ve,J),R=ve,C=J)):De(s.POLYGON_OFFSET_FILL)}function Te(G){G?oe(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function z(G){G===void 0&&(G=s.TEXTURE0+B-1),k!==G&&(s.activeTexture(G),k=G)}function I(G,ve,J){J===void 0&&(k===null?J=s.TEXTURE0+B-1:J=k);let ie=V[J];ie===void 0&&(ie={type:void 0,texture:void 0},V[J]=ie),(ie.type!==G||ie.texture!==ve)&&(k!==J&&(s.activeTexture(J),k=J),s.bindTexture(G,ve||xe[G]),ie.type=G,ie.texture=ve)}function Y(){let G=V[k];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function te(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $e(G){de.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),de.copy(G))}function Pe(G){$.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),$.copy(G))}function ht(G,ve){let J=l.get(ve);J===void 0&&(J=new WeakMap,l.set(ve,J));let ie=J.get(G);ie===void 0&&(ie=s.getUniformBlockIndex(ve,G.name),J.set(G,ie))}function nt(G,ve){let ie=l.get(ve).get(G);c.get(ve)!==ie&&(s.uniformBlockBinding(ve,ie,G.__bindingPointIndex),c.set(ve,ie))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},k=null,V={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,b=null,y=null,v=null,w=null,E=null,A=new he(0,0,0),S=0,_=!1,M=null,T=null,P=null,R=null,C=null,de.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:De,bindFramebuffer:Ze,drawBuffers:ke,useProgram:qe,setBlending:H,setMaterial:Be,setFlipSided:ce,setCullFace:Ae,setLineWidth:fe,setPolygonOffset:Ve,setScissorTest:Te,activeTexture:z,bindTexture:I,unbindTexture:Y,compressedTexImage2D:te,compressedTexImage3D:se,texImage2D:Ce,texImage3D:We,updateUBOMapping:ht,uniformBlockBinding:nt,texStorage2D:ot,texStorage3D:le,texSubImage2D:ne,texSubImage3D:Le,compressedTexSubImage2D:ye,compressedTexSubImage3D:we,scissor:$e,viewport:Pe,reset:At}}function Xd(s,e,t,n){let i=Hy(n);switch(t){case _f:return s*e;case Mf:return s*e;case Ef:return s*e*2;case Ph:return s*e/i.components*i.byteLength;case Ih:return s*e/i.components*i.byteLength;case Sf:return s*e*2/i.components*i.byteLength;case Lh:return s*e*2/i.components*i.byteLength;case bf:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case Dh:return s*e*4/i.components*i.byteLength;case jo:case ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gl:case yl:return Math.max(s,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(s,8)*Math.max(e,8)/2;case vl:case _l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ia:case Ol:case Bl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tf:case zl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fl:case Hl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hy(s){switch(s){case gi:case xf:return{byteLength:1,components:1};case Xr:case yf:case $i:return{byteLength:2,components:1};case Rh:case Ch:return{byteLength:2,components:4};case xi:case Ah:case Xn:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ky(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,I){return f?new OffscreenCanvas(z,I):qr("canvas")}function x(z,I,Y){let te=1,se=Te(z);if((se.width>Y||se.height>Y)&&(te=Y/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ne=Math.floor(te*se.width),Le=Math.floor(te*se.height);u===void 0&&(u=m(ne,Le));let ye=I?m(ne,Le):u;return ye.width=ne,ye.height=Le,ye.getContext("2d").drawImage(z,0,0,ne,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ne+"x"+Le+")."),ye}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),z;return z}function p(z){return z.generateMipmaps}function g(z){s.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(z,I,Y,te,se=!1){if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ne=I;if(I===s.RED&&(Y===s.FLOAT&&(ne=s.R32F),Y===s.HALF_FLOAT&&(ne=s.R16F),Y===s.UNSIGNED_BYTE&&(ne=s.R8)),I===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.R8UI),Y===s.UNSIGNED_SHORT&&(ne=s.R16UI),Y===s.UNSIGNED_INT&&(ne=s.R32UI),Y===s.BYTE&&(ne=s.R8I),Y===s.SHORT&&(ne=s.R16I),Y===s.INT&&(ne=s.R32I)),I===s.RG&&(Y===s.FLOAT&&(ne=s.RG32F),Y===s.HALF_FLOAT&&(ne=s.RG16F),Y===s.UNSIGNED_BYTE&&(ne=s.RG8)),I===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RG16UI),Y===s.UNSIGNED_INT&&(ne=s.RG32UI),Y===s.BYTE&&(ne=s.RG8I),Y===s.SHORT&&(ne=s.RG16I),Y===s.INT&&(ne=s.RG32I)),I===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),Y===s.UNSIGNED_INT&&(ne=s.RGB32UI),Y===s.BYTE&&(ne=s.RGB8I),Y===s.SHORT&&(ne=s.RGB16I),Y===s.INT&&(ne=s.RGB32I)),I===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ne=s.RGBA32UI),Y===s.BYTE&&(ne=s.RGBA8I),Y===s.SHORT&&(ne=s.RGBA16I),Y===s.INT&&(ne=s.RGBA32I)),I===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),I===s.RGBA){let Le=se?ka:at.getTransfer(te);Y===s.FLOAT&&(ne=s.RGBA32F),Y===s.HALF_FLOAT&&(ne=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ne=Le===Tt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(z,I){let Y;return z?I===null||I===xi||I===Qs?Y=s.DEPTH24_STENCIL8:I===Xn?Y=s.DEPTH32F_STENCIL8:I===Xr&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===xi||I===Qs?Y=s.DEPTH_COMPONENT24:I===Xn?Y=s.DEPTH_COMPONENT32F:I===Xr&&(Y=s.DEPTH_COMPONENT16),Y}function w(z,I){return p(z)===!0||z.isFramebufferTexture&&z.minFilter!==Yt&&z.minFilter!==en?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function E(z){let I=z.target;I.removeEventListener("dispose",E),S(I),I.isVideoTexture&&h.delete(I)}function A(z){let I=z.target;I.removeEventListener("dispose",A),M(I)}function S(z){let I=n.get(z);if(I.__webglInit===void 0)return;let Y=z.source,te=d.get(Y);if(te){let se=te[I.__cacheKey];se.usedTimes--,se.usedTimes===0&&_(z),Object.keys(te).length===0&&d.delete(Y)}n.remove(z)}function _(z){let I=n.get(z);s.deleteTexture(I.__webglTexture);let Y=z.source,te=d.get(Y);delete te[I.__cacheKey],o.memory.textures--}function M(z){let I=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(I.__webglFramebuffer[te]))for(let se=0;se<I.__webglFramebuffer[te].length;se++)s.deleteFramebuffer(I.__webglFramebuffer[te][se]);else s.deleteFramebuffer(I.__webglFramebuffer[te]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[te])}else{if(Array.isArray(I.__webglFramebuffer))for(let te=0;te<I.__webglFramebuffer.length;te++)s.deleteFramebuffer(I.__webglFramebuffer[te]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let te=0;te<I.__webglColorRenderbuffer.length;te++)I.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[te]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Y=z.textures;for(let te=0,se=Y.length;te<se;te++){let ne=n.get(Y[te]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(Y[te])}n.remove(z)}let T=0;function P(){T=0}function R(){let z=T;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),T+=1,z}function C(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function B(z,I){let Y=n.get(z);if(z.isVideoTexture&&fe(z),z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){let te=z.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Y,z,I);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+I)}function N(z,I){let Y=n.get(z);if(z.version>0&&Y.__version!==z.version){$(Y,z,I);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+I)}function F(z,I){let Y=n.get(z);if(z.version>0&&Y.__version!==z.version){$(Y,z,I);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+I)}function O(z,I){let Y=n.get(z);if(z.version>0&&Y.__version!==z.version){re(Y,z,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+I)}let k={[Jt]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[Wr]:s.MIRRORED_REPEAT},V={[Yt]:s.NEAREST,[wh]:s.NEAREST_MIPMAP_NEAREST,[ks]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[zr]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},q={[Cm]:s.NEVER,[Um]:s.ALWAYS,[Pm]:s.LESS,[Af]:s.LEQUAL,[Im]:s.EQUAL,[Nm]:s.GEQUAL,[Lm]:s.GREATER,[Dm]:s.NOTEQUAL};function Q(z,I){if(I.type===Xn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===en||I.magFilter===zr||I.magFilter===ks||I.magFilter===Qn||I.minFilter===en||I.minFilter===zr||I.minFilter===ks||I.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,k[I.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,k[I.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,k[I.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,V[I.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,V[I.minFilter]),I.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,q[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Yt||I.minFilter!==ks&&I.minFilter!==Qn||I.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function de(z,I){let Y=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",E));let te=I.source,se=d.get(te);se===void 0&&(se={},d.set(te,se));let ne=C(I);if(ne!==z.__cacheKey){se[ne]===void 0&&(se[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[ne].usedTimes++;let Le=se[z.__cacheKey];Le!==void 0&&(se[z.__cacheKey].usedTimes--,Le.usedTimes===0&&_(I)),z.__cacheKey=ne,z.__webglTexture=se[ne].texture}return Y}function $(z,I,Y){let te=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(te=s.TEXTURE_3D);let se=de(z,I),ne=I.source;t.bindTexture(te,z.__webglTexture,s.TEXTURE0+Y);let Le=n.get(ne);if(ne.version!==Le.__version||se===!0){t.activeTexture(s.TEXTURE0+Y);let ye=at.getPrimaries(at.workingColorSpace),we=I.colorSpace===Cn?null:at.getPrimaries(I.colorSpace),ot=I.colorSpace===Cn||ye===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let le=x(I.image,!1,i.maxTextureSize);le=Ve(I,le);let Ce=r.convert(I.format,I.colorSpace),We=r.convert(I.type),$e=y(I.internalFormat,Ce,We,I.colorSpace,I.isVideoTexture);Q(te,I);let Pe,ht=I.mipmaps,nt=I.isVideoTexture!==!0,At=Le.__version===void 0||se===!0,G=ne.dataReady,ve=w(I,le);if(I.isDepthTexture)$e=v(I.format===js,I.type),At&&(nt?t.texStorage2D(s.TEXTURE_2D,1,$e,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,$e,le.width,le.height,0,Ce,We,null));else if(I.isDataTexture)if(ht.length>0){nt&&At&&t.texStorage2D(s.TEXTURE_2D,ve,$e,ht[0].width,ht[0].height);for(let J=0,ie=ht.length;J<ie;J++)Pe=ht[J],nt?G&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Ce,We,Pe.data):t.texImage2D(s.TEXTURE_2D,J,$e,Pe.width,Pe.height,0,Ce,We,Pe.data);I.generateMipmaps=!1}else nt?(At&&t.texStorage2D(s.TEXTURE_2D,ve,$e,le.width,le.height),G&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Ce,We,le.data)):t.texImage2D(s.TEXTURE_2D,0,$e,le.width,le.height,0,Ce,We,le.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){nt&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,$e,ht[0].width,ht[0].height,le.depth);for(let J=0,ie=ht.length;J<ie;J++)if(Pe=ht[J],I.format!==In)if(Ce!==null)if(nt){if(G)if(I.layerUpdates.size>0){let Ee=Xd(Pe.width,Pe.height,I.format,I.type);for(let be of I.layerUpdates){let je=Pe.data.subarray(be*Ee/Pe.data.BYTES_PER_ELEMENT,(be+1)*Ee/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,be,Pe.width,Pe.height,1,Ce,je)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,le.depth,Ce,Pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,$e,Pe.width,Pe.height,le.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?G&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,le.depth,Ce,We,Pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,$e,Pe.width,Pe.height,le.depth,0,Ce,We,Pe.data)}else{nt&&At&&t.texStorage2D(s.TEXTURE_2D,ve,$e,ht[0].width,ht[0].height);for(let J=0,ie=ht.length;J<ie;J++)Pe=ht[J],I.format!==In?Ce!==null?nt?G&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Ce,Pe.data):t.compressedTexImage2D(s.TEXTURE_2D,J,$e,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?G&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Ce,We,Pe.data):t.texImage2D(s.TEXTURE_2D,J,$e,Pe.width,Pe.height,0,Ce,We,Pe.data)}else if(I.isDataArrayTexture)if(nt){if(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,$e,le.width,le.height,le.depth),G)if(I.layerUpdates.size>0){let J=Xd(le.width,le.height,I.format,I.type);for(let ie of I.layerUpdates){let Ee=le.data.subarray(ie*J/le.data.BYTES_PER_ELEMENT,(ie+1)*J/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,le.width,le.height,1,Ce,We,Ee)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ce,We,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,$e,le.width,le.height,le.depth,0,Ce,We,le.data);else if(I.isData3DTexture)nt?(At&&t.texStorage3D(s.TEXTURE_3D,ve,$e,le.width,le.height,le.depth),G&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ce,We,le.data)):t.texImage3D(s.TEXTURE_3D,0,$e,le.width,le.height,le.depth,0,Ce,We,le.data);else if(I.isFramebufferTexture){if(At)if(nt)t.texStorage2D(s.TEXTURE_2D,ve,$e,le.width,le.height);else{let J=le.width,ie=le.height;for(let Ee=0;Ee<ve;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,$e,J,ie,0,Ce,We,null),J>>=1,ie>>=1}}else if(ht.length>0){if(nt&&At){let J=Te(ht[0]);t.texStorage2D(s.TEXTURE_2D,ve,$e,J.width,J.height)}for(let J=0,ie=ht.length;J<ie;J++)Pe=ht[J],nt?G&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Ce,We,Pe):t.texImage2D(s.TEXTURE_2D,J,$e,Ce,We,Pe);I.generateMipmaps=!1}else if(nt){if(At){let J=Te(le);t.texStorage2D(s.TEXTURE_2D,ve,$e,J.width,J.height)}G&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,We,le)}else t.texImage2D(s.TEXTURE_2D,0,$e,Ce,We,le);p(I)&&g(te),Le.__version=ne.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function re(z,I,Y){if(I.image.length!==6)return;let te=de(z,I),se=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+Y);let ne=n.get(se);if(se.version!==ne.__version||te===!0){t.activeTexture(s.TEXTURE0+Y);let Le=at.getPrimaries(at.workingColorSpace),ye=I.colorSpace===Cn?null:at.getPrimaries(I.colorSpace),we=I.colorSpace===Cn||Le===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ot=I.isCompressedTexture||I.image[0].isCompressedTexture,le=I.image[0]&&I.image[0].isDataTexture,Ce=[];for(let ie=0;ie<6;ie++)!ot&&!le?Ce[ie]=x(I.image[ie],!0,i.maxCubemapSize):Ce[ie]=le?I.image[ie].image:I.image[ie],Ce[ie]=Ve(I,Ce[ie]);let We=Ce[0],$e=r.convert(I.format,I.colorSpace),Pe=r.convert(I.type),ht=y(I.internalFormat,$e,Pe,I.colorSpace),nt=I.isVideoTexture!==!0,At=ne.__version===void 0||te===!0,G=se.dataReady,ve=w(I,We);Q(s.TEXTURE_CUBE_MAP,I);let J;if(ot){nt&&At&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ve,ht,We.width,We.height);for(let ie=0;ie<6;ie++){J=Ce[ie].mipmaps;for(let Ee=0;Ee<J.length;Ee++){let be=J[Ee];I.format!==In?$e!==null?nt?G&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,0,0,be.width,be.height,$e,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,ht,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,0,0,be.width,be.height,$e,Pe,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,ht,be.width,be.height,0,$e,Pe,be.data)}}}else{if(J=I.mipmaps,nt&&At){J.length>0&&ve++;let ie=Te(Ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ve,ht,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(le){nt?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ce[ie].width,Ce[ie].height,$e,Pe,Ce[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ht,Ce[ie].width,Ce[ie].height,0,$e,Pe,Ce[ie].data);for(let Ee=0;Ee<J.length;Ee++){let je=J[Ee].image[ie].image;nt?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,0,0,je.width,je.height,$e,Pe,je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,ht,je.width,je.height,0,$e,Pe,je.data)}}else{nt?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,$e,Pe,Ce[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ht,$e,Pe,Ce[ie]);for(let Ee=0;Ee<J.length;Ee++){let be=J[Ee];nt?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,0,0,$e,Pe,be.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,ht,$e,Pe,be.image[ie])}}}p(I)&&g(s.TEXTURE_CUBE_MAP),ne.__version=se.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function xe(z,I,Y,te,se,ne){let Le=r.convert(Y.format,Y.colorSpace),ye=r.convert(Y.type),we=y(Y.internalFormat,Le,ye,Y.colorSpace),ot=n.get(I),le=n.get(Y);if(le.__renderTarget=I,!ot.__hasExternalTextures){let Ce=Math.max(1,I.width>>ne),We=Math.max(1,I.height>>ne);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ne,we,Ce,We,I.depth,0,Le,ye,null):t.texImage2D(se,ne,we,Ce,We,0,Le,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),Ae(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,se,le.__webglTexture,0,ce(I)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,se,le.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(z,I,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,z),I.depthBuffer){let te=I.depthTexture,se=te&&te.isDepthTexture?te.type:null,ne=v(I.stencilBuffer,se),Le=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=ce(I);Ae(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,ne,I.width,I.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,ne,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ne,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,z)}else{let te=I.textures;for(let se=0;se<te.length;se++){let ne=te[se],Le=r.convert(ne.format,ne.colorSpace),ye=r.convert(ne.type),we=y(ne.internalFormat,Le,ye,ne.colorSpace),ot=ce(I);Y&&Ae(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,we,I.width,I.height):Ae(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,we,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,we,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(z,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(I.depthTexture);te.__renderTarget=I,(!te.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),B(I.depthTexture,0);let se=te.__webglTexture,ne=ce(I);if(I.depthTexture.format===Xs)Ae(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(I.depthTexture.format===js)Ae(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ze(z){let I=n.get(z),Y=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let te=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),te){let se=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),I.__depthDisposeCallback=se}I.__boundDepthTexture=te}if(z.depthTexture&&!I.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");De(I.__webglFramebuffer,z)}else if(Y){I.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[te]),I.__webglDepthbuffer[te]===void 0)I.__webglDepthbuffer[te]=s.createRenderbuffer(),oe(I.__webglDepthbuffer[te],z,!1);else{let se=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=I.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),oe(I.__webglDepthbuffer,z,!1);else{let te=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(z,I,Y){let te=n.get(z);I!==void 0&&xe(te.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Ze(z)}function qe(z){let I=z.texture,Y=n.get(z),te=n.get(I);z.addEventListener("dispose",A);let se=z.textures,ne=z.isWebGLCubeRenderTarget===!0,Le=se.length>1;if(Le||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=I.version,o.memory.textures++),ne){Y.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(I.mipmaps&&I.mipmaps.length>0){Y.__webglFramebuffer[ye]=[];for(let we=0;we<I.mipmaps.length;we++)Y.__webglFramebuffer[ye][we]=s.createFramebuffer()}else Y.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ye=0;ye<I.mipmaps.length;ye++)Y.__webglFramebuffer[ye]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Le)for(let ye=0,we=se.length;ye<we;ye++){let ot=n.get(se[ye]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&Ae(z)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ye=0;ye<se.length;ye++){let we=se[ye];Y.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ye]);let ot=r.convert(we.format,we.colorSpace),le=r.convert(we.type),Ce=y(we.internalFormat,ot,le,we.colorSpace,z.isXRRenderTarget===!0),We=ce(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,We,Ce,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(Y.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),Q(s.TEXTURE_CUBE_MAP,I);for(let ye=0;ye<6;ye++)if(I.mipmaps&&I.mipmaps.length>0)for(let we=0;we<I.mipmaps.length;we++)xe(Y.__webglFramebuffer[ye][we],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,we);else xe(Y.__webglFramebuffer[ye],z,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);p(I)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ye=0,we=se.length;ye<we;ye++){let ot=se[ye],le=n.get(ot);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),Q(s.TEXTURE_2D,ot),xe(Y.__webglFramebuffer,z,ot,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,0),p(ot)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ye=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,te.__webglTexture),Q(ye,I),I.mipmaps&&I.mipmaps.length>0)for(let we=0;we<I.mipmaps.length;we++)xe(Y.__webglFramebuffer[we],z,I,s.COLOR_ATTACHMENT0,ye,we);else xe(Y.__webglFramebuffer,z,I,s.COLOR_ATTACHMENT0,ye,0);p(I)&&g(ye),t.unbindTexture()}z.depthBuffer&&Ze(z)}function j(z){let I=z.textures;for(let Y=0,te=I.length;Y<te;Y++){let se=I[Y];if(p(se)){let ne=b(z),Le=n.get(se).__webglTexture;t.bindTexture(ne,Le),g(ne),t.unbindTexture()}}}let ae=[],H=[];function Be(z){if(z.samples>0){if(Ae(z)===!1){let I=z.textures,Y=z.width,te=z.height,se=s.COLOR_BUFFER_BIT,ne=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(z),ye=I.length>1;if(ye)for(let we=0;we<I.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let we=0;we<I.length;we++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[we]);let ot=n.get(I[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,Y,te,0,0,Y,te,se,s.NEAREST),c===!0&&(ae.length=0,H.length=0,ae.push(s.COLOR_ATTACHMENT0+we),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ae.push(ne),H.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let we=0;we<I.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Le.__webglColorRenderbuffer[we]);let ot=n.get(I[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,ot,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let I=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ce(z){return Math.min(i.maxSamples,z.samples)}function Ae(z){let I=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function fe(z){let I=o.render.frame;h.get(z)!==I&&(h.set(z,I),z.update())}function Ve(z,I){let Y=z.colorSpace,te=z.format,se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Y!==cn&&Y!==Cn&&(at.getTransfer(Y)===Tt?(te!==In||se!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),I}function Te(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=O,this.rebindTextures=ke,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ae}function Gy(s,e){function t(n,i=Cn){let r,o=at.getTransfer(i);if(n===gi)return s.UNSIGNED_BYTE;if(n===Rh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ch)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return s.BYTE;if(n===yf)return s.SHORT;if(n===Xr)return s.UNSIGNED_SHORT;if(n===Ah)return s.INT;if(n===xi)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===$i)return s.HALF_FLOAT;if(n===_f)return s.ALPHA;if(n===bf)return s.RGB;if(n===In)return s.RGBA;if(n===Mf)return s.LUMINANCE;if(n===Ef)return s.LUMINANCE_ALPHA;if(n===Xs)return s.DEPTH_COMPONENT;if(n===js)return s.DEPTH_STENCIL;if(n===Ph)return s.RED;if(n===Ih)return s.RED_INTEGER;if(n===Sf)return s.RG;if(n===Lh)return s.RG_INTEGER;if(n===Dh)return s.RGBA_INTEGER;if(n===jo||n===ea||n===ta||n===na)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===_l||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===_l)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ml||n===El||n===Sl||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===Ol||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tf||n===zl||n===Fl||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var th=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},st=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vy={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Qt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Gi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new nh,p=t.getContextAttributes(),g=null,b=null,y=[],v=[],w=new ee,E=null,A=new qt;A.viewport=new ct;let S=new qt;S.viewport=new ct;let _=[A,S],M=new th,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=y[$];return re===void 0&&(re=new kr,y[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=y[$];return re===void 0&&(re=new kr,y[$]=re),re.getGripSpace()},this.getHand=function($){let re=y[$];return re===void 0&&(re=new kr,y[$]=re),re.getHandSpace()};function R($){let re=v.indexOf($.inputSource);if(re===-1)return;let xe=y[re];xe!==void 0&&(xe.update($.inputSource,$.frame,l||o),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function C(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",B);for(let $=0;$<y.length;$++){let re=v[$];re!==null&&(v[$]=null,y[$].disconnect(re))}T=null,P=null,x.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,b=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",C),i.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0){let re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new En(f.framebufferWidth,f.framebufferHeight,{format:In,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,xe=null,oe=null;p.depth&&(oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?js:Xs,xe=p.stencil?Qs:xi);let De={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new En(d.textureWidth,d.textureHeight,{format:In,type:gi,depthTexture:new or(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),de.setContext(i),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B($){for(let re=0;re<$.removed.length;re++){let xe=$.removed[re],oe=v.indexOf(xe);oe>=0&&(v[oe]=null,y[oe].disconnect(xe))}for(let re=0;re<$.added.length;re++){let xe=$.added[re],oe=v.indexOf(xe);if(oe===-1){for(let Ze=0;Ze<y.length;Ze++)if(Ze>=v.length){v.push(xe),oe=Ze;break}else if(v[Ze]===null){v[Ze]=xe,oe=Ze;break}if(oe===-1)break}let De=y[oe];De&&De.connect(xe)}}let N=new D,F=new D;function O($,re,xe){N.setFromMatrixPosition(re.matrixWorld),F.setFromMatrixPosition(xe.matrixWorld);let oe=N.distanceTo(F),De=re.projectionMatrix.elements,Ze=xe.projectionMatrix.elements,ke=De[14]/(De[10]-1),qe=De[14]/(De[10]+1),j=(De[9]+1)/De[5],ae=(De[9]-1)/De[5],H=(De[8]-1)/De[0],Be=(Ze[8]+1)/Ze[0],ce=ke*H,Ae=ke*Be,fe=oe/(-H+Be),Ve=fe*-H;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ve),$.translateZ(fe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),De[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Te=ke+fe,z=qe+fe,I=ce-Ve,Y=Ae+(oe-Ve),te=j*qe/z*Te,se=ae*qe/z*Te;$.projectionMatrix.makePerspective(I,Y,te,se,Te,z),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function k($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let re=$.near,xe=$.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),M.near=S.near=A.near=re,M.far=S.far=A.far=xe,(T!==M.near||P!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,P=M.far),A.layers.mask=$.layers.mask|2,S.layers.mask=$.layers.mask|4,M.layers.mask=A.layers.mask|S.layers.mask;let oe=$.parent,De=M.cameras;k(M,oe);for(let Ze=0;Ze<De.length;Ze++)k(De[Ze],oe);De.length===2?O(M,A,S):M.projectionMatrix.copy(A.projectionMatrix),V($,M,oe)};function V($,re,xe){xe===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=nr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let q=null;function Q($,re){if(h=re.getViewerPose(l||o),m=re,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let oe=!1;xe.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let Ze=0;Ze<xe.length;Ze++){let ke=xe[Ze],qe=null;if(f!==null)qe=f.getViewport(ke);else{let ae=u.getViewSubImage(d,ke);qe=ae.viewport,Ze===0&&(e.setRenderTargetTextures(b,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(b))}let j=_[Ze];j===void 0&&(j=new qt,j.layers.enable(Ze),j.viewport=new ct,_[Ze]=j),j.matrix.fromArray(ke.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ke.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(qe.x,qe.y,qe.width,qe.height),Ze===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push(j)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")){let Ze=u.getDepthInformation(xe[0]);Ze&&Ze.isValid&&Ze.texture&&x.init(e,Ze,i.renderState)}}for(let xe=0;xe<y.length;xe++){let oe=v[xe],De=y[xe];oe!==null&&De!==void 0&&De.update(oe,re,l||o)}q&&q($,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}let de=new If;de.setAnimationLoop(Q),this.setAnimationLoop=function($){q=$},this.dispose=function(){}}},os=new mn,qy=new He;function Yy(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Pf(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,b,y,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,b,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Gt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Gt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=e.get(g),y=b.envMap,v=b.envMapRotation;y&&(p.envMap.value=y,os.copy(v),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),p.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(os)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,b,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ky(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let v=y.program;n.uniformBlockBinding(b,v)}function l(b,y){let v=i[b.id];v===void 0&&(m(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",p));let w=y.program;n.updateUBOMapping(b,w);let E=e.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let y=u();b.__bindingPointIndex=y;let v=s.createBuffer(),w=b.__size,E=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=i[b.id],v=b.uniforms,w=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,M=S.length;_<M;_++){let T=S[_];if(f(T,E,_,w)===!0){let P=T.__offset,R=Array.isArray(T.value)?T.value:[T.value],C=0;for(let B=0;B<R.length;B++){let N=R[B],F=x(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,P+C,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,C),C+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,y,v,w){let E=b.value,A=y+"_"+v;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let S=w[A];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return w[A]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function m(b){let y=b.uniforms,v=0,w=16;for(let A=0,S=y.length;A<S;A++){let _=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,T=_.length;M<T;M++){let P=_[M],R=Array.isArray(P.value)?P.value:[P.value];for(let C=0,B=R.length;C<B;C++){let N=R[C],F=x(N),O=v%w,k=O%F.boundary,V=O+k;v+=k,V!==0&&w-V<F.storage&&(v+=w-V),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=F.storage}}}let E=v%w;return E>0&&(v+=w-E),b.__size=v,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}var fa=class{constructor(e={}){let{canvas:t=Qm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Hi,this.toneMappingExposure=1;let v=this,w=!1,E=0,A=0,S=null,_=-1,M=null,T=new ct,P=new ct,R=null,C=new he(0),B=0,N=t.width,F=t.height,O=1,k=null,V=null,q=new ct(0,0,N,F),Q=new ct(0,0,N,F),de=!1,$=new Yr,re=!1,xe=!1,oe=new He,De=new He,Ze=new D,ke=new ct,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ae(){return S===null?O:1}let H=n;function Be(L,W){return t.getContext(L,W)}try{let L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mh}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",be,!1),H===null){let W="webgl2";if(H=Be(W,L),H===null)throw Be(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ce,Ae,fe,Ve,Te,z,I,Y,te,se,ne,Le,ye,we,ot,le,Ce,We,$e,Pe,ht,nt,At,G;function ve(){ce=new hx(H),ce.init(),nt=new Gy(H,ce),Ae=new sx(H,ce,e,nt),fe=new Fy(H,ce),Ae.reverseDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),Ve=new fx(H),Te=new wy,z=new ky(H,ce,fe,Te,Ae,nt,Ve),I=new ox(v),Y=new lx(v),te=new _0(H),At=new nx(H,te),se=new ux(H,te,Ve,At),ne=new mx(H,se,te,Ve),$e=new px(H,Ae,z),le=new rx(Te),Le=new Ty(v,I,Y,ce,Ae,At,le),ye=new Yy(v,Te),we=new Ry,ot=new Ny(ce),We=new tx(v,I,Y,fe,ne,f,c),Ce=new By(v,ne,Ae),G=new Ky(H,Ve,Ae,fe),Pe=new ix(H,ce,Ve),ht=new dx(H,ce,Ve),Ve.programs=Le.programs,v.capabilities=Ae,v.extensions=ce,v.properties=Te,v.renderLists=we,v.shadowMap=Ce,v.state=fe,v.info=Ve}ve();let J=new ih(v,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(N,F,!1))},this.getSize=function(L){return L.set(N,F)},this.setSize=function(L,W,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,F=W,t.width=Math.floor(L*O),t.height=Math.floor(W*O),K===!0&&(t.style.width=L+"px",t.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(N*O,F*O).floor()},this.setDrawingBufferSize=function(L,W,K){N=L,F=W,O=K,t.width=Math.floor(L*K),t.height=Math.floor(W*K),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(T)},this.getViewport=function(L){return L.copy(q)},this.setViewport=function(L,W,K,Z){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,W,K,Z),fe.viewport(T.copy(q).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(Q)},this.setScissor=function(L,W,K,Z){L.isVector4?Q.set(L.x,L.y,L.z,L.w):Q.set(L,W,K,Z),fe.scissor(P.copy(Q).multiplyScalar(O).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(L){fe.setScissorTest(de=L)},this.setOpaqueSort=function(L){k=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(L=!0,W=!0,K=!0){let Z=0;if(L){let X=!1;if(S!==null){let ue=S.texture.format;X=ue===Dh||ue===Lh||ue===Ih}if(X){let ue=S.texture.type,Me=ue===gi||ue===xi||ue===Xr||ue===Qs||ue===Rh||ue===Ch,Ne=We.getClearColor(),Ue=We.getClearAlpha(),Je=Ne.r,et=Ne.g,Oe=Ne.b;Me?(m[0]=Je,m[1]=et,m[2]=Oe,m[3]=Ue,H.clearBufferuiv(H.COLOR,0,m)):(x[0]=Je,x[1]=et,x[2]=Oe,x[3]=Ue,H.clearBufferiv(H.COLOR,0,x))}else Z|=H.COLOR_BUFFER_BIT}W&&(Z|=H.DEPTH_BUFFER_BIT),K&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),we.dispose(),ot.dispose(),Te.dispose(),I.dispose(),Y.dispose(),ne.dispose(),At.dispose(),G.dispose(),Le.dispose(),J.dispose(),J.removeEventListener("sessionstart",zu),J.removeEventListener("sessionend",Fu),es.stop()};function ie(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=Ve.autoReset,W=Ce.enabled,K=Ce.autoUpdate,Z=Ce.needsUpdate,X=Ce.type;ve(),Ve.autoReset=L,Ce.enabled=W,Ce.autoUpdate=K,Ce.needsUpdate=Z,Ce.type=X}function be(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function je(L){let W=L.target;W.removeEventListener("dispose",je),zt(W)}function zt(L){nn(L),Te.remove(L)}function nn(L){let W=Te.get(L).programs;W!==void 0&&(W.forEach(function(K){Le.releaseProgram(K)}),L.isShaderMaterial&&Le.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,K,Z,X,ue){W===null&&(W=qe);let Me=X.isMesh&&X.matrixWorld.determinant()<0,Ne=qp(L,W,K,Z,X);fe.setMaterial(Z,Me);let Ue=K.index,Je=1;if(Z.wireframe===!0){if(Ue=se.getWireframeAttribute(K),Ue===void 0)return;Je=2}let et=K.drawRange,Oe=K.attributes.position,gt=et.start*Je,Rt=(et.start+et.count)*Je;ue!==null&&(gt=Math.max(gt,ue.start*Je),Rt=Math.min(Rt,(ue.start+ue.count)*Je)),Ue!==null?(gt=Math.max(gt,0),Rt=Math.min(Rt,Ue.count)):Oe!=null&&(gt=Math.max(gt,0),Rt=Math.min(Rt,Oe.count));let It=Rt-gt;if(It<0||It===1/0)return;At.setup(X,Z,Ne,K,Ue);let yn,yt=Pe;if(Ue!==null&&(yn=te.get(Ue),yt=ht,yt.setIndex(yn)),X.isMesh)Z.wireframe===!0?(fe.setLineWidth(Z.wireframeLinewidth*ae()),yt.setMode(H.LINES)):yt.setMode(H.TRIANGLES);else if(X.isLine){let ze=Z.linewidth;ze===void 0&&(ze=1),fe.setLineWidth(ze*ae()),X.isLineSegments?yt.setMode(H.LINES):X.isLineLoop?yt.setMode(H.LINE_LOOP):yt.setMode(H.LINE_STRIP)}else X.isPoints?yt.setMode(H.POINTS):X.isSprite&&yt.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)yt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,ri=X._multiDrawCounts,vt=X._multiDrawCount,Hn=Ue?te.get(Ue).bytesPerElement:1,Ts=Te.get(Z).currentProgram.getUniforms();for(let _n=0;_n<vt;_n++)Ts.setValue(H,"_gl_DrawID",_n),yt.render(ze[_n]/Hn,ri[_n])}else if(X.isInstancedMesh)yt.renderInstances(gt,It,X.count);else if(K.isInstancedBufferGeometry){let ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ri=Math.min(K.instanceCount,ze);yt.renderInstances(gt,It,ri)}else yt.render(gt,It)};function _t(L,W,K){L.transparent===!0&&L.side===Ft&&L.forceSinglePass===!1?(L.side=Gt,L.needsUpdate=!0,Mo(L,W,K),L.side=jn,L.needsUpdate=!0,Mo(L,W,K),L.side=Ft):Mo(L,W,K)}this.compile=function(L,W,K=null){K===null&&(K=L),g=ot.get(K),g.init(W),y.push(g),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),L!==K&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let Z=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let Ne=ue[Me];_t(Ne,K,X),Z.add(Ne)}else _t(ue,K,X),Z.add(ue)}),y.pop(),g=null,Z},this.compileAsync=function(L,W,K=null){let Z=this.compile(L,W,K);return new Promise(X=>{function ue(){if(Z.forEach(function(Me){Te.get(Me).currentProgram.isReady()&&Z.delete(Me)}),Z.size===0){X(L);return}setTimeout(ue,10)}ce.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Fn=null;function si(L){Fn&&Fn(L)}function zu(){es.stop()}function Fu(){es.start()}let es=new If;es.setAnimationLoop(si),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(L){Fn=L,J.setAnimationLoop(L),L===null?es.stop():es.start()},J.addEventListener("sessionstart",zu),J.addEventListener("sessionend",Fu),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(W),W=J.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,W,S),g=ot.get(L,y.length),g.init(W),y.push(g),De.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$.setFromProjectionMatrix(De),xe=this.localClippingEnabled,re=le.init(this.clippingPlanes,xe),p=we.get(L,b.length),p.init(),b.push(p),J.enabled===!0&&J.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&Mc(ue,W,-1/0,v.sortObjects)}Mc(L,W,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(k,V),j=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,j&&We.addToRenderList(p,L),this.info.render.frame++,re===!0&&le.beginShadows();let K=g.state.shadowsArray;Ce.render(K,L,W),re===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=p.opaque,X=p.transmissive;if(g.setupLights(),W.isArrayCamera){let ue=W.cameras;if(X.length>0)for(let Me=0,Ne=ue.length;Me<Ne;Me++){let Ue=ue[Me];ku(Z,X,L,Ue)}j&&We.render(L);for(let Me=0,Ne=ue.length;Me<Ne;Me++){let Ue=ue[Me];Hu(p,L,Ue,Ue.viewport)}}else X.length>0&&ku(Z,X,L,W),j&&We.render(L),Hu(p,L,W);S!==null&&(z.updateMultisampleRenderTarget(S),z.updateRenderTargetMipmap(S)),L.isScene===!0&&L.onAfterRender(v,L,W),At.resetDefaultState(),_=-1,M=null,y.pop(),y.length>0?(g=y[y.length-1],re===!0&&le.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Mc(L,W,K,Z){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||$.intersectsSprite(L)){Z&&ke.setFromMatrixPosition(L.matrixWorld).applyMatrix4(De);let Me=ne.update(L),Ne=L.material;Ne.visible&&p.push(L,Me,Ne,K,ke.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||$.intersectsObject(L))){let Me=ne.update(L),Ne=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ke.copy(L.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ke.copy(Me.boundingSphere.center)),ke.applyMatrix4(L.matrixWorld).applyMatrix4(De)),Array.isArray(Ne)){let Ue=Me.groups;for(let Je=0,et=Ue.length;Je<et;Je++){let Oe=Ue[Je],gt=Ne[Oe.materialIndex];gt&&gt.visible&&p.push(L,Me,gt,K,ke.z,Oe)}}else Ne.visible&&p.push(L,Me,Ne,K,ke.z,null)}}let ue=L.children;for(let Me=0,Ne=ue.length;Me<Ne;Me++)Mc(ue[Me],W,K,Z)}function Hu(L,W,K,Z){let X=L.opaque,ue=L.transmissive,Me=L.transparent;g.setupLightsView(K),re===!0&&le.setGlobalState(v.clippingPlanes,K),Z&&fe.viewport(T.copy(Z)),X.length>0&&bo(X,W,K),ue.length>0&&bo(ue,W,K),Me.length>0&&bo(Me,W,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function ku(L,W,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new En(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?$i:gi,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ue=g.state.transmissionRenderTarget[Z.id],Me=Z.viewport||T;ue.setSize(Me.z,Me.w);let Ne=v.getRenderTarget();v.setRenderTarget(ue),v.getClearColor(C),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),j&&We.render(K);let Ue=v.toneMapping;v.toneMapping=Hi;let Je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),re===!0&&le.setGlobalState(v.clippingPlanes,Z),bo(L,K,Z),z.updateMultisampleRenderTarget(ue),z.updateRenderTargetMipmap(ue),ce.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Oe=0,gt=W.length;Oe<gt;Oe++){let Rt=W[Oe],It=Rt.object,yn=Rt.geometry,yt=Rt.material,ze=Rt.group;if(yt.side===Ft&&It.layers.test(Z.layers)){let ri=yt.side;yt.side=Gt,yt.needsUpdate=!0,Gu(It,K,Z,yn,yt,ze),yt.side=ri,yt.needsUpdate=!0,et=!0}}et===!0&&(z.updateMultisampleRenderTarget(ue),z.updateRenderTargetMipmap(ue))}v.setRenderTarget(Ne),v.setClearColor(C,B),Je!==void 0&&(Z.viewport=Je),v.toneMapping=Ue}function bo(L,W,K){let Z=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ue=L.length;X<ue;X++){let Me=L[X],Ne=Me.object,Ue=Me.geometry,Je=Z===null?Me.material:Z,et=Me.group;Ne.layers.test(K.layers)&&Gu(Ne,W,K,Ue,Je,et)}}function Gu(L,W,K,Z,X,ue){L.onBeforeRender(v,W,K,Z,X,ue),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(v,W,K,Z,L,ue),X.transparent===!0&&X.side===Ft&&X.forceSinglePass===!1?(X.side=Gt,X.needsUpdate=!0,v.renderBufferDirect(K,W,Z,X,L,ue),X.side=jn,X.needsUpdate=!0,v.renderBufferDirect(K,W,Z,X,L,ue),X.side=Ft):v.renderBufferDirect(K,W,Z,X,L,ue),L.onAfterRender(v,W,K,Z,X,ue)}function Mo(L,W,K){W.isScene!==!0&&(W=qe);let Z=Te.get(L),X=g.state.lights,ue=g.state.shadowsArray,Me=X.state.version,Ne=Le.getParameters(L,X.state,ue,W,K),Ue=Le.getProgramCacheKey(Ne),Je=Z.programs;Z.environment=L.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(L.isMeshStandardMaterial?Y:I).get(L.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Je===void 0&&(L.addEventListener("dispose",je),Je=new Map,Z.programs=Je);let et=Je.get(Ue);if(et!==void 0){if(Z.currentProgram===et&&Z.lightsStateVersion===Me)return Wu(L,Ne),et}else Ne.uniforms=Le.getUniforms(L),L.onBeforeCompile(Ne,v),et=Le.acquireProgram(Ne,Ue),Je.set(Ue,et),Z.uniforms=Ne.uniforms;let Oe=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Oe.clippingPlanes=le.uniform),Wu(L,Ne),Z.needsLights=Kp(L),Z.lightsStateVersion=Me,Z.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.lightProbe.value=X.state.probe,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.directionalShadowMap.value=X.state.directionalShadowMap,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotShadowMap.value=X.state.spotShadowMap,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMap.value=X.state.pointShadowMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=et,Z.uniformsList=null,et}function Vu(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Ys.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Wu(L,W){let K=Te.get(L);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function qp(L,W,K,Z,X){W.isScene!==!0&&(W=qe),z.resetTextureUnits();let ue=W.fog,Me=Z.isMeshStandardMaterial?W.environment:null,Ne=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:cn,Ue=(Z.isMeshStandardMaterial?Y:I).get(Z.envMap||Me),Je=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!K.morphAttributes.position,gt=!!K.morphAttributes.normal,Rt=!!K.morphAttributes.color,It=Hi;Z.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(It=v.toneMapping);let yn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,yt=yn!==void 0?yn.length:0,ze=Te.get(Z),ri=g.state.lights;if(re===!0&&(xe===!0||L!==M)){let An=L===M&&Z.id===_;le.setState(Z,L,An)}let vt=!1;Z.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==ri.state.version||ze.outputColorSpace!==Ne||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Ue||Z.fog===!0&&ze.fog!==ue||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==Je||ze.vertexTangents!==et||ze.morphTargets!==Oe||ze.morphNormals!==gt||ze.morphColors!==Rt||ze.toneMapping!==It||ze.morphTargetsCount!==yt)&&(vt=!0):(vt=!0,ze.__version=Z.version);let Hn=ze.currentProgram;vt===!0&&(Hn=Mo(Z,W,X));let Ts=!1,_n=!1,wr=!1,Lt=Hn.getUniforms(),$n=ze.uniforms;if(fe.useProgram(Hn.program)&&(Ts=!0,_n=!0,wr=!0),Z.id!==_&&(_=Z.id,_n=!0),Ts||M!==L){fe.buffers.depth.getReversed()?(oe.copy(L.projectionMatrix),e0(oe),t0(oe),Lt.setValue(H,"projectionMatrix",oe)):Lt.setValue(H,"projectionMatrix",L.projectionMatrix),Lt.setValue(H,"viewMatrix",L.matrixWorldInverse);let Pi=Lt.map.cameraPosition;Pi!==void 0&&Pi.setValue(H,Ze.setFromMatrixPosition(L.matrixWorld)),Ae.logarithmicDepthBuffer&&Lt.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Lt.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,_n=!0,wr=!0)}if(X.isSkinnedMesh){Lt.setOptional(H,X,"bindMatrix"),Lt.setOptional(H,X,"bindMatrixInverse");let An=X.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Lt.setValue(H,"boneTexture",An.boneTexture,z))}X.isBatchedMesh&&(Lt.setOptional(H,X,"batchingTexture"),Lt.setValue(H,"batchingTexture",X._matricesTexture,z),Lt.setOptional(H,X,"batchingIdTexture"),Lt.setValue(H,"batchingIdTexture",X._indirectTexture,z),Lt.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&Lt.setValue(H,"batchingColorTexture",X._colorsTexture,z));let Ar=K.morphAttributes;if((Ar.position!==void 0||Ar.normal!==void 0||Ar.color!==void 0)&&$e.update(X,K,Hn),(_n||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,Lt.setValue(H,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&($n.envMap.value=Ue,$n.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&W.environment!==null&&($n.envMapIntensity.value=W.environmentIntensity),_n&&(Lt.setValue(H,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&Yp($n,wr),ue&&Z.fog===!0&&ye.refreshFogUniforms($n,ue),ye.refreshMaterialUniforms($n,Z,O,F,g.state.transmissionRenderTarget[L.id]),Ys.upload(H,Vu(ze),$n,z)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ys.upload(H,Vu(ze),$n,z),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Lt.setValue(H,"center",X.center),Lt.setValue(H,"modelViewMatrix",X.modelViewMatrix),Lt.setValue(H,"normalMatrix",X.normalMatrix),Lt.setValue(H,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let An=Z.uniformsGroups;for(let Pi=0,Ii=An.length;Pi<Ii;Pi++){let Xu=An[Pi];G.update(Xu,Hn),G.bind(Xu,Hn)}}return Hn}function Yp(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Kp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(L,W,K){Te.get(L.texture).__webglTexture=W,Te.get(L.depthTexture).__webglTexture=K;let Z=Te.get(L);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){let K=Te.get(L);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,K=0){S=L,E=W,A=K;let Z=!0,X=null,ue=!1,Me=!1;if(L){let Ue=Te.get(L);if(Ue.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(H.FRAMEBUFFER,null),Z=!1;else if(Ue.__webglFramebuffer===void 0)z.setupRenderTarget(L);else if(Ue.__hasExternalTextures)z.rebindTextures(L,Te.get(L.texture).__webglTexture,Te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Oe=L.depthTexture;if(Ue.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(L.width!==Oe.image.width||L.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(L)}}let Je=L.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Me=!0);let et=Te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(et[W])?X=et[W][K]:X=et[W],ue=!0):L.samples>0&&z.useMultisampledRTT(L)===!1?X=Te.get(L).__webglMultisampledFramebuffer:Array.isArray(et)?X=et[K]:X=et,T.copy(L.viewport),P.copy(L.scissor),R=L.scissorTest}else T.copy(q).multiplyScalar(O).floor(),P.copy(Q).multiplyScalar(O).floor(),R=de;if(fe.bindFramebuffer(H.FRAMEBUFFER,X)&&Z&&fe.drawBuffers(L,X),fe.viewport(T),fe.scissor(P),fe.setScissorTest(R),ue){let Ue=Te.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,K)}else if(Me){let Ue=Te.get(L.texture),Je=W||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.__webglTexture,K||0,Je)}_=-1},this.readRenderTargetPixels=function(L,W,K,Z,X,ue,Me){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Me!==void 0&&(Ne=Ne[Me]),Ne){fe.bindFramebuffer(H.FRAMEBUFFER,Ne);try{let Ue=L.texture,Je=Ue.format,et=Ue.type;if(!Ae.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-Z&&K>=0&&K<=L.height-X&&H.readPixels(W,K,Z,X,nt.convert(Je),nt.convert(et),ue)}finally{let Ue=S!==null?Te.get(S).__webglFramebuffer:null;fe.bindFramebuffer(H.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(L,W,K,Z,X,ue,Me){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Me!==void 0&&(Ne=Ne[Me]),Ne){let Ue=L.texture,Je=Ue.format,et=Ue.type;if(!Ae.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-Z&&K>=0&&K<=L.height-X){fe.bindFramebuffer(H.FRAMEBUFFER,Ne);let Oe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Oe),H.bufferData(H.PIXEL_PACK_BUFFER,ue.byteLength,H.STREAM_READ),H.readPixels(W,K,Z,X,nt.convert(Je),nt.convert(et),0);let gt=S!==null?Te.get(S).__webglFramebuffer:null;fe.bindFramebuffer(H.FRAMEBUFFER,gt);let Rt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await jm(H,Rt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Oe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ue),H.deleteBuffer(Oe),H.deleteSync(Rt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,K=0){L.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);let Z=Math.pow(2,-K),X=Math.floor(L.image.width*Z),ue=Math.floor(L.image.height*Z),Me=W!==null?W.x:0,Ne=W!==null?W.y:0;z.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Me,Ne,X,ue),fe.unbindTexture()},this.copyTextureToTexture=function(L,W,K=null,Z=null,X=0){L.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1],W=arguments[2],X=arguments[3]||0,K=null);let ue,Me,Ne,Ue,Je,et,Oe,gt,Rt,It=L.isCompressedTexture?L.mipmaps[X]:L.image;K!==null?(ue=K.max.x-K.min.x,Me=K.max.y-K.min.y,Ne=K.isBox3?K.max.z-K.min.z:1,Ue=K.min.x,Je=K.min.y,et=K.isBox3?K.min.z:0):(ue=It.width,Me=It.height,Ne=It.depth||1,Ue=0,Je=0,et=0),Z!==null?(Oe=Z.x,gt=Z.y,Rt=Z.z):(Oe=0,gt=0,Rt=0);let yn=nt.convert(W.format),yt=nt.convert(W.type),ze;W.isData3DTexture?(z.setTexture3D(W,0),ze=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(z.setTexture2DArray(W,0),ze=H.TEXTURE_2D_ARRAY):(z.setTexture2D(W,0),ze=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);let ri=H.getParameter(H.UNPACK_ROW_LENGTH),vt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Hn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ts=H.getParameter(H.UNPACK_SKIP_ROWS),_n=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,It.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ue),H.pixelStorei(H.UNPACK_SKIP_ROWS,Je),H.pixelStorei(H.UNPACK_SKIP_IMAGES,et);let wr=L.isDataArrayTexture||L.isData3DTexture,Lt=W.isDataArrayTexture||W.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let $n=Te.get(L),Ar=Te.get(W),An=Te.get($n.__renderTarget),Pi=Te.get(Ar.__renderTarget);fe.bindFramebuffer(H.READ_FRAMEBUFFER,An.__webglFramebuffer),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Ii=0;Ii<Ne;Ii++)wr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.get(L).__webglTexture,X,et+Ii),L.isDepthTexture?(Lt&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.get(W).__webglTexture,X,Rt+Ii),H.blitFramebuffer(Ue,Je,ue,Me,Oe,gt,ue,Me,H.DEPTH_BUFFER_BIT,H.NEAREST)):Lt?H.copyTexSubImage3D(ze,X,Oe,gt,Rt+Ii,Ue,Je,ue,Me):H.copyTexSubImage2D(ze,X,Oe,gt,Rt+Ii,Ue,Je,ue,Me);fe.bindFramebuffer(H.READ_FRAMEBUFFER,null),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Lt?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(ze,X,Oe,gt,Rt,ue,Me,Ne,yn,yt,It.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(ze,X,Oe,gt,Rt,ue,Me,Ne,yn,It.data):H.texSubImage3D(ze,X,Oe,gt,Rt,ue,Me,Ne,yn,yt,It):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,X,Oe,gt,ue,Me,yn,yt,It.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,X,Oe,gt,It.width,It.height,yn,It.data):H.texSubImage2D(H.TEXTURE_2D,X,Oe,gt,ue,Me,yn,yt,It);H.pixelStorei(H.UNPACK_ROW_LENGTH,ri),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Hn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ts),H.pixelStorei(H.UNPACK_SKIP_IMAGES,_n),X===0&&W.generateMipmaps&&H.generateMipmap(ze),fe.unbindTexture()},this.copyTextureToTexture3D=function(L,W,K=null,Z=null,X=0){return L.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,L=arguments[2],W=arguments[3],X=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,K,Z,X)},this.initRenderTarget=function(L){Te.get(L).__webglFramebuffer===void 0&&z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?z.setTextureCube(L,0):L.isData3DTexture?z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?z.setTexture2DArray(L,0):z.setTexture2D(L,0),fe.unbindTexture()},this.resetState=function(){E=0,A=0,S=null,fe.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},pa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new D,$r=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var qd=new D,Yd=new ct,Kd=new ct,Zy=new D,Zd=new He,Vo=new D,$c=new pn,$d=new He,Jc=new ir,ma=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(i),e.ray.intersectsSphere($c)!==!1&&($d.copy(i).invert(),Jc.copy(e.ray).applyMatrix4($d),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Yd.fromBufferAttribute(i.attributes.skinIndex,e),Kd.fromBufferAttribute(i.attributes.skinWeight,e),qd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Kd.getComponent(r);if(o!==0){let a=Yd.getComponent(r);Zd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Zy.copy(qd).applyMatrix4(Zd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ga=class extends Qt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Yt,h=Yt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new He,$y=new He,xa=class s{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$y;Jd.multiplyMatrices(a,t[r]),Jd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ga(t,e,e,In,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Dn=class extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new He,Qd=new He,Wo=[],jd=new on,Jy=new He,Lr=new Se,Dr=new pn,ar=class extends Se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),jd.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Dr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),Qd.multiplyMatrices(n,Hs),Lr.matrixWorld=Qd,Lr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(i*this.count),i,this.count,Ph,Xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qr=class extends vn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ya=new D,va=new D,ef=new He,Nr=new ir,Xo=new pn,Qc=new D,tf=new D,cr=class extends Ot{constructor(e=new ut,t=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ya.fromBufferAttribute(t,i-1),va.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ya.distanceTo(va);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(i),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;ef.copy(i).invert(),Nr.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=l){let g=h.getX(x),b=h.getX(x+1),y=qo(this,e,Nr,c,g,b);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=qo(this,e,Nr,c,x,p);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=l){let g=qo(this,e,Nr,c,x,x+1);g&&t.push(g)}if(this.isLineLoop){let x=qo(this,e,Nr,c,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qo(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(ya.fromBufferAttribute(o,i),va.fromBufferAttribute(o,r),t.distanceSqToSegment(ya,va,Qc,tf)>n)return;Qc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:tf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var nf=new D,sf=new D,_a=class extends cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)nf.fromBufferAttribute(t,i),sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nf.distanceTo(sf);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends cr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends vn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rf=new He,sh=new ir,Yo=new pn,Ko=new D,Ma=class extends Ot{constructor(e=new ut,t=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(i),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;rf.copy(i).invert(),sh.copy(e.ray).applyMatrix4(rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let p=l.getX(m);Ko.fromBufferAttribute(u,p),of(Ko,p,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ko.fromBufferAttribute(u,m),of(Ko,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function of(s,e,t,n,i,r,o){let a=sh.distanceSqToPoint(s);if(a<t){let c=new D;sh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mt=class extends Qt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ee:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,i=[],r=[],o=[],a=new D,c=new He;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},eo=class extends Nn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ee){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rh=class extends eo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Zo=new D,jc=new Bh,el=new Bh,tl=new Bh,ei=class extends Nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Zo.subVectors(i[0],i[1]).add(i[0]),l=Zo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Zo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),jc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,p),el.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,p),tl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),el.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),tl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(jc.calc(c),el.calc(c),tl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Qy(s,e){let t=1-s;return t*t*e}function jy(s,e){return 2*(1-s)*s*e}function ev(s,e){return s*s*e}function Gr(s,e,t,n){return Qy(s,e)+jy(s,t)+ev(s,n)}function tv(s,e){let t=1-s;return t*t*t*e}function nv(s,e){let t=1-s;return 3*t*t*s*e}function iv(s,e){return 3*(1-s)*s*s*e}function sv(s,e){return s*s*s*e}function Vr(s,e,t,n,i){return tv(s,e)+nv(s,t)+iv(s,n)+sv(s,i)}var Ea=class extends Nn{constructor(e=new ee,t=new ee,n=new ee,i=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ee){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,i.x,r.x,o.x,a.x),Vr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oh=class extends Nn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,i.x,r.x,o.x,a.x),Vr(e,i.y,r.y,o.y,a.y),Vr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends Nn{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ah=class extends Nn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Nn{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,i.x,r.x,o.x),Gr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Nn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,i.x,r.x,o.x),Gr(e,i.y,r.y,o.y),Gr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(af(a,c.x,l.x,h.x,u.x),af(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ee().fromArray(i))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:ei,CubicBezierCurve:Ea,CubicBezierCurve3:oh,EllipseCurve:eo,LineCurve:Sa,LineCurve3:ah,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:wa,SplineCurve:Aa}),ch=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ra[i.type]().fromJSON(i))}return this}},Ca=class extends ch{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sa(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ta(this.currentPoint.clone(),new ee(e,t),new ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ea(this.currentPoint.clone(),new ee(e,t),new ee(n,i),new ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new eo(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wi=class s extends ut{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,d=new ee,f=new D,m=new D,x=new D,p=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let y=n+b*h*i,v=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*w,o.push(u.x,u.y,u.z),d.x=b/t,d.y=E/(e.length-1),a.push(d.x,d.y);let A=c[3*E+0]*v,S=c[3*E+1],_=c[3*E+0]*w;l.push(A,S,_)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let v=y+b*e.length,w=v,E=v+e.length,A=v+e.length+1,S=v+1;r.push(w,E,S),r.push(A,S,E)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Pa=class s extends ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,h=new ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class s extends ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function b(){let v=new D,w=new D,E=0,A=(t-e)/n;for(let S=0;S<=r;S++){let _=[],M=S/r,T=M*(t-e)+e;for(let P=0;P<=i;P++){let R=P/i,C=R*c+a,B=Math.sin(C),N=Math.cos(C);w.x=T*B,w.y=-M*n+p,w.z=T*N,u.push(w.x,w.y,w.z),v.set(B,A,N).normalize(),d.push(v.x,v.y,v.z),f.push(R,1-M),_.push(m++)}x.push(_)}for(let S=0;S<i;S++)for(let _=0;_<r;_++){let M=x[_][S],T=x[_+1][S],P=x[_+1][S+1],R=x[_][S+1];(e>0||_!==0)&&(h.push(M,T,R),E+=3),(t>0||_!==r-1)&&(h.push(T,P,R),E+=3)}l.addGroup(g,E,0),g+=E}function y(v){let w=m,E=new ee,A=new D,S=0,_=v===!0?e:t,M=v===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),m++;let T=m;for(let P=0;P<=i;P++){let C=P/i*c+a,B=Math.cos(C),N=Math.sin(C);A.x=_*N,A.y=p*M,A.z=_*B,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=B*.5+.5,E.y=N*.5*M+.5,f.push(E.x,E.y),m++}for(let P=0;P<i;P++){let R=w+P,C=T+P;v===!0?h.push(C,C+1,R):h.push(C+1,C,R),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var an=class extends Ca{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ca().fromJSON(i))}return this}},rv={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Of(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=hv(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let m=t;m<i;m+=t)u=s[m],d=s[m+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return to(r,o,t,a,c,f,0),o}};function Of(s,e,t,n,i){let r,o;if(i===bv(s,e,t,n)>0)for(r=e;r<t;r+=n)o=cf(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=cf(r,s[r],s[r+1],o);return o&&Va(o,o.next)&&(io(o),o=o.next),o}function us(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Va(t,t.next)||Ut(t.prev,t,t.next)===0)){if(io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function to(s,e,t,n,i,r,o){if(!s)return;!o&&r&&mv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?av(s,n,i,r):ov(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),io(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=cv(us(s),e,t),to(s,e,t,n,i,r,2)):o===2&&lv(s,e,t,n,i,r):to(us(s),e,t,n,i,r,1);break}}}function ov(s){let e=s.prev,t=s,n=s.next;if(Ut(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Vs(i,a,r,c,o,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function av(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ut(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,g=lh(f,m,e,t,n),b=lh(x,p,e,t,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=g&&v&&v.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==i&&y!==o&&Vs(a,h,c,u,l,d,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==i&&v!==o&&Vs(a,h,c,u,l,d,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==i&&y!==o&&Vs(a,h,c,u,l,d,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==i&&v!==o&&Vs(a,h,c,u,l,d,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function cv(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Va(i,r)&&Bf(i,n,n.next,r)&&no(i,r)&&no(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),io(n),io(n.next),n=s=r),n=n.next}while(n!==s);return us(n)}function lv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yv(o,a)){let c=zf(o,a);o=us(o,o.next),c=us(c,c.next),to(o,e,t,n,i,r,0),to(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function hv(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Of(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(xv(l));for(i.sort(uv),r=0;r<i.length;r++)t=dv(i[r],t);return t}function uv(s,e){return s.x-e.x}function dv(s,e){let t=fv(s,e);if(!t)return e;let n=zf(t,s);return us(n,n.next),us(t,t.next)}function fv(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Vs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),no(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&pv(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function pv(s,e){return Ut(s.prev,s,e.prev)<0&&Ut(e.next,s,s.next)<0}function mv(s,e,t,n){let i=s;do i.z===0&&(i.z=lh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gv(i)}function gv(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function lh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function xv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Vs(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function yv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!vv(s,e)&&(no(s,e)&&no(e,s)&&_v(s,e)&&(Ut(s.prev,s,e.prev)||Ut(s,e.prev,e))||Va(s,e)&&Ut(s.prev,s,s.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Va(s,e){return s.x===e.x&&s.y===e.y}function Bf(s,e,t,n){let i=Jo(Ut(s,e,t)),r=Jo(Ut(s,e,n)),o=Jo(Ut(t,n,s)),a=Jo(Ut(t,n,e));return!!(i!==r&&o!==a||i===0&&$o(s,t,e)||r===0&&$o(s,n,e)||o===0&&$o(t,s,n)||a===0&&$o(t,e,n))}function $o(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Jo(s){return s>0?1:s<0?-1:0}function vv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function no(s,e){return Ut(s.prev,s,s.next)<0?Ut(s,e,s.next)>=0&&Ut(s,s.prev,e)>=0:Ut(s,e,s.prev)<0||Ut(s,s.next,e)<0}function _v(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function zf(s,e){let t=new hh(s.i,s.x,s.y),n=new hh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cf(s,e,t,n){let i=new hh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function io(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ki=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];lf(e),hf(n,e);let o=e.length;t.forEach(lf);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,hf(n,t[c]);let a=rv.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function hf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ti=class s extends ut{constructor(e=new an([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Mv,y,v=!1,w,E,A,S;g&&(y=g.getSpacedPoints(h),v=!0,d=!1,w=g.computeFrenetFrames(h,!1),E=new D,A=new D,S=new D),d||(p=0,f=0,m=0,x=0);let _=a.extractPoints(l),M=_.shape,T=_.holes;if(!ki.isClockWise(M)){M=M.reverse();for(let j=0,ae=T.length;j<ae;j++){let H=T[j];ki.isClockWise(H)&&(T[j]=H.reverse())}}let R=ki.triangulateShape(M,T),C=M;for(let j=0,ae=T.length;j<ae;j++){let H=T[j];M=M.concat(H)}function B(j,ae,H){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ae,H)}let N=M.length,F=R.length;function O(j,ae,H){let Be,ce,Ae,fe=j.x-ae.x,Ve=j.y-ae.y,Te=H.x-j.x,z=H.y-j.y,I=fe*fe+Ve*Ve,Y=fe*z-Ve*Te;if(Math.abs(Y)>Number.EPSILON){let te=Math.sqrt(I),se=Math.sqrt(Te*Te+z*z),ne=ae.x-Ve/te,Le=ae.y+fe/te,ye=H.x-z/se,we=H.y+Te/se,ot=((ye-ne)*z-(we-Le)*Te)/(fe*z-Ve*Te);Be=ne+fe*ot-j.x,ce=Le+Ve*ot-j.y;let le=Be*Be+ce*ce;if(le<=2)return new ee(Be,ce);Ae=Math.sqrt(le/2)}else{let te=!1;fe>Number.EPSILON?Te>Number.EPSILON&&(te=!0):fe<-Number.EPSILON?Te<-Number.EPSILON&&(te=!0):Math.sign(Ve)===Math.sign(z)&&(te=!0),te?(Be=-Ve,ce=fe,Ae=Math.sqrt(I)):(Be=fe,ce=Ve,Ae=Math.sqrt(I/2))}return new ee(Be/Ae,ce/Ae)}let k=[];for(let j=0,ae=C.length,H=ae-1,Be=j+1;j<ae;j++,H++,Be++)H===ae&&(H=0),Be===ae&&(Be=0),k[j]=O(C[j],C[H],C[Be]);let V=[],q,Q=k.concat();for(let j=0,ae=T.length;j<ae;j++){let H=T[j];q=[];for(let Be=0,ce=H.length,Ae=ce-1,fe=Be+1;Be<ce;Be++,Ae++,fe++)Ae===ce&&(Ae=0),fe===ce&&(fe=0),q[Be]=O(H[Be],H[Ae],H[fe]);V.push(q),Q=Q.concat(q)}for(let j=0;j<p;j++){let ae=j/p,H=f*Math.cos(ae*Math.PI/2),Be=m*Math.sin(ae*Math.PI/2)+x;for(let ce=0,Ae=C.length;ce<Ae;ce++){let fe=B(C[ce],k[ce],Be);oe(fe.x,fe.y,-H)}for(let ce=0,Ae=T.length;ce<Ae;ce++){let fe=T[ce];q=V[ce];for(let Ve=0,Te=fe.length;Ve<Te;Ve++){let z=B(fe[Ve],q[Ve],Be);oe(z.x,z.y,-H)}}}let de=m+x;for(let j=0;j<N;j++){let ae=d?B(M[j],Q[j],de):M[j];v?(A.copy(w.normals[0]).multiplyScalar(ae.x),E.copy(w.binormals[0]).multiplyScalar(ae.y),S.copy(y[0]).add(A).add(E),oe(S.x,S.y,S.z)):oe(ae.x,ae.y,0)}for(let j=1;j<=h;j++)for(let ae=0;ae<N;ae++){let H=d?B(M[ae],Q[ae],de):M[ae];v?(A.copy(w.normals[j]).multiplyScalar(H.x),E.copy(w.binormals[j]).multiplyScalar(H.y),S.copy(y[j]).add(A).add(E),oe(S.x,S.y,S.z)):oe(H.x,H.y,u/h*j)}for(let j=p-1;j>=0;j--){let ae=j/p,H=f*Math.cos(ae*Math.PI/2),Be=m*Math.sin(ae*Math.PI/2)+x;for(let ce=0,Ae=C.length;ce<Ae;ce++){let fe=B(C[ce],k[ce],Be);oe(fe.x,fe.y,u+H)}for(let ce=0,Ae=T.length;ce<Ae;ce++){let fe=T[ce];q=V[ce];for(let Ve=0,Te=fe.length;Ve<Te;Ve++){let z=B(fe[Ve],q[Ve],Be);v?oe(z.x,z.y+y[h-1].y,y[h-1].x+H):oe(z.x,z.y,u+H)}}}$(),re();function $(){let j=i.length/3;if(d){let ae=0,H=N*ae;for(let Be=0;Be<F;Be++){let ce=R[Be];De(ce[2]+H,ce[1]+H,ce[0]+H)}ae=h+p*2,H=N*ae;for(let Be=0;Be<F;Be++){let ce=R[Be];De(ce[0]+H,ce[1]+H,ce[2]+H)}}else{for(let ae=0;ae<F;ae++){let H=R[ae];De(H[2],H[1],H[0])}for(let ae=0;ae<F;ae++){let H=R[ae];De(H[0]+N*h,H[1]+N*h,H[2]+N*h)}}n.addGroup(j,i.length/3-j,0)}function re(){let j=i.length/3,ae=0;xe(C,ae),ae+=C.length;for(let H=0,Be=T.length;H<Be;H++){let ce=T[H];xe(ce,ae),ae+=ce.length}n.addGroup(j,i.length/3-j,1)}function xe(j,ae){let H=j.length;for(;--H>=0;){let Be=H,ce=H-1;ce<0&&(ce=j.length-1);for(let Ae=0,fe=h+p*2;Ae<fe;Ae++){let Ve=N*Ae,Te=N*(Ae+1),z=ae+Be+Ve,I=ae+ce+Ve,Y=ae+ce+Te,te=ae+Be+Te;Ze(z,I,Y,te)}}}function oe(j,ae,H){c.push(j),c.push(ae),c.push(H)}function De(j,ae,H){ke(j),ke(ae),ke(H);let Be=i.length/3,ce=b.generateTopUV(n,i,Be-3,Be-2,Be-1);qe(ce[0]),qe(ce[1]),qe(ce[2])}function Ze(j,ae,H,Be){ke(j),ke(ae),ke(Be),ke(ae),ke(H),ke(Be);let ce=i.length/3,Ae=b.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);qe(Ae[0]),qe(Ae[1]),qe(Ae[3]),qe(Ae[1]),qe(Ae[2]),qe(Ae[3])}function ke(j){i.push(c[j*3+0]),i.push(c[j*3+1]),i.push(c[j*3+2])}function qe(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ev(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ra[i.type]().fromJSON(i)),new s(n,e.options)}},Mv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ee(r,o),new ee(a,c),new ee(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ee(o,1-c),new ee(l,1-u),new ee(d,1-m),new ee(x,1-g)]:[new ee(a,1-c),new ee(h,1-u),new ee(f,1-m),new ee(p,1-g)]}};function Ev(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ia=class s extends ut{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new D,m=new ee;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let p=x*(n+1);for(let g=0;g<n;g++){let b=g+p,y=b,v=b+n+1,w=b+n+2,E=b+1;a.push(y,v,E),a.push(v,w,E)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lr=class s extends ut{constructor(e=new an([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;ki.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let b=m[p];ki.isClockWise(b)===!0&&(m[p]=b.reverse())}let x=ki.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let b=m[p];f=f.concat(b)}for(let p=0,g=f.length;p<g;p++){let b=f[p];i.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let p=0,g=x.length;p<g;p++){let b=x[p],y=b[0]+u,v=b[1]+u,w=b[2]+u;n.push(y,v,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Sv(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Sv(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var yi=class s extends ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,d=new D,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let b=[],y=g/n,v=0;g===0&&o===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(E+v,1-y),b.push(l++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let y=h[g][b+1],v=h[g][b],w=h[g+1][b],E=h[g+1][b+1];(g!==0||o>0)&&f.push(y,v,E),(g!==n-1||c<Math.PI)&&f.push(v,w,E)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xi=class s extends ut{constructor(e=new wa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new ee,h=new D,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function x(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),b(),g()}function p(y){h=e.getPointAt(y/t,h);let v=o.normals[y],w=o.binormals[y];for(let E=0;E<=i;E++){let A=E/i*Math.PI*2,S=Math.sin(A),_=-Math.cos(A);c.x=_*v.x+S*w.x,c.y=_*v.y+S*w.y,c.z=_*v.z+S*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let w=(i+1)*(y-1)+(v-1),E=(i+1)*y+(v-1),A=(i+1)*y+v,S=(i+1)*(y-1)+v;m.push(w,E,S),m.push(E,A,S)}}function b(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)l.x=y/t,l.y=v/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ra[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var me=class extends vn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lt=class extends me{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var La=class extends vn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Qo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Tv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function uf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Ff(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uh=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:r=e,a=2*t-n;break;case Qu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ju:o=e,c=2*n-t;break;case Qu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,b=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+b*o[l+w]+y*o[c+w]+v*o[u+w];return r}},dh=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},fh=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Tv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ec,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=tr;var Yi=class extends Un{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=er;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Un{};Da.prototype.ValueTypeName="color";var vi=class extends Un{};vi.prototype.ValueTypeName="number";var ph=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)ft.slerpFlat(r,0,o,l-a,o,l,c);return r}},_i=class extends Un{InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Un{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=er;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends Un{};bi.prototype.ValueTypeName="vector";var Na=class{constructor(e="",t=-1,n=[],i=Tm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=wv(c);c=uf(c,1,h),l=uf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new vi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let p=[],g=[];Ff(f,p,g,m),p.length!==0&&x.push(new u(d,p,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let p=[],g=[];for(let b=0;b!==d[m].morphTargets.length;++b){let y=d[m];p.push(y.time),g.push(y.morphTarget===x?1:0)}i.push(new vi(".morphTargetInfluence["+x+"]",p,g))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(bi,f+".position",d,"pos",i),n(_i,f+".quaternion",d,"rot",i),n(bi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Av(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return Da;case"quaternion":return _i;case"bool":case"boolean":return Yi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Av(s.type);if(s.times===void 0){let t=[],n=[];Ff(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var zi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},mh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},zh=new mh,Mi=class{constructor(e){this.manager=e!==void 0?e:zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},so=class extends Mi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ui[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,p=new ReadableStream({start(g){b();function b(){u.read().then(({done:y,value:v})=>{if(y)g.close();else{x+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let E=0,A=h.length;E<A;E++){let S=h[E];S.onProgress&&S.onProgress(w)}g.enqueue(v),b()}},y=>{g.error(y)})}}});return new Response(p)}else throw new gh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{zi.add(e,l);let h=ui[e];delete ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var xh=class extends Mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=qr("img");function c(){h(),zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var hr=class extends Mi{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,o=new xh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ur=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nl=new He,df=new D,ff=new D,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yh=class extends ro{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=nr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oa=class extends ur{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pf=new He,Ur=new D,il=new D,vh=class extends ro{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ur),il.copy(n.position),il.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(il),n.updateMatrixWorld(),i.makeTranslation(-Ur.x,-Ur.y,-Ur.z),pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pf)}},dr=class extends ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_h=class extends ro{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ba=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var za=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(e,c),r.manager.itemStart(e)}};var Fh="\\[\\]\\.:\\/",Cv=new RegExp("["+Fh+"]","g"),Hh="[^"+Fh+"]",Pv="[^"+Fh.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Lv=/(WCOD+)?/.source.replace("WCOD",Pv),Dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Uv=new RegExp("^"+Iv+Lv+Dv+Nv+"$"),Ov=["material","materials","bones","map"],bh=class{constructor(e,t,n){let i=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(e){let t=Uv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ov.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=bh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);var pr=Object.freeze(Fe);function qn(s){return window.__PACK_DISK_ASSETS__?.get(s.replace(/^\.\//,""))??s}var On={electricYellow:"#F4FF00",electricYellowInt:16056064,emeraldGreen:"#00B878",emeraldGreenInt:47224,carbonBlack:"#101010",carbonBlackInt:1052688,industrialWhite:"#EBECE6",industrialWhiteInt:15461606,concreteGrey:"#D9D9D6",concreteGreyInt:14277078},tn=[{index:0,id:"01",slug:"can",name:"THE RECYCLERS",frenchSubtitle:"Canette Aluminium 330 mL",behaviorRule:"Trier les emballages en m\xE9tal, en plastique et en carton ainsi que les papiers dans le bac de tri.",citeoTip:"L\u2019aluminium se recycle \xE0 l\u2019infini : d\xE9posez la canette vid\xE9e en vrac dans le BAC JAUNE !",optimalPortal:"BAC_JAUNE",homeArena:"TRI OR DIE",colorHex:"#F4FF00",colorInt:16056064,modelFile:"assets/models/char_01_can_hero08.glb",heightMeters:1,widthMeters:.66,accessoryAttachY:1,accessoryScale:.84,materialSfx:"impact_alu",animStyle:{bounceFreq:11.5,bounceAmp:.085,tiltSharpness:13,squashAmount:.14,wobbleDecay:6.5},skinNames:["Officiel 330","Danger Stripes","Damier Racing","Split Athl\xE9tique"]},{index:1,id:"02",slug:"pump",name:"THE RELOADERS",frenchSubtitle:"Flacon Pompe Rechargeable",behaviorRule:"Recharger dans le m\xEAme emballage pour limiter le plastique.",citeoTip:"Privil\xE9giez l\u2019\xE9co-recharge dans le m\xEAme flacon ! En fin de vie : direction le BAC JAUNE.",optimalPortal:"REEMPLOI",homeArena:"RECHARGE RUSH",colorHex:"#1062FF",colorInt:1073919,modelFile:"assets/models/char_02_pump.glb",heightMeters:1.18,widthMeters:.63,accessoryAttachY:1.17,accessoryScale:.88,materialSfx:"impact_plastic",animStyle:{bounceFreq:10.2,bounceAmp:.105,tiltSharpness:9.5,squashAmount:.18,wobbleDecay:5.5},skinNames:["Officiel Infini","Damier Cobalt","Ondes Hydro","Split Blanc"]},{index:2,id:"03",slug:"bottle",name:"THE COMEBACKS",frenchSubtitle:"Bouteille Verre Consign\xE9e",behaviorRule:"Pr\xE9f\xE9rer les emballages consign\xE9s pour le r\xE9emploi.",citeoTip:"Rapportez chaque bouteille consign\xE9e dans un point de retour du dispositif. D\xE9posez les emballages en verre non consign\xE9s dans le conteneur \xE0 verre.",optimalPortal:"REEMPLOI",homeArena:"CONSIGNE CIRCUIT",colorHex:"#00B878",colorInt:47224,modelFile:"assets/models/char_03_bottle.glb",heightMeters:1.45,widthMeters:.62,accessoryAttachY:1.44,accessoryScale:.78,materialSfx:"impact_glass",animStyle:{bounceFreq:9.2,bounceAmp:.065,tiltSharpness:7.5,squashAmount:.07,wobbleDecay:4.2},skinNames:["Officiel Consigne","Rayures \xC9meraude","Topo Verre","Split Pro"]},{index:3,id:"04",slug:"jar",name:"THE BULKERS",frenchSubtitle:"Bocal Verre pour le Vrac",behaviorRule:"R\xE9utiliser son propre bocal pour les achats en vrac.",citeoTip:"R\xE9employez vos bocaux en verre pour le vrac : z\xE9ro emballage jetable ! (Verre = jamais au bac jaune).",optimalPortal:"REEMPLOI",homeArena:"VRAC ATTACK",colorHex:"#FF7E0C",colorInt:16743948,modelFile:"assets/models/char_04_jar.glb",heightMeters:1.24,widthMeters:.86,accessoryAttachY:1.24,accessoryScale:1.22,materialSfx:"impact_glass",animStyle:{bounceFreq:8.8,bounceAmp:.06,tiltSharpness:8.2,squashAmount:.08,wobbleDecay:5.8},skinNames:["Officiel Vrac","Damier Silo","Sillons Grain","Split Ambre"]},{index:4,id:"05",slug:"yogurt",name:"THE NAKED PACKS",frenchSubtitle:"Pot Individuel Sans Suremballage",behaviorRule:"Pr\xE9f\xE9rer un produit sans carton de suremballage inutile.",citeoTip:"\xC9vitez le suremballage carton ! Une fois vid\xE9, pot de yaourt et opercule vont s\xE9par\xE9ment au BAC JAUNE.",optimalPortal:"BAC_JAUNE",homeArena:"UNPACK ZONE",colorHex:"#FA58A8",colorInt:16406696,modelFile:"assets/models/char_05_yogurt.glb",heightMeters:.66,widthMeters:.69,accessoryAttachY:.64,accessoryScale:1.02,materialSfx:"impact_plastic",animStyle:{bounceFreq:13.8,bounceAmp:.115,tiltSharpness:14.5,squashAmount:.19,wobbleDecay:7.2},skinNames:["Officiel Nu","Rubans Pop","Trame Halftone","Split Carbone"]},{index:5,id:"06",slug:"xxl",name:"THE BIG ONES",frenchSubtitle:"Sachet Souple Grand Format XXL",behaviorRule:"Choisir les grands formats adapt\xE9s pour r\xE9duire la mati\xE8re par portion.",citeoTip:"Le grand format r\xE9duit le poids d\u2019emballage ! Tous les sachets et films souples vont d\xE9sormais au BAC JAUNE.",optimalPortal:"BAC_JAUNE",homeArena:"XXL RUN",colorHex:"#8838FF",colorInt:8927487,modelFile:"assets/models/char_06_xxl_bag.glb",heightMeters:1.65,widthMeters:1.1,accessoryAttachY:1.67,accessoryScale:1.04,materialSfx:"impact_foil_bag",animStyle:{bounceFreq:9.6,bounceAmp:.095,tiltSharpness:8.8,squashAmount:.26,wobbleDecay:4.8},skinNames:["Officiel XXL","\xC9clairs Ultra","Ondes Souples","Split Titan"]}],ps=[{id:"none",nodeName:null,label:"Aucun"},{id:"horns",nodeName:"acc_horns",label:"Cornes \xC9lectriques"},{id:"cap",nodeName:"acc_cap",label:"Casquette 3R"},{id:"headphones",nodeName:"acc_headphones",label:"Casque Pro"},{id:"crown",nodeName:"acc_crown",label:"Couronne Or"},{id:"tophat",nodeName:"acc_tophat",label:"Haut-de-Forme"},{id:"ribbon",nodeName:"acc_ribbon",label:"Bandeau Sport"},{id:"wings",nodeName:"acc_wings",label:"Ailes A\xE9ro"}],kh=[{callsign:"ALU_TURBO",profile:"AGGRESSIVE"},{callsign:"HYDRO_FLOW",profile:"BALANCED"},{callsign:"PUMP_PULSE",profile:"CAUTIOUS"},{callsign:"VERRE_VITESSE",profile:"RISK_TAKER"},{callsign:"RETOUR_PRO",profile:"BALANCED"},{callsign:"SILO_SPRINT",profile:"AGGRESSIVE"},{callsign:"GRAIN_FORCE",profile:"INCONSISTENT"},{callsign:"ZERO_CARTON",profile:"RISK_TAKER"},{callsign:"MINI_POT",profile:"BALANCED"},{callsign:"MAXI_PACK",profile:"CAUTIOUS"},{callsign:"ULTRA_SACHET",profile:"AGGRESSIVE"},{callsign:"TRI_CHAMP",profile:"BALANCED"}];var Bv={flag:'<path d="M4 21V4m0 1c5-4 10 4 16 0v10c-6 4-11-4-16 0"/><path d="M9 4v10m6-8v10M4 10c5-4 10 4 16 0"/>',arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',go:'<path d="M6 18 18 6H7m11 0v11"/>',trophy:'<path d="M7 3h10v5c0 4-2 6-5 6s-5-2-5-6V3zm5 11v5m-5 2h10M7 5H3v2c0 3 1 4 5 4m9-6h4v2c0 3-1 4-5 4"/>',sliders:'<path d="M3 6h9m4 0h5M3 17h3m4 0h11"/><circle cx="14" cy="6" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h2m2 0h2m2 0h2m2 0h2M5 12h2m2 0h2m2 0h2m2 0h2M7 15h10"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',team:'<path d="m12 3 4 7-4 3-4-3zM5 11l4 3-1 6H2zm14 0 3 9h-6l-1-6z"/>',circuit:'<path d="m5 5 12-2 4 6-2 7-6 4-4-4H4l-2-6z"/><path d="m5 5 3 3"/>',cross:'<path d="M12 5v14M5 12h14"/>',rotate:'<path d="M3 13c0-3 4-5 9-5s9 2 9 5-4 5-9 5m-7-3-3-2 3-3"/><path d="m12 3 4 2v5l-4 2-4-2V5z"/>',bolt:'<path d="m14 2-9 12h6l-1 8 10-13h-6z"/>'};function ln(s,e=18){return`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${Bv[s]}</svg>`}var zv='<svg class="pa-mark" viewBox="0 0 52 40" aria-hidden="true"><path fill="currentColor" d="M12 2h23l4 7-7 13H19l-8 15H0zm8 7-4 7h11l4-7z" fill-rule="evenodd"/><path fill="var(--emerald)" d="m32 16 10-2 9 22H39l-2-6H23l5-8h6z"/></svg>',Wa=`<span class="pa-lockup">${zv}<b>PACK ATTACK<sup>\xAE</sup></b></span>`,mr=s=>s?"disabled":"";function Xa(s,e){return`<main class="race-home" aria-label="Menu principal">
    <header class="pa-mast"><div class="pa-signature">${Wa}<i></i><span>CITEO <em>ARCADE</em></span></div>
      <nav class="mast-nav" aria-label="Menu du jeu">
        <button id="btn-records" aria-label="Classement" ${mr(s)}>${ln("trophy")}<span>Classement</span></button>
        <button id="btn-options" aria-label="Options" ${mr(s)}>${ln("sliders")}<span>Options</span></button>
        <button class="mast-sound" id="btn-sound" aria-label="${e?"Activer":"Couper"} le son" aria-pressed="${e}" ${mr(s)}>${ln(e?"mute":"sound")}</button>
      </nav>
    </header>
    <section class="race-poster" aria-labelledby="poster-title">
      <div class="poster-ink" aria-hidden="true"></div>
      <span class="print-register r-one" aria-hidden="true"></span><span class="print-register r-two" aria-hidden="true"></span>
      <div class="poster-copy">
        <div class="poster-kicker"><b><i class="racing-slashes"></i> AR\xC8NE 01</b><span></span> TRI OR DIE</div>
        <h1 id="poster-title"><span>PACK</span><span>ATTACK<sup>\xAE</sup></span></h1>
        <p class="poster-desc">La course d\u2019obstacles o\xF9 l\u2019emballage est le pilote.</p>
        <div class="race-facts"><span>${ln("flag",15)}12 COUREURS</span><i></i><span>${ln("circuit",15)}9 SECTEURS</span></div>
        <div class="poster-actions"><button class="launch-button" id="btn-play" ${mr(s)}>${s?"CHARGEMENT":"JOUER"} ${ln("arrow",25)}</button>
          <button class="manual-button" id="btn-help" ${mr(s)}>${ln("keys",19)} Commandes</button></div>
        ${s?'<div class="boot-status" aria-live="polite"><div id="boot-bar"></div><span id="boot-lbl">PR\xC9PARATION DE L\u2019AR\xC8NE\u2026</span></div>':""}
      </div>
      <div class="poster-spec"><span class="spec-num">01</span><div><small>FACTION \xC0 L\u2019HONNEUR</small><b>THE RECYCLERS</b></div><span class="spec-bars" aria-hidden="true"></span></div>
      <span class="poster-print-id">PA\u201401 &nbsp; / &nbsp; S\xC9RIE \xC9MERAUDE</span>
    </section>
    <section class="team-deck" aria-label="S\xE9lection rapide d\u2019une faction"><div class="deck-legend"><h2><i></i> LES FACTIONS</h2><span class="legend-rule"></span><small>GRILLE DE D\xC9PART <b>/ 06</b></small></div>
      <div class="team-row">${tn.map((t,n)=>`<button class="team-pass" data-team="${n}" style="--livery:${t.colorHex}" ${mr(s)} aria-label="Ouvrir le garage : ${t.name}">
        <span class="team-ghost" aria-hidden="true">${t.id}</span><span class="team-id">F\u2014${t.id}</span>${ln("go",13)}
        <img src="${qn(`assets/art/roster/${t.id}.webp`)}" alt="" width="256" height="284" draggable="false"><strong>${t.name.replace("THE ","")}</strong>
      </button>`).join("")}</div>
    </section>
    <footer class="pa-colophon"><span id="build-id" title="R\xE9vision source : ${pr.sourceRevision}"><i></i>PRODUCTION ${pr.production} \xB7 ${pr.sourceRevision.slice(0,8)}</span><span class="colophon-rule"></span><span>R\xC9DUIRE <em>/</em> R\xC9EMPLOYER <em>/</em> RECYCLER</span><i class="end-check" aria-hidden="true"></i></footer>
  </main>`}function gr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ut,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Hf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Hf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new xt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Gh(s,e){if(e===wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===oo||e===Ha){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===oo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var qa=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Zi.extractUrlBase(e);o=Zi.resolveURL(l,this.path)}else o=Zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new so(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Xf){try{o[rt.KHR_BINARY_GLTF]=new hu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new xu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new Yh;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new uu(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new du;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new fu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Fv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qh=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new he(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],cn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ds(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new dr(h),l.distance=u;break;case"spot":l=new Oa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Yh=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let i=[];e.color=new he(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ye))}return Promise.all(i)}},Kh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ee(a,a)}return Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new he(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ye)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new he().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new he().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ye)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:lt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ou=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},au=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cu=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},lu=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Bn.TRIANGLES&&l.mode!==Bn.TRIANGLE_STRIP&&l.mode!==Bn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new He,p=new D,g=new ft,b=new D(1,1,1),y=new ar(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(p,g,b));for(let v in c)if(v==="_COLOR_0"){let w=c[v];y.instanceColor=new Dn(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Ot.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Xf="glTF",ao=12,kf={JSON:1313821514,BIN:5130562},hu=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ao,r=new DataView(e,ao),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===kf.JSON){let l=new Uint8Array(e,ao+o,a);this.content=n.decode(l)}else if(c===kf.BIN){let l=ao+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=mu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=mu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=xr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}u(f)},a,l,cn,d)})})}},du=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fu=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Ya=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,p=-2*f+3*d,g=f-d,b=1-p,y=g-d+u;for(let v=0;v!==a;v++){let w=o[x+v+a],E=o[x+v+c]*h,A=o[m+v+a],S=o[m+v]*h;r[v]=b*w+y*E+p*A+g*S}return r}},Hv=new ft,pu=class extends Ya{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Hv.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gf={9728:Yt,9729:en,9984:wh,9985:zr,9986:ks,9987:Qn},Vf={33071:Pn,33648:Wr,10497:Jt},Vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kv={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},Wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new me({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),s.DefaultMaterial}function ms(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ei(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Wv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xv(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xh(t.attributes):e=s.indices+":"+Xh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xh(s.targets[n]);return e}function Xh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function gu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Yv=new He,xu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Fv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new hr(this.options.manager):this.textureLoader=new za(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new so(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ms(r,a,i),Ei(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Zi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Vh[i.type],a=xr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new xt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Vh[i.type],l=xr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,p;if(f&&f!==u){let g=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,y=t.cache.get(b);y||(x=new l(a,g*f,i.count*f/h),y=new Zr(x,f/h),t.cache.add(b,y)),p=new $r(y,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),p=new xt(x,c,m);if(i.sparse!==void 0){let g=Vh.SCALAR,b=xr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new b(o[1],y,i.sparse.count*g),E=new l(o[2],v,i.sparse.count*c);a!==null&&(p=new xt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,S=w.length;A<S;A++){let _=w[A];if(p.setX(_,E[A*c]),c>=2&&p.setY(_,E[A*c+1]),c>=3&&p.setZ(_,E[A*c+2]),c>=4&&p.setW(_,E[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Gf[d.magFilter]||en,h.minFilter=Gf[d.minFilter]||Qn,h.wrapS=Vf[d.wrapS]||Jt,h.wrapT=Vf[d.wrapT]||Jt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==en,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let p=new Qt(x);p.needsUpdate=!0,d(p)}),t.load(Zi.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ei(u,o),u.userData.mimeType=o.mimeType||qv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new jr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Qr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return me}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let u=i[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],cn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ye)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let h=r.alphaMode||Wh.OPAQUE;if(h===Wh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ee(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let u=r.emissiveFactor;a.emissive=new he().setRGB(u[0],u[1],u[2],cn)}return r.emissiveTexture!==void 0&&o!==Dt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ye)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ei(u,r),t.associations.set(u,{materials:e}),r.extensions&&ms(i,u,r),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Wf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Xv(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Wf(new ut,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Gv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],p=o[f],g,b=l[f];if(p.mode===Bn.TRIANGLES||p.mode===Bn.TRIANGLE_STRIP||p.mode===Bn.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new ma(x,b):new Se(x,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Bn.TRIANGLE_STRIP?g.geometry=Gh(g.geometry,Ha):p.mode===Bn.TRIANGLE_FAN&&(g.geometry=Gh(g.geometry,oo));else if(p.mode===Bn.LINES)g=new _a(x,b);else if(p.mode===Bn.LINE_STRIP)g=new cr(x,b);else if(p.mode===Bn.LINE_LOOP)g=new ba(x,b);else if(p.mode===Bn.POINTS)g=new Ma(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Wv(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ei(g,r),p.extensions&&ms(i,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ms(i,u[0],r),u[0];let d=new st;r.extensions&&ms(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Re.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xa(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,p=x.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,b=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",b)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let b=0,y=d.length;b<y;b++){let v=d[b],w=f[b],E=m[b],A=x[b],S=p[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let _=n._createAnimationTracks(v,w,E,A,S);if(_)for(let M=0;M<_.length;M++)g.push(_[M])}return new Na(r,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Yv)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Jr:l.length>1?h=new st:l.length===1?h=l[0]:h=new Ot,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ei(h,r),r.extensions&&ms(n,h,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new st;n.name&&(r.name=i.createUniqueName(n.name)),Ei(r,n),n.extensions&&ms(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof vn||d instanceof Qt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ji[r.path]===Ji.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ji[r.path]){case Ji.weights:l=vi;break;case Ji.rotation:l=_i;break;case Ji.position:case Ji.scale:l=bi;break;default:switch(n.itemSize){case 1:l=vi;break;case 2:case 3:default:l=bi;break}break}let h=i.interpolation!==void 0?kv[i.interpolation]:tr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Ji[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof _i?pu:Ya;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Kv(s,e,t){let n=e.attributes,i=new on;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let h=gu(xr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=gu(xr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Wf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=mu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ei(s,e),Kv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Vv(s,e.targets,t):s})}var Ka=new WeakMap;function qf(s,e){Ka.set(s,e),s.userData.bed=!0}async function Yf(){let s=await fetch(qn("assets/art/plant/field-indices.bin"));if(!s.ok)throw Error("Index de d\xE9tail indisponible");let e=await s.arrayBuffer(),t=new DataView(e).getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,t-8)));return(i,r)=>r.scene.traverse(o=>{if(!(o instanceof Se)||Ka.has(o.geometry))return;let a=r.parser.associations.get(o),c=a&&n[`${i}:${a.meshes}:${a.primitives??0}`];if(!c)return;let l=o.geometry,h=new ut;for(let[x,p]of Object.entries(l.attributes))h.setAttribute(x,p);let[u,d,f]=c,m=f===2?new Uint16Array(e,t+u,d):new Uint32Array(e,t+u,d);h.setIndex(new xt(m,1)),l.boundingSphere||l.computeBoundingSphere(),h.boundingSphere=l.boundingSphere,h.boundingBox=l.boundingBox,Ka.set(l,h)})}var Za=class{surfaces=[];proxies=new WeakMap;staticSlots=[];actorSlots=[];glass=new Set;portrait=!1;fluid=!1;proxy=e=>{if(!(e instanceof me))return e;let t=this.proxies.get(e);if(t)return t;let n=new La({color:e.color,map:e.map,vertexColors:e.vertexColors,emissive:e.emissive,emissiveMap:e.emissiveMap,emissiveIntensity:e.emissiveIntensity,lightMap:e.lightMap,lightMapIntensity:e.lightMapIntensity,transparent:e.transparent,opacity:e.opacity,depthWrite:e.depthWrite,side:e.side,alphaMap:e.alphaMap,alphaTest:e.alphaTest,polygonOffset:e.polygonOffset,polygonOffsetFactor:e.polygonOffsetFactor,polygonOffsetUnits:e.polygonOffsetUnits});return n.name=e.name+" / fluide",this.proxies.set(e,n),n};slot(e){let t=e.geometry,n=Ka.get(t);if(!n)return null;let i=t.boundingSphere;return{mesh:e,hi:t,lo:n,center:i.center.clone().applyMatrix4(e.matrixWorld),distance:t.userData.bed?34+i.radius:35+i.radius*1.4}}plant(e){e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(!(t instanceof Se))return;this.surfaces.push({mesh:t,hi:t.material});let n=this.slot(t);n&&this.staticSlots.push(n)}),this.setFluid(this.fluid)}cast(e,t=!1){this.actorSlots=[],this.glass.clear(),this.portrait=t;for(let n of e)n.traverse(i=>{if(!(i instanceof Se))return;let r=this.slot(i);r&&(r.center=n.position,r.distance=16,this.actorSlots.push(r));for(let o of Array.isArray(i.material)?i.material:[i.material])o instanceof lt&&(o.transmission>0||o.userData.clearGlass)&&(o.userData.clearGlass??=o.transmission,this.glass.add(o))});this.glassQuality()}glassQuality(){let e=this.portrait&&!this.fluid;for(let t of this.glass)t.transmission=e?t.userData.clearGlass:0,t.opacity=e?1:.85,t.transparent=!e,t.depthWrite=e,t.needsUpdate=!0}setFluid(e){this.fluid=e,this.glassQuality();for(let t of this.surfaces)e&&!t.lo&&(t.lo=Array.isArray(t.hi)?t.hi.map(this.proxy):this.proxy(t.hi)),t.mesh.material=e?t.lo:t.hi}update(e){for(let t of this.staticSlots)t.mesh.geometry=this.fluid&&!t.hi.userData.bed||e.position.distanceToSquared(t.center)>t.distance**2?t.lo:t.hi;for(let t of this.actorSlots)t.mesh.geometry=!this.portrait&&(this.fluid||e.position.distanceToSquared(t.center)>t.distance**2)?t.lo:t.hi}};var Zv=["precast_color","precast_normal","precast_orm","powder_color","powder_normal","powder_orm","alloy_color","alloy_normal","alloy_orm","rubber_normal","rubber_orm"],Kf=Zv.map(s=>({key:`industrial_${s}`,file:`assets/textures/env/pass04/${s}.png`,linear:!s.endsWith("_color")}));function Zf(s){function e(f){let m=`industrial_${f}`,x=s.get(m);if(!x)throw new Error(`Missing industrial surface texture ${m}`);return x}let t=e("precast_orm"),n=new me({name:"Precast concrete",map:e("precast_color"),normalMap:e("precast_normal"),normalScale:new ee(.62,.62),roughness:1,roughnessMap:t,aoMap:t,aoMapIntensity:.78,metalness:0,envMapIntensity:.9}),i=n.clone();i.name="Warm precast concrete",i.color.setHex(15656149);let r={map:e("powder_color"),normalMap:e("powder_normal"),roughnessMap:e("powder_orm"),metalness:.06,envMapIntensity:1.08},o=new me({...r,name:"Textured charcoal powder coat",color:4411729,normalScale:new ee(.68,.68),roughness:1}),a=new lt({...r,name:"Emerald machine enamel",color:On.emeraldGreenInt,normalScale:new ee(.39,.39),roughness:.78,clearcoat:.34,clearcoatRoughness:.28}),c=new me({...r,name:"Safety yellow powder coat",color:16760601,normalScale:new ee(.34,.34),roughness:.76}),l=new lt({...r,name:"Industrial white folded cladding",color:14804191,normalScale:new ee(.38,.38),roughness:.88,clearcoat:.19,clearcoatRoughness:.39}),h=new lt({name:"Directional brushed alloy",color:14804198,map:e("alloy_color"),normalMap:e("alloy_normal"),normalScale:new ee(.46,.68),roughness:.85,roughnessMap:e("alloy_orm"),metalness:.92,anisotropy:.37,envMapIntensity:1.42}),u=new lt({name:"Solar-control industrial glazing",color:3560026,roughness:.175,ior:1.54,specularIntensity:1,clearcoat:.47,clearcoatRoughness:.145,envMapIntensity:1.56}),d=new me({name:"Moulded industrial rubber",color:2436395,normalMap:e("rubber_normal"),normalScale:new ee(.68,.68),roughness:1,roughnessMap:e("rubber_orm"),metalness:0,envMapIntensity:.58});return{concrete:n,concreteWarm:i,structure:o,enamel:a,safety:c,alloy:h,cladding:l,glass:u,rubber:d}}var $v=["Kit_Crate_Yellow","Kit_Crate_Emerald","Kit_Pipe_Cluster","Kit_Floodlight_Mast","Kit_Speaker_Mast","Kit_Conveyor_End","Kit_Curved_Viaduct_Arch"],$a=class{gltfLoader=new qa;texLoader=new hr;async loadAll(e){let t=new Map,n=new Map,i=new Map,r=new Map,o=new Map,a=[...Kf,{key:"mill_transfers",file:"assets/art/plant/mill-transfers.webp"},{key:"mill_finish",file:"assets/art/plant/mill-finish.png",linear:!0},{key:"start07_bounce_grid",file:"assets/textures/env/start07-bounce-grid.png",clampV:!0},{key:"start07_bounce_ramp",file:"assets/textures/env/start07-bounce-ramp.png",clampV:!0},{key:"concrete_track_norm",file:"assets/textures/env/concrete_track_norm.png",linear:!0},{key:"concrete_track_rough",file:"assets/textures/env/concrete_track_rough.png",linear:!0},{key:"concrete_wall",file:"assets/textures/env/concrete_wall.png"},{key:"concrete_wall_norm",file:"assets/textures/env/concrete_wall_norm.png",linear:!0},{key:"window_industrial_glow",file:"assets/textures/env/window_industrial_glow.png"},{key:"foil_crinkle_norm",file:"assets/textures/env/foil_crinkle_norm.png",linear:!0},{key:"sweeper_zone_decal",file:"assets/textures/env/sweeper_zone_decal.png"},{key:"sky_atmosphere",file:"assets/art/plant/valley-dome.webp",clampV:!0},{key:"plant_atlas",file:"assets/art/plant/enamel-atlas.webp",clampV:!0},{key:"boost_pad",file:"assets/textures/env/boost_pad.png"},{key:"sign_chevrons",file:"assets/textures/env/sign_chevrons.png"},{key:"billboard_pack_attack",file:"assets/textures/env/billboard_pack_attack.png"}],c=tn.length+11+tn.length*4+a.length,l=0,h=S=>{l+=1,e?.(Math.min(100,Math.round(l/c*100)),S)},u=await Yf();await Promise.all(tn.map(async S=>{let _=await this.gltfLoader.loadAsync(S.modelFile);u(S.modelFile.split("/").pop().replace(".glb",""),_),t.set(S.id,_.scene),h(`Mod\xE8le ${S.name}`)}));let[d,f,m,x,p,g,b,y,v,w,E]=await Promise.all([this.gltfLoader.loadAsync("assets/models/accessories.glb").then(S=>(h("Accessoires"),S)),this.gltfLoader.loadAsync("assets/models/toolroom_02.glb").then(S=>(h("Outillages articul\xE9s"),S)),this.gltfLoader.loadAsync("assets/models/fan_propeller.glb").then(S=>(h("Ventilateur G\xE9ant"),S)),this.gltfLoader.loadAsync("assets/models/industrial_kit.glb").then(S=>(h("Architecture Industrielle"),S)),this.gltfLoader.loadAsync("assets/models/descent_receiving_drum.glb").then(S=>(h("Tambour de r\xE9ception"),S)),this.gltfLoader.loadAsync("assets/models/descent_granulator.glb").then(S=>(h("Granulateur"),S)),this.gltfLoader.loadAsync("assets/models/start06_banks.glb").then(S=>(h("Terrasses de tri"),S)),this.gltfLoader.loadAsync("assets/models/start08_arch.glb").then(S=>(h("Portique TRI OR DIE"),S)),this.gltfLoader.loadAsync("assets/models/start08_robots.glb").then(S=>(h("Bras de tri de la grille"),S)),this.gltfLoader.loadAsync("assets/models/cyclone_cy03.glb").then(S=>(h("S\xE9parateurs cycloniques"),S)),this.gltfLoader.loadAsync("assets/models/baler_pc02.glb").then(S=>(h("Presses \xE0 balles"),S))]);for(let[S,_]of[["toolroom_02",f],["start06_banks",b],["start08_arch",y],["start08_robots",v],["cyclone_cy03",w],["baler_pc02",E],["descent_granulator",g],["descent_receiving_drum",p]])u(S,_);for(let S of ps){if(!S.nodeName)continue;let _=d.scene.getObjectByName(S.nodeName);_&&n.set(S.id,_)}for(let S of $v){let _=x.scene.getObjectByName(S);_&&(_.position.set(0,0,0),i.set(S,_))}let A=[];for(let S of tn)for(let _=0;_<4;_++){let M=`${S.id}_${_}`,T=S.slug==="can"&&_===0?"skin_01_hero08.png":`skin_${M}.png`;A.push(this.texLoader.loadAsync(`assets/textures/skins/${T}`).then(P=>{P.colorSpace=Ye,P.flipY=!1,P.wrapS=Jt,P.wrapT=Pn,P.anisotropy=8,r.set(M,P),h(`Skin ${M}`)}))}return await Promise.all(A),await Promise.all(a.map(async S=>{let _=await this.texLoader.loadAsync(S.file);_.colorSpace=S.linear?Cn:Ye,_.wrapS=Jt,_.wrapT=S.clampV?Pn:Jt,_.anisotropy=8,o.set(S.key,_),h(S.key)})),{characterTemplates:t,accessoryTemplates:n,toolroom:f.scene,fanTemplate:m.scene,startingGrid:{banks:b.scene,arch:y.scene,robots:v.scene},cyclone:w.scene,baler:E.scene,descentReceiver:p.scene,descentGranulator:g.scene,industrialKit:i,skinTextures:r,envTextures:o}}};var Ja=class{ctx=null;masterGain=null;musicGain=null;sfxGain=null;buffers=new Map;currentMusicSource=null;currentMusicKey=null;windSource=null;windGain=null;masterVol=.85;musicVol=.58;sfxVol=.82;muted=!1;audioFiles={music_menu:"assets/audio/music_menu.mp3",music_race:"assets/audio/music_race.mp3",impact_alu:"assets/audio/impact_alu.mp3",impact_glass:"assets/audio/impact_glass.mp3",impact_plastic:"assets/audio/impact_plastic.mp3",impact_foil_bag:"assets/audio/impact_foil_bag.mp3",jump:"assets/audio/jump.mp3",land:"assets/audio/land.mp3",dash:"assets/audio/dash.mp3",boost_pad:"assets/audio/boost_pad.mp3",sort_success:"assets/audio/sort_success.mp3",sort_wrong:"assets/audio/sort_wrong.mp3",countdown_beep:"assets/audio/countdown_beep.mp3",countdown_go:"assets/audio/countdown_go.mp3",checkpoint:"assets/audio/checkpoint.mp3",respawn:"assets/audio/respawn.mp3",finish_fanfare:"assets/audio/finish_fanfare.mp3",ui_hover:"assets/audio/ui_hover.mp3",ui_click:"assets/audio/ui_click.mp3",wind_descent:"assets/audio/wind_descent.mp3"};rawArrayBuffers=new Map;async preload(){await Promise.all(Object.entries(this.audioFiles).map(async([t,n])=>{try{let i=await fetch(qn(n));i.ok&&this.rawArrayBuffers.set(t,await i.arrayBuffer())}catch{}}));let e=()=>{this.ensureContext()};window.addEventListener("pointerdown",e,{once:!1}),window.addEventListener("keydown",e,{once:!1})}ensureContext(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.syncGains(),this.decodeAllLoaded()}return this.ctx.state==="suspended"&&this.ctx.resume(),!0}async decodeAllLoaded(){if(this.ctx){for(let[e,t]of this.rawArrayBuffers.entries())if(!this.buffers.has(e))try{let n=await this.ctx.decodeAudioData(t.slice(0));this.buffers.set(e,n)}catch{}this.currentMusicKey&&!this.currentMusicSource&&this.playMusic(this.currentMusicKey)}}syncGains(){if(!this.masterGain||!this.musicGain||!this.sfxGain||!this.ctx)return;let e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,e,.02),this.musicGain.gain.setTargetAtTime(this.musicVol,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVol,e,.02)}playMusic(e){if(this.currentMusicKey=e,!this.ensureContext()||!this.ctx||!this.musicGain)return;let t=this.buffers.get(e);if(!t)return;if(this.currentMusicSource){try{this.currentMusicSource.stop()}catch{}this.currentMusicSource.disconnect(),this.currentMusicSource=null}let n=this.ctx.createBufferSource();n.buffer=t,n.loop=!0,n.connect(this.musicGain),n.start(0),this.currentMusicSource=n}playSfx(e,t=1,n=1){if(!this.ensureContext()||!this.ctx||!this.sfxGain)return;let i=this.buffers.get(e);if(!i)return;let r=this.ctx.createBufferSource();r.buffer=i,r.playbackRate.value=n;let o=this.ctx.createGain();o.gain.value=t,r.connect(o),o.connect(this.sfxGain),r.start(0)}updateSpeedWind(e,t){if(!this.ctx||!this.sfxGain)return;let n=this.buffers.get("wind_descent");if(!n)return;(!this.windSource||!this.windGain)&&(this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,this.windGain.connect(this.sfxGain),this.windSource=this.ctx.createBufferSource(),this.windSource.buffer=n,this.windSource.loop=!0,this.windSource.connect(this.windGain),this.windSource.start(0));let i=Math.max(0,Math.min(1,(e-14.5)/11)),r=t?Math.max(.28,i*.65):i*.35;this.windGain.gain.setTargetAtTime(r,this.ctx.currentTime,.08),this.windSource.playbackRate.setTargetAtTime(.85+i*.55,this.ctx.currentTime,.08)}};var co=[[42,0],[102,-52],[157,5],[230,5],[304,-86],[403,-86],[490,-176],[591,-176],[675,-85],[778,-85],[866,0],[965,0],[1023,54],[1083,-29],[1157,78],[1230,92],[1420,92]];function yu(s){for(let e=1;e<co.length;e++){let[t,n]=co[e];if(s>t)continue;let[i,r]=co[e-1],o=Math.max(0,(s-i)/(t-i)),a=o*o*(3-2*o);return(r+(n-r)*a)*Math.PI/180}return co[co.length-1][1]*Math.PI/180}var Qi=new Float64Array(1379),yr=new Float64Array(Qi.length);yr[0]=-42;for(let s=1;s<Qi.length;s++){let e=yu(42+s-.5);Qi[s]=Qi[s-1]-Math.sin(e),yr[s]=yr[s-1]-Math.cos(e)}function Bt(s){let e=-s;if(e<=42)return{x:0,z:s,yaw:0};let t=Math.min(Qi.length-2,Math.floor(e)-42),n=e-42-t;return{x:Qi[t]+(Qi[t+1]-Qi[t])*n,z:yr[t]+(yr[t+1]-yr[t])*n,yaw:yu(e)}}function Yn(s){return-s<=42?0:yu(-s)}function dt(s,e,t,n){let i=Bt(n);return s.set(i.x+Math.cos(i.yaw)*e,t,i.z-Math.sin(i.yaw)*e),s}function vr(s,e){let t=(Yn(e-.35)-Yn(e+.35))/.7;return Math.max(.55,1+s*t)}var vu=[{id:1,name:"GRILLE DE D\xC9PART",subtitle:"TRI OR DIE \xB7 AR\xC8NE 01",zStart:19,zEnd:-36},{id:2,name:"CHICANES M\xC9CANIQUES",subtitle:"CELLULES DE COMPRESSION",zStart:-36,zEnd:-158},{id:3,name:"CONVOYEURS CROIS\xC9S",subtitle:"CONTREFLUX ET PASSERELLE EXPRESS",zStart:-158,zEnd:-296},{id:4,name:"GALERIES DE LEVAGE",subtitle:"PONTS MOBILES ET VOIES LAT\xC9RALES",zStart:-296,zEnd:-434},{id:5,name:"USINE DE TRI ROBOTIS\xC9E",subtitle:"PORTIQUES CITEO 3R",zStart:-434,zEnd:-604},{id:6,name:"VIRAGES DU COMPACTEUR",subtitle:"CROISEMENTS \xC0 ROULEAUX",zStart:-604,zEnd:-796},{id:7,name:"ASCENSION M\xC9CANIQUE",subtitle:"ESCALADE +32 M\xC8TRES",zStart:-796,zEnd:-964},{id:8,name:"LA DESCENTE \xC9CRASANTE",subtitle:"PLONG\xC9E HAUTE VITESSE",zStart:-964,zEnd:-1156},{id:9,name:"SPRINT FINAL & ARRIV\xC9E",subtitle:"QUALIFICATION FINALE",zStart:-1156,zEnd:-1385}],_u=12,Jf=-6.65,$f=7.8,Qf=[4,2,6,0,7,8,10,1,3,5,9,11],Qa=[...[-3.99,-2.66,-1.33,0,1.33,2.66,3.99].map(s=>({x:s,z:10.6})),...[-5.68,-3.42,-1.14,1.16,3.35].map(s=>({x:s,z:6.5}))],wt=-1335;function Ie(s,e,t,n,i,r,o,a,c=0,l="LR",h=!1,u=0){let d=c<0||u!==0?"conveyor_fwd":c>0?"conveyor_rev":h?"downhill":"concrete";return{id:s,section:e,xCenter:i,width:r,zStart:t,zEnd:n,yStart:o,yEnd:a,surface:d,conveyorVelZ:c,conveyorVelX:u,hasLeftRail:l.includes("L"),hasRightRail:l.includes("R"),isDownhill:h}}var Pt=[{id:"s1_start",section:1,xCenter:0,width:2*$f,zStart:19,zEnd:-10,yStart:0,yEnd:0,surface:"start_grid",hasLeftRail:!0,hasRightRail:!0},{id:"s1_ascent",section:1,xCenter:0,width:2*$f,zStart:-10,zEnd:-23,yStart:0,yEnd:3,surface:"start_ramp",hasLeftRail:!0,hasRightRail:!0},{id:"s1_land",section:1,xCenter:0,width:22,zStart:-23,zEnd:-36,yStart:3,yEnd:3,surface:"concrete",hasLeftRail:!0,hasRightRail:!0},Ie("s2_drop",2,-36,-56,0,15,3,0),Ie("s2_machine_run",2,-56,-102,-.8,13.8,0,0),Ie("s2_cross_load",2,-102,-122,0,14,0,0,0,"LR",!1,2.8),Ie("s2_roller_rise",2,-122,-144,1.2,13.8,0,2),Ie("s2_split_apron",2,-144,-162,0,17.4,2,2),Ie("s3_conv_L",3,-162,-250,-5.5,5.9,2,2,-3.25,"L"),Ie("s3_conv_R",3,-162,-203,5.5,6.2,2,2,-1.5,"R"),Ie("s3_conv_R_reverse",3,-208,-250,5.5,6.2,2,2,1.75,"R"),Ie("s3_transfer",3,-202.9,-208.1,2.4,12.3,2,2,0,"R",!1,-2.9),Ie("s3_short_launch",3,-162,-186,0,4.6,2,3.2,-3.6,""),Ie("s3_short_span",3,-190,-224,0,4.6,3.48,3.65,-4.8,""),Ie("s3_short_return",3,-228,-254,0,4.6,3.4,2.35,-4.4,""),Ie("s3_lower_feed",3,-250,-270,0,17.4,2,4),Ie("s3_gate_deck",3,-270,-298,0,19,4,4),...[-4.9,4.9].flatMap((s,e)=>[Ie(`s4_gallery_${e}`,4,-298,-337,s,5.8,4,4.6,e?-1.5:-2,e?"R":"L"),Ie(`s4_gallery_rise_${e}`,4,-337,-382,s,5.8,4.6,6.5,0,e?"R":"L"),Ie(`s4_gallery_out_${e}`,4,-382,-405,s,6.1,6.5,6.6,-2.1,e?"R":"L")]),Ie("s4_short_in",4,-298,-321,0,4.5,4,5.1,-3.5,""),Ie("s4_short_bridge",4,-354,-375,0,4.6,5.8,6.4,-4.4,""),Ie("s4_short_out",4,-379,-407,0,4.6,6.48,6.6,-4.2,""),Ie("s4_factory_dock",4,-405,-434,0,20.4,6.6,7),Ie("s5_hall_in",5,-434,-516,0,20.8,7,7),Ie("s5_belt_C",5,-439,-522,0,4.8,7.07,7.07,-3.2,""),Ie("s5_hall_gates",5,-516,-574,0,26,7,7),...[-8.5,8.5].map((s,e)=>Ie(`s5_belt_feed_${e}`,5,-516,-545,s,4.9,7.05,7.26,-2.25,"")),Ie("s5_exit_ramp",5,-574,-604,0,16,7,9),Ie("s6_approach",6,-604,-640,.9,14.3,9,9.5),Ie("s6_cross_A",6,-640,-652,.9,14.3,9.5,9.7,0,"LR",!1,-3.6),Ie("s6_collar",6,-652,-689,2.3,13.5,9.7,10.2),Ie("s6_pit_apron",6,-689,-694,0,17,10.2,10.2+5/90),Ie("s6_transfer_pit",6,-694,-710.8,2.05,12.9,10.2+5/90,10.2+21.8/90,0,"R"),Ie("s6_return_in",6,-694,-700,-6.8,3.4,10.2+5/90,8.96,-1.8,"L"),Ie("s6_return_drum",6,-700,-704.8,-6.8,3.4,8.96,8.96,-2.8,"L"),Ie("s6_return_out",6,-704.8,-710.8,-6.8,3.4,8.96,10.2+21.8/90,-2,"L"),Ie("s6_pit_merge",6,-710.8,-716,0,17,10.2+21.8/90,10.5),Ie("s6_cross_B",6,-716,-729,-1.3,14.5,10.5,10.6,0,"LR",!1,4),Ie("s6_outfeed",6,-729,-765,-1.3,13.5,10.6,11),Ie("s6_service_dock",6,-765,-796,0,15.8,11,11),...[-4.6,4.6].map((s,e)=>Ie(`s7_hoist_lower_${e}`,7,-796,-844,s,6.3,11,18,e?-3.3:-3.8,e?"R":"L")),Ie("s7_short_lift_in",7,-796,-817,0,3.7,11,14.45,-4.5,""),Ie("s7_short_lift_out",7,-821,-844,0,3.7,14.65,18,-4.5,""),Ie("s7_terrace",7,-844,-867,0,16,18,18),Ie("s7_stairs_left",7,-867,-916,-4.3,6.4,18,25,-3.9,"L"),Ie("s7_stairs_right",7,-867,-916,4.3,6.4,18,25,-2.4,"R"),Ie("s7_upper_exchange",7,-916,-931,0,15.9,25,25),Ie("s7_hoist_ramp",7,-931,-950,-.8,13.2,25,32,-3.5),Ie("s7_summit",7,-950,-964,0,16.4,32,32),Ie("s8_crest",8,-964,-983,0,16.4,32,29.8,0,"LR",!0),Ie("s8_bank_L",8,-983,-1044,-4.5,6.8,29.8,18.1,0,"L",!0),Ie("s8_bank_R",8,-983,-1044,4.5,6.8,29.8,18.1,-2.2,"R",!0),Ie("s8_short_drop",8,-987,-1008,0,3.8,29.12,25,-4,"",!0),Ie("s8_short_land",8,-1012,-1046,0,3.8,23.85,17.6,-4,"",!0),Ie("s8_exchange",8,-1044,-1074,0,16.3,18.1,12.35,0,"LR",!0),Ie("s8_sluice",8,-1074,-1118,1.3,14.1,12.35,3.85,0,"LR",!0),Ie("s8_runoff",8,-1118,-1141,-.8,15.1,3.85,2.15,0,"LR",!0),Ie("s8_final_collar",8,-1141,-1156,0,17,2.15,2),Ie("s9_entry",9,-1156,-1188,0,17,2,2),Ie("s9_side_L",9,-1188,-1248,-5.35,6.1,2,2,-1.1,"L"),Ie("s9_side_R",9,-1188,-1248,5.35,6.1,2,2,-1.1,"R"),Ie("s9_short_C",9,-1192.2,-1243.8,0,4.2,2.55,2.55,-4.6,""),Ie("s9_rise",9,-1248,-1320,0,20.6,2,4),{...Ie("s9_finish",9,-1320,-1385,0,22,4,4),surface:"finish"}],Si=[{id:"mp_short_shuttle",xBase:0,yBase:5.27,zStart:-324.3,zEnd:-337.5,width:4.5,moveAxis:"x",amplitude:1.18,freq:.31,phase:.3},{id:"mp_short_lift",xBase:0,yBase:5.49,zStart:-340.7,zEnd:-351,width:4.55,moveAxis:"y",amplitude:.31,freq:.45,phase:1.1}],gs=[{id:"b_s2_1",x:-4.5,yBase:1.65,z:-45,width:4.6,height:1.9,depth:1.5,style:"hazard"},{id:"b_s2_2",x:4.6,yBase:0,z:-72,width:4.5,height:1.9,depth:1.5,style:"hazard"},{id:"b_s2_3",x:-3.9,yBase:0,z:-96,width:3.7,height:1.2,depth:1.5,style:"emerald"},{id:"b_s3_h1",x:-5.5,yBase:2,z:-186,width:3.25,height:.82,depth:.8,style:"hazard"},{id:"b_s3_h2",x:-5.6,yBase:2,z:-230,width:3.75,height:.82,depth:.8,style:"hazard"},{id:"b_s3_h3",x:0,yBase:3.55,z:-212,width:3.1,height:.65,depth:.8,style:"emerald"},{id:"b_s5_divL",x:-4.2,yBase:7,z:-550,width:1.1,height:4.8,depth:18,style:"divider"},{id:"b_s5_divR",x:4.2,yBase:7,z:-550,width:1.1,height:4.8,depth:18,style:"divider"},{id:"b_s6_1",x:6.5,yBase:9.9,z:-668,width:3.2,height:2,depth:1.6,style:"hazard"},{id:"b_s6_2",x:-5.8,yBase:10.75,z:-746,width:3.25,height:2,depth:1.6,style:"hazard"},{id:"b_s8_1",x:-6.65,yBase:26.9,z:-998,width:2.4,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_2",x:6.6,yBase:21.96,z:-1024,width:2.4,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_3",x:0,yBase:16.56,z:-1052,width:3.8,height:2.2,depth:1.6,style:"emerald"},{id:"b_s8_4L",x:-4.8,yBase:10.8,z:-1082,width:2.7,height:2.2,depth:1.6,style:"hazard"},{id:"b_s8_4R",x:6.7,yBase:10.8,z:-1082,width:2.5,height:2.2,depth:1.6,style:"hazard"}],xs=[{id:"sw_s2_1",x:0,yBase:3,z:-30,armRadius:4.15,angularVel:1.75},{id:"sw_s2_2",x:-2.9,yBase:0,z:-84,armRadius:2.35,angularVel:-1.85},{id:"sw_s3_R",x:6.7,yBase:2,z:-216,armRadius:2.05,angularVel:2.05,scale:.76},{id:"sw_s6_E",x:-2.4,yBase:9.75,z:-656,armRadius:2.75,angularVel:-1.9},{id:"sw_s6_W",x:2.9,yBase:10.66,z:-735,armRadius:2.55,angularVel:1.9},{id:"sw_s7_1",x:-4.7,yBase:18,z:-854,armRadius:2.8,angularVel:1.95},{id:"sw_s8_1",x:-5.8,yBase:24.43,z:-1011,armRadius:2.25,angularVel:2.15},{id:"sw_s8_2",x:4.2,yBase:13.51,z:-1068,armRadius:3.2,angularVel:-2.2},{id:"sw_s9_L",x:-6.7,yBase:2,z:-1218,armRadius:2,angularVel:2.1,scale:.78},{id:"sw_s9_R",x:6.7,yBase:2,z:-1218,armRadius:2,angularVel:-2.1,scale:.78}],Ti=[{id:"cargo_s3_merge",cargo:"CARDBOARD",xBase:.2,yBase:2,z:-206,width:1.85,height:.8,depth:1.4,amplitudeX:4.8,freq:.31,phase:.8},{id:"cargo_s3_left",cargo:"CARDBOARD",xBase:-5.7,yBase:2,z:-177,width:1.35,height:.82,depth:1.35,amplitudeX:1.4,freq:.34,phase:1.4},{id:"pb_s2_1",cargo:"CARDBOARD",xBase:-1.1,yBase:0,z:-111,width:2.25,height:.91,depth:1.45,amplitudeX:4.2,freq:.32,phase:0},{id:"pb_s2_2",cargo:"CARDBOARD",xBase:1.4,yBase:0,z:-120,width:2.45,height:.92,depth:1.5,amplitudeX:3.9,freq:.37,phase:3.14},{id:"pb_s5_1",cargo:"CARDBOARD",xBase:-6,yBase:7,z:-464,width:2.6,height:1,depth:1.6,amplitudeX:4.5,freq:.5,phase:.5},{id:"pb_s5_2",cargo:"CARDBOARD",xBase:6,yBase:7,z:-504,width:2.4,height:.94,depth:1.6,amplitudeX:4.5,freq:.5,phase:3.6},{id:"pb_s6_C",xBase:0,yBase:10.55,z:-722,width:2.65,height:.88,depth:1.55,amplitudeX:5.1,freq:.3,phase:1.2},{id:"pb_s7_1",cargo:"CARDBOARD",xBase:-4.8,yBase:19.86,z:-880,width:1.8,height:.8,depth:1.25,amplitudeX:1.4,freq:.35,phase:0},{id:"pb_s7_2",cargo:"CARDBOARD",xBase:4.8,yBase:22.43,z:-898,width:1.8,height:.8,depth:1.25,amplitudeX:1.4,freq:.35,phase:3.14},{id:"pb_s7_3",cargo:"CARDBOARD",xBase:0,yBase:25,z:-922,width:2.45,height:.9,depth:1.5,amplitudeX:4.5,freq:.35,phase:1.57},{id:"pb_s8_cargo",cargo:"CARDBOARD",xBase:2.5,yBase:7.71,z:-1098,width:2,height:.81,depth:1.5,amplitudeX:4.4,freq:.34,phase:2.2}],ys=[{id:"rol_s6_E",x:5.5,yCenter:10.29,z:-680,width:5.8,radius:.52,spinSpeed:5.5},{id:"rol_s6_W",x:-4.5,yCenter:11.25,z:-758,width:5.6,radius:.52,spinSpeed:-5.5},{id:"rol_s7_1",x:4.6,yCenter:14.05,z:-814,width:4.2,radius:.54,spinSpeed:5.5},{id:"rol_s7_2",x:-4.6,yCenter:16.65,z:-832,width:4.2,radius:.54,spinSpeed:-5.5}],vs=[{id:"rob_start_L",xBase:-13.2,yBase:2.2,zBase:-9.5,facingYaw:-1.15,sweepAmpYaw:.45,freq:.35,phase:0,reachRadius:3.6,decorativeOnly:!0},{id:"rob_start_R",xBase:13.2,yBase:2.2,zBase:-9.5,facingYaw:1.15,sweepAmpYaw:.45,freq:.35,phase:2.1,reachRadius:3.6,decorativeOnly:!0},{id:"rob_s5_1",xBase:-8.6,yBase:7,zBase:-454,facingYaw:Math.PI*.5,sweepAmpYaw:.72,freq:.46,phase:0,reachRadius:3.5},{id:"rob_s5_2",xBase:8.6,yBase:7,zBase:-480,facingYaw:-Math.PI*.5,sweepAmpYaw:.72,freq:.46,phase:1.8,reachRadius:3.5},{id:"rob_s5_3",xBase:-8.6,yBase:7,zBase:-508,facingYaw:Math.PI*.5,sweepAmpYaw:.75,freq:.5,phase:3.1,reachRadius:3.5},{id:"rob_s5_4",xBase:0,yBase:7,zBase:-528,facingYaw:0,sweepAmpYaw:.95,freq:.54,phase:.9,reachRadius:3.4}],lo=[{id:"fan_s2_scenic",x:-14.2,yBase:1,z:-68,rotY:1.35,spinSpeed:4.2,windForceX:0,windForceZ:0,windRange:0},{id:"fan_s4_L",x:-13.5,yBase:4.2,z:-338,rotY:1.57,spinSpeed:4.8,windForceX:2.4,windForceZ:0,windRange:14},{id:"fan_s4_R",x:13.5,yBase:5.4,z:-366,rotY:-1.57,spinSpeed:4.8,windForceX:-2.4,windForceZ:0,windRange:14},{id:"fan_s6_E",x:20.5,yBase:9.8,z:-668,rotY:-1.57,spinSpeed:5.2,windForceX:-3.2,windForceZ:0,windRange:15},{id:"fan_s7_wind",x:-12.8,yBase:18,z:-854,rotY:1.57,spinSpeed:5.4,windForceX:3.4,windForceZ:0,windRange:16},{id:"fan_s8_L",x:-14.5,yBase:20,z:-1036,rotY:.85,spinSpeed:6.2,windForceX:0,windForceZ:0,windRange:0},{id:"fan_s8_R",x:14.5,yBase:10,z:-1090,rotY:-.85,spinSpeed:6.2,windForceX:0,windForceZ:0,windRange:0}],_s=[{id:"bp_s2_apex",x:-3.2,y:.04,z:-70,width:3.4,length:4.8},{id:"bp_s3_mid",x:0,y:3.02,z:-236,width:3.6,length:4.8},{id:"bp_s4_risk",x:0,y:6.13,z:-364,width:3.4,length:4.6},{id:"bp_s6_apex",x:4.1,y:9.96,z:-668,width:3.4,length:4.8},{id:"bp_s7_top",x:0,y:32.04,z:-958,width:4.4,length:4.8},{id:"bp_s8_1",x:5.6,y:28.1,z:-992,width:3.6,length:5.4,slopePitchRad:-.19},{id:"bp_s8_2",x:-5.6,y:19.67,z:-1036,width:3.6,length:5.4,slopePitchRad:-.19},{id:"bp_s8_3",x:1.3,y:10.28,z:-1085,width:4,length:5.6,slopePitchRad:-.19},{id:"bp_s9_short",x:0,y:2.65,z:-1218,width:3.6,length:5},{id:"bp_s9_finL",x:-5.4,y:3.72,z:-1308,width:3.6,length:5,slopePitchRad:.028},{id:"bp_s9_finR",x:5.4,y:3.72,z:-1308,width:3.6,length:5,slopePitchRad:.028}],gn=[{id:"sp_s3_jaune",x:-5.5,yBase:4,z:-286,width:7.4,height:4.6,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s3_reemploi",x:5.5,yBase:4,z:-286,width:7.4,height:4.6,kind:"REEMPLOI",label:"R\xC9EMPLOI"},{id:"sp_s5_jaune",x:-8.5,yBase:7,z:-550,width:7.4,height:5.2,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s5_optique",x:0,yBase:7,z:-550,width:7.2,height:5.2,kind:"OPTIQUE",label:"TRI OPTIQUE"},{id:"sp_s5_reemploi",x:8.5,yBase:7,z:-550,width:7.4,height:5.2,kind:"REEMPLOI",label:"R\xC9EMPLOI"},{id:"sp_s9_jaune",x:-5.8,yBase:3,z:-1282,width:7.8,height:4.8,kind:"BAC_JAUNE",label:"BAC JAUNE"},{id:"sp_s9_reemploi",x:5.8,yBase:3,z:-1282,width:7.8,height:4.8,kind:"REEMPLOI",label:"R\xC9EMPLOI"}],ho=[{id:"tok_01",x:4.2,y:2.675,z:-42},{id:"tok_02",x:-4.2,y:.8,z:-70},{id:"tok_03",x:0,y:2.8,z:-140},{id:"tok_04",x:-7.6,y:2.9,z:-172},{id:"tok_05",x:7.6,y:2.9,z:-192},{id:"tok_06",x:0,y:2.9,z:-220},{id:"tok_07",x:-6.4,y:5.2,z:-312},{id:"tok_08",x:6.4,y:5.2,z:-312},{id:"tok_09",x:0,y:6.5,z:-364},{id:"tok_10",x:-5.2,y:7.9,z:-468},{id:"tok_11",x:5.2,y:7.9,z:-498},{id:"tok_12",x:0,y:7.9,z:-518},{id:"tok_13",x:9,y:10.6,z:-662},{id:"tok_14",x:-9,y:11.6,z:-742},{id:"tok_15",x:-7.8,y:15.2,z:-820},{id:"tok_16",x:7.8,y:15.2,z:-820},{id:"tok_17",x:0,y:22.2,z:-888},{id:"tok_18",x:-4.5,y:24.8,z:-1006},{id:"tok_19",x:4.5,y:15.5,z:-1058},{id:"tok_20",x:0,y:3.5,z:-1218}],wi=[{index:0,name:"Grille de D\xE9part",zTrigger:16,respawnX:0,respawnY:.6,respawnZ:10},{index:1,name:"Sortie des Chicanes",zTrigger:-142,respawnX:0,respawnY:2.6,respawnZ:-140},{index:2,name:"Ponts Convoyeurs",zTrigger:-278,respawnX:0,respawnY:4.6,respawnZ:-276},{index:3,name:"Usine de Tri CITEO",zTrigger:-422,respawnX:0,respawnY:7.6,respawnZ:-420},{index:4,name:"Virages du Compacteur",zTrigger:-594,respawnX:0,respawnY:9.6,respawnZ:-592},{index:5,name:"Pied de l\u2019Ascension",zTrigger:-788,respawnX:0,respawnY:11.6,respawnZ:-786},{index:6,name:"Sommet +32m (Descente)",zTrigger:-954,respawnX:0,respawnY:32.6,respawnZ:-954},{index:7,name:"Sprint Final",zTrigger:-1150,respawnX:0,respawnY:2.6,respawnZ:-1150}];var Jv=new Vi(-1,1,1,-1,0,1),bu=class extends ut{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},Qv=new bu,_r=class{constructor(e){this._mesh=new Se(Qv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Mu=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,jv=`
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
`,e_=`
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
`,t_=`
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
`,ja=class{color=new En(1,1,{type:$i,samples:4,depthTexture:new or(1,1,xi)});contact=new En(1,1,{minFilter:Yt,magFilter:Yt,depthBuffer:!1});reflection=new En(1,1,{type:$i,depthBuffer:!1,minFilter:en,magFilter:en});reflectionMaterial;gloss;clearColor=new he;depthPixel=new ee;contactPixel=new ee;reflectionPixel=new ee;focusBand=new D;blurBand=new D;blurPixelDensity=1;projectionScale=new ee;ambient;output;deckProbes=Pt.filter(e=>e.surface==="start_grid"||e.surface==="start_ramp"||e.isDownhill).flatMap(e=>{let t=e.zStart-e.zEnd,n=e.isDownhill?Math.ceil(t/4):1,i=(e.yEnd-e.yStart)/-t;return Array.from({length:n},(r,o)=>{let a=e.zStart-t*(o+.5)/n,c=dt(new D,e.xCenter,e.yStart+i*(a-e.zStart),a),l=Yn(a);return{station:a,center:new ct(c.x,c.y,c.z,t*.5/n+.16),frame:new ct(Math.cos(l),Math.sin(l),e.width*.5,i)}})});station=0;probeBand=1/0;constructor(e){this.ambient=new _r(new Vt({vertexShader:Mu,fragmentShader:jv,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{cameraDepth:{value:this.color.depthTexture},inverseProjection:{value:e.projectionMatrixInverse},depthPixel:{value:this.depthPixel},projectionScale:{value:this.projectionScale},startContact:{value:0}}})),this.reflectionMaterial=new Vt({vertexShader:Mu,fragmentShader:e_,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{sceneColor:{value:this.color.texture},sceneDepth:{value:this.color.depthTexture},inverseProjection:{value:e.projectionMatrixInverse},projection:{value:e.projectionMatrix},cameraWorld:{value:e.matrixWorld},depthPixel:{value:this.depthPixel},deckPlanes:{value:Array.from({length:20},()=>new ct)},deckFrames:{value:Array.from({length:20},()=>new ct)},deckCount:{value:0}}}),this.gloss=new _r(this.reflectionMaterial),this.output=new _r(new Vt({vertexShader:Mu,fragmentShader:t_,depthTest:!1,depthWrite:!1,uniforms:{sceneColor:{value:this.color.texture},sceneDepth:{value:this.color.depthTexture},contactLight:{value:this.contact.texture},contactPixel:{value:this.contactPixel},floorReflection:{value:this.reflection.texture},reflectionPixel:{value:this.reflectionPixel},nearClip:{value:e.near},farClip:{value:e.far},depthPixel:{value:this.depthPixel},focusBand:{value:this.blurBand}}}))}setCourseStation(e){this.station=e;let t=Math.floor(e/7);if(t===this.probeBand)return;this.probeBand=t;let n=e-13,i=this.deckProbes.filter(o=>Math.abs(o.station-n)<38).sort((o,a)=>Math.abs(o.station-n)-Math.abs(a.station-n)).slice(0,20),r=this.reflectionMaterial.uniforms;r.deckCount.value=i.length,i.forEach((o,a)=>{r.deckPlanes.value[a].copy(o.center),r.deckFrames.value[a].copy(o.frame)})}setFocusBand(e,t,n){this.focusBand.set(e,t,n)}resize(e,t){this.blurPixelDensity=t/1080;let n=Math.ceil(e/2),i=Math.ceil(t/2);this.color.setSize(e,t),this.contact.setSize(n,i),this.reflection.setSize(Math.ceil(e/3),Math.ceil(t/3)),this.reflectionPixel.set(1/this.reflection.width,1/this.reflection.height),this.depthPixel.set(1/e,1/t),this.contactPixel.set(1/n,1/i)}render(e,t,n,i){let r=e.info.autoReset;e.info.autoReset=!1,e.info.reset();try{e.setRenderTarget(this.color),e.render(t,n);let o=n.projectionMatrix.elements;this.projectionScale.set(o[0],o[5]),this.ambient.material.uniforms.startContact.value=Re.smoothstep(this.station,-48,-20),e.setRenderTarget(this.contact),this.ambient.render(e),e.setRenderTarget(this.reflection),e.getClearColor(this.clearColor);let a=e.getClearAlpha();if(e.setClearColor(0,0),e.clear(),e.setClearColor(this.clearColor,a),this.station>-38||this.station<-938&&this.station>-1140){let c=e.autoClear;e.autoClear=!1;try{this.gloss.render(e)}finally{e.autoClear=c}}e.setRenderTarget(null),this.blurBand.copy(this.focusBand),this.blurBand.z*=i?this.blurPixelDensity:0,this.output.render(e)}finally{e.setRenderTarget(null),e.info.autoReset=r}}};var ec=class{renderer;scene;camera;sunLight;rimLight;hemiLight;quality="HIGH";detail=new Za;softwareGL;depthOfFieldEnabled=!0;contactLighting;practical=new dr(16757598,0,18,2);locations=[{x:0,y:8.4,z:-5.28,power:105},{x:-3.5,y:14.6,z:-513,power:86},{x:0,y:14.54,z:-548.86,power:89},{x:-3,y:31.7,z:-1094,power:120},{x:0,y:13.36,z:-1123.2,power:105}];drawingBuffer=new ee;sunOffset=new D(-43,47,26);startSunOffset=new D(-34,32,29);sunBaseColor=new he(16772558);startSunColor=new he(16772046);skyBaseColor=new he(15529727);startSkyColor=new he(13756159);bounceBaseColor=new he(8492679);startBounceColor=new he(12299410);constructor(e){this.renderer=new fa({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});let t=this.renderer.getContext(),n=t.getExtension("WEBGL_debug_renderer_info"),i=n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):"";this.softwareGL=/swiftshader|llvmpipe|softpipe|software rasterizer/i.test(i),this.renderer.outputColorSpace=Ye,this.renderer.toneMapping=Th,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Eh,this.scene=new Kr,this.scene.background=new he(2656492),this.scene.fog=new pa(12310236,.0036),this.camera=new qt(55,16/9,.25,2800),this.contactLighting=new ja(this.camera),this.hemiLight=new Ua(15529727,10525068,.78),this.scene.add(this.hemiLight),this.sunLight=new ds(16773596,2.76),this.sunLight.position.copy(this.sunOffset),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=165;let r=31;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-3e-4,this.sunLight.shadow.normalBias=.018,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new ds(14478079,.57),this.rimLight.position.set(42,23,-31),this.scene.add(this.rimLight,this.practical),this.buildProceduralEnvironmentMap(),this.softwareGL?this.setQuality("PERFORMANCE"):this.handleResize(),window.addEventListener("resize",()=>this.handleResize())}buildProceduralEnvironmentMap(){let e=new rr(this.renderer);e.compileEquirectangularShader();let t=new Kr,n=new yi(42,32,20),i=n.attributes.position,r=[],o=new he(3635387),a=new he(8959459),c=new he(14479615),l=new he(3554629),h=new he(47224),u=new he;for(let p=0;p<i.count;p++){let g=i.getY(p)/42,b=i.getX(p)/42;g>=0?g<.25?u.copy(c).lerp(a,g/.25):u.copy(a).lerp(o,Math.pow((g-.25)/.75,.75)):(u.copy(c).lerp(l,Math.min(1,Math.abs(g)*3.2)),Math.abs(b)>.52&&u.lerp(h,.16)),r.push(u.r,u.g,u.b)}n.setAttribute("color",new Xe(r,3));let d=new Dt({vertexColors:!0,side:Gt});t.add(new Se(n,d));let f=new Se(new yi(4.4,16,12),new Dt({color:new he(7.2,6.6,5.2)}));f.position.set(19,28,20),t.add(f);let m=new Dt({color:new he(1.65,1.72,1.82),side:Ft});for(let[p,g,b,y]of[[-24,10,-18,.6],[26,9,-20,-.6],[0,12,-32,0]]){let v=new Se(new Qe(18,6),m);v.position.set(p,g,b),v.rotation.y=y,t.add(v)}let x=e.fromScene(t,.02);this.scene.environment=x.texture,this.scene.environmentIntensity=.53,n.dispose(),d.dispose(),m.dispose(),e.dispose()}setQuality(e){this.quality=e,this.detail.setFluid(e==="PERFORMANCE"),e==="HIGH"?(this.renderer.shadowMap.enabled=!0,this.sunLight.shadow.mapSize.set(2048,2048)):e==="MEDIUM"?(this.renderer.shadowMap.enabled=!0,this.sunLight.shadow.mapSize.set(1024,1024)):this.renderer.shadowMap.enabled=!1,this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null,this.handleResize()}updateSunTarget(e,t,n){this.contactLighting.setCourseStation(n);let i=Math.round(e*2)*.5,r=Math.round(t*2)*.5,o=Math.round(n*2)*.5-9;dt(this.sunLight.target.position,i,r,o),this.sunLight.target.updateMatrixWorld();let a=Re.smoothstep(n,-44,-13);this.scene.fog.density=Re.lerp(.00225,.0036,a),this.sunLight.position.copy(this.sunOffset).lerp(this.startSunOffset,a),this.sunLight.position.add(this.sunLight.target.position),this.sunLight.color.copy(this.sunBaseColor).lerp(this.startSunColor,a),this.sunLight.intensity=Re.lerp(2.76,3.05,a),this.hemiLight.color.copy(this.skyBaseColor).lerp(this.startSkyColor,a),this.scene.environmentRotation.y=-1.34*a,this.hemiLight.groundColor.copy(this.bounceBaseColor).lerp(this.startBounceColor,a);let c=this.locations[0];for(let l of this.locations)Math.abs(n-l.z)<Math.abs(n-c.z)&&(c=l);dt(this.practical.position,c.x,c.y,c.z),this.practical.intensity=c.power*(1-Re.smoothstep(Math.abs(n-c.z),21,43))}handleResize(){let e=window.innerWidth||1920,t=window.innerHeight||1080;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix();let n=this.quality==="HIGH"?2:this.quality==="MEDIUM"?1.5:1,i=this.quality==="HIGH"?3686400:this.quality==="MEDIUM"?2304e3:this.softwareGL?32e4:1048576;if(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n,Math.sqrt(i/(e*t)))),this.renderer.setSize(e,t,!1),this.quality==="HIGH"){let r=this.renderer.getDrawingBufferSize(this.drawingBuffer);this.contactLighting.resize(r.x,r.y)}}setDepthOfField(e,t=0,n=0){if(e==="off"){this.contactLighting.setFocusBand(0,0,0);return}if(e==="garage"){this.contactLighting.setFocusBand(8,36,5.2);return}let i=Math.min(n,35);this.contactLighting.setFocusBand(Re.lerp(65+.65*i,38,t),Re.lerp(145+1.4*i,87,t),Re.lerp(1.55,4.6,t))}render(){this.detail.update(this.camera),this.quality==="HIGH"?this.contactLighting.render(this.renderer,this.scene,this.camera,this.depthOfFieldEnabled):this.renderer.render(this.scene,this.camera)}};var _e={fixedDt:.016666666666666666,substeps:2,colliderRadius:.46,colliderHeight:1.2,runSpeed:12.6,backwardSpeed:7.2,groundAccel:58,groundBrake:68,airAccel:26,lateralResponsiveness:15,gravityUp:26,gravityDown:29.5,jumpVelocity:9.3,coyoteTime:.11,jumpBufferTime:.12,dashSpeed:26,dashDuration:.2,dashCooldown:1.5,padBoostSpeed:23.2,padBoostDuration:.85,portalSuperBoostSpeed:24.8,portalSuperBoostDuration:1.25,downhillTargetSpeed:20.8,downhillMaxBoostSpeed:25.8,downhillSlopeGravityPush:16.5,groundSnapDistance:.42,racerBounceRestitution:.52,racerPushImpulse:6.2,maxKnockbackSpeed:18.5,hitStunDuration:.22,fallAbyssMargin:9.5};function uo(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=Math.sin(t),i=Math.cos(t)*s.freq*Math.PI*2,r=s.moveAxis==="x"?s.xBase+n*s.amplitude:s.xBase,o=s.moveAxis==="y"?s.yBase+n*s.amplitude:s.yBase,a=s.moveAxis==="x"?i*s.amplitude:0,c=s.moveAxis==="y"?i*s.amplitude:0;return{x:r,y:o,vx:a,vy:c}}function fo(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=s.xBase+Math.sin(t)*s.amplitudeX,i=Math.cos(t)*s.freq*Math.PI*2*s.amplitudeX;return{x:n,vx:i}}function po(s,e){let t=e*s.freq*Math.PI*2+s.phase,n=s.facingYaw+Math.sin(t)*s.sweepAmpYaw,i=.5+.5*Math.sin(t*2),r=s.reachRadius*(.82+.18*Math.cos(t)),o=Math.sin(n),a=Math.cos(n),c=s.xBase+o*r,l=s.zBase+a*r,h=s.yBase+.65+(1-i)*1.45;return{yaw:n,dip:i,clawX:c,clawY:h,clawZ:l,dirX:o,dirZ:a}}function Sn(s,e,t,n=1/0){let i=-9999,r=!1,o=0,a=0,c=0,l=0,h=!1,u=0,d=.26;for(let f=0;f<Pt.length;f++){let m=Pt[f];if(e<=m.zStart+d&&e>=m.zEnd-d){let x=m.width*.5+d;if(Math.abs(s-m.xCenter)<=x){let p=m.zStart-m.zEnd,g=p>.001?Math.min(1,Math.max(0,(m.zStart-e)/p)):0,b=m.yStart+g*(m.yEnd-m.yStart);b>=i&&b<=n&&(i=b,r=!0,o=m.conveyorVelX??0,a=m.conveyorVelZ??0,c=0,l=0,h=!!m.isDownhill,u=p>.001?(m.yEnd-m.yStart)/-p:0)}}}for(let f=0;f<Si.length;f++){let m=Si[f];if(e<=m.zStart+d&&e>=m.zEnd-d){let x=uo(m,t);Math.abs(s-x.x)<=m.width*.5+d&&x.y>=i&&x.y<=n&&(i=x.y,r=!0,o=0,a=0,c=x.vx,l=x.vy,h=!1,u=0)}}return{found:r,y:i,convVx:o,convVz:a,platVx:c,platVy:l,isDownhill:h,slopeDyDz:u}}var tc=class{events=[];createRacerState(e,t,n,i,r,o,a,c){return{index:e,isPlayer:t,callsign:n,faction:tn[i],skinIndex:r,accessoryIndex:o,x:a,y:0,z:c,vx:0,vy:0,vz:0,facingYaw:0,grounded:!0,onDownhill:!1,coyoteTimer:_e.coyoteTime,jumpBufferTimer:0,dashTimer:0,dashCooldownTimer:0,boostTimer:0,boostTargetSpeed:0,hitStunTimer:0,obstacleRecoveryTimer:0,respawnInvulnTimer:0,boostEnergy:2,draftStrength:0,triScore:0,correctSorts:0,checkpointIndex:0,bestProgressZ:c,progressMetric:0,finished:!1,finishTime:0,finalRank:0,liveRank:e+1,usedPortals:new Set,collectedTokens:new Set,impactWobble:0,squash:0,bumpCooldown:0}}step(e,t,n,i,r){this.events.length=0;let o=i/_e.substeps;r&&this.updateDraft(e,i);for(let a=0;a<_e.substeps;a++){let c=n-i+(a+1)*o;for(let l=0;l<e.length;l++)this.stepSingleRacer(e[l],t[l],c,o,r&&a===0,r);this.resolveRacerToRacerCollisions(e)}return this.updateRankings(e),this.events}updateDraft(e,t){for(let n of e){let i=0;if(!n.finished&&n.grounded&&n.vz<-8&&n.hitStunTimer<=0)for(let r of e){let o=n.z-r.z,a=Math.abs(r.x-n.x);o<2||o>8||a>=.9||Math.abs(r.y-n.y)>=1.4||r.finished||r.vz>-9||(i=Math.max(i,(1-a/.9)*Math.min(1,(8-o)/2)))}n.draftStrength+=(i-n.draftStrength)*Math.min(1,5*t)}}stepSingleRacer(e,t,n,i,r,o){if(e.dashCooldownTimer=Math.max(0,e.dashCooldownTimer-i),e.hitStunTimer=Math.max(0,e.hitStunTimer-i),e.obstacleRecoveryTimer=Math.max(0,e.obstacleRecoveryTimer-i),e.respawnInvulnTimer=Math.max(0,e.respawnInvulnTimer-i),e.bumpCooldown=Math.max(0,e.bumpCooldown-i),e.impactWobble=Math.max(0,e.impactWobble-i*e.faction.animStyle.wobbleDecay),e.squash+=(0-e.squash)*Math.min(1,i*12),o&&!e.finished&&(e.boostEnergy=Math.min(5,e.boostEnergy+i*.14)),!o){let A=Sn(e.x,e.z,n);A.found&&(e.y=A.y),e.vx=0,e.vy=0,e.vz=0;return}if(e.finished){e.vx*=Math.max(0,1-i*2.8),e.vz*=Math.max(0,1-i*1.9),e.x+=e.vx*i,e.z=Math.max(-1380,e.z+e.vz*i);let A=Sn(e.x,e.z,n);A.found&&e.y<=A.y+.4?(e.y=A.y,e.vy=0,e.grounded=!0):(e.vy-=_e.gravityDown*i,e.y+=e.vy*i);return}r&&(t.jumpPressed&&(e.jumpBufferTimer=_e.jumpBufferTime),t.dashPressed&&e.dashTimer<=0&&e.hitStunTimer<=0&&(e.dashCooldownTimer<=0||e.boostEnergy>=1)&&(e.dashCooldownTimer>0&&e.boostEnergy>=1?e.boostEnergy-=1:e.boostEnergy>=.65&&(e.boostEnergy-=.65),e.dashTimer=_e.dashDuration,e.dashCooldownTimer=_e.dashCooldown,e.squash=-.22,this.events.push({racerIndex:e.index,kind:"DASH",x:e.x,y:e.y,z:e.z}))),e.jumpBufferTimer=Math.max(0,e.jumpBufferTimer-i),e.grounded?e.coyoteTimer=_e.coyoteTime:e.coyoteTimer=Math.max(0,e.coyoteTimer-i);let a=t.moveX,c=t.moveZ,l=Math.hypot(a,c);l>1&&(a/=l,c/=l);let h=Math.cos(t.cameraYaw),u=Math.sin(t.cameraYaw),d=a*h+c*u,f=-a*u+c*h,m=l>.05,x=_e.runSpeed;if(c>.2&&Math.abs(a)<.5&&(x=_e.backwardSpeed),e.onDownhill&&(x=Math.max(x,_e.downhillTargetSpeed)),e.grounded&&!e.onDownhill&&f<-.85&&(x+=e.draftStrength*1.6),e.boostTimer>0&&(e.boostTimer=Math.max(0,e.boostTimer-i),x=Math.max(x,e.boostTargetSpeed)),e.dashTimer>0){e.dashTimer=Math.max(0,e.dashTimer-i);let A=m?Math.atan2(-d,-f):e.facingYaw;e.vx=-Math.sin(A)*_e.dashSpeed,e.vz=-Math.cos(A)*_e.dashSpeed,e.vy<0&&(e.vy*=.5)}else if(e.hitStunTimer<=0){let A=e.grounded?_e.groundAccel:_e.airAccel;if(m){let S=d*x,_=f*x;e.onDownhill&&_>-_e.downhillTargetSpeed*.78&&(_=Math.min(_,-_e.downhillTargetSpeed*.85)),e.vx+=Math.max(-A*i,Math.min(A*i,S-e.vx)),e.vz+=Math.max(-A*i,Math.min(A*i,_-e.vz));let T=Math.atan2(-d,-f)-e.facingYaw;for(;T>Math.PI;)T-=Math.PI*2;for(;T<-Math.PI;)T+=Math.PI*2;e.facingYaw+=T*Math.min(1,i*14)}else if(e.grounded)if(e.onDownhill)e.vz=Math.max(-_e.downhillTargetSpeed,e.vz-_e.downhillSlopeGravityPush*i),e.vx*=Math.max(0,1-i*4);else{let S=Math.hypot(e.vx,e.vz);if(S>.001){let _=Math.min(S,_e.groundBrake*i),M=(S-_)/S;e.vx*=M,e.vz*=M}}}if(e.jumpBufferTimer>0&&e.coyoteTimer>0&&e.hitStunTimer<=0&&(e.vy=_e.jumpVelocity,e.grounded=!1,e.coyoteTimer=0,e.jumpBufferTimer=0,e.squash=-.24,this.events.push({racerIndex:e.index,kind:"JUMP",x:e.x,y:e.y,z:e.z})),!e.grounded){let A=e.vy>0?_e.gravityUp:_e.gravityDown;e.vy-=A*i}for(let A=0;A<lo.length;A++){let S=lo[A];if(S.windRange>0){let _=Math.abs(e.z-S.z),M=Math.abs(e.x-S.x);if(_<3.6&&M<S.windRange&&Math.abs(e.y-S.yBase)<4.5){let T=1-M/S.windRange;e.vx+=S.windForceX*(.5+.5*T)*i*8}}}let p=e.grounded,g=Sn(e.x,e.z,n,e.y+.42),b=p&&g.found?g.convVx+g.platVx:0,y=p&&g.found?g.convVz:0,v=vr(e.x,e.z),w=e.y;e.x+=(e.vx+b)*i,e.z+=(e.vz+y)*i/v,e.y+=e.vy*i,e.z>16.8&&(e.z=16.8,e.vz>0&&(e.vz=0)),this.resolveDeckRailings(e);let E=Sn(e.x,e.z,n,Math.max(w,e.y)+(p?_e.groundSnapDistance:.08));if(E.found){let A=p&&e.vy<=.6?_e.groundSnapDistance:.08;e.y<=E.y+A&&e.y>=E.y-1.15&&e.vy<=2.5?(!p&&e.vy<-3.5&&(e.squash=Math.min(.28,Math.abs(e.vy)*.022),this.events.push({racerIndex:e.index,kind:"LAND",x:e.x,y:E.y,z:e.z})),e.y=E.y,e.vy=Math.max(0,E.platVy),e.grounded=!0,e.onDownhill=E.isDownhill):(e.y>E.y+A,e.grounded=!1,e.onDownhill=!1)}else e.grounded=!1,e.onDownhill=!1;this.resolveStaticBarriers(e),e.respawnInvulnTimer<=0&&(this.resolveSweepers(e,n),this.resolvePushers(e,n),this.resolveRollers(e),this.resolveRobotArms(e,n)),this.checkTriggers(e,n)}resolveDeckRailings(e){let t=_e.colliderRadius;for(let n=0;n<Pt.length;n++){let i=Pt[n];if(e.z<=i.zStart+.2&&e.z>=i.zEnd-.2){let r=i.zStart-i.zEnd,o=r>.001?Math.min(1,Math.max(0,(i.zStart-e.z)/r)):0,a=i.yStart+o*(i.yEnd-i.yStart);if(e.y>=a-.5&&e.y<=a+2.2){let c=i.xCenter-i.width*.5+t,l=i.xCenter+i.width*.5-t;i.hasLeftRail&&e.x<c&&e.x>c-1.5&&(e.x=c,e.vx<0&&(e.vx=-e.vx*.35)),i.hasRightRail&&e.x>l&&e.x<l+1.5&&(e.x=l,e.vx>0&&(e.vx=-e.vx*.35))}}}}resolveStaticBarriers(e){let t=_e.colliderRadius;for(let n=0;n<gs.length;n++){let i=gs[n],r=i.yBase+i.height;if(e.y+_e.colliderHeight<i.yBase||e.y>=r-.08){e.vy<=0&&e.y>=r-.16&&e.y<=r+.16&&Math.abs(e.x-i.x)<i.width*.5+t*.7&&Math.abs(e.z-i.z)<i.depth*.5+t*.7&&(e.y=r,e.vy=0,e.grounded=!0);continue}let o=i.width*.5,a=i.depth*.5,c=Math.max(i.x-o,Math.min(i.x+o,e.x)),l=Math.max(i.z-a,Math.min(i.z+a,e.z)),h=e.x-c,u=e.z-l,d=h*h+u*u;if(d<t*t){let f=Math.sqrt(d);if(f>1e-4){let m=h/f,x=u/f,p=t-f;e.x+=m*p,e.z+=x*p;let g=e.vx*m+e.vz*x;g<0&&(e.vx-=m*g*1.25,e.vz-=x*g*1.25)}else e.z+=t}}}applyObstacleKnockback(e,t,n,i=3.6){e.obstacleRecoveryTimer>0||(e.vx=Math.max(-_e.maxKnockbackSpeed,Math.min(_e.maxKnockbackSpeed,t)),e.vz=Math.max(-_e.maxKnockbackSpeed,Math.min(_e.maxKnockbackSpeed,n)),e.vy=Math.max(e.vy,i),e.grounded=!1,e.hitStunTimer=_e.hitStunDuration,e.obstacleRecoveryTimer=_e.hitStunDuration+.24,e.impactWobble=1,e.squash=.28,this.events.push({racerIndex:e.index,kind:"OBSTACLE_HIT",x:e.x,y:e.y,z:e.z}))}resolveSweepers(e,t){let n=_e.colliderRadius;for(let i=0;i<xs.length;i++){let r=xs[i],o=r.scale??1,a=r.yBase+.78*o,c=.32*o;if(Math.abs(e.z-r.z)>r.armRadius+1.2||Math.abs(e.x-r.x)>r.armRadius+1.2)continue;let l=e.x-r.x,h=e.z-r.z,u=Math.hypot(l,h),d=.72*o+n;if(u<d&&e.y<r.yBase+1.35*o&&u>1e-4&&(e.x=r.x+l/u*d,e.z=r.z+h/u*d),e.y>a+c-.04||e.y+_e.colliderHeight<a-c)continue;let f=t*r.angularVel;for(let m=0;m<4;m++){let x=f+m*(Math.PI*.5),p=Math.cos(x),g=-Math.sin(x),b=Math.max(.55*o,Math.min(r.armRadius,l*p+h*g)),y=r.x+p*b,v=r.z+g*b,w=e.x-y,E=e.z-v,A=Math.hypot(w,E),S=n+c;if(A<S){let _=A>1e-4?w/A:-g,M=A>1e-4?E/A:p;e.x=y+_*(S+.06),e.z=v+M*(S+.06);let T=Math.sign(r.angularVel),P=g*T,R=-p*T,C=Math.min(13.5,Math.abs(r.angularVel)*b*1.35+5.5);this.applyObstacleKnockback(e,P*C+_*4.5,R*C+M*4.5,3.8);break}}}}resolvePushers(e,t){let n=_e.colliderRadius;for(let i=0;i<Ti.length;i++){let r=Ti[i];if(Math.abs(e.z-r.z)>r.depth*.5+n+.5||e.y>r.yBase+r.height||e.y+_e.colliderHeight<r.yBase)continue;let o=fo(r,t),a=r.width*.5,c=r.depth*.5,l=Math.max(o.x-a,Math.min(o.x+a,e.x)),h=Math.max(r.z-c,Math.min(r.z+c,e.z)),u=e.x-l,d=e.z-h,f=Math.hypot(u,d);if(f<n){let m=f>1e-4?u/f:Math.sign(o.vx||1),x=f>1e-4?d/f:0;e.x=l+m*(n+.05),e.z=h+x*(n+.05),this.applyObstacleKnockback(e,m*8.5+o.vx*.85,x*6.5,2.8)}}}resolveRollers(e){let t=_e.colliderRadius;for(let n=0;n<ys.length;n++){let i=ys[n];if(Math.abs(e.x-i.x)>i.width*.5+t)continue;let r=e.y+.45-i.yCenter,o=e.z-i.z,a=Math.hypot(r,o),c=i.radius+t*.85;a<c&&(r>i.radius*.45?(e.y=i.yCenter+i.radius+.05,e.vy=Math.max(e.vy,5.2)):(e.z=i.z+Math.max(.4,o/Math.max(.01,a))*(c+.08),this.applyObstacleKnockback(e,e.vx*.5,7.5,3.2)))}}resolveRobotArms(e,t){let n=_e.colliderRadius;for(let i=0;i<vs.length;i++){let r=vs[i];if(r.decorativeOnly||Math.abs(e.z-r.zBase)>r.reachRadius+2)continue;let o=e.x-r.xBase,a=e.z-r.zBase,c=Math.hypot(o,a);c<1.05+n&&e.y<r.yBase+2.5&&c>1e-4&&(e.x=r.xBase+o/c*(1.05+n),e.z=r.zBase+a/c*(1.05+n));let l=po(r,t);if(e.y+_e.colliderHeight<l.clawY-.55||e.y>l.clawY+.85)continue;let h=e.x-l.clawX,u=e.z-l.clawZ,d=Math.hypot(h,u);if(d<n+.68){let f=d>1e-4?h/d:l.dirX,m=d>1e-4?u/d:l.dirZ;e.x=l.clawX+f*(n+.74),e.z=l.clawZ+m*(n+.74),this.applyObstacleKnockback(e,f*10.5,m*8.5,4)}}}checkTriggers(e,t){for(let r=0;r<_s.length;r++){let o=_s[r];if(Math.abs(e.x-o.x)<=o.width*.5+.35&&Math.abs(e.z-o.z)<=o.length*.5+.35&&Math.abs(e.y-o.y)<=1.5&&e.boostTimer<_e.padBoostDuration*.65){let a=e.onDownhill?_e.downhillMaxBoostSpeed:_e.padBoostSpeed;e.boostTimer=_e.padBoostDuration,e.boostTargetSpeed=a,e.vz=Math.min(e.vz,-a),e.boostEnergy=Math.min(5,e.boostEnergy+1),e.squash=-.18,this.events.push({racerIndex:e.index,kind:"BOOST_PAD",x:e.x,y:e.y,z:e.z})}}for(let r=0;r<ho.length;r++){let o=ho[r];e.collectedTokens.has(o.id)||Math.abs(e.x-o.x)<1.15&&Math.abs(e.z-o.z)<1.15&&Math.abs(e.y+.6-o.y)<1.35&&(e.collectedTokens.add(o.id),e.boostEnergy=Math.min(5,e.boostEnergy+1.25),e.triScore+=5,this.events.push({racerIndex:e.index,kind:"TOKEN",x:o.x,y:o.y,z:o.z,pointsDelta:5}))}for(let r=0;r<gn.length;r++){let o=gn[r];if(!e.usedPortals.has(o.id)&&Math.abs(e.z-o.z)<1.8&&Math.abs(e.x-o.x)<o.width*.5&&e.y>=o.yBase-.6&&e.y<=o.yBase+o.height)if(e.usedPortals.add(o.id),o.kind===e.faction.optimalPortal){e.triScore+=25,e.correctSorts+=1,e.boostEnergy=Math.min(5,e.boostEnergy+2),e.boostTimer=_e.portalSuperBoostDuration,e.boostTargetSpeed=_e.portalSuperBoostSpeed,e.vz=Math.min(e.vz,-_e.portalSuperBoostSpeed);let a=o.kind==="BAC_JAUNE"?"TRI BAC JAUNE PARFAIT !":"FILI\xC8RE R\xC9EMPLOI VALID\xC9E !";this.events.push({racerIndex:e.index,kind:"OPTIMAL_SORT",x:e.x,y:e.y,z:e.z,message:`${a} +25 PTS`,subMessage:e.faction.citeoTip,pointsDelta:25})}else if(o.kind==="OPTIQUE")e.triScore+=15,e.correctSorts+=1,e.boostEnergy=Math.min(5,e.boostEnergy+1),e.boostTimer=.85,e.boostTargetSpeed=21,e.vz=Math.min(e.vz,-21),this.events.push({racerIndex:e.index,kind:"OPTIQUE_SORT",x:e.x,y:e.y,z:e.z,message:"TRI OPTIQUE CITEO ! +15 PTS",subMessage:"Capteurs optiques haute pr\xE9cision : flux orient\xE9 !",pointsDelta:15});else{e.vz*=.68;let c=o.kind==="BAC_JAUNE"&&(e.faction.slug==="bottle"||e.faction.slug==="jar")?"ERREUR : LE VERRE NE VA PAS AU BAC JAUNE !":o.kind==="BAC_JAUNE"?"PRIVIL\xC9GIEZ LA STATION RECHARGE !":"EMBALLAGE \xC0 TRIER AU BAC JAUNE !";this.events.push({racerIndex:e.index,kind:"WRONG_SORT",x:e.x,y:e.y,z:e.z,message:c,subMessage:e.faction.citeoTip,pointsDelta:0})}}let n=wi[e.checkpointIndex+1];if(n&&this.crossedSupportedGate(e,n.zTrigger,t)&&(e.checkpointIndex=n.index,this.events.push({racerIndex:e.index,kind:"CHECKPOINT",x:e.x,y:e.y,z:e.z,message:`CHECKPOINT \xB7 ${n.name.toUpperCase()}`})),e.checkpointIndex===wi.length-1&&this.crossedSupportedGate(e,wt,t)){e.finished=!0,e.finishTime=t,this.events.push({racerIndex:e.index,kind:"FINISH",x:e.x,y:e.y,z:e.z});return}let i=this.estimateReferenceFloorY(e.z);e.y<i-_e.fallAbyssMargin?this.respawnAtCheckpoint(e):n&&e.checkpointIndex<n.index&&e.z<n.zTrigger-12&&this.respawnAtCheckpoint(e)}crossedSupportedGate(e,t,n){if(e.z>t||e.z<t-2||e.vz>=0)return!1;let i=Sn(e.x,t,n,e.y+.35);return i.found&&e.y>=i.y-.3&&e.y<=i.y+2.35}respawnAtCheckpoint(e){let t=wi[e.checkpointIndex]??wi[0],n=(e.index%5-2)*1.45;e.x=t.respawnX+n,e.y=t.respawnY,e.z=t.respawnZ,e.vx=0,e.vy=0,e.vz=-4,e.facingYaw=0,e.grounded=!1,e.hitStunTimer=0,e.obstacleRecoveryTimer=0,e.dashTimer=0,e.draftStrength=0,e.respawnInvulnTimer=1.15,this.events.push({racerIndex:e.index,kind:"RESPAWN",x:e.x,y:e.y,z:e.z,message:"RETOUR CHECKPOINT"})}estimateReferenceFloorY(e){let t=9999;for(let n=0;n<Pt.length;n++){let i=Pt[n];if(e<=i.zStart+12&&e>=i.zEnd-12){let r=Math.min(i.yStart,i.yEnd);r<t&&(t=r)}}return t<9e3?t:0}resolveRacerToRacerCollisions(e){let t=_e.colliderRadius*2,n=t*t;for(let i=0;i<e.length;i++){let r=e[i];if(!r.finished)for(let o=i+1;o<e.length;o++){let a=e[o];if(a.finished||Math.abs(r.y-a.y)>1.15)continue;let c=a.x-r.x,l=a.z-r.z,h=c*c+l*l;if(h<n){let u=Math.sqrt(h),d=u>1e-4?c/u:1,f=u>1e-4?l/u:0,m=(t-u)*.5;r.x-=d*m,r.z-=f*m,a.x+=d*m,a.z+=f*m;let x=a.vx-r.vx,p=a.vz-r.vz,g=x*d+p*f;if(g<0){let b=-(1+_e.racerBounceRestitution)*g*.5,y=Math.min(_e.racerPushImpulse,b+1.35);r.vx-=d*y,r.vz-=f*y*.65,a.vx+=d*y,a.vz+=f*y*.65,r.impactWobble=Math.max(r.impactWobble,.55),a.impactWobble=Math.max(a.impactWobble,.55),r.bumpCooldown<=0&&a.bumpCooldown<=0&&Math.abs(g)>3.2&&(r.bumpCooldown=.28,a.bumpCooldown=.28,this.events.push({racerIndex:r.isPlayer?r.index:a.index,kind:"RACER_BUMP",x:(r.x+a.x)*.5,y:(r.y+a.y)*.5,z:(r.z+a.z)*.5}))}}}}}updateRankings(e){let t=0;for(let r=0;r<e.length;r++)e[r].finalRank>t&&(t=e[r].finalRank);let n=e.filter(r=>r.finished&&r.finalRank===0);if(n.length>0){n.sort((r,o)=>r.finishTime-o.finishTime);for(let r of n)t+=1,r.finalRank=t}for(let r=0;r<e.length;r++){let o=e[r];o.bestProgressZ=Math.min(o.bestProgressZ,o.z),o.progressMetric=o.checkpointIndex*2e3+(18-o.z)}let i=[...e].sort((r,o)=>r.finished&&o.finished?r.finalRank-o.finalRank:r.finished?-1:o.finished?1:o.progressMetric-r.progressMetric);for(let r=0;r<i.length;r++)i[r].liveRank=i[r].finished?i[r].finalRank:r+1}};var nc=class{currentYaw=0;smoothFocus=new D(0,1.6,8);smoothPos=new D(0,3.2,17);smoothFov=55;shakeTimer=0;shakeIntensity=0;boostBlend=0;descentBlend=0;bank=0;desiredFocus=new D;desiredPos=new D;worldFocus=new D;triggerImpactShake(e=.22,t=.18){this.shakeIntensity=Math.max(this.shakeIntensity,e),this.shakeTimer=Math.max(this.shakeTimer,t)}snapStartingGrid(){this.smoothPos.set(0,2.12,16.36),this.smoothFocus.set(0,1.14,-13),this.smoothFov=50}snapBehindRacer(e){this.currentYaw=0;let t=Math.max(0,e.faction.heightMeters-1.1)*.65;this.smoothFocus.set(e.x,e.y+1.52+t*.35,e.z-6.4),this.smoothPos.set(e.x,e.y+2.52+t*.55,e.z+5.45+t),this.smoothFov=55,this.boostBlend=0,this.descentBlend=0,this.bank=0,this.shakeTimer=0,this.shakeIntensity=0}updateGameplay(e,t,n,i,r,o,a){if(o){this.snapStartingGrid(),e.fov=this.smoothFov,e.updateProjectionMatrix(),e.position.copy(this.smoothPos),e.lookAt(this.smoothFocus);return}this.currentYaw=n;let c=Math.hypot(t.vx,t.vz),l=Math.max(0,t.faction.heightMeters-1.1)*.65,h=t.dashTimer>0||t.boostTimer>0;this.boostBlend=Re.damp(this.boostBlend,h?1:0,h?16:5,a);let u=t.z<-954&&t.z>-964&&t.vz<-4;this.descentBlend=Re.damp(this.descentBlend,t.onDownhill||u?1:0,5,a);let d=Re.smoothstep(t.z,-44,-10),f=Math.min(73,Re.lerp(55,52,d)+Math.max(0,c-12.2)*.69+this.descentBlend*5.5+this.boostBlend*7.5);this.smoothFov+=(f-this.smoothFov)*Math.min(1,a*7.5),Math.abs(e.fov-this.smoothFov)>.05&&(e.fov=this.smoothFov,e.updateProjectionMatrix());let m=Re.lerp(Re.lerp(5.25,4.1,d),5.8,this.descentBlend)+l-this.boostBlend*.32,x=Re.lerp(Re.lerp(2.44,1.86,d),3.38,this.descentBlend)+l*.55+i*3.4,p=-6.6-this.descentBlend*5-this.boostBlend*.8,g=Re.lerp(Re.lerp(1.52,1.64,d),-.58,this.descentBlend)+l*.35,b=Math.max(-.85,Math.min(.85,t.vx*.055)),y=this.desiredFocus.set(t.x+b-Math.sin(this.currentYaw)*(-p*.35),t.y+g,t.z+Math.cos(this.currentYaw)*p),v=this.desiredPos.set(t.x+b*.35+Math.sin(this.currentYaw)*m,t.y+x,t.z+Math.cos(this.currentYaw)*m),w=Re.smoothstep(v.z,-31,-23),E=Re.lerp(18.5,7.39,w);v.x=Re.clamp(v.x,-E,E);let A=Math.min(1,a*12),S=t.grounded?Math.min(1,a*10.5):Math.min(1,a*5.8);this.smoothPos.x+=(v.x-this.smoothPos.x)*A,this.smoothPos.z+=(v.z-this.smoothPos.z)*A,this.smoothPos.y+=(v.y-this.smoothPos.y)*S,this.smoothFocus.lerp(y,Math.min(1,a*13.5));let _=Sn(this.smoothPos.x,this.smoothPos.z,r,t.y+4.1),M=_.found?Math.max(this.smoothPos.y,_.y+1):this.smoothPos.y;if(dt(e.position,this.smoothPos.x,M,this.smoothPos.z),this.shakeTimer>0){this.shakeTimer=Math.max(0,this.shakeTimer-a);let P=this.shakeIntensity*(this.shakeTimer/.18);e.position.x+=Math.sin(r*57)*P,e.position.y+=Math.cos(r*63)*P*.7,this.shakeTimer===0&&(this.shakeIntensity=0)}dt(this.worldFocus,this.smoothFocus.x,this.smoothFocus.y,this.smoothFocus.z),e.lookAt(this.worldFocus);let T=Re.clamp(t.vx*-.0025,-.022,.022);this.bank=Re.damp(this.bank,T,5,a),e.rotateZ(this.bank)}};function Ai(s,e){let t=new Map;for(let n of s){let[i,r]=e(n),o={source:n,start:i,end:r};for(let a=Math.floor(r/8);a<=Math.floor(i/8);a++){let c=t.get(a);c||t.set(a,c=[]),c.push(o)}}return n=>t.get(Math.floor(n/8))??[]}var ep=Ai(Pt,s=>[s.zStart+.18,s.zEnd-.18]),tp=Ai(Si,s=>[s.zStart+.18,s.zEnd-.18]),n_=Ai(gs,s=>[s.z+s.depth/2+.9,s.z-s.depth/2-.9]),i_=Ai(Ti,s=>[s.z+s.depth/2+1,s.z-s.depth/2-1]),Su=Ai(xs,s=>[s.z+s.armRadius+.9,s.z-s.armRadius-.9]),s_=Ai(ys,s=>[s.z+s.radius+.8,s.z-s.radius-.8]),r_=Ai(vs.filter(s=>!s.decorativeOnly),s=>[s.zBase+s.reachRadius+1.3,s.zBase-s.reachRadius-1.3]),o_=Ai(_s,s=>[s.z+s.length/2,s.z-s.length/2]),np=Ai(gn,s=>[s.z+4,s.z-4]),bs=(s,e)=>s<=e.start&&s>=e.end,sc=(s,e,t)=>Math.min(t,Math.max(e,s));function ip(s,e){let t=sc((s.zStart-e)/(s.zStart-s.zEnd),0,1);return{y:s.yStart+(s.yEnd-s.yStart)*t,left:s.xCenter-s.width/2,right:s.xCenter+s.width/2,conveyorX:s.conveyorVelX??0,conveyorZ:s.conveyorVelZ??0,downhill:!!s.isDownhill,moving:!1}}function sp(s,e){let t=uo(s,e);return{y:t.y,left:t.x-s.width/2,right:t.x+s.width/2,conveyorX:t.vx,conveyorZ:0,downhill:!1,moving:!0}}function Tu(s,e){let t=[];for(let n of ep(s))bs(s,n)&&t.push(ip(n.source,s));for(let n of tp(s))bs(s,n)&&t.push(sp(n.source,e));return t}function br(s,e,t,n){let i;for(let r of ep(e)){let o=r.source;if(!bs(e,r)||Math.abs(s-o.xCenter)>o.width/2-.04)continue;let a=ip(o,e);a.y<=n&&(!i||a.y>=i.y)&&(i=a)}for(let r of tp(e)){if(!bs(e,r))continue;let o=sp(r.source,t);s>=o.left+.04&&s<=o.right-.04&&o.y<=n&&(!i||o.y>=i.y)&&(i=o)}return i}function mo(s,e,t,n){let i=0;for(let r of n_(t)){let o=r.source;bs(t,r)&&Math.abs(s-o.x)<o.width/2+.63&&e+1.2>=o.yBase&&(i=Math.max(i,o.yBase+o.height-e))}for(let r of i_(t)){let o=r.source;bs(t,r)&&Math.abs(s-fo(o,n).x)<o.width/2+.64&&e+1.2>=o.yBase&&(i=Math.max(i,o.yBase+o.height-e))}for(let r of s_(t)){let o=r.source;Math.abs(s-o.x)<o.width/2+.6&&Math.abs(t-o.z)<o.radius+.6&&e+1.2>=o.yCenter-o.radius&&(i=Math.max(i,o.yCenter+o.radius-e))}for(let r of r_(t)){let o=r.source;if(!bs(t,r)||Math.abs(o.xBase-s)>o.reachRadius+1.6)continue;if(Math.hypot(o.xBase-s,o.zBase-t)<1.76&&e<o.yBase+2.5)return 4;let a=po(o,n);e+1.2>=a.clawY-.55&&Math.hypot(a.clawX-s,a.clawZ-t)<1.42&&(i=Math.max(i,a.clawY+.85-e))}for(let r of Su(t)){let o=r.source,a=o.scale??1,c=s-o.x,l=t-o.z,h=Math.hypot(c,l);if(!(h>o.armRadius+.9||e+1.2<o.yBase)){h<.72*a+.65&&(i=Math.max(i,o.yBase+1.37*a-e));for(let u=0;u<4;u++){let d=n*o.angularVel+u*Math.PI/2,f=Math.cos(d),m=-Math.sin(d),x=sc(c*f+l*m,.55*a,o.armRadius);Math.hypot(c-f*x,l-m*x)<.32*a+.65&&(i=Math.max(i,o.yBase+1.14*a-e))}}}return i}function rp(s,e,t){let n=0;for(let i of Su(t)){let r=i.source;Math.abs(e-r.yBase)>1.05||(n=Math.max(n,r.armRadius+.9-Math.hypot(s-r.x,t-r.z)))}return n}var ic=3.8,a_=6,Eu=_e.colliderRadius,Tn=(s,e,t)=>s+(e-s)*t;function c_(s){let e=_e.jumpVelocity/_e.gravityUp;if(s<=e)return _e.jumpVelocity*s-.5*_e.gravityUp*s*s;let t=s-e;return .5*_e.jumpVelocity*e-.5*_e.gravityDown*t*t}function l_(s,e,t){let n=new Set;for(let i of Tu(s,e)){let r=i.left+Eu+.22,o=i.right-Eu-.22;if(o<r)continue;let a=(r+o)*.5;n.add(Math.round(a*10)/10),n.add(Math.round(sc(t,r,o)*10)/10);for(let c=r;c<=o;c+=1.55)n.add(Math.round(c*10)/10);n.add(Math.round(o*10)/10)}for(let i of np(s))n.add(i.source.x);return[...n]}function h_(s,e,t,n,i){let r=0;for(let o of np(n)){let a=o.source;if(i.usedPortals.has(a.id)||a.z>=s.z||a.z<n)continue;let c=Tn(s.x,e,(s.z-a.z)/(s.z-n)),l=Tn(s.y,t,(s.z-a.z)/(s.z-n));Math.abs(c-a.x)<a.width/2-.22&&l>a.yBase-.5&&l<a.yBase+a.height&&(r+=a.kind===i.faction.optimalPortal?-1.05:a.kind==="OPTIQUE"?-.54:.61)}for(let o of o_(n)){let a=o.source;a.z<s.z&&a.z>=n&&Math.abs(e-a.x)<a.width/2&&Math.abs(t-a.y)<.85&&i.boostTimer<.2&&(r-=.38)}return r}function u_(s,e,t,n,i,r,o,a){let c=s.z-t,l=e-s.x;if(Math.abs(l)>c*(i?.62:.92))return null;let h=s.ground?.downhill?_e.downhillTargetSpeed:n,u=Math.max(5,h-(i?0:s.ground?.conveyorZ??0)),d=c*vr((s.x+e)*.5,(s.z+t)*.5),f=Math.hypot(d,l-(s.ground?.conveyorX??0)*d/u)/u,m=s.time+f,x=i?1.43:.61+c*.32,p=br(e,t,m,s.y+x);if(!p||p.y-s.y>x||s.y-p.y>(i?3:.7+c*.42))return null;let g=Math.min(e-p.left,p.right-e);if(g<Eu-.08)return null;let b=0,y=!1,v=s.y,w=s.ground,E=i?8:4,A=Math.min(.72,Math.max(.5,f+.06));for(let B=1;B<=E;B++){let N=B/E,F=Tn(s.x,e,N),O=Tn(s.z,t,N),k=Tn(s.time,m,N),V=Tn(s.y,p.y,N),q=br(F,O,k,Math.max(v+.72,V+.34)),Q=q&&q.y-v>.43,de=q&&w&&Math.max(q.left,w.left)-Math.min(q.right,w.right)>.08,$=!q||Q||de||!i&&v-q.y>.76,re=q?.y??V,xe=mo(F,re,O,k);if(!i&&$)return null;if(i){($||xe>.08)&&(y=!0);let oe=A*N,De=s.y+c_(oe);if(xe>.15&&re+xe>De-.13||B<E&&q&&q.y>De+.23)return null}else{if(xe>=1.45)return null;xe>.08&&(b+=.22+xe*(.95-a.risk*.4)),b+=rp(F,re,O)*(.22-a.risk*.065)}v=re,w=q}if(i&&!y&&Math.abs(p.y-s.y)<.58)return null;let S=0;for(let B of o){if(B===r||B.finished||Math.abs(B.z-r.z)>16)continue;let N=m-s.time,F=B.z+B.vz*N;Math.abs(F-t)<1.65&&Math.abs(B.y-p.y)<1.25&&Math.abs(B.x-e)<1.2&&B.vz>r.vz-1.5&&(S+=a.blocking*.11)}let _=Math.abs(l/c-s.xControl)*.24+Math.abs(l)*.026,M=Math.max(0,1.05-g)*(.25-a.risk*.09),T=a.recovery??0,P=i?.2-a.risk*.14+T*.52:0,R=p.moving?.12-a.risk*.1+T*.26:0,C=Math.abs(e-a.laneBias)*.003;return{x:e,y:p.y,z:t,time:m,ground:p,xControl:l/c,parent:s,jump:i,cost:s.cost+f+b+_+M+P+R+S+C+h_(s,e,p.y,t,r)}}function jf(s,e){let t=`${Math.round(e.x/.95)}:${Math.round(e.y/1.2)}`,n=s.get(t);(!n||e.cost<n.cost)&&s.set(t,e)}function d_(s){return gn.find(t=>t.kind===s.faction.optimalPortal&&t.z<s.z&&s.z-t.z<=18&&!s.usedPortals.has(t.id))?.x}function op(s,e,t){let n=[Math.min(t,4),2,.7,0];for(let i of n){let r=s.z-i,o=Tu(r,e+i/12).filter(h=>h.y<s.y+1.1&&h.y>s.y-3);if(!o.length)continue;let a=d_(s)??s.x,c,l=1/0;for(let h of o){let u=sc(a,h.left+.88,h.right-.88);for(let d of[u,(h.left+h.right)/2,h.left+.94,h.right-.94]){let f=Math.abs(d-s.x)*.18;for(let m=.25;m<=1;m+=.25)f+=mo(Tn(s.x,d,m),Tn(s.y,h.y,m),s.z-i*m,e+i*m/8)*2;f<l&&(l=f,c={x:d,y:h.y,z:r})}}if(c)return c}return{x:s.x,y:s.y,z:s.z-.3}}function ap(s,e,t){let n=Tu(s.z,e).filter(o=>Math.abs(o.y-s.y)<2.4&&s.x>=o.left-.8&&s.x<=o.right+.8),i,r=1/0;for(let o of n){let a=s.z-2.8;for(let c of[o.left+.92,o.right-.92,(o.left+o.right)/2]){let l=br(c,a,e+.4,s.y+1.05);if(!l)continue;let h=mo(c,l.y,a,e+.4)*2.2;for(let u of Su(a)){let d=u.source;Math.abs(l.y-d.yBase)<.85&&(h+=Math.max(0,d.armRadius+.9-Math.abs(c-d.x))*.8)}h+=Math.abs(c-t)*.025,h-=Math.min(Math.abs(s.x-c),4)*.06,h<r&&(r=h,i={x:c,y:l.y,z:a})}}return i??op(s,e,ic)}function cp(s,e,t,n){let i=_e.runSpeed,r=br(s.x,s.z,t,s.y+.68),o={x:s.x,y:r?r.y:s.y,z:s.z,ground:r,time:t,cost:0,xControl:s.vx/Math.max(8,-s.vz),parent:null,jump:!1},a=Array.from({length:n.lookahead+1},()=>new Map);jf(a[0],o);let c=o;for(let m=0;m<n.lookahead;m++){let x=[...a[m].values()].sort((p,g)=>p.cost-g.cost).slice(0,a_);for(let p of x)for(let g=1;g<=2&&m+g<=n.lookahead;g++){let b=g===2;if(b&&!p.ground)continue;let y=o.z-(m+g)*ic;if(y<wt-5)continue;let v=p.time+g*ic/i;for(let w of l_(y,v,p.x)){let E=u_(p,w,y,i,b,s,e,n);E&&jf(a[m+g],E)}}}for(let m=a.length-1;m>0;m--){let x=[...a[m].values()].sort((p,g)=>p.cost-g.cost);if(x.length){c=x[0];break}}let l=[];for(let m=c;m?.parent;m=m.parent)l.unshift(m);let h=l[0],u=l[1],d=h?{x:h.x,y:h.y,z:h.z}:op(s,t,ic);h&&u&&!h.jump&&!u.jump&&Math.abs(h.xControl-u.xControl)<.5&&(d={x:Tn(h.x,u.x,.36),y:Tn(h.y,u.y,.36),z:Tn(h.z,u.z,.36)});let f=e.find(m=>m!==s&&!m.finished&&s.z-m.z>.7&&s.z-m.z<6&&Math.abs(m.x-s.x)<1.15&&Math.abs(m.y-s.y)<1.25);return{target:d,jump:!!h?.jump,safeDash:!!(u&&!h.jump&&!u.jump&&Math.abs(h.x-s.x)<.9&&Math.abs(u.x-s.x)<1.1&&Math.abs(h.y-s.y)<.8&&wu(s,t,Math.abs(h.x-s.x)*.3+s.x)),overtaking:!!f&&Math.abs(d.x-f.x)>1}}function wu(s,e,t){for(let i of[1.8,3.6,5.4,7.2,9.4]){let r=s.z-i,o=Tn(s.x,t,Math.min(1,i/5)),a=e+i*vr(o,r)/_e.dashSpeed,c=br(o,r,a,s.y+i*.35+.3);if(!c||c.y<s.y-i*.35-.38||Math.min(o-c.left,c.right-o)<.68||rp(o,c.y,r)>.12||mo(o,c.y,r,a)>.12)return!1}let n=wi[s.checkpointIndex+1];return!n||s.z-n.zTrigger>.1}function lp(s,e,t){if(!s.grounded||s.hitStunTimer>0||s.dashTimer>0)return!1;let n=Math.max(7,-s.vz)/vr(s.x,s.z);for(let i of[.18,.26,.34]){let r=s.z-n*i,o=Tn(s.x,t,i*1.2),a=br(o,r,e+i,s.y+1.1);if(!a)continue;let c=mo(o,a.y,r,e+i);if(c>.12&&c<1.33)return!0}return!1}var Ru=class{state;constructor(e){this.state=e>>>0||1}next(){let e=this.state;return e^=e<<13,e^=e>>>17,e^=e<<5,this.state=e>>>0,this.state/4294967295}range(e,t){return e+this.next()*(t-e)}},f_={AGGRESSIVE:{reactionSeconds:.15,throttle:1,lookahead:7,risk:.61,blocking:1.15,laneHold:.92,boostReserve:.28,boostRepeatAfter:.43,jumpAccuracy:.99},RISK_TAKER:{reactionSeconds:.18,throttle:1,lookahead:7,risk:.95,blocking:1.05,laneHold:.82,boostReserve:.12,boostRepeatAfter:.32,jumpAccuracy:.94},BALANCED:{reactionSeconds:.2,throttle:.99,lookahead:7,risk:.53,blocking:.97,laneHold:.86,boostReserve:.96,boostRepeatAfter:.56,jumpAccuracy:.97},CAUTIOUS:{reactionSeconds:.25,throttle:.97,lookahead:7,risk:.18,blocking:1.05,laneHold:.85,boostReserve:1.55,boostRepeatAfter:.82,jumpAccuracy:.98},INCONSISTENT:{reactionSeconds:.27,throttle:.95,lookahead:6,risk:.42,blocking:.66,laneHold:.79,boostReserve:.75,boostRepeatAfter:.62,jumpAccuracy:.88}},Au=(s,e,t)=>Math.min(t,Math.max(e,s)),go=class{racerIndex;profile;style;rng;bias;tempoPhase;line=null;replanAt=0;nextDashDecision=0;nextJumpDecision=0;lastProgressZ=1/0;stalledTime=0;wasRespawning=!1;wasGrounded=!0;landingX=null;lastHit=0;retreatUntil=0;retreatCooldownUntil=0;failedCheckpoint=-1;repeatFalls=0;constructor(e,t,n){this.racerIndex=e,this.profile=t,this.rng=new Ru(n+e*7919),this.style=f_[t],this.bias=this.rng.range(-6.5,6.5),this.tempoPhase=this.rng.range(0,Math.PI*2)}computeInput(e,t,n,i,r){if(e.finished)return{moveX:0,moveZ:0,jumpPressed:!1,dashPressed:!1,cameraYaw:0};let o=e.respawnInvulnTimer>0;if(o&&!this.wasRespawning&&(this.line=null,this.landingX=null,this.lastProgressZ=e.z,this.stalledTime=0,this.retreatUntil=0,this.repeatFalls=e.checkpointIndex===this.failedCheckpoint?this.repeatFalls+1:1,this.failedCheckpoint=e.checkpointIndex),this.wasRespawning=o,e.z<this.lastProgressZ-.54?(this.lastProgressZ=e.z,this.stalledTime=0):this.stalledTime+=i,e.grounded&&!this.wasGrounded&&(this.landingX=null,this.replanAt=n),this.wasGrounded=e.grounded,e.hitStunTimer>this.lastHit+.1&&(this.landingX=null,this.replanAt=n),this.lastHit=e.hitStunTimer,!this.line||n>=this.replanAt){let S=Math.sin(n*2.3+this.tempoPhase)>0?1:-1;if(this.stalledTime>.72&&this.landingX===null){let _=ap(e,n,S*13);this.line={target:_,jump:!1,safeDash:!1,overtaking:!1}}else{let _=e.checkpointIndex===this.failedCheckpoint?Math.min(3,this.repeatFalls):0;this.line=cp(e,t,n,{...this.style,laneBias:this.bias,recovery:_})}this.replanAt=n+this.style.reactionSeconds*this.rng.range(.88,1.12)}let a=this.line;if(!e.onDownhill&&this.stalledTime>1.55&&n>=this.retreatCooldownUntil&&(this.retreatUntil=n+.54,this.retreatCooldownUntil=n+2.5,this.landingX=null),n<this.retreatUntil)return{moveX:Au((a.target.x-e.x-e.vx*.075)*.4,-.46,.46),moveZ:.94,jumpPressed:e.grounded,dashPressed:!1,cameraYaw:0};let c=this.landingX??a.target.x,l=c-e.x,h=Math.max(1.1,e.z-a.target.z),u=e.grounded?this.style.laneHold:.71,d=Au(l*u/Math.max(2.2,h*.73)-e.vx*.032,-.92,.92);e.onDownhill&&(d=Au(d,-.86,.86));let f=!1;if(n>=this.nextJumpDecision&&e.grounded&&e.hitStunTimer<=0&&e.dashTimer<=0){let S=a.jump&&e.vz<-6,_=!S&&lp(e,n,c);(S||_)&&(f=S||this.rng.next()<this.style.jumpAccuracy,this.nextJumpDecision=n+(f?.3:.072),S&&f&&(this.landingX=c)),this.stalledTime>.95&&Math.abs(l)>.75&&(f=!0)}let m=e.z<wt+43,x=_e.dashCooldown-e.dashCooldownTimer,p=e.dashCooldownTimer<=0||e.boostEnergy>=1&&x>=this.style.boostRepeatAfter,g=m||a.overtaking?0:this.style.boostReserve,b=e.boostEnergy>=g+(e.dashCooldownTimer>0?1:0),y=-e.vz>(e.onDownhill?16:8.5)&&e.boostTimer<=.08,v=a.safeDash&&Math.abs(d)<(a.overtaking?.38:.18),w=a.overtaking&&Math.abs(d)<.31&&Math.abs(l)<1.5,E=!1;if(n>=this.nextDashDecision&&e.grounded&&!f&&!a.jump&&e.dashTimer<=0&&e.hitStunTimer<=0&&e.z<-14&&y&&(v||w)&&p&&b){let S=e.x+d*_e.dashSpeed*_e.dashDuration;E=wu(e,n,S),this.nextDashDecision=n+(E?this.style.boostRepeatAfter:.12)}let A=this.style.throttle;return this.profile==="INCONSISTENT"&&(A*=.97+.03*Math.sin(n*1.3+this.tempoPhase)),Math.abs(l)>h*.85&&!e.onDownhill&&(A*=.72),{moveX:d,moveZ:-A,jumpPressed:f,dashPressed:E,cameraYaw:0}}};var rc=class{keys=new Set;jumpQueued=!1;dashQueued=!1;cameraYawOffset=0;cameraPitchOffset=0;isDraggingMouse=!1;lastMouseX=0;lastMouseY=0;onRestartRequested=null;onPauseRequested=null;gameplayActive=!1;constructor(e){let t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",n=>{if(!this.gameplayActive){!n.repeat&&(n.code==="Escape"||n.code==="KeyP")&&this.onPauseRequested?.();return}t.has(n.code)&&n.preventDefault(),this.keys.has(n.code)||(n.code==="Space"&&(this.jumpQueued=!0),(n.code==="ShiftLeft"||n.code==="ShiftRight"||n.code==="KeyE")&&(this.dashQueued=!0),n.code==="KeyR"&&this.gameplayActive&&this.onRestartRequested?.(),(n.code==="Escape"||n.code==="KeyP")&&this.onPauseRequested?.()),this.keys.add(n.code)},{passive:!1}),window.addEventListener("keyup",n=>{this.keys.delete(n.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.isDraggingMouse=!1}),e.addEventListener("mousedown",n=>{this.gameplayActive&&(this.isDraggingMouse=!0,this.lastMouseX=n.clientX,this.lastMouseY=n.clientY)}),window.addEventListener("mouseup",()=>{this.isDraggingMouse=!1}),window.addEventListener("mousemove",n=>{if(this.gameplayActive){if(document.pointerLockElement===e)this.cameraYawOffset-=n.movementX*.0028,this.cameraPitchOffset=Math.max(-.28,Math.min(.38,this.cameraPitchOffset+n.movementY*.0022));else if(this.isDraggingMouse){let i=n.clientX-this.lastMouseX,r=n.clientY-this.lastMouseY;this.lastMouseX=n.clientX,this.lastMouseY=n.clientY,this.cameraYawOffset-=i*.0042,this.cameraPitchOffset=Math.max(-.28,Math.min(.38,this.cameraPitchOffset+r*.0032))}}})}resetCameraOffsets(){this.cameraYawOffset=0,this.cameraPitchOffset=0}sampleInput(e,t){let n=0,i=0;(this.keys.has("ArrowUp")||this.keys.has("KeyW")||this.keys.has("KeyZ"))&&(i-=1),(this.keys.has("ArrowDown")||this.keys.has("KeyS"))&&(i+=1),(this.keys.has("ArrowLeft")||this.keys.has("KeyA")||this.keys.has("KeyQ"))&&(n-=1),(this.keys.has("ArrowRight")||this.keys.has("KeyD"))&&(n+=1),!this.isDraggingMouse&&i<-.1&&(this.cameraYawOffset*=Math.max(0,1-t*2.2));let r=this.jumpQueued||this.keys.has("Space"),o=this.dashQueued;return this.jumpQueued=!1,this.dashQueued=!1,{moveX:n,moveZ:i,jumpPressed:r,dashPressed:o,cameraYaw:e}}};var hp=new WeakMap,oc=null,ac=null;function p_(){if(oc)return oc;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,61);return t.addColorStop(0,"rgba(5, 8, 12, 0.78)"),t.addColorStop(.38,"rgba(8, 12, 16, 0.52)"),t.addColorStop(.72,"rgba(10, 14, 20, 0.18)"),t.addColorStop(1,"rgba(10, 14, 20, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128),oc=new Mt(s),oc}function m_(){if(ac)return ac;let s=document.createElement("canvas");s.width=128,s.height=128;let e=s.getContext("2d");return e.strokeStyle="#F4FF00",e.lineWidth=6,e.setLineDash([20,11]),e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.stroke(),ac=new Mt(s),ac}function xo(s,e,t,n){let i=new st,r=new st;i.add(r);let o=s.characterTemplates.get(e.id);if(!o)return{root:i,animPivot:r};let a=o.clone(!0),c=`${e.id}_${t%4}`,l=s.skinTextures.get(c)??null,h=s.envTextures.get("foil_crinkle_norm")??null;a.traverse(d=>{if(d.isMesh){let f=d;f.castShadow=!0,f.receiveShadow=!0;let m=p=>{let g=p;if(g.name.startsWith("Mat_Body_Wrap"))if(e.slug==="can"){let y=g.clone();return y.map=l,y.envMapIntensity=1.24,y}else return e.slug==="xxl"?new lt({name:g.name,map:l,color:16777215,metalness:.23,roughness:.34,normalMap:h,normalScale:new ee(.17,.17),anisotropy:.37,anisotropyRotation:Math.PI*.5,clearcoat:.57,clearcoatRoughness:.2,envMapIntensity:1.32}):e.slug==="bottle"?new lt({name:g.name,map:l,color:16777215,metalness:.035,roughness:.26,clearcoat:.64,clearcoatRoughness:.13,envMapIntensity:1.4}):e.slug==="jar"?new me({name:g.name,map:l,roughness:.73,envMapIntensity:.74}):new lt({name:g.name,map:l,color:16777215,metalness:.02,roughness:.39,clearcoat:.31,clearcoatRoughness:.24,envMapIntensity:1.15});else if(g.name.startsWith("Mat_Glass_Clear")||g.name.startsWith("Mat_Glass_Rim")){let y=g.name.startsWith("Mat_Glass_Rim"),v=new lt({name:g.name,color:y?12967640:14807533,transparent:!0,opacity:y?.46:.15,roughness:.085,clearcoat:1,clearcoatRoughness:.055,ior:1.5,depthWrite:!1,envMapIntensity:1.48});return v.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
              float grazing = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
              diffuseColor.a += (1.0 - diffuseColor.a) * 0.74 * grazing * grazing;`)},f.castShadow=!1,f.receiveShadow=!1,v}else{if(g.name.startsWith("Mat_Glass_Emerald"))return new lt({name:g.name,color:29745,roughness:.12,transmission:.32,thickness:.08,attenuationColor:new he(1279044),attenuationDistance:.19,metalness:.02,clearcoat:1,clearcoatRoughness:.08,ior:1.51,envMapIntensity:1.62});if(g.name.startsWith("Mat_Foil_Silver")){let y=g.clone();return y.metalness=.84,y.roughness=.33,y.normalMap=h,y.normalScale=new ee(.28,.28),y.envMapIntensity=1.54,y}else if(g.name.startsWith("Mat_Raw_Alu")){let y=g.clone();return y.metalness=.82,y.roughness=.27,y.envMapIntensity=1.44,y}else if(g.name.startsWith("Mat_Gold_Lid")){let y=g.clone();return y.color.setHex(16762146),y.metalness=.62,y.roughness=.32,y.envMapIntensity=1.42,y}else if(g.name.startsWith("Mat_Bag_Seal"))return new lt({name:g.name,color:g.color.clone(),metalness:.28,roughness:.34,normalMap:h,normalScale:new ee(.24,.24),clearcoat:.55,envMapIntensity:1.32})}let b=g.clone();return b.envMapIntensity=1.15,b},x=p=>{/^Mat_Glass_(Clear|Rim)/.test(p.name)&&(f.castShadow=f.receiveShadow=!1);let g=hp.get(p);g||hp.set(p,g=new Map);let b=p.name.startsWith("Mat_Body_Wrap")?c:"",y=g.get(b);return y||g.set(b,y=m(p)),y};Array.isArray(f.material)?f.material=f.material.map(x):f.material&&(f.material=x(f.material))}}),a.rotation.y=Math.PI,r.add(a);let u=ps[n]??ps[0];if(u.nodeName){let d=s.accessoryTemplates.get(u.id);if(d){let f=d.clone(!0);f.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),f.position.set(0,e.accessoryAttachY,0),f.rotation.y=Math.PI,f.scale.setScalar(e.accessoryScale),r.add(f)}}return{root:i,animPivot:r}}var cc=class{state;root;animPivot;shadowMesh;playerRing=null;runCycle=0;constructor(e,t,n){this.state=t;let i=xo(e,t.faction,t.skinIndex,t.accessoryIndex);this.root=i.root,this.animPivot=i.animPivot,n.add(this.root);let r=new Qe(t.faction.widthMeters*1.55,t.faction.widthMeters*1.55);r.rotateX(-Math.PI*.5);let o=new Dt({map:p_(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});if(this.shadowMesh=new Se(r,o),n.add(this.shadowMesh),t.isPlayer){let a=new Qe(1.48,1.48);a.rotateX(-Math.PI*.5);let c=new Dt({map:m_(),transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});this.playerRing=new Se(a,c),n.add(this.playerRing)}this.syncVisuals(0,0)}syncVisuals(e,t,n=0){let i=this.state,r=i.faction.animStyle,o=Math.hypot(i.vx,i.vz),a=Math.min(1.5,o/12.6);dt(this.root.position,i.x,i.y,i.z);let c=Yn(i.z);this.root.rotation.y=i.facingYaw+c;let l=i.isPlayer&&i.faction.slug==="can";if(this.root.scale.setScalar(l?1+.14*n:1),i.finished){this.runCycle+=t*9.5;let u=Math.abs(Math.sin(this.runCycle))*.36;this.animPivot.position.y=u,this.animPivot.rotation.set(Math.sin(this.runCycle*2)*.12,this.runCycle*.9,Math.cos(this.runCycle)*.14),this.animPivot.scale.set(1,1,1)}else{i.grounded&&o>.6?this.runCycle+=t*r.bounceFreq*(.58+.56*a):i.grounded||(this.runCycle+=t*4.2);let u=i.grounded&&o>.6?Math.abs(Math.sin(this.runCycle))*r.bounceAmp*Math.min(1.22,a):0,d=Math.cos(i.facingYaw),f=Math.sin(i.facingYaw),m=-i.vx*f-i.vz*d,x=i.vx*d-i.vz*f,p=i.dashTimer>0?-.14:0,g=-Math.max(-.22,Math.min(.32,m*.016))+(i.onDownhill?-.15:0)+p,b=-Math.max(-.32,Math.min(.32,x*.026))+(i.grounded&&o>1.2?Math.sin(this.runCycle)*.082:0),y=i.impactWobble*.36,v=Math.sin(e*28+i.index)*y,w=Math.cos(e*25+i.index)*y;this.animPivot.position.y+=(u-this.animPivot.position.y)*Math.min(1,t*18+.25),this.animPivot.rotation.x+=(g+v-this.animPivot.rotation.x)*Math.min(1,t*r.tiltSharpness+.2),this.animPivot.rotation.z+=(b+w-this.animPivot.rotation.z)*Math.min(1,t*r.tiltSharpness+.2),this.animPivot.rotation.y=0;let E=i.grounded&&o>1?Math.cos(this.runCycle*2)*r.squashAmount*.3*Math.min(1,a):0,S=1-Math.max(-.32,Math.min(.34,i.squash*(r.squashAmount/.14)+E)),_=1/Math.sqrt(Math.max(.55,S));this.animPivot.scale.set(_,S,_)}let h=Sn(i.x,i.z,e,i.y+.16);if(h.found&&i.y>=h.y-.5){let u=Math.max(0,i.y-h.y),d=Math.max(.35,1-u*.14);this.shadowMesh.visible=!0,dt(this.shadowMesh.position,i.x,h.y+.03,i.z),this.shadowMesh.rotation.order="YXZ",this.shadowMesh.rotation.y=c,this.shadowMesh.rotation.x=-Math.atan(h.slopeDyDz),this.shadowMesh.scale.setScalar(d),this.shadowMesh.material.opacity=Math.max(.2,.92-u*.16)}else this.shadowMesh.visible=!1;this.playerRing&&(this.playerRing.visible=this.shadowMesh.visible&&n<.75,dt(this.playerRing.position,i.x,(h.found?h.y:i.y)+.045,i.z),this.playerRing.rotation.order="YXZ",this.playerRing.rotation.x=this.shadowMesh.rotation.x,this.playerRing.rotation.y=c+e*1.4)}dispose(e){e.remove(this.root);for(let t of[this.shadowMesh,this.playerRing])t&&(e.remove(t),t.geometry.dispose(),t.material.dispose())}};var lc=class{count=384;cursor=0;positions=new Float32Array(this.count*3);velocities=new Float32Array(this.count*3);colors=new Float32Array(this.count*3);ages=new Float32Array(this.count);pos=new Dn(this.positions,3).setUsage(fs);vel=new Dn(this.velocities,3).setUsage(fs);rgb=new Dn(this.colors,3).setUsage(fs);age=new Dn(this.ages,1).setUsage(fs);p=new D;tint=new he;mesh;constructor(e){let t=new Ba,n=new Qe(1,1);t.setAttribute("position",n.attributes.position),t.setAttribute("uv",n.attributes.uv),t.setIndex(n.index),t.setAttribute("origin",this.pos),t.setAttribute("velocity",this.vel),t.setAttribute("tint",this.rgb),t.setAttribute("remaining",this.age),t.instanceCount=this.count;let i=new Vt({transparent:!0,depthWrite:!1,side:Ft,blending:Ks,vertexShader:`attribute vec3 origin,velocity,tint;attribute float remaining;varying vec2 coord;varying vec3 hue;varying float gain;
      void main(){coord=uv;hue=tint;gain=smoothstep(0.,.24,remaining);if(remaining<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
      vec4 v=viewMatrix*vec4(origin,1.);vec2 travel=(viewMatrix*vec4(velocity,0.)).xy*.032;
      vec2 ortho=normalize(vec2(-travel.y+.00001,travel.x));v.xy+=travel*(uv.y-1.)+ortho*(uv.x-.5)*.065*(.4+.6*gain);gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 coord;varying vec3 hue;varying float gain;void main(){float d=abs(coord.x-.5)*2.;float core=exp(-8.*d*d);float tip=smoothstep(0.,.7,coord.y)*(1.-smoothstep(.91,1.,coord.y));gl_FragColor=vec4(mix(hue,vec3(1.,.94,.68),core*.58),gain*tip*(.75*core+.25*exp(-3.*d)));
      #include <colorspace_fragment>
      }`});this.mesh=new Se(t,i),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}burst(e,t,n,i,r,o){dt(this.p,e,t+.18,n),this.tint.setHex(i),this.mesh.visible=!0;for(let a=0;a<r;a++){let c=this.cursor,l=c*3;this.cursor=(c+1)%this.count;let h=(a+Math.random()*.55)/r*Math.PI*2,u=o*(.55+Math.random()*.65);this.positions[l]=this.p.x+.11*Math.cos(h),this.positions[l+1]=this.p.y,this.positions[l+2]=this.p.z+.11*Math.sin(h),this.velocities[l]=Math.cos(h)*u,this.velocities[l+1]=1.4+Math.random()*3.6,this.velocities[l+2]=Math.sin(h)*u,this.tint.toArray(this.colors,l),this.ages[c]=.28+Math.random()*.23}this.pos.needsUpdate=this.vel.needsUpdate=this.rgb.needsUpdate=this.age.needsUpdate=!0}update(e){if(!this.mesh.visible)return;let t=!1;for(let n=0;n<this.count;n++){if(this.ages[n]<=0)continue;this.ages[n]-=e,t||=this.ages[n]>0;let i=n*3;this.velocities[i+1]-=e*12;for(let r=0;r<3;r++)this.positions[i+r]+=e*this.velocities[i+r]}this.mesh.visible=t,this.pos.needsUpdate=this.vel.needsUpdate=this.age.needsUpdate=!0}clear(){this.ages.fill(0),this.age.needsUpdate=!0,this.mesh.visible=!1}};var hc=class{scene;sparks;rings=[];ringGeo;boostTrail;boostGlow=0;constructor(e){this.scene=e,this.sparks=new lc(e),this.ringGeo=new Ia(.96,1.05,48),this.ringGeo.rotateX(-Math.PI*.5);let t=new Qe(1.72,1);t.rotateX(-Math.PI/2),t.translate(0,0,.5),this.boostTrail=new Se(t,new Vt({transparent:!0,depthWrite:!1,side:Ft,blending:Ks,uniforms:{strength:{value:0},time:{value:0}},vertexShader:`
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
        }`})),this.boostTrail.visible=!1,this.boostTrail.rotation.order="YXZ",e.add(this.boostTrail)}updateBoost(e,t,n){let i=Math.hypot(e.vx,e.vz),r=e.finished||e.dashTimer<=0&&e.boostTimer<=0?0:Re.smoothstep(i,13,23);this.boostGlow=Re.damp(this.boostGlow,r,r>this.boostGlow?24:9,n);let o=this.boostTrail;if(o.visible=this.boostGlow>.012,!o.visible)return;o.material.uniforms.strength.value=this.boostGlow,o.material.uniforms.time.value=t,dt(o.position,e.x,e.y+.23,e.z);let a=i>7?Math.atan2(-e.vx,-e.vz):e.facingYaw;o.rotation.y=a+Yn(e.z),o.rotation.x=e.onDownhill?-.18*Math.cos(a):0,o.scale.z=2.8+this.boostGlow*4.2}spawnBurst(e,t,n,i,r=12,o=6.5){this.sparks.burst(e,t,n,i,r,o)}spawnShockRing(e,t,n,i,r=3.8){let o=new Dt({color:i,transparent:!0,opacity:.92,side:Ft,depthWrite:!1}),a=new Se(this.ringGeo,o);dt(a.position,e,t+.08,n),this.scene.add(a),this.rings.push({mesh:a,life:.55,maxLife:.55,maxScale:r})}update(e){this.sparks.update(e);for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(t,1);continue}let i=1-n.life/n.maxLife,r=.6+i*n.maxScale;n.mesh.scale.setScalar(r),n.mesh.material.opacity=(1-i)*.9}}clear(){this.boostGlow=0,this.boostTrail.visible=!1,this.sparks.clear();for(let e of this.rings)this.scene.remove(e.mesh),e.mesh.material.dispose();this.rings.length=0}};function up(){let s=new st;s.name="Parc ferm\xE9 / plateau photo",s.position.set(0,0,6);let e=new Se(new yi(26,32,16),new Vt({side:Gt,depthWrite:!1,uniforms:{base:{value:new he(1121303)},wash:{value:new he(4677452)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 base;uniform vec3 wash;void main(){vec3 n=normalize(v);float pool=exp(-4.*abs(n.y+.04)-1.2*abs(n.x));gl_FragColor=vec4(mix(base,wash,pool),1.);
    #include <colorspace_fragment>
    }`}));e.renderOrder=-2,s.add(e);let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d");n.fillStyle="#29382d",n.fillRect(0,0,256,256),n.strokeStyle="#334538",n.lineWidth=1;for(let x=0;x<256;x+=32)n.beginPath(),n.moveTo(x,0),n.lineTo(x,256),n.moveTo(0,x),n.lineTo(256,x),n.stroke();n.fillStyle="#657262",n.fillRect(123,127,11,1),n.fillRect(128,122,1,11);let i=new Mt(t);i.colorSpace=Ye,i.wrapS=i.wrapT=Jt,i.repeat.set(42,42),i.anisotropy=8;let r=new Se(new Qe(55,55).rotateX(-Math.PI/2),new me({map:i,roughness:.82,metalness:.08}));r.position.y=-.06,r.receiveShadow=!0,s.add(r);let o=new me({color:8950411,roughness:.28,metalness:.83}),a=new me({color:2304807,roughness:.75}),c=new me({color:16764466,roughness:.46,metalness:.12});function l(x,p,g,b,y){let v=new Se(new pt(p,g,b,80),y);v.position.y=x,v.receiveShadow=!0,v.castShadow=!0,s.add(v)}l(.027,.94,.99,.15,a),l(.109,.92,.94,.032,o),l(.154,.899,.923,.062,c),l(.22,.868,.9,.102,a),l(.276,.857,.867,.012,o);let h=document.createElement("canvas");h.width=h.height=768;let u=h.getContext("2d");u.translate(384,384),u.fillStyle="#45564a",u.fillRect(-384,-384,768,768);for(let[x,p]of[[356,"#c2cabc"],[310,"#7c8d7b"],[265,"#677a69"]])u.beginPath(),u.arc(0,0,x,0,Math.PI*2),u.lineWidth=2,u.strokeStyle=p,u.stroke();for(let x=0;x<120;x++)u.save(),u.rotate(x/120*Math.PI*2),u.fillStyle=x%10?"#9da99a":"#ffcf33",u.fillRect(-1,-356,x%10?2:5,x%10?9:21),u.restore();let d=u.createRadialGradient(0,0,75,0,0,240);d.addColorStop(0,"#15261c"),d.addColorStop(1,"#45564a00"),u.fillStyle=d,u.fillRect(-245,-245,490,490);let f=new Mt(h);f.colorSpace=Ye,f.anisotropy=8;let m=new Se(new Pa(.856,80).rotateX(-Math.PI/2),new me({map:f,roughness:.58,metalness:.27}));return m.position.y=.283,m.receiveShadow=!0,s.add(m),s}var yo=new D;function zn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;yo.copy(e),yo[n]=0,yo.normalize();let l=.5*o/(o+a),h=1-yo.angleTo(s)/c;return Math.sign(yo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var mt=class extends Ke{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,c=new D,l=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new D,x=.5/i;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=l.x*Math.sign(a.x)+c.x*r,h[p+1]=l.y*Math.sign(a.y)+c.y*r,h[p+2]=l.z*Math.sign(a.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/f)){case 0:m.set(1,0,0),d[g+0]=zn(m,c,"z","y",r,n),d[g+1]=1-zn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[g+0]=1-zn(m,c,"z","y",r,n),d[g+1]=1-zn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[g+0]=1-zn(m,c,"x","z",r,e),d[g+1]=zn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[g+0]=1-zn(m,c,"x","z",r,e),d[g+1]=1-zn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[g+0]=1-zn(m,c,"x","y",r,e),d[g+1]=1-zn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[g+0]=zn(m,c,"x","y",r,e),d[g+1]=1-zn(m,c,"y","x",r,t);break}}};function dp(s){let e=document.createElement("canvas"),t=e.width=1024,n=e.height=1024,i=e.getContext("2d"),r={concrete:[83,91,93],industrial:[87,98,94],descent:[75,88,90]}[s],o=4939629,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296),c=document.createElement("canvas");c.width=t,c.height=n;let l=c.getContext("2d"),h=i.createImageData(t,n),u=l.createImageData(t,n),d=s==="descent";for(let x=0;x<n;x++){let p=x/n,g=Math.sin(p*Math.PI*5)*.55+Math.cos(p*Math.PI*16)*.45;for(let b=0;b<t;b++){let y=b/t,v=(x*t+b)*4,w=(a()+a()-1)*8,E=g*Math.cos(y*Math.PI*9)+Math.sin(p*11+y*24)*.48,A=Math.max(Math.cos(y*Math.PI*6)-.15,0),S=E*(d?7:4)-A*4;for(let M=0;M<3;M++)h.data[v+M]=r[M]+w+S;let _=(d?154:165)-A*68+E*22+w*1.35;u.data[v]=_,u.data[v+1]=_,u.data[v+2]=_,u.data[v+3]=h.data[v+3]=255}}if(i.putImageData(h,0,0),l.putImageData(u,0,0),s!=="descent"){i.fillStyle="#00000026";for(let x of[208,512,814])i.fillRect(x,0,2,n);for(let x of[0,342,684])i.fillRect(0,x,t,3);i.fillStyle="#ffffff18";for(let x of[3,345,687])i.fillRect(0,x,t,1)}for(let x of[0,947])if(i.fillStyle=s==="descent"?"#263b3e":"#a5a9a5",i.fillRect(x,0,77,n),i.fillStyle=s==="descent"?"#e7f12d":"#dfdfd4",i.fillRect(x===0?74:947,0,s==="descent"?9:4,n),s==="descent"){i.fillStyle="#e8e9de";for(let p=0;p<n;p+=171)i.fillRect(x+(x===0?21:42),p,17,20)}for(let x of[0,1]){let p=x?973:18;i.fillStyle="#566563",i.fillRect(p-4,0,34,n);for(let g=4;g<n;g+=16)i.fillStyle="#34423f",i.fillRect(p,g,26,7),i.fillStyle="#a5aba0",i.fillRect(p,g+7,26,1);for(let g=56;g<n;g+=256)i.fillStyle="#d6b553",i.fillRect(x?929:82,g,13,36),i.fillRect(x?929:82,g+43,13,8)}if(s==="descent"){for(let x of[0,342,683])i.fillStyle="#505857",i.fillRect(0,x,t,4),i.fillStyle="#a1a59f",i.fillRect(0,x+4,t,2),l.fillStyle="#c0c0c0",l.fillRect(0,x,t,4),l.fillStyle="#6a6a6a",l.fillRect(0,x+4,t,2);i.fillStyle="#d8ddd5";for(let x of[64,402,744]){i.fillRect(507,x,10,89);for(let p of[271,740])i.fillRect(p,x+25,13,34)}}let f=new Mt(e);f.colorSpace=Ye;let m=new Mt(c);for(let x of[f,m])x.wrapS=x.wrapT=Jt,x.anisotropy=8;return{map:f,roughnessMap:m}}var fp="#EBECE6",pp="#F4FF00",mp="#101010";function pe(s,e,t,n,i=0){let r=i>0?new mt(...t,2,i):new Ke(...t);s(r,e,n)}function St(s,e,t,n,i,r=i){let o=new D(...t),a=new D(...n),c=a.clone().sub(o),l=new Ke(i,c.length(),r);l.applyQuaternion(new ft().setFromUnitVectors(new D(0,1,0),c.normalize()));let h=o.lerp(a,.5);s(l,e,[h.x,h.y,h.z])}function hn(s,e,t,n,i,r,o=n){let a=new pt(o,n,i,18);r==="x"&&a.rotateZ(Math.PI/2),r==="z"&&a.rotateX(Math.PI/2),s(a,e,t)}function gp(s,e,t,n,i,r,o,a=0,c=!1){let l=document.createElement("canvas");l.width=1024,l.height=256;let h=l.getContext("2d");h.fillStyle=c?fp:"#123B34",h.fillRect(0,0,1024,256),h.fillStyle=pp,h.beginPath(),h.moveTo(0,0),h.lineTo(236,0),h.lineTo(171,256),h.lineTo(0,256),h.fill(),h.fillStyle=mp,h.font='italic 900 114px "Arial Black", Arial, sans-serif',h.fillText(i,26,167,149),h.fillStyle=c?mp:fp,h.font='italic 900 79px "Arial Black", Arial, sans-serif',h.fillText(r,251,130,707),h.fillStyle=c?"#345950":pp,h.font="bold 29px monospace",h.fillText(o,258,195,695),h.fillRect(255,151,707,3);let u=new Mt(l);u.colorSpace=Ye,u.anisotropy=8;let d=new me({map:u,emissiveMap:u,emissive:16777215,emissiveIntensity:.18,roughness:.72,metalness:0}),f=new Qe(t,n);f.rotateY(a),s(f,d,e,!1,!0)}function g_(){return new lt({color:3698551,roughness:.27,metalness:.54,clearcoat:.5,clearcoatRoughness:.26})}function x_(s,e,t,n,i=7.25){for(let r of[-1,1])pe(s,e.concrete,[2.6,3.9,4.2],[r*15.1,i,t],.12),pe(s,e.alloy,[2.8,.29,4.4],[r*15.1,i+1.98,t],.04),St(s,e.structure,[r*15.15,i+2.15,t],[r*14.95,n-3.15,t],1.64,2.1),St(s,e.enamel,[r*14.95,n-3.15,t],[r*10.55,n,t],1.88,2.08);pe(s,e.enamel,[22.24,1.88,2.08],[0,n,t],.14),pe(s,e.structure,[21,.29,1.98],[0,n-.87,t],.06)}function Cu(s,e){let t=Pt.find(n=>n.section===e&&n.zStart>=s&&n.zEnd<=s);if(!t)throw new Error(`Architecture outside section ${e} at Z=${s}`);return Re.lerp(t.yStart,t.yEnd,(t.zStart-s)/(t.zStart-t.zEnd))}function y_(s,e,t,n,i,r,o){let a=i-12,c=t*17.6;pe(s,e.concrete,[8.5,9.4,10],[c+t*2.6,a,n],.16);for(let l of[-4.75,4.75])St(s,e.structure,[c+t*4.2,a+3.7,n+l],[c,r,n+l*.38],1.32,1.58),St(s,e.enamel,[c-t*2.4,a+3.7,n+l],[c,r,n+l*.38],1.25,1.45),pe(s,e.safety,[2.05,.48,1.7],[c,r+.23,n+l*.38],.065);pe(s,e.structure,[3,3.3,6.4],[c,r+1.72,n],.19),pe(s,e.enamel,[3.35,.52,6.67],[c,r+3.6,n],.1),hn(s,e.alloy,[c-t*1.53,r+1.62,n],.84,.34,"x"),hn(s,e.safety,[c-t*1.76,r+1.62,n],.4,.17,"x"),gp(s,[c,r+1.81,n+3.22],2.65,1.1,o,"LEVAGE","ASCENSION",0)}function xp(s,e){let t=g_(),n=[-821,-860,-909,-951].map((i,r)=>{let o=Cu(i,7),a=o+(r===3?9.4:8.1+r%2*3.2);return{z:i,deck:o,high:a}});for(let i of[-1,1]){n.forEach(({z:r,deck:o,high:a},c)=>{y_(s,e,i,r,o,a,String(c+1).padStart(2,"0"))});for(let r=0;r<n.length-1;r++){let o=n[r],a=n[r+1],c=i*16.36,l=(o.z+a.z)/2,h=(o.high+a.high)/2-.15;St(s,e.alloy,[c,o.high+1.63,o.z],[c,h,l],.16),St(s,e.alloy,[c,h,l],[c,a.high+1.63,a.z],.16),St(s,e.structure,[c,o.high+1.14,o.z],[c,h-.49,l],.105),St(s,e.structure,[c,h-.49,l],[c,a.high+1.14,a.z],.105)}for(let[r,o]of[[-796,-844],[-844,-864],[-864,-912],[-912,-926],[-926,-950]]){let a=Cu(r,7)+2.2,c=Cu(o,7)+2.2,l=i*15.3,h=Math.hypot(o-r,c-a),u=new Ke(2,.37,h);u.rotateX(Math.atan2(c-a,Math.abs(o-r))),s(u,e.structure,[l,(a+c)*.5,(r+o)*.5]),St(s,e.safety,[l-i*.94,a+1.15,r],[l-i*.94,c+1.15,o],.11),St(s,e.enamel,[l-i*.94,a+.55,r],[l-i*.94,c+.55,o],.095);for(let d=r;d>o-.01;d-=5){let f=Re.lerp(a,c,(r-d)/(r-o));St(s,e.safety,[l-i*.94,f,d],[l-i*.94,f+1.15,d],.085)}}}x_(s,e,-961,40.1,31.2),pe(s,e.structure,[15.2,2.83,.66],[0,39.35,-959.88],.16),gp(s,[0,39.35,-959.53],14.65,2.49,"+32","SOMMET","DESCENTE \xC9CRASANTE  /  08");for(let i of[-1,1])pe(s,e.concrete,[5.4,12.2,7.3],[i*16.4,27.5,-962.2],.16),pe(s,t,[.27,2.5,4.66],[i*13.62,31.76,-961.95],.058),pe(s,e.enamel,[5.8,.68,7.74],[i*16.4,34.1,-962.2],.09)}function yp(s,e){let t=new Map,n=new me({color:16773072,emissive:16767892,emissiveIntensity:1.35});function i(r){let o=t.get(r.kind);if(o)return o;let a=r.kind==="BAC_JAUNE",c=r.kind==="OPTIQUE",l=document.createElement("canvas");l.width=1024,l.height=288;let h=l.getContext("2d"),u=a?"#f5d02d":c?"#154da7":"#007252",d=a?"#14251d":"#fafbef";h.fillStyle=u,h.fillRect(0,0,1024,288),h.fillStyle=d,h.font="bold 24px monospace",h.fillText(c?"LECTURE  /  3R":a?"LIGNE A  /  MATI\xC8RE":"LIGNE B  /  RETOUR",34,42),h.fillRect(34,58,957,3),h.font="italic 900 119px PackDisplay",h.fillText(a?"BAC JAUNE":c?"TRI OPTIQUE":"R\xC9EMPLOI",28,187,910),h.fillStyle=a?"#243627":c?"#11346c":"#09553c",h.fillRect(0,213,1024,75),h.fillStyle="#f2f2df",h.font="bold 28px monospace",h.fillText(a?"01  /  05  /  06":c?"TOUTES FACTIONS":"02  /  03  /  04",34,259);for(let x=0;x<3;x++){let p=902+x*29;h.beginPath(),h.moveTo(p,232),h.lineTo(p+15,232),h.lineTo(p+4,257),h.lineTo(p-11,257),h.fill()}let f=new Mt(l);f.colorSpace=Ye,f.anisotropy=8;let m=new me({map:f,roughness:.48,metalness:.07,emissiveMap:f,emissive:16777215,emissiveIntensity:.13});return t.set(r.kind,m),m}return(r,o)=>{let{x:a,z:c,width:l,height:h,yBase:u}=r,d=l/2+.415,f=l/2-.355,m=h+2.38,x=h-.145,p=new an().moveTo(-d,0).lineTo(-d,m-.55).lineTo(-d+.55,m).lineTo(d-.55,m).lineTo(d,m-.55).lineTo(d,0).lineTo(f,0).lineTo(f,x-.21).lineTo(f-.21,x).lineTo(-f+.21,x).lineTo(-f,x-.21).lineTo(-f,0).closePath(),g=new ti(p,{depth:2.34,bevelEnabled:!0,bevelThickness:.038,bevelSize:.035,bevelSegments:2,curveSegments:1});s(g,o,[a,u+.015,c-1.67]);for(let b of[-1,1]){let y=a+b*l/2;pe(s,e.structure,[.7,h*.53,2.46],[y,u+h*.265,c-.49],.07),pe(s,e.alloy,[.69,.16,2.48],[y,u+h*.53,c-.49],.035),pe(s,e.rubber,[.55,1.36,.13],[y,u+1.29,c+.79],.055);for(let v=0;v<4;v++)pe(s,e.alloy,[.37,.052,.08],[y,u+1+v*.17,c+.886]);pe(s,e.structure,[.53,.63,.14],[y,u+h-.76,c+.73],.052),pe(s,n,[.11,.43,.06],[y,u+h-.76,c+.827],.024)}pe(s,e.structure,[l-.04,2.12,.23],[a,u+h+1.03,c+.73],.09),s(new Qe(l-.3,1.93),i(r),[a,u+h+1.03,c+.853],!1,!0),s(new Qe(l-.3,1.93).rotateY(Math.PI),i(r),[a,u+h+1.03,c-1.723],!1,!0),pe(s,e.structure,[l*.59,.29,1.31],[a,u+x-.085,c-.62],.09),pe(s,n,[l*.49,.07,.28],[a,u+x-.24,c-.31],.025);for(let b of[-1,1])pe(s,e.alloy,[.39,.23,2.16],[a+b*l*.4,u+m+.1,c-.49],.04)}}var Ht=-10.47,ni=418375,un=2966594,Ri=15460047,Mr=10137257,Ms=16760603,uc=12236967,vp=2109742,vo=5466983,_p=new Ke(1,1,1),bp=new D(0,1,0);function v_(){let s=[];for(let e=19;e>=-1385;e-=1.5){let t=Pt.filter(r=>r.zStart>=e&&r.zEnd<=e);if(!t.length)continue;let n=Math.min(...t.map(r=>r.xCenter-r.width/2))-2.1,i=Math.max(...t.map(r=>r.xCenter+r.width/2))+2.1;s.push([dt(new D,n,0,e),dt(new D,i,0,e)])}return s}function Mp(s,e,t,n,i,r){let o=Math.cos(n),a=Math.sin(n),c=(s.x-t.x)*o-(s.z-t.z)*a,l=(s.x-t.x)*a+(s.z-t.z)*o,h=(e.x-s.x)*o-(e.z-s.z)*a,u=(e.x-s.x)*a+(e.z-s.z)*o,d=0,f=1;for(let[m,x,p]of[[c,h,i/2+.3],[l,u,r/2+.3]])if(Math.abs(x)<1e-7){if(Math.abs(m)>p)return!1}else{let g=(-p-m)/x,b=(p-m)/x;d=Math.max(d,Math.min(g,b)),f=Math.min(f,Math.max(g,b))}return d<=f}function Ep(s,e){let t=new me({name:"Printed vitreous enamel",map:e.envTextures.get("plant_atlas"),roughness:.54,metalness:.07}),n=new me({name:"Satin structural paint",vertexColors:!0,roughness:.64,metalness:.1}),i=new me({name:"Spun zinc",vertexColors:!0,roughness:.35,metalness:.71}),r=new me({name:"Warm worklights",vertexColors:!0,emissive:16768674,emissiveIntensity:.98}),o=v_(),a=[],c=new Map,l=[],h=(T,P)=>{let R=c.get(P);R||c.set(P,R=[]),R.push(T)};function u(T,P,R=n){let C=T.index?T.toNonIndexed():T;C!==T&&T.dispose();let B=C.getAttribute("position"),N=C.getAttribute("normal"),F=new he(P),O=new Float32Array(B.count*3);for(let k=0;k<B.count;k++){let V=.92+.08*N.getY(k);O[k*3]=F.r*V,O[k*3+1]=F.g*V,O[k*3+2]=F.b*V}C.setAttribute("color",new xt(O,3)),C.deleteAttribute("uv"),h(C,R)}let d=(T,P,R,C,B,N,F,O=n)=>u(_p.clone().scale(C,B,N).translate(T,P,R),F,O);function f(T,P,R,C,B){let N=new D(...T),F=new D(...P).sub(N),O=_p.clone().scale(R,F.length(),C);O.applyQuaternion(new ft().setFromUnitVectors(bp,F.normalize())),u(O.translate((T[0]+P[0])/2,(T[1]+P[1])/2,(T[2]+P[2])/2),B)}function m(T,P,R,C,B=!1,N=R,F=18){let O=new D(...T),k=new D(...P).sub(O),V=new pt(N,R,k.length(),F);V.applyQuaternion(new ft().setFromUnitVectors(bp,k.normalize())),u(V.translate((T[0]+P[0])/2,(T[1]+P[1])/2,(T[2]+P[2])/2),C,B?i:n)}function x(T,P,R,C,B,N,F=0){let O=new Qe(C,B),k=O.getAttribute("uv");for(let V=0;V<k.count;V++)k.setXY(V,(N%4+.007+.986*k.getX(V))/4,(3-Math.floor(N/4)+.014+.972*k.getY(V))/4);h(O.rotateY(F).translate(T,P,R),t)}function p(T,P,R,C){for(let B of[.49,1.02])m([T,P+B,R-C/2],[T,P+B,R+C/2],.067,Ms,!1,.067,8);for(let B=0,N=Math.ceil(C/2.8);B<=N;B++)d(T,P+.49,R+C*(B/N-.5),.105,1.06,.11,Ms)}function g(T,P,R,C=345){let B=new st;B.name=T,B.position.copy(P),B.rotation.y=R;for(let[N,F]of c){let O=gr(F);F.forEach(V=>V.dispose());let k=new Se(O,N);k.castShadow=N!==t&&N!==r,k.receiveShadow=!0,B.add(k)}l.length&&B.add(...l),c=new Map,l=[],s.add(B),a.push({g:B,distance:C})}function b(T,P,R,C,B){let N=Bt(T).yaw;for(let F=0;F<20;F++){let O=dt(new D,P*(R+C/2+2*F),0,T);if(!o.some(([k,V])=>Mp(k,V,O,N,C,B)))return O}return null}function y(T,P,R,C,B){let N=e.cyclone.clone(!0);N.position.set(T,P,R),N.rotation.y=B,N.scale.setScalar(C),N.traverse(F=>{F instanceof Se&&(F.castShadow=!0,F.receiveShadow=!0)}),l.push(N)}function v(T,P,R,C,B,N,F,O,k){let V=b(T,P,R,C+3.3,B+1.4);if(!V)return;let q=-P*C/2,Q=B/2,de=N+F,$=N-Ht,re=Q+.07;d(0,Ht+$/2,0,C,$,B,uc),d(0,N+.25,0,C+.42,.52,B+.39,Ri),d(0,(N+de)/2,0,C,F,B,k==="shed"?9675674:ni);let xe=Math.max(2,Math.round(B/8)),oe=B/xe,De=-P*Math.PI/2;for(let qe=0;qe<xe;qe++){let j=B/2-(qe+.5)*oe;d(q,N-1.8,j+oe*.5,.62,3.6,.62,8885129),x(q-P*.06,N+F*.38,j,oe*.82,F*.48,qe===1?O:qe%3===2?12:10,De),x(q-P*.06,de-.86,j,oe-.34,1.24,11,De),d(q-P*.13,N+F*.44,j+oe*.5,.36,F*.83,.23,un)}d(q-P*.63,N+.66,0,1.54,.28,B+.35,un),p(q-P*1.31,N+.8,0,B-.3),d(0,de,0,C+.53,.43,B+.65,un),d(0,de+.29,0,C+.7,.18,B+.84,Ri);let Ze=Math.min(C*.81,12),ke=Math.min(F*.48,4.8);x(0,N+F*.54,re,Ze,ke,O),d(0,de-.81,Q+.09,C*.9,.31,.4,Ms);for(let qe of[-C*.44,C*.44])d(qe,N+F*.44,Q+.06,.43,F*.82,.38,un);if(k==="filter"){let qe=Math.min(1.12,C/10);y(0,de+.39,Q*.15,qe,-P*.25);let j=P*C*.39;m([j,N+.89,re+.47],[j,de+.2,re+.47],.4,ni);for(let ae=N+1.5;ae<de;ae+=2.35)m([j,ae,re+.47],[j,ae+.16,re+.47],.5,Mr,!0)}else if(k==="shed")for(let qe=0;qe<xe;qe++){let j=Q-qe*oe,ae=new an().moveTo(-oe/2,0).lineTo(oe/2,0).lineTo(oe/2,2.45).closePath(),H=new ti(ae,{depth:C+.22,bevelEnabled:!1});H.translate(0,0,-(C+.22)/2).rotateY(-Math.PI/2),u(H.translate(0,de+.36,j-oe*.5),vo),x(0,de+1.42,j+.04,C*.9,1.79,11),d(0,de+2.83,j,C+.48,.21,.28,Ri)}else d(0,de+1.86,0,C*.77,3.02,B*.58,Ri),x(0,de+1.85,B*.29+.015,C*.67,1.9,11),d(0,de+3.42,0,C*.84,.36,B*.63,ni),m([P*C*.27,de+3.5,0],[P*C*.27,de+6.7,0],.11,un),d(P*C*.27,de+6.64,0,2.15,.39,.36,un),d(P*C*.27,de+6.62,.19,1.89,.22,.04,16772530,r);g(`Halle ${O} \u2022 ${T}`,V,Bt(T).yaw)}v(-39,-1,11.2,10,17,2.4,3.8,0,"filter"),v(-53,1,12.5,13,25,.9,5.1,1,"dispatch"),v(-104,-1,13.2,14,36,-.9,6.7,2,"shed"),v(-127,1,13.4,11.5,22,-.6,4.4,2,"filter"),v(-178,-1,11.2,14,36,.6,7.1,3,"dispatch"),v(-222,1,12.5,14,47,.4,8.9,13,"shed"),v(-259,-1,12.8,15,28,2,4.8,3,"filter"),v(-339,1,16,12,44,3.3,7.7,4,"shed"),v(-396,-1,11.7,14,37,4.4,5.7,4,"dispatch"),v(-551,-1,17.7,12,34,5.1,7.9,5,"filter"),v(-564,1,17.4,13,45,5.8,7.9,1,"shed"),v(-651,1,14.5,13,47,6.3,7.6,6,"shed"),v(-726,-1,13.8,14,34,7.4,7,6,"filter"),v(-815,1,15,12,40,7.8,7.6,7,"dispatch"),v(-890,-1,14.4,15,36,9.7,8.4,7,"filter"),v(-936,1,16,18,32,17,10,7,"shed"),v(-1016,1,16.3,20,32,9,11,8,"filter"),v(-1080,-1,16,17,32,1.4,8,8,"shed"),v(-1169,1,15,18,30,.5,6.3,9,"dispatch"),v(-1218,-1,14,14,56,-1.2,7.4,9,"shed"),v(-1288,1,14,12,26,1.2,4.8,14,"filter");function w(T,P,R,C,B){let N=-R/2,F=R/2,O=0;for(let k of[N,F]){let V=P+(k-N)*C;d(k,(V+Ht)/2,O,2.4,V-Ht,4.6,uc);for(let q of[-1.84,1.84])f([k,V-4.1,q],[k*.79,V+(k<0?1:-1)*R*.105*C,q],.56,.52,un);d(k,V-1.6,O,2.6,.68,4.82,ni),d(k,V+1.8,O,3.15,3.6,4.3,vo),x(k,V+1.84,2.18,2.63,1.78,12)}for(let k of[-1.63,1.63]){for(let q of[0,2.75])f([N,P+q,k],[F,P+q+R*C,k],.32,.34,un);let V=Math.ceil(R/3.5);for(let q=0;q<V;q++){let Q=N+R*q/V,de=Q+R/V,$=P+(Q-N)*C;f([Q,$+(q%2?2.74:0),k],[de,$+R/V*C+(q%2?0:2.74),k],.17,.24,Ri)}}f([N,P+.32,0],[F,P+.32+R*C,0],.48,3.44,ni),f([N,P+2.92,0],[F,P+2.92+R*C,0],.25,3.92,vo);for(let k of[-.89,.89])m([N,P+.83,k],[F,P+.83+R*C,k],.24,Mr,!0);for(let k=2;k<R;k+=6.6){let V=P+k*C;d(N+k,V-.19,0,1.32,.13,.53,16772541,r)}d(N+5,P+5*C+1.4,1.85,6,2.36,.16,ni),x(N+5,P+5*C+1.4,1.96,5.76,2.18,B),g("Transport a\xE9rien \u2022 "+T,dt(new D,0,0,T),Bt(T).yaw)}w(-108,9.1,37,.064,2),w(-204,11.7,34,.095,13),w(-383,15.5,31,-.043,4),w(-572,17.7,43,.071,5),w(-718,21.5,36,-.066,6),w(-886,31.4,35,.022,7),w(-1230,13.4,36,.07,9);function E(T,P){let C=P+1.4,B=13.2,N=11,F=(O,k,V)=>[Math.cos(O)*(B+k),C+Math.sin(O)*(N+k),V];for(let O of[-4.7,0,4.7])for(let k=0;k<14;k++){let V=k*Math.PI/14,q=(k+1)*Math.PI/14;f(F(V,0,O),F(q,0,O),.57,.76,un),f(F(V,1.06,O),F(q,1.06,O),.63,.82,ni),f(F(V,0,O),F(V,1.06,O),.28,.62,Mr)}for(let O=0;O<=14;O++){let k=O*Math.PI/14;if(f(F(k,1.02,-4.9),F(k,1.02,4.9),.38,.37,Ri),O===14)continue;let V=(O+1)*Math.PI/14;for(let q of[-2.4,2.4]){if(O>2&&O<11&&(O%3===1||q<0))continue;let Q=[F(k,.79,q-2.15),F(V,.79,q-2.15),F(V,.79,q+2.15),F(k,.79,q+2.15)],de=new ut().setFromPoints([Q[0],Q[1],Q[2],Q[0],Q[2],Q[3],Q[0],Q[2],Q[1],Q[0],Q[3],Q[2]].map($=>new D(...$)));de.computeVertexNormals(),u(de,O<3||O>10?ni:vo)}if(O%4===2){let[q,Q]=F(k,-.22,0);d(q,Q,0,.36,.14,3.3,16767648,r)}}for(let O of[-1,1]){let k=O*13.54;d(k,(Ht+C)/2,0,3.06,C-Ht,10.4,uc),d(k,C-.54,0,3.32,1.05,10.8,Ms),d(k,C+.38,0,3.18,.78,10.6,un),x(k,C-2.39,5.24,2.72,1.5,12)}g("Collecteur segment\xE9 \u2022 plong\xE9e",dt(new D,0,0,T),Bt(T).yaw)}E(-979,29.8),E(-1047,18);function A(T,P,R,C,B){let N=b(T,P,R,B?18:10,12);if(N){for(let F of B?[-1,1]:[0]){let O=F*4.3,k=F>0?3.25:3.8,V=C+(F>0?-2.7:0);m([O,Ht,0],[O,-1.5,0],k+.38,uc,!1,k+.38,32),m([O,-1.51,0],[O,V,0],k,ni,!1,k,40);for(let q of[1.5,4.4,V-3.55,V-.75])m([O,q,0],[O,q+.15,0],k+.15,Mr,!0,k+.15,32);m([O,V-4.02,0],[O,V-2.85,0],k+.075,Ri,!1,k+.075,40),m([O,V-.05,0],[O,V+.6,0],k+.32,Ms,!1,k+.32,40),m([O,V+.6,0],[O,V+1.85,0],k+.09,5403755,!0,k*.53,40),m([O,V+1.84,0],[O,V+2.84,0],k*.34,ni,!1,k*.34,26);for(let q=0;q<18;q++){let Q=q*Math.PI/9,de=(q+1)*Math.PI/9,$=k+.16,re=O+$*Math.cos(Q),xe=$*Math.sin(Q);d(re,V+1.08,xe,.1,.98,.1,Ms);for(let oe of[.5,.99])m([re,V+.6+oe,xe],[O+$*Math.cos(de),V+.6+oe,$*Math.sin(de)],.065,Ms,!1,.065,8)}d(O,V-2.19,k-.08,3.18,2.83,.49,Ri),x(O,V-2.19,k+.18,3.07,2.65,0);for(let q of[O-k*.62,O-k*.62+.62])m([q,.15,k-.49],[q,V+.96,k-.49],.063,Mr,!0,.063,8);for(let q=.42;q<V+.86;q+=.43)m([O-k*.62,q,k-.49],[O-k*.62+.62,q,k-.49],.041,Mr,!0,.041,8);F<=0&&(m([O,V+2.83,0],[O,V+6.8,0],.13,un),d(O,V+6.68,0,2.5,.67,.48,un),d(O,V+6.7,.26,2.17,.48,.06,16771518,r))}g("Batterie de lavage \u2022 "+T,N,Bt(T).yaw)}}A(-81,-1,16.5,12,!0),A(-145,1,17.3,16,!1),A(-359,-1,16.5,14,!0),A(-600,1,25.2,20,!1),A(-864,1,17.8,24,!0),A(-1109,1,20.5,17,!0),A(-1302,-1,21,16,!1),[[-61,0,-50],[-40,0,-171],[33,0,-309],[109,0,-327],[157,0,-89],[243,0,-296],[291,0,-87],[351,0,-205],[493,0,-120],[501,0,-300],[449,0,-441],[309,0,-459],[210,0,-449],[96,0,-439],[-40,0,-385]].forEach(([T,,P],R)=>{let C=new D(T,0,P),B=R%3*.26;if(o.some(([F,O])=>Mp(F,O,C,B,52,40)))return;let N=9+R%4*2;d(0,Ht+N/2,0,49,N,34,9346199),d(0,Ht+N+.32,0,50,.74,35,vo);for(let F=0;F<5;F++)x(-19+F*9.5,Ht+3.2,17.07,7.1,5.4,10),d(-23+F*10,Ht+N+1.48,-1,5.8,2.2,26,10661543);for(let F=0;F<2+R%2;F++){let O=-14+F*7.4,k=3.32,V=Ht+N+3.4,q=V+5+(R+F)%4*2;m([O,Ht+N,0],[O,q,0],k,11056300,!0,k,20),m([O,q,0],[O,q+1.52,0],k,6584689,!0,k*.45),m([O,q-1.64,0],[O,q-1.39,0],k+.1,un)}R%3===0&&(m([17,Ht,3],[17,Ht+34+R%4*2,3],1.28,13552045,!1,.88),m([17,Ht+30+R%4*2,3],[17,Ht+32+R%4*2,3],1,12357198)),g("R\xE9serve mati\xE8res \u2022 "+R,C,B,670)});function _(T,P,R,C,B){let N=Ht+.19;d(0,N-.09,0,14.5,.2,R+5,7898493);for(let F of[-3.4,3.4]){d(F,N+.04,0,3.7,.13,R,5660764);for(let O=-R/2+1;O<R/2;O+=1.25)d(F,N+.13,O,2.77,.12,.32,4999489);for(let O of[-1,1])d(F+O*.76,N+.255,0,.1,.16,R,10003360,i)}for(let F=0;F<B;F++){let O=F%2===0?-3.4:3.4,k=-R*.37+F*10.1,V=F%3?4815202:13014349;d(O,N+1,k,2.78,.49,8.75,un),d(O,N+1.38,k,2.72,.27,8.68,vp);for(let q of[-1,1]){d(O+q*1.4,N+2.02,k,.15,1.77,8.88,V),d(O+q*1.4,N+2.95,k,.21,.13,8.98,Ri),d(O,N+2.06,k+q*4.37,2.81,1.85,.17,V);for(let Q of[-3.62,-1.81,0,1.81,3.62])d(O+q*1.52,N+1.98,k+Q,.14,1.79,.14,un);for(let Q of[-2.8,-2,2,2.8])m([O+q*.7,N+.62,k+Q],[O+q*1.04,N+.62,k+Q],.36,vp,!1,.36,12)}if(F%3!==1)for(let q=0;q<3;q++)d(O+.08*(q%2),N+2.03,k-2.76+q*2.63,2.38,1.18+q*.09,2.42,12430469),d(O,N+2.65+q*.045,k-2.76+q*2.63,.13,.07,2.46,un)}g("Voie de retour \u2022 parc mati\xE8res",new D(T,0,P),C,430)}_(418,-317,169,-.22,10),_(79,-197,147,.1,8),_(307,-367,138,1.28,6);let M=[[11,17],[-22,-132],[22,-270],[196,-293],[268,-167],[393,-119],[482,-195],[484,-349],[380,-418],[151,-415]];for(let T=1;T<M.length;T++){let[P,R]=M[T-1],[C,B]=M[T],N=Math.hypot(C-P,B-R);d(0,Ht+.03,0,8,.12,N+.5,6516329);for(let F of[-1,1])d(F*3.62,Ht+.098,0,.14,.01,N,12764078);for(let F=-N/2+2;F<N/2;F+=7)d(0,Ht+.103,F,.13,.012,2.7,13289132);g("Acc\xE8s service",new D((P+C)/2,0,(R+B)/2),Math.atan2(C-P,B-R),430)}return T=>{for(let{g:P,distance:R}of a)P.visible=P.position.distanceToSquared(T)<R*R}}var Es=[-1,1];function Sp(s,e,t){let n=new me({color:1188384,roughness:.82}),i=e.rubber,r=new me({color:16313795,emissive:16770982,emissiveIntensity:1.4,roughness:.4}),o=new me({color:16757811,emissive:16740118,emissiveIntensity:.76,roughness:.38}),a=new me({color:15068969,roughness:.74});function c(_,M=0){let T=Pt.filter(N=>N.zStart>=_-M&&N.zEnd<=_+M);if(!T.length)return;let P=1/0,R=-1/0,C=1/0,B=-1/0;for(let N of T){P=Math.min(P,N.xCenter-N.width*.5),R=Math.max(R,N.xCenter+N.width*.5);for(let F of[_-M,_+M]){let O=Re.clamp((N.zStart-F)/(N.zStart-N.zEnd),0,1),k=Re.lerp(N.yStart,N.yEnd,O);C=Math.min(C,k),B=Math.max(B,k)}}return{left:P,right:R,low:C,high:B,x:(R+P)*.5}}function l(_,M,T,P,R){let C=document.createElement("canvas");C.width=768,C.height=192;let B=C.getContext("2d");B.fillStyle="#132c27",B.fillRect(0,0,768,192),B.strokeStyle="#57a991",B.lineWidth=5,B.strokeRect(7,7,754,178),B.fillStyle="#f4ff00",B.beginPath(),B.moveTo(8,8),B.lineTo(198,8),B.lineTo(153,184),B.lineTo(8,184),B.closePath(),B.fill(),B.fillStyle="#101c18",B.font="italic 900 96px PackDisplay, sans-serif",B.fillText(T,29,125,112),B.fillStyle="#f1f7ed",B.font="italic 900 58px PackDisplay, sans-serif",B.fillText(P,208,90,527),B.fillStyle="#f4ff00",B.font="bold 28px monospace",B.fillText(R,214,143,501);let N=new Mt(C);N.colorSpace=Ye,N.anisotropy=8;let F=new me({map:N,emissiveMap:N,emissive:16777215,emissiveIntensity:.27,metalness:0,roughness:.7}),O=M*.25;pe(s,n,[M+.16,O+.17,.17],[_[0],_[1],_[2]-.09]),s(new Qe(M,O),F,_,!1,!0)}function h(_,M){s(new Ke(..._),r,M,!1)}function u(_,M,T,P){let R=Pt.find(Q=>Q.zStart>=M&&Q.zEnd<=M&&Math.abs(_-Q.xCenter)<=Q.width*.5);if(!R)return;let C=R.zStart-R.zEnd,B=(R.yEnd-R.yStart)/C,N=R.yStart+B*(R.zStart-M)+.07,F=document.createElement("canvas");F.width=512,F.height=256;let O=F.getContext("2d");O.fillStyle="#ffda42",O.fillRect(0,0,512,256),O.fillStyle="#252520";for(let Q=-60;Q<552;Q+=60)O.beginPath(),O.moveTo(Q,0),O.lineTo(Q+32,0),O.lineTo(Q+70,36),O.lineTo(Q+38,36),O.closePath(),O.fill();O.textAlign="center",O.font="italic 900 101px PackDisplay, sans-serif",O.fillText(T,256,177,451);let k=new Mt(F);k.colorSpace=Ye;let V=new me({map:k,roughness:.78}),q=new Qe(P,2.2).rotateX(-Math.PI*.5+Math.atan(B));s(q,V,[_,N,M],!1,!0)}function d(_,M){let T=c(_,4.6);if(!T)return;let P=M<0?T.left-.76:T.right+.76,R=P+M*1.36,C=T.high;pe(s,e.structure,[2.6,5.4,7.6],[R,C+2,_],.12),pe(s,e.enamel,[2.72,.68,7.95],[R,C+4.55,_],.12);let B=P-M*.02;for(let N of[-3.5,0,3.5])pe(s,e.alloy,[.17,3.3,.18],[B,C+1.73,_+N],.025);pe(s,e.safety,[.16,.22,7.6],[B,C+.44,_],.024),pe(s,e.enamel,[.15,1.14,7.5],[B,C+3.75,_],.034),h([.12,.13,6.03],[B-M*.1,C+3,_])}function f(_,M){let T=Math.hypot(M[0]-_[0],M[2]-_[2]),P=Math.max(1,Math.ceil(T/2.1));for(let R of[.58,1.1])St(s,e.safety,[_[0],_[1]+R,_[2]],[M[0],M[1]+R,M[2]],.11);for(let R=0;R<=P;R++){let C=R/P,B=Re.lerp(_[0],M[0],C),N=Re.lerp(_[1],M[1],C),F=Re.lerp(_[2],M[2],C);pe(s,e.safety,[.11,1.16,.12],[B,N+.57,F])}}function m(_,M){let T=c(_,4.8);if(!T)return;let P=(M<0?T.left:T.right)+M*2.55,R=T.low-.2;t(P,R,_)}function x(_,M,T,P,R){let C=c(_,3.65);if(!C)return;let B=C.left-1.28,N=C.right+1.28,F=N-B,O=C.high+(R==="drop"?5.7:R==="bridge"?5.9:4.7),k=C.low-1.8,V=R==="bridge"?4.4:2.8,q=R==="drop"?1.05:1.43;for(let Q of Es){let de=Q<0?B:N;pe(s,e.concrete,[2.15,1.68,3.48],[de,k+.9,_],.14),pe(s,e.enamel,[1.76,O-k-1.4,2.65],[de,(O+k+1.4)*.5,_],.16),pe(s,e.structure,[1.17,2.45,.18],[de,C.low+1.8,_+1.35],.04),pe(s,e.safety,[1.61,.26,2.71],[de,C.low+.42,_],.05);for(let $ of[1.62,2.21,2.8])pe(s,e.alloy,[.69,.092,.15],[de,C.low+$,_+1.47]);St(s,e.structure,[de,O-.42,_+.88],[de-Q*1.78,O+.78,_+.88],.32,.33),pe(s,o,[.34,.3,.08],[de-Q*.75,O-.58,_+1.42],.032)}if(pe(s,e.structure,[F+1.25,q,V],[C.x,O+q*.5,_],.13),pe(s,e.enamel,[F+1.65,.37,V+.4],[C.x,O+q+.14,_],.07),pe(s,e.safety,[F+1.26,.17,.22],[C.x,O+q-.01,_+V*.52],.024),h([F*.78,.09,.28],[C.x,O-.035,_+V*.28]),l([C.x,O+.65,_+V*.51+.15],Math.min(10.8,F*.7),M,T,P),R==="bridge"){let Q=O+q+.35;f([B,Q,_-1.58],[N,Q,_-1.58]);for(let de of Es)pe(s,e.cladding,[1,1.1,2],[C.x+de*F*.42,Q+.54,_])}}function p(_,M,T,P){let R=T+1.95;pe(s,e.concrete,[3.42,.71,4.04],[_,M+.31,T],.09),pe(s,e.enamel,[3.03,2.59,3.53],[_,M+1.94,T],.15),pe(s,e.safety,[3.25,.25,3.77],[_,M+3.28,T],.04),pe(s,n,[2.31,1.44,.33],[_,M+1.76,R-.17],.14),pe(s,i,[1.96,.18,.62],[_,M+1.09,R+.17],.026),pe(s,e.alloy,[2.16,.15,.17],[_,M+2.45,R+.02],.024),pe(s,o,[.4,.25,.17],[_-P*1.05,M+2.86,R-.02],.03),hn(s,e.enamel,[_+P*.85,M+3.73,T],.38,.73,"y"),hn(s,e.alloy,[_+P*.85,M+4.18,T],.51,.18,"y")}function g(_,M,T,P,R){let C=c(_,2.5);if(!C)return;let B=Math.min(C.left-.95,T-P-R*.5),N=Math.max(C.right+.95,T+P+R*.5);for(let F of Es){let O=(F<0?B:N)+F*1.63;p(O,M-.36,_,F);let k=(F<0?B:N)+F*.54;pe(s,e.structure,[1.12,.26,2.37],[k,M+.05,_],.05),hn(s,e.alloy,[k,M+.19,_],.18,2.04,"z"),h([.12,.1,1.34],[k-F*.3,M+.24,_])}if(C.high-C.low<.16)for(let F of Es){let O=F<0?C.left:C.right;for(let k of[-1.65,1.65]){let V=new Ke(1.13,.012,.2);V.rotateY(F*-.48),s(V,a,[O-F*.77,M+.026,_+k],!1)}}}function b(_,M,T,P,R){let C=M-P*.43,B=M+P*.43;for(let N of[C,B]){let F=_-R*.5,O=_+R*.5;St(s,e.enamel,[N,T-2.18,F],[N,T-2.18,O],.25);let k=Math.ceil(R/2.1);for(let V=0;V<k;V++){let q=O-V*R/k,Q=O-(V+1)*R/k,de=V%2?.86:2.17;St(s,e.structure,[N,T-de,q],[N,T-(3.03-de),Q],.15)}}pe(s,e.concrete,[Math.min(3.5,P*.63),3.8,2.6],[M,T-3.49,_],.14),pe(s,e.safety,[Math.min(3.76,P*.66),.23,2.73],[M,T-1.56,_],.047);for(let N of Es){let F=N<0?C:B;St(s,e.structure,[M,T-3.2,_],[F,T-1.45,_],.23)}}function y(_,M){let T=c(_,4);if(!T)return;let P=(M<0?T.left:T.right)+M*2.42,R=T.low-6.5,C=T.high+4.1;pe(s,e.concrete,[3.33,3.62,3.8],[P,R,_],.14);for(let B of[-1.22,1.22])pe(s,e.structure,[1.66,C-R,.58],[P,(C+R)/2,_+B],.07),pe(s,e.enamel,[1.83,.56,.64],[P,C-2.4,_+B],.08);St(s,e.enamel,[P,R+2.2,_-1.2],[P,C-1.1,_+1.2],.28,.3),pe(s,e.enamel,[3.38,1.45,3.8],[P,C,_],.19),pe(s,e.cladding,[3.62,.27,3.99],[P,C+.74,_],.08),hn(s,e.alloy,[P-M*1.77,C,_],.63,.34,"x"),hn(s,e.safety,[P-M*1.98,C,_],.36,.17,"x"),hn(s,n,[P-M*1.27,C-3.5,_],.07,5.64,"y"),pe(s,e.safety,[.48,1.13,1.28],[P-M*1.32,C-4.55,_],.06),h([.13,.11,2],[P-M*1.46,C+.57,_])}function v(_,M){let T=c(_,1.9);if(!T)return;let P=(M<0?T.left:T.right)+M*1.18,R=T.high;pe(s,e.structure,[.84,1.36,1.73],[P,R+.61,_],.09),pe(s,e.safety,[.92,.22,1.82],[P,R+1.25,_],.08);for(let C of[-.46,0,.46])pe(s,o,[.13,.37,.24],[P-M*.46,R+.88,_+C],.02)}function w(){for(let _ of Si){let M=_.width*.5;for(let T of[.23,.76]){let P=Re.lerp(_.zStart,_.zEnd,T),R=_.yBase-1.12-(_.moveAxis==="y"?_.amplitude:0),C=_.moveAxis==="x"?_.amplitude:0;pe(s,e.enamel,[_.width+C*2,.38,1.65],[_.xBase,R,P],.08),pe(s,e.safety,[_.width+C*2,.14,.17],[_.xBase,R+.15,P+.76]);for(let B of Es){let N=_.xBase+B*(M-.42);pe(s,e.structure,[.58,4.1,.68],[N,R-2.21,P],.06),hn(s,e.alloy,[N,R-1.15,P],.19,2.11,"y"),pe(s,e.concrete,[1.24,.55,1.2],[N,R-4.18,P],.08)}}}}function E(_,M,T,P){let R=_-3.4,C=M+7.8;pe(s,e.enamel,[P,.46,4.35],[T,C,R],.16),pe(s,e.structure,[P-.48,.65,3.97],[T,C-.53,R],.1),pe(s,e.safety,[P-.2,.16,.21],[T,C+.072,R+2.18],.04),h([P-1.3,.06,.2],[T,C-.89,R+1.06]);for(let B of Es){let N=T+B*(P*.33),F=T+B*(P*.5+2);hn(s,e.alloy,[N,C+.62,R],.62,1.26,"y"),hn(s,e.enamel,[N,C+1.19,R],.72,.28,"y"),St(s,e.enamel,[N,C+1.2,R],[F,C+1.2,R-.85],1.01,.88),St(s,e.structure,[F,C+1.25,R-.85],[F,M-1.1,R-.85],1.27)}}function A(_,M){let T=c(_,4.4);if(!T)return;let R=(M<0?T.left:T.right)+M*3.04,C=T.high+3.4,B=_+2.94;pe(s,e.structure,[3.25,8.2,6.26],[R,C-4.96,_],.2),pe(s,e.enamel,[5.23,5.54,5.79],[R,C,_],.24),pe(s,e.cladding,[5.47,.43,6.02],[R,C+2.85,_],.105),pe(s,e.safety,[5.57,.26,6.1],[R,C-2.49,_],.07),hn(s,e.structure,[R,C+.23,B],1.68,.22,"z"),hn(s,e.alloy,[R,C+.23,B+.13],1.47,.24,"z"),hn(s,n,[R,C+.23,B+.26],1.25,.12,"z");for(let N=0;N<5;N++){let F=N*Math.PI*.4;St(s,e.alloy,[R,C+.21,B+.38],[R+Math.sin(F)*1.15,C+.21+Math.cos(F)*1.15,B+.38],.12)}hn(s,e.safety,[R,C+.23,B+.41],.29,.15,"z"),h([.22,.15,3.59],[R-M*2.41,C-2.13,_-.14])}x(-67,"02","COMPRESSION","CHICANE","intake");for(let[_,M]of[[-82,-1],[-96,1],[-119,-1],[-139,1]])m(_,M);x(-151,"03","CONVOYEURS","ROULEAUX  /  TRANSFERT","intake"),m(-176,-1),m(-218,1);for(let _ of[-175,-182,-189,-196])d(_,1);for(let _ of[-220,-227,-234])d(_,-1);x(-239,"03","COLLECTE","REGROUPEMENT DES VOIES","bridge"),x(-299,"04","LEVAGE","PASSERELLES  /  SAUTS","bridge");for(let _ of[-332,-339,-346])d(_,-1);w(),x(-417,"04","D\xC9CHARGEMENT","VERS LE TRI","bridge");for(let _ of Pt){if(_.section!==4&&_.section!==7&&_.section!==9)continue;let M=_.zStart-_.zEnd,T=Math.max(1,Math.floor(M/14));for(let P=0;P<T;P++){let R=(P+.5)/T,C=Math.min(7.8,M*.78),B=Math.abs(_.yEnd-_.yStart)*C/(2*M);b(Re.lerp(_.zStart,_.zEnd,R),_.xCenter,Re.lerp(_.yStart,_.yEnd,R)-B,_.width,C)}}x(-612,"06","TRANSFERT","CONVOYEURS TRANSVERSAUX","intake"),m(-679,1),m(-702,-1),x(-745,"06","AIGUILLAGE","CONTOURNEMENT","bridge"),x(-801,"07","ASCENSION","PLATEFORMES M\xC9CANIQUES","bridge");for(let[_,M]of[[-825,-1],[-847,1],[-872,1],[-905,-1],[-929,1],[-951,-1]])y(_,M);x(-960,"08","PLONG\xC9E","DESCENTE HAUTE VITESSE","drop"),A(-1008,-1),A(-1055,1),A(-1102,-1);for(let[_,M]of[[-983,-1],[-1004,1],[-1034,-1],[-1058,1],[-1081,-1],[-1111,1],[-1134,-1]])v(_,M);x(-1143,"09","EXP\xC9DITION","S\xC9PARATION DES VOIES","intake"),x(-1190,"09","RACCOURCI","VOIE CENTRALE  /  SAUT","bridge"),x(-1256,"09","SPRINT FINAL","DERNIER TRI","bridge");for(let[_,M,T,P]of[[0,-157,"EXPRESS",3.9],[0,-183.8,"SAUT",3.8],[0,-221.8,"SAUT",3.8],[5.5,-211,"CONTREFLUX",4.8],[0,-294.5,"PONT MOBILE",4.3],[0,-318.5,"SAUT",3.8],[0,-372.8,"SAUT",3.8],[0,-814.8,"SAUT",3.3],[0,-1005.8,"SAUT",3.4],[0,-1185.4,"SAUT",3.9],[0,-1241.4,"SAUT",3.7]])u(_,M,T,P);for(let _ of Ti)_.cargo&&g(_.z,_.yBase,_.xBase,_.amplitudeX,_.width);let S=new Set(gn.map(_=>_.z));for(let _ of S){let M=gn.filter(R=>R.z===_);if(M.length!==2)continue;let[T,P]=M;E(_,Math.max(T.yBase,P.yBase),(T.x+P.x)*.5,P.x-T.x+(T.width+P.width)*.5+1.4)}}var Pu=8.1,Iu=5.65;function Lu(s,e,t,n,i){let r=new an,o=2.25,a=1.3;return r.moveTo(-s,0),r.lineTo(-s,e-o),r.quadraticCurveTo(-s,e,-s+o,e),r.lineTo(s-o,e),r.quadraticCurveTo(s,e,s,e-o),r.lineTo(s,0),r.lineTo(t,0),r.lineTo(t,n-a),r.quadraticCurveTo(t,n,t-a,n),r.lineTo(-t+a,n),r.quadraticCurveTo(-t,n,-t,n-a),r.lineTo(-t,0),r.closePath(),new ti(r,{depth:i,bevelEnabled:!0,bevelThickness:.085,bevelSize:.085,bevelSegments:2,curveSegments:12})}function __(s){let e=document.createElement("canvas");e.width=2048,e.height=320;let t=e.getContext("2d");t.fillStyle=On.electricYellow;for(let i of[135,251,1700,1816])t.beginPath(),t.moveTo(i,77),t.lineTo(i+64,77),t.lineTo(i+132,160),t.lineTo(i+64,243),t.lineTo(i,243),t.lineTo(i+68,160),t.fill();t.fillRect(568,265,912,9),t.fillStyle=On.industrialWhite,t.textAlign="center",t.textBaseline="middle",t.font="italic 900 210px PackDisplay, sans-serif",t.fillText(s,1024,167,1110);let n=new Mt(e);return n.colorSpace=Ye,n.anisotropy=8,n}function Tp(s,e){let t=e+2.14,n=e+.29,i=new st,r=new me({color:36449,metalness:.22,roughness:.35}),o=new me({color:1130037,metalness:.38,roughness:.47}),a=new me({color:7570557,metalness:.76,roughness:.28}),c=new me({color:3160368,metalness:.24,roughness:.55}),l=new me({color:15335168,roughness:.39}),h=new me({color:16777186,emissive:16770464,emissiveIntensity:1.3,roughness:.25}),u=(f,m,x,p,g)=>{let b=new Se(f,m);return b.position.set(x,p,g),b.castShadow=!0,b.receiveShadow=!0,i.add(b),b};u(Lu(t,Pu,n,Iu,1.98),r,0,.14,-1.045),u(Lu(t-.2,Pu-.18,n+.22,Iu+.2,.14),o,0,.16,.99),u(Lu(t-.31,Pu-.29,n+.34,Iu+.31,.045),r,0,.16,1.17);let d=u(new Qe(17.6,2.02),new me({map:__(s),alphaTest:.48,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-1}),0,6.97,1.31);d.castShadow=!1;for(let f of[-1,1]){let m=f*(e+1.42);u(new mt(2.65,.34,3.1,2,.1),a,m,.17,-.03),u(new mt(2.42,.46,2.55,2,.08),c,m,.5,-.05),u(new mt(2.62,.13,2.69,1,.033),l,m,.77,-.05);for(let x of[1.12,3.55,5.15]){u(new Ke(1.56,.026,.031),o,m,x,1.291);for(let p of[-.69,.69]){let g=u(new pt(.054,.054,.035,6),a,m+p,x+.12,1.307);g.rotation.x=Math.PI*.5}}u(new mt(.105,2.25,.07,1,.025),l,m-f*.58,2.16,1.33),u(new mt(1,.28,.18,1,.05),c,m,4.09,1.31),u(new Ke(.75,.08,.05),h,m,4.09,1.42)}return u(new mt(4.1,.22,.45,1,.06),c,0,5.63,.59),u(new Ke(3.73,.075,.06),h,0,5.63,.83),i}function wp(s,e){let t=document.createElement("canvas");t.width=2048,t.height=Math.min(4096,Math.round(2048*e/s));let n=t.getContext("2d"),i=Math.round(2.75/s*t.width),r=Math.round(2.9/e*t.height);for(let l=0,h=0;l<t.height;l+=r,h++)for(let u=-i/2,d=0;u<t.width;u+=i,d++){let f=79+(h*7+d*11)%13,m=n.createLinearGradient(u,l,u+i,l+r);m.addColorStop(0,`rgb(${f-3},${f},${f+8})`),m.addColorStop(1,`rgb(${f+9},${f+9},${f+13})`),n.fillStyle=m,n.fillRect(u,l,i+1,r+1),n.strokeStyle="#4e5560",n.lineWidth=2,n.strokeRect(u,l,i,r)}let o=1582,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);for(let l=0;l<23e3;l++)n.fillStyle=l%2?"rgba(197,194,179,.12)":"rgba(26,34,46,.11)",n.fillRect(a()*t.width,a()*t.height,1+a()*3.2,1+a()*3.7);let c=new Mt(t);return c.colorSpace=Ye,c.anisotropy=8,{canvas:t,ctx:n,texture:c}}function Ap(s,e,t){let{canvas:n,ctx:i,texture:r}=wp(s,e-t),o=h=>(h/s+.5)*n.width,a=h=>(h-t)/(e-t)*n.height,c=(h,u,d,f,m)=>{i.fillStyle=h,i.fillRect(o(u),a(d),f/s*n.width,m/(e-t)*n.height)};for(let h of[-1,1])c("#cfcfca",h*(s*.5-.29)-.055,t,.11,e-t);for(let[h,{x:u,z:d}]of Qa.entries()){let f=h===3,m=f?"#fff4a3":"#e6e9ea",x=.67,p=.85;if(f){i.shadowBlur=30,i.shadowColor="#ffc000";let g="#ffbf13";c(g,u-x-.032,d-p,.15,2*p),c(g,u+x-.112,d-p,.15,2*p),c(g,u-x,d+p-.11,2*x,.15)}c(m,u-x,d-p,.081,2*p),c(m,u+x-.077,d-p,.081,2*p),c(m,u-x,d+p-.08,2*x,.08),f&&(c(m,u-x,d-p,.34,.088),c(m,u+x-.34,d-p,.34,.088)),i.shadowBlur=0}let l=32;for(let h=0;h<l;h++){let u=s/l;for(let d=0;d<2;d++)c((h+d)%2===0?"#eeede7":"#313b45",(h-l/2)*u,11.28+d*.32,u,.32)}for(let h of[3.55,.18,-3.78,-7.8]){i.fillStyle="#f2c416",i.beginPath();for(let[u,d]of[[-1.33,.56],[0,-.5],[1.33,.56],[1.33,1.03],[0,-.02],[-1.33,1.03]])i.lineTo(o(u),a(h+d));i.fill()}return r}function Rp(){let{canvas:s,ctx:e,texture:t}=wp(15.6,13),n=s.width,i=s.height;e.fillStyle="#edbf16",e.fillRect(n*.005,0,n*.085,i),e.fillRect(n*.91,0,n*.085,i);for(let r of[.2,.4,.6,.8]){e.beginPath();for(let[o,a]of[[.4,.046],[.5,-.048],[.6,.046],[.6,.092],[.5,0],[.4,.092]])e.lineTo(n*o,i*(r+a));e.fill()}return t}var U={ink:2309180,iron:4743785,jade:555099,leaf:43640,white:15132636,cream:14735039,zinc:11780546,gold:15972901,orange:15173180,blue:5539482,glass:4221047,tyre:2700337,red:11880247},jt=(s,e,t)=>s+(e-s)*t,xn=s=>new D(...s),Cp=new Map;function Pp(s){let e=s.envTextures.get("mill_finish"),t=s.envTextures.get("industrial_powder_normal").clone();return t.channel=1,t.needsUpdate=!0,new me({name:"Atelier 02 \u2022 \xE9mail, zinc, verre, EPDM et transferts",vertexColors:!0,map:s.envTextures.get("mill_transfers"),roughnessMap:e,metalnessMap:e,normalMap:t,normalScale:new ee(.45,.45),metalness:1,roughness:1,envMapIntensity:1.08})}var Nt=class{pos=[];nor=[];col=[];uv=[];idx=[];vertex(e,t,n,i,r,o,a){let c=this.pos.length/3;this.pos.push(...e),this.nor.push(...t);let l=Cp.get(n);return l||(l=new he(n),Cp.set(n,l)),this.col.push(l.r,l.g,l.b),a<0?this.uv.push(.75+(i+.5)/16,.125):this.uv.push((a%4+.006+.988*r)/4,(3-Math.floor(a/4)+.008+.984*o)/4),c}quad(e,t,n,i,r,o=0,a=-1){let c=xn(t).sub(xn(e)).cross(xn(i).sub(xn(e))).normalize().toArray(),l=this.vertex(e,c,r,o,0,0,a);this.vertex(t,c,r,o,1,0,a),this.vertex(n,c,r,o,1,1,a),this.vertex(i,c,r,o,0,1,a),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,t,n,i,r,o,a,c=0){this.solid(new Ke(i,r,o).translate(e,t,n),a,c)}span(e,t,n,i,r,o=0){let a=xn(e),c=xn(t).sub(a);this.solid(new Ke(n,c.length(),i,1,Math.max(1,Math.ceil(Math.abs(t[2]-e[2])/5)),1).applyQuaternion(new ft().setFromUnitVectors(new D(0,1,0),c.normalize())).translate(...a.lerp(xn(t),.5).toArray()),r,o)}rod(e,t,n,i,r=n,o=16,a=0){let c=xn(e),l=xn(t).sub(c);this.solid(new pt(r,n,l.length(),o).applyQuaternion(new ft().setFromUnitVectors(new D(0,1,0),l.normalize())).translate(...c.lerp(xn(t),.5).toArray()),i,a)}lathe(e,t,n,i,r,o=28,a=0){this.solid(new Wi(i.map(([c,l])=>new ee(c,l)),o).translate(e,t,n),r,a)}hose(e,t,n,i=8){this.solid(new Xi(new ei(e.map(xn)),(e.length-1)*5,t,i,!1),n,2)}web(e,t,n,i,r=.03){let o=new an;e.forEach(([a,c],l)=>l?o.lineTo(a,c):o.moveTo(a,c)),o.closePath(),this.solid(new ti(o,{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,curveSegments:4}).translate(0,0,t-n/2),i)}front(e,t,n,i,r,o,a=0){let c=Math.cos(a)*i/2,l=-Math.sin(a)*i/2;this.quad([e-c,t-r/2,n-l],[e+c,t-r/2,n+l],[e+c,t+r/2,n+l],[e-c,t+r/2,n-l],16777215,0,o)}solid(e,t,n=0){let i=e.getAttribute("position"),r=e.getAttribute("normal"),o=this.pos.length/3;for(let a=0;a<i.count;a++)this.vertex([i.getX(a),i.getY(a),i.getZ(a)],[r.getX(a),r.getY(a),r.getZ(a)],t,n,0,0,-1);if(e.index)for(let a=0;a<e.index.count;a++)this.idx.push(o+e.index.getX(a));else for(let a=0;a<i.count;a++)this.idx.push(o+a);e.dispose()}finish(e,t,n=!1){let i=new Float32Array(this.pos.length/3*2);for(let a=0,c=0;a<this.pos.length;a+=3,c+=2){let l=this.pos[a],h=this.pos[a+1],u=this.pos[a+2],d=Math.abs(this.nor[a]),f=Math.abs(this.nor[a+1]),m=Math.abs(this.nor[a+2]);i[c]=(d>f&&d>m?u:l)*.68,i[c+1]=(f>d&&f>m?u:h)*.68}if(n)for(let a=0;a<this.pos.length;a+=3){let c=this.pos[a],l=Bt(this.pos[a+2]),h=Math.cos(l.yaw),u=Math.sin(l.yaw),d=this.nor[a],f=this.nor[a+2];this.pos[a]=l.x+h*c,this.pos[a+2]=l.z-u*c,this.nor[a]=h*d+u*f,this.nor[a+2]=-u*d+h*f}let r=new ut;r.setAttribute("position",new Xe(this.pos,3)),r.setAttribute("normal",new Xe(this.nor,3)),r.setAttribute("color",new ca(this.col.map(a=>Math.round(255*a)),3,!0)),r.setAttribute("uv",new Xe(this.uv,2)),r.setAttribute("uv1",new xt(i,2)),r.setIndex(this.idx),r.computeBoundingSphere();let o=new Se(r,e);return o.name=t,o.castShadow=o.receiveShadow=!0,o}};function ji(s,e,t,n=U.gold){let i=Math.ceil(xn(t).distanceTo(xn(e))/3.3);for(let r of[.48,1.04])s.span([e[0],e[1]+r,e[2]],[t[0],t[1]+r,t[2]],.075,.085,n);for(let r=0;r<=i;r++)s.box(jt(e[0],t[0],r/i),jt(e[1],t[1],r/i)+.5,jt(e[2],t[2],r/i),.105,1.08,.105,n)}function Kn(s,e,t,n,i,r,o=U.zinc){let a=xn(t).sub(xn(e)),c=Math.ceil(a.length()/4.3),l=new D(-a.z,0,a.x).normalize(),h=(u,d,f)=>[jt(e[0],t[0],u)+l.x*d*i/2,jt(e[1],t[1],u)+f,jt(e[2],t[2],u)+l.z*d*i/2];for(let u of[-1,1]){for(let d of[0,n])s.span(h(0,u,d),h(1,u,d),.27,.28,r);for(let d=0;d<c;d++)s.span(h(d/c,u,d%2?n:0),h((d+1)/c,u,d%2?0:n),.17,.19,o)}for(let u=0;u<=c;u+=2)s.span(h(u/c,-1,0),h(u/c,1,0),.24,.26,r)}function ii(s,e){let t=s.getObjectByName(e);if(!t)throw Error("Outillage absent : "+e);let n=t.clone();return n.castShadow=n.receiveShadow=!0,n}var Ge=-10.43;function Ip(s,e,t){let n=[],i=!1;function r(u,d,f,m,x,p,g=!1){let b=w=>{i=w;let E=new Nt;p(E);let A=E.finish(e,"Campus02 \u2022 "+u+(w?" / silhouette":""));return A.position.set(d,0,f),A.rotation.y=m,A.castShadow=!w&&u!=="Vallons",A.visible=!w,s.add(A),A},y=b(!1),v=g?b(!0):void 0;i=!1,n.push({m:y,p:y.position,far:x,low:v,near:118})}function o(u,d,f,m,x,p,g,b){let y=x/g,v=Ge+2.45,w=p+3.4;if(i){u.box(d,(Ge+p)/2,f,m,p-Ge,x,b),u.box(d,p-.96,f,m+.32,1.34,x+.32,U.glass,3);for(let S=0;S<g;S++){let _=f+x/2-S*y;u.quad([d-m/2,p,_],[d+m/2,p,_],[d+m/2,w,_-y],[d-m/2,w,_-y],11124411,1),u.box(d,(w+p)/2,_-y,m,w-p,.27,U.glass,3)}return}u.box(d,Ge+.085,f,m+8,.23,x+12,11253672),u.box(d,v-.39,f,m,.77,x,U.cream),u.box(d,v+.06,f,m+.56,.18,x+.55,U.ink);for(let S=0;S<g;S++){let _=f+x/2-S*y,M=_-y;for(let T of[-1,1]){let P=d+T*m/2;if(u.box(P,(v+p)/2,_-.35,.73,p-v,.8,U.ink),u.box(P,p-1.2,_-y/2,.43,2.46,y,U.white),u.box(P,(v+p)/2,_-.49*y,.21,.38,y,U.gold),(S+(T>0?1:0))%3!==0){u.box(P,(v+p)*.5,_-.49*y,.2,p-v-2.2,y-1.06,b),u.box(P+T*.12,p-3.24,_-.49*y,.21,1.7,y-1.89,U.glass,3);for(let R=1;R<5;R++)u.box(P+T*.23,p-3.24,_-R*y/5,.12,1.72,.094,U.zinc)}u.span([P,v,_-.41],[P,p-1.25,_-y+.46],.23,.28,U.zinc)}u.box(d,p-.2,_,m+1,.68,.48,U.iron),u.quad([d-m/2-.62,p,_],[d+m/2+.62,p,_],[d+m/2+.62,w,M],[d-m/2-.62,w,M],S%2?10860982:11979206,1),u.box(d,w-.14,M,m+1.64,.34,.45,U.white),u.box(d,(w+p)/2,M,m,w-p,.19,U.glass,3);for(let T=1;T<12;T++){let P=d-m/2+T*m/12;u.span([P,p+.028,_],[P,w+.028,M],.068,.085,U.zinc),u.box(P,(p+w)/2,M,.11,w-p,.25,U.zinc)}}let E=f+x/2,A=Math.max(2,Math.floor(m/7.1));for(let S=0;S<A;S++){let _=d+(S+.5-A/2)*m/A;if(u.box(_-m/A/2,(p+v)/2,E,.82,p-v,1,U.cream),u.box(_,p-1.16,E,m/A,2.34,.62,b),u.box(_,p-3.22,E,m/A-.78,1.66,.32,U.glass,3),S%3===0){u.box(_,v+2.1,E-.36,m/A-.86,4.19,.26,6913915);for(let M=1;M<8;M++)u.box(_,v+.52*M,E-.22,m/A-1.06,.055,.075,U.zinc)}}u.front(d,p-1.19,E+.33,Math.min(14.6,m*.6),1.89,6)}function a(u,d,f,m,x,p){let g=Ge+3.4,b=Ge+1.8,y=x;if(i){u.lathe(d,0,f,[[m*.32,b],[m,g+2.6],[m,y],[m*.24,y+1.78],[0,y+1.78]],p,14),u.rod([d,y-5.15,f],[d,y-2.65,f],m+.09,U.jade,m+.09,14);return}for(let v of[-1,1])for(let w of[-1,1]){let E=d+v*m*.61,A=f+w*m*.61;u.box(E,Ge+.34,A,1.94,.68,2.04,U.cream),u.span([E,Ge+.58,A],[E,g+3.32,A],.54,.59,U.iron)}u.lathe(d,0,f,[[m*.18,b],[m*.22,b+.3],[m,g+2.6],[m+.09,g+2.93],[m,g+3.04],[m,y-.6],[m+.17,y-.54],[m+.17,y],[m*.35,y+1.88],[0,y+1.88]],p,24);for(let v=g+4;v<y-.84;v+=4.6)u.rod([d,v,f],[d,v+.14,f],m+.11,U.zinc,m+.11,24,1);u.rod([d,y-5.15,f],[d,y-2.65,f],m+.055,U.jade,m+.055,26),u.box(d,y+2.62,f,m*.85,1.86,m*.84,U.iron)}function c(u,d,f,m,x){if(i){u.box(d,(m+Ge)/2,f,7.6*.58,m-Ge,8.9*.52,x),u.box(d,m+2.17,f,7.6+3.27,5.31,8.9+2.3,x),u.box(d,m+5.02,f,7.6+4.1,.57,8.9+3.04,U.cream),u.front(d,m+2.02,f+8.9*.5+1.17,7.6+2.13,4.64,12);for(let y of[-1,1]){u.span([d+y*7.6/2,Ge,f+8.9/2],[d+y*7.6/2,m,f+8.9/2],.63,.68,U.iron);for(let v=Ge;v<m-1;v+=7)u.span([d-7.6/2,v,f+y*8.9/2],[d+7.6/2,Math.min(m,v+7),f+y*8.9/2],.31,.31,U.zinc)}return}u.box(d,Ge+.49,f,7.6+3,1,8.9+3.4,U.cream),u.box(d,(m+Ge)*.5,f,7.6*.58,m-Ge,8.9*.45,x);for(let y of[-1,1])for(let v of[-1,1])u.span([d+y*7.6/2,Ge+.58,f+v*8.9/2],[d+y*7.6/2,m+2.76,f+v*8.9/2],.52,.64,U.iron);let b=0;for(let y=Ge+1;y<m-1;y+=5.9,b++){u.box(d,y,f,7.6+.2,.38,8.9+.2,U.zinc);for(let v of[-1,1])u.span([d+v*7.6/2,y,f-8.9/2],[d+v*7.6/2,Math.min(m,y+5.9),f+8.9/2],.26,.31,U.cream),u.span([d-7.6/2,y,f+v*8.9/2],[d+7.6/2,Math.min(m,y+5.9),f+v*8.9/2],.23,.31,U.zinc);b%2===0&&ji(u,[d-7.6/2,y+.2,f+8.9/2],[d+7.6/2,y+.2,f+8.9/2])}u.box(d,m+2.17,f,7.6+3.27,5.31,8.9+2.3,x),u.box(d,m+5.02,f,7.6+4.1,.57,8.9+3.04,U.cream),u.front(d,m+2.02,f+8.9*.5+1.17,7.6+2.13,4.64,12),u.box(d-7.6*.5-1.66,m+2.72,f,.15,2.36,8.9,U.glass,3),u.rod([d+2.6,m+5.19,f],[d+2.6,m+11.37,f],.115,U.iron,.1,10),u.box(d+2.6,m+10.49,f,1.86,.61,.45,U.cream)}function l(u,d,f,m,x,p=!0){Kn(u,d,f,2.45,m,x);let g=new D(...f).sub(new D(...d)),b=new D(-g.z,0,g.x).normalize(),y=(S,_)=>[d,f].map(M=>[M[0]+b.x*_*m/2,M[1]+S,M[2]+b.z*_*m/2]),[v,w]=y(.17,1),[E,A]=y(.17,-1);if(u.quad(E,v,w,A,U.tyre,2),p){let[S,_]=y(2.65,1.12),[M,T]=y(2.65,-1.12);u.quad(M,S,_,T,U.white)}}[["Pr\xE9paration des fibres",-7,-242,.12,33,54,6,33,U.blue],["Centrale hydraulique",111,-130,-.28,37,52,9,43,U.jade],["Tr\xE9mie ouest",58,-348,.16,43,45,8,48,U.iron],["Hall des presses",284,-257,-.22,49,61,10,39,U.blue],["R\xE9serve nord",238,-12,.16,46,48,7,47,U.jade],["Broyeurs est",524,-59,-.22,59,62,10,44,U.iron],["Centrale des eaux",535,-203,.33,36,62,10,39,U.blue],["Centrale sud",398,-482,-.18,51,57,14,55,U.jade],["Tour de granulation",306,-527,.26,69,62,9,52,U.blue],["Magasin de quai",124,-385,Math.PI/2,43,60,9,35,U.jade],["Portique des fibres",185,-512,0,59,50,10,41,U.iron],["Batterie des mati\xE8res",-111,-293,.3,48,66,9,36,U.blue]].forEach(([u,d,f,m,x,p,g,b,y],v)=>r(u,d,f,m,680,w=>{o(w,0,0,x,p,g,5,y);let E=v%2?1:-1,A=E*(x/2+9),S=-p*.23;c(w,A,S,b,y),l(w,[A,b-.78,S],[E*x*.22,g+4.03,p*.31],3.8,U.iron);for(let _ of[-1,0,1])a(w,A-E*.5,-p*.5-9+_*9.6,4.33,b-10.8+_*1.44,_===1?12242630:U.cream);if(v%2===1){let _=-E*(x/2+3.2);w.rod([_,Ge,S],[_,b+5.4,S],1.45,U.cream,.95,20);for(let M of[b-2.3,b+.6])w.rod([_,M,S],[_,M+1.77,S],1.04,U.orange,1.02,20)}},!0));for(let[u,d,f]of[[0,[187,21,-505],[298,29,-520]],[1,[309,28,-519],[389,40,-476]],[2,[391,39,-471],[470,14,-476]]]){let m=(d[0]+f[0])/2,x=(d[2]+f[2])/2;r("Grande navette "+u,m,x,0,620,p=>{let g=[d[0]-m,d[1],d[2]-x],b=[f[0]-m,f[1],f[2]-x];l(p,g,b,4.43,U.jade);for(let[y,v,w]of[g,b,[(g[0]+b[0])/2,(g[1]+b[1])/2,(g[2]+b[2])/2]])for(let E of[-1,1])p.span([y,Ge,w+E*4.6],[y,v,w+E*1.63],.96,1.15,U.cream)})}r("Bassins de r\xE9cup\xE9ration",362,-310,-.19,490,u=>{u.box(0,Ge+.11,0,61,.26,48,11647146);for(let[d,f,m,x]of[[0,-13,-8,11],[1,12,6,10.2]]){u.lathe(f,Ge+.19,m,[[x-.7,0],[x+.27,0],[x+.27,2.74],[x+.48,2.74],[x+.48,3.05],[x-.54,3.05],[x-.54,2.25]],U.cream,48),u.rod([f,Ge+2.27,m],[f,Ge+2.3,m],x-.54,5478807,x-.54,48,3),u.rod([f,Ge+2.28,m],[f,Ge+4.08,m],.77,U.jade,.77,20),Kn(u,[f-x,Ge+3.51,m],[f+x,Ge+3.51,m],1.01,1.47,U.iron),u.box(f,Ge+4.92,m,1.87,1.51,1.72,U.blue),u.box(f,Ge+5.77,m,2.16,.23,2.04,U.cream);for(let p=0;p<22;p++){let g=p*Math.PI/11,b=(p+1)*Math.PI/11,y=x+.04;u.span([f+y*Math.cos(g),Ge+4.18,m+y*Math.sin(g)],[f+y*Math.cos(b),Ge+4.18,m+y*Math.sin(b)],.105,.105,U.gold),u.box(f+y*Math.cos(g),Ge+3.64,m+y*Math.sin(g),.13,1.08,.13,U.gold)}}u.hose([[-12,Ge+1.82,4],[-12,Ge+1.82,15],[-8,Ge+1.82,19],[12,Ge+1.82,19],[12,Ge+1.82,16]],.7,U.jade)});for(let[u,d,f,m,x,p]of[["Tambour de pr\xE9paration",t.descentReceiver,402,-277,-.31,.74],["Granulateur",t.descentGranulator,403,-366,.55,.71]]){let g=d.clone(!0),b=new on().setFromObject(g),y=b.getCenter(new D),v=new st;v.name="Campus02 \u2022 "+u,v.position.set(f,Ge,m),v.rotation.y=x,v.scale.setScalar(p),g.position.set(-y.x,-b.min.y,-y.z),v.add(g),v.traverse(w=>{w instanceof Se&&(w.receiveShadow=w.castShadow=!0)}),s.add(v),n.push({m:v,p:v.position,far:410})}for(let[u,d,f,m]of[[381,-341,-.24,3],[477,-387,.1,4],[305,-342,.45,3],[168,-213,.06,3],[188,-62,.16,2],[68,-81,.12,2],[294,-126,.12,2]])r("Cour des balles",u,d,f,390,x=>{x.box(0,Ge+.09,0,m*8+12,.21,35,10003614);for(let p=0;p<m;p++){let g=(p-(m-1)/2)*8;for(let b of[-1,1])x.box(g+b*2.82,Ge+.21,0,.12,.026,27,U.cream);for(let b=0;b<3;b++){let y=b*8.1-7.1;x.box(g,Ge+.74,y,4.83,.56,6.53,U.iron);for(let v of[-1,1]){x.box(g+v*2.32,Ge+2,y,.18,2.4,6.49,U.blue);for(let w of[-2.71,0,2.71])x.box(g+v*2.44,Ge+2,y+w,.15,2.48,.14,U.cream)}for(let v=0;v<(b+p)%3+1;v++){x.box(g,Ge+1.71+v*1.34,y,4.37-v*.12,1.33,5.98,12496520);for(let w of[-1.92,1.92])x.box(g,Ge+2.39+v*1.34,y+w,4.4-v*.12,.068,.1,U.ink)}}}});for(let[u,d,f,m]of[[357,7,188,1.53],[501,-161,154,0],[380,-433,112,1.51],[92,-315,56,1.3],[-35,-116,101,0],[154,-358,68,.5]])r("Noues paysag\xE8res",u,d,m,500,x=>{x.box(0,Ge+.14,0,7.8,.31,f,8755577);let p=Math.round(f/7.8);for(let g=0;g<p;g++){let b=(g+.5-p/2)*f/p,y=1.4+.22*(g%4),v=3.9+g%3*.49;x.rod([0,Ge+.24,b],[0,Ge+v*.77,b],.15,8942684,.1,8),x.lathe(0,Ge+1.62,b,[[.14,0],[y*.75,.44],[y,1.66],[y*.87,v*.74],[y*.47,v],[.06,v+.32]],g%3?6851705:7836029,9)}});return r("Vallons",210,-220,0,1550,u=>{let m=(x,p)=>{let g=Math.max(0,Math.abs(x)-385),b=Math.max(0,Math.abs(p)-360);return-14+Math.min(1,Math.hypot(g,b)/235)*(11+4*Math.sin(x*.015+p*.01)+5*Math.cos(p*.012)+3*Math.sin((x-p)*.025))};for(let x=0;x<76;x++)for(let p=0;p<76;p++){let g=(x-38)*23,b=(p-76/2)*23;if(Math.abs(g)<345&&Math.abs(b)<325)continue;let y=m(g,b),v=m(g+23,b),w=m(g+23,b-23),E=m(g,b-23);u.quad([g,y,b],[g+23,v,b],[g+23,w,b-23],[g,E,b-23],y>15?8492670:y>4?9740422:10792082)}}),u=>{for(let{m:d,p:f,far:m,low:x,near:p}of n){let g=u.distanceToSquared(f);d.visible=g<(x?p:m)**2,x&&(x.visible=!d.visible&&g<m*m)}}}function Lp(s,e){let t=new Nt,n=-10.5,i=[[-53,-170,205,425,10988963],[114,-166,129,360,11448739],[231,-156,105,342,10397856],[371,-167,175,392,12040104],[510,-163,102,398,10989224],[258,-429,620,132,10858922],[280,-525,325,68,12105898]],r=[[34,-254,165],[544,-271,206],[148,-518,112]];for(let[a,c,l,h,u]of i){let d=[[a-l/2,c-h/2,a+l/2,c+h/2]];for(let[f,m,x]of r)d=d.flatMap(([p,g,b,y])=>{let v=Math.max(p,f-3.75),w=Math.min(b,f+3.75),E=Math.max(g,m-x/2),A=Math.min(y,m+x/2);return v>=w||E>=A?[[p,g,b,y]]:[[p,g,v,y],[w,g,b,y],[v,g,w,E],[v,A,w,y]].filter(([S,_,M,T])=>M-S>.02&&T-_>.02)});for(let[f,m,x,p]of d)t.box((f+x)/2,n-.81,(m+p)/2,x-f,1.6,p-m,u);for(let f of[-1,1])t.box(a+f*(l/2-.45),n-.022,c,.51,.12,h,U.cream)}for(let[a,c,l]of r){t.box(a,n-.43,c,7.6,.13,l,6590088,3);for(let h of[-1,1])t.box(a+h*3.76,n+.02,c,.43,.68,l,9674381);for(let h=0;h<3;h++){let u=c+(h-1)*l*.33;t.box(a,n+.46,u,9.54,.32,3.86,U.iron),ji(t,[a-4.5,n+.62,u+1.8],[a+4.5,n+.62,u+1.8])}}for(let[a,c,l]of[[15,-269,136],[181,-165,261],[284,-195,227],[462,-329,106],[495,-149,197]]){t.box(a,n+.025,c,7.45,.066,l,7766654);for(let h of[-1,1])t.box(a+h*3.51,n+.065,c,.12,.02,l,U.cream);for(let h=-l/2+3;h<l/2-1;h+=8)t.box(a,n+.065,c+h,.12,.018,2.5,U.cream)}let o=t.finish(e,"Campus02 \u2022 Sols de service");o.castShadow=!1,s.add(o);for(let[a,c,l,h]of[[0,463,-335,-.12],[1,480,-407,.18],[2,371,-40,1.1]]){let u=new Nt,d=a===1?23:18.8;u.box(0,n+.23,0,27,.53,37.6,11449510);for(let x of[-1,1]){u.box(x*10.92,n+.73,0,.52,.25,32,U.iron);for(let p of[-11.5,11.5])u.box(x*10.92,n+1.31,p,1.77,1.01,3.85,U.ink),u.span([x*10.92,n+1.69,p],[x*8.42,d,p],.88,1.07,U.orange),u.span([x*10.92,n+1.97,p+1.25],[x*8.42,d-1.15,p-1.25],.54,.62,U.cream),u.box(x*8.42,d,p,2.15,2.16,2.44,U.iron);Kn(u,[x*8.42,d,-11.5],[x*8.42,d,11.5],1.68,1.39,U.orange)}let f=a?6.2:-3.7;Kn(u,[-11.2,d+1.73,f],[11.2,d+1.73,f],1.98,2.1,U.gold,U.ink),u.box(4,d+2,f,2.38,1.33,2.46,U.ink),u.rod([4,d+1.33,f],[4,d-5.4,f],.06,U.iron),u.box(4,d-5.46,f,2.43,.47,.55,U.gold);for(let x=0;x<6;x++){let p=x%2?4.4:-4.4,g=(Math.floor(x/2)-1)*9.5,b=2.67;for(let y of[-1,1])u.web([[p+y*1.52-.7,n+.55],[p+y*1.52+.7,n+.55],[p+y*1.52+.38,n+1.34]],g,6.85,U.iron,.03);u.rod([p,n+3.36,g-3.24],[p,n+3.36,g+3.24],b,x%3===1?12034430:U.cream,b,28),u.rod([p,n+3.36,g+3.25],[p,n+3.36,g+3.28],.68,U.iron,.68,24);for(let y of[-2,2])u.rod([p,n+3.36,g+y],[p,n+3.36,g+y+.087],b+.035,U.zinc,b+.035,28,1)}let m=u.finish(e,"Campus02 \u2022 Parc \xE0 bobines "+a);m.position.set(c,0,l),m.rotation.y=h,s.add(m)}}function Dp(s,e){let t=[],n=new ft,i=new ft,r=new ft,o=new ft,a=new D(1,0,0),c=new D(0,1,0),l=new D(0,0,1),h=new D(1,1,1),u=new D,d=new He;for(let f of Pt){let m=f.conveyorVelZ||0,x=f.conveyorVelX||0;if(!m&&!x)continue;let p=f.section===7||f.section===8,g=f.section===3&&!f.id.includes("short")||f.id==="s5_belt_C"||f.id.startsWith("s6_return")||f.id.includes("s9_side")||!!x;if(!p&&!g)continue;let b=f.zStart-f.zEnd,y=f.width,v=Math.atan2(f.yEnd-f.yStart,b),w=(f.zStart+f.zEnd)/2,E=!!x,A=p?Math.max(1,Math.round(2*b/2.74)):Math.ceil(E?y/.48:b/.42),S=E?Math.ceil(b/3.2):1,_=E?(y-.3)/A:b/A,M=_*.46,T=new Nt;if(p){T.box(0,0,0,y*.79,.032,.071,U.iron);for(let C of[-1,1])T.box(C*y*.356,.009,0,.27,.025,.085,U.gold)}else{let C=E?b/S:y;for(let B of[-.3,.32]){let N=B*C,F=M+.004;for(let O=0;O<2;O++){let k=O*.32,V=k+.32,q=(de,$)=>E?[F*Math.sin($),F*Math.cos($),de]:[de,F*Math.cos($),F*Math.sin($)],Q=[q(N,k),q(N+.19,k),q(N+.19,V),q(N,V)];E?T.quad(...Q,B<0?U.iron:U.gold):T.quad(Q[3],Q[2],Q[1],Q[0],B<0?U.iron:U.gold)}}}let P=new ar(T.finish(e,"Empreintes").geometry,e,A*S);P.name="Entra\xEEnement \u2022 "+f.id,P.instanceMatrix.setUsage(fs),P.castShadow=!1,P.receiveShadow=!0,s.add(P);let R=C=>{for(let B=0;B<S;B++)for(let N=0;N<A;N++){let F,O,k;if(p){let Q=((N+.5)/A*2*b-C*m)%(2*b);Q<0&&(Q+=2*b),F=Q<b?Q:2*b-Q,O=f.xCenter,k=Q<b?.012:-.54}else F=E?(B+.5)*b/S:(N+.5)*b/A,O=f.xCenter+(E?-y/2+.15+(N+.5)*_:0),k=-M;let V=Bt(f.zStart-F),q=f.yStart+(f.yEnd-f.yStart)*F/b;u.set(V.x+Math.cos(V.yaw)*O,q+k,V.z-Math.sin(V.yaw)*O),n.copy(i.setFromAxisAngle(c,V.yaw)).multiply(r.setFromAxisAngle(a,v)),p||n.multiply(o.setFromAxisAngle(E?l:a,C*(E?-x:m)/M+N*1.27)),P.setMatrixAt(N+B*A,d.compose(u,n,h))}P.instanceMatrix.needsUpdate=!0};R(0),P.computeBoundingSphere(),P.boundingSphere&&(P.boundingSphere.radius+=2.9),t.push({mid:w,range:b/2+72,mesh:P,pose:R})}return(f,m)=>{for(let x of t)x.mesh.visible=Math.abs(m-x.mid)<x.range,x.mesh.visible&&x.pose(f)}}function Np(s,e,t){let n=[];function i(a,c){let l=new Nt;c(l),s.add(l.finish(e,"Usine02 \u2022 "+a,!0))}function r(a,c,l,h,u=0){dt(a.position,c,l,h),a.rotation.y=Bt(h).yaw+u,s.add(a)}function o(a,c,l,h,u,d){for(let f of[-1,1]){let m=c+f*u/2;a.box(m,l-.14,h,.19,.5,d,U.blue);for(let x of[-d*.41,d*.41])a.span([m,-10.35,h+x],[m,l-.37,h+x],.38,.45,U.iron)}a.box(c,l-.27,h,u-.1,.3,d,5464668);for(let f=-d/2+.41;f<d/2;f+=1.41)a.rod([c-u*.48,l-.14,h+f],[c+u*.48,l-.14,h+f],.17,U.zinc,.17,12,1)}for(let[a,c,l,h,u]of[[3,-179,22,0,-1.85],[4,-325,47,-1.65,.31],[4,-373,28,1.2,1.02],[6,-691,24,.46,5.87]]){i("Reprise inf\xE9rieure "+c,d=>{o(d,h,u,c-l/2,3.42,l);for(let f of[-1,1])d.box(h+f*1.81,u+.29,c-l/2,.17,.78,l,U.jade),d.box(h+f*1.8,u+.72,c-l/2,.23,.13,l,U.gold);for(let f of[c,c-l])d.box(h,u+.47,f,4.36,1.54,1.03,U.iron),d.front(h,u+.48,f+.53,2.68,1.04,a===4?2:1)});for(let d=0;d<5;d++){let f=t(d,1.94,1.12,1.53);r(f,h,u+.57,c-2-d*l/5),n.push({z:c,drive:m=>{let x=c-l+1.5+(l-3)*((m*.093+d/5)%1);dt(f.position,h,u+.57,x),f.rotation.y=Bt(x).yaw}})}}for(let[a,c]of[-449,-464,-482,-504,-516].entries()){let l=a%2?-1:1,h=l*(a===4?17.45:13.24);i("Batterie optique "+a,u=>{let f=c-2.11;u.box(h,6.69-.52,c,5.37,.86,11.36,U.cream),u.box(h,6.69+.17,c,5.64,.34,11.64,U.ink),u.box(h+l*.88,6.69+2.49,f,3.95,4.35,4.66,U.jade),u.box(h+l*.86,6.69+4.77,f,4.25,.36,4.99,U.cream);for(let m of[-1,1]){let x=h-l*1.17;u.box(x,6.69+2.28,f+m*1.07,.25,2.11,1.86,U.glass,3),u.box(x-l*.18,6.69+1.33,f+m*1.07,.11,.14,1.91,U.gold)}u.front(h+l*.87,6.69+3.04,f+2.346,2.99,1.23,12),u.hose([[h+l*1.63,6.69+4.88,f],[h+l*1.63,6.69+6.37,f],[h+l*.57,6.69+7.03,f],[h-l*1.37,6.69+7.03,f]],.38,U.zinc,12),u.box(h-l*1.43,6.69+6.89,f,.82,.79,1.13,U.iron),u.box(h-l*1.43,6.69+6.46,f,.53,.09,.8,U.cream);for(let m of[-2.81,2.81])u.box(h,(6.69-9.9)/2,c+m,1.29,6.69+9.9,1.22,U.cream)})}for(let[a,c]of[-678,-694,-710,-726,-742].entries())i("Centrale ol\xE9odynamique "+a,h=>{for(let u of[19.6-2.64,19.6+3.02])h.box(u,2.75,c,1.04,25.76,1.41,U.iron),h.box(u,13.44,c,1.69,.65,1.91,U.cream);h.box(19.6+1.71,7.58,c,9.88,.84,14.44,U.cream),h.box(19.6+1.71,15.01,c,9.9,.66,14.62,U.iron),h.box(19.6+1.71,15.48,c,10.3,.29,14.94,U.cream);for(let u of[-3.24,3.24])h.lathe(19.6,7.99,c+u,[[.68,0],[.68,.4],[1.29,.98],[1.39,1.44],[1.39,4.11],[1.24,4.52],[.49,4.99],[.42,5.43]],a%2?U.blue:U.jade,24),h.rod([19.6,11.61,c+u],[19.6,12.15,c+u],1.405,U.white,1.405,24),h.hose([[19.6,13.39,c+u],[19.6,13.84,c+u],[19.6-1.18,14.14,c+u],[19.6-2.25,14.14,c+u]],.22,U.zinc);h.rod([19.6-2.2,14.14,c-8],[19.6-2.2,14.14,c+8],.36,U.jade,.36,16),ji(h,[19.6-3.07,8.02,c-7.03],[19.6-3.07,8.02,c+7.03]),(a===1||a===4)&&(h.box(19.6,17.52,c,4.99,3.94,5.15,U.blue),h.front(19.6,17.52,c+2.59,4.57,2.87,4))});for(let[a,c,l]of[[0,-999,11.8],[1,-1023,9.5],[2,-1043,6.6],[3,-1065,2.8]]){let h=a%2?-18.8:18.8,u=l;i("Atelier des p\xE2tes "+a,d=>{for(let x of[-1,1]){let p=x*48/2;for(let g of[-16*.43,16*.43])d.box(p,(u-10.4)/2,c+g,1.49,u+10.4,1.49,U.cream);d.box(p,u-2.4,c,.72,4.6,16,U.blue)}for(let x=0;x<4;x++){let p=c+8-x*16/4;d.quad([-48/2,u,p],[48/2,u,p],[48/2,u+1.22,p-16/4],[-48/2,u+1.22,p-16/4],x%2?10729396:12109507,1),d.box(0,u+.61,p-16/4,48,1.22,.16,U.glass,3),d.box(0,u+1.3,p-16/4,48+.26,.16,.29,U.white)}d.box(0,u-1.34,c+16/2,48,2.68,.74,U.cream),d.front(h*.76,u-1.3,c+16/2+.38,7.64,2.01,6),d.lathe(h,u+1.21,c,[[1.23,0],[1.25,1.28],[3.18,3.01],[3.18,6.83],[3.37,6.99],[3.37,7.29],[1.85,8.1],[1.1,8.19]],a%2?U.cream:U.jade,32);for(let x of[-2,2])for(let p of[-1,1])d.span([h+p*3.11,u+.17,c+x],[h+p*2.79,u+4.72,c+x],.38,.46,U.iron);d.rod([h,u+6.06,c],[h,u+6.56,c],3.21,U.gold,3.21,32),d.hose([[h,u+9.39,c],[h,u+11.04,c],[h+Math.sign(h)*2.31,u+12.45,c],[h+Math.sign(h)*5.38,u+12.45,c]],.83,U.zinc,14)})}for(let[a,c,l,h]of[[0,-12.5,-1215,2],[1,13.5,-1264,2.45],[2,-14.4,-1301,3.58]]){let u=new Nt,d=a%2?U.blue:U.gold;u.web([[-1.08,.39],[1.08,.39],[1.1,1.03],[.89,1.42],[-.81,1.42],[-1.1,1.19]],0,2.86,d,.08);for(let b of[-1,1])for(let y of[-.94,.94])u.rod([b*.89,.48,y],[b*1.18,.48,y],.45,U.tyre,.45,22,2),u.rod([b*1.18,.48,y],[b*1.21,.48,y],.26,U.zinc,.26,20,1);u.box(0,1.44,-.35,1.88,.18,1.56,U.ink);for(let b of[-1,1])u.span([b*.86,1.47,-1.05],[b*.73,2.95,-.85],.12,.14,U.iron),u.span([b*.86,1.47,.4],[b*.73,2.95,.27],.12,.14,U.iron);u.quad([-.79,1.57,.4],[.79,1.57,.4],[.69,2.85,.29],[-.69,2.85,.29],U.glass,3),u.box(0,3.01,-.29,1.89,.22,1.62,U.cream),u.rod([.52,3.14,-.5],[.52,3.4,-.5],.14,U.orange,.115,16);for(let b of[-1,1])u.box(b*.68,1.68,1.42,.24,2.78,.29,U.iron),u.rod([b*.52,.45,1.46],[b*.52,2.92,1.46],.08,U.zinc,.08,16,1),u.box(b*.81,1.22,1.49,.35,.14,.06,U.cream);u.box(0,2.99,1.42,1.61,.29,.3,U.gold),u.front(0,.99,1.449,.89,.43,14);let f=u.finish(e,"Usine02 \u2022 Tracteur de quai");r(f,c,h,l);let m=new Nt;m.box(0,.39,0,1.8,.77,.17,U.blue);for(let b of[-1,1])m.box(b*.59,.07,.8,.25,.14,1.7,U.iron);let x=m.finish(e,"Mobile02 \u2022 Fourches de quai"),p=new st;p.name="Mobile02 \u2022 Palette de quai",p.add(x);let g=t(a,1.8,1.1,1.51);g.position.set(0,.71,.85),p.add(g),r(p,c,h+.58,l+1.56),n.push({z:l,drive:b=>{p.position.y=h+.78+.38*Math.sin(b*.74+a)}}),i("Rampe de quai "+a,b=>{b.box(c,h-.19,l+.92,3.91,.37,8.3,U.cream);for(let y of[-1,1])b.box(c+y*1.86,(h-10.34)/2,l+.92,.45,h+10.34,7.44,U.ink)})}return(a,c)=>{for(let l of n)Math.abs(c-l.z)<128&&l.drive(a)}}var b_=new pt(.082,.082,1,14),M_=new pt(.149,.16,1,18),E_=new me({color:13029839,roughness:.24,metalness:.89}),S_=new me({color:2512460,roughness:.35,metalness:.31});function dc(s,e,t,n,i=1){let r=new st;r.name="Manipulateur "+e.id,r.position.set(e.xBase,e.yBase,e.zBase),r.scale.setScalar(i);let o=(S,_,M=0,T=0,P=0)=>{let R=ii(s,_);return R.position.set(M,T,P),S.add(R),R};r.add(ii(s,"Base_TR"));let a=o(r,"Turret_TR",0,.92),c=o(a,n?"Lift_V":"Lift_G",0,1.22),l=n?2.94:3.18,h=n?2.64:2.48,u=o(c,n?"Reach_V":"Reach_G",0,l),d=o(u,"Coupler",0,0,h);o(d,n?"Vacuum_tool":"Parallel_tool");let f=n?[]:[o(d,"Finger_L",-.33,-.58),o(d,"Finger_R",.33,-.58)];if(e.id==="rob_s5_3"){let S=t(2,.82,.53,.71);S.position.y=-1.26,d.add(S)}let x=new Se(M_,S_),p=new Se(b_,E_);x.castShadow=p.castShadow=!0,a.add(x,p);let g=new D(.5,.32,.48),b=new D,y=new D,v=new D(0,1,0),w=Bt(e.zBase),E=Math.cos(w.yaw),A=Math.sin(w.yaw);return{arm:r,wrist:d,spec:e,size:i,pose(S){let _=po(e,S),M=Bt(_.clawZ),T=M.x+Math.cos(M.yaw)*_.clawX-(w.x+E*e.xBase),P=M.z-Math.sin(M.yaw)*_.clawX-(w.z-A*e.xBase);a.rotation.y=Math.atan2(T*E-P*A,T*A+P*E);let R=Math.hypot(T,P)/i,C=(_.clawY-e.yBase)/i+1-2.14,B=Math.hypot(R,C),N=Math.atan2(R,C)-Math.acos(Re.clamp((l*l+B*B-h*h)/(2*l*B),-1,1));c.rotation.x=N,u.rotation.x=Math.atan2(R-l*Math.sin(N),C-l*Math.cos(N))-N-Math.PI/2,d.rotation.x=-N-u.rotation.x,b.set(.5,1.62,.16).applyEuler(c.rotation).add(c.position),y.subVectors(b,g);let F=y.length();y.multiplyScalar(1/F),x.position.copy(g).addScaledVector(y,F*.29),x.scale.y=F*.58,x.quaternion.setFromUnitVectors(v,y),p.position.copy(g).addScaledVector(y,F*.77),p.scale.y=F*.46,p.quaternion.copy(x.quaternion),f.forEach((O,k)=>{O.position.x=(k?1:-1)*(.22+.16*_.dip)})}}}var fc=-10.42,T_=(s,e,t)=>dt(new D,s,e,t);function Up(s,e,t,n){let i=[];function r(d,f){let m=new Nt;f(m);let x=m.finish(t,"Usine02 \u2022 "+d,!0);s.add(x)}function o(d,f,m,x){d.position.copy(T_(f,m,x)),d.rotation.y+=Bt(x).yaw,s.add(d)}function a(d,f,m,x,p,g){let b=new Nt;p(b);let y=b.finish(t,"Mobile02 \u2022 "+d);return o(y,f,m,x),i.push({z:x,run:v=>g(y,v)}),y}function c(d,f,m,x,p,g=0){let b=n(p,1.74,1.01,1.23);b.name="Flux hors piste \u2022 "+d,o(b,f,m+.505,d),i.push({z:d,run:y=>{let v=(y*.115+g)%1,w=jt(d,x[2],v);dt(b.position,jt(f,x[0],v),jt(m,x[1],v)+.505,w),b.rotation.y=Bt(w).yaw}})}function l(d,f,m,x,p,g){d.box(f,(fc+x)/2,m,p,x-fc,g,U.cream),d.box(f,x-.29,m,p+.4,.58,g+.48,U.ink)}function h(d,f,m,x,p=.15){let g=m[0]-f[0],b=m[2]-f[2],y=Math.hypot(g,b),v=-b/y,w=g/y,E=(S,_,M)=>[jt(f[0],m[0],S)+v*_,jt(f[1],m[1],S)+M,jt(f[2],m[2],S)+w*_],A=Math.ceil(y/3.6);for(let S=0;S<A;S++){let _=S/A,M=(S+1)/A;d.quad(E(_,-x/2,0),E(_,x/2,0),E(M,x/2,0),E(M,-x/2,0),U.tyre,2),d.quad(E(_,-x/2,-p),E(M,-x/2,-p),E(M,x/2,-p),E(_,x/2,-p),U.iron),d.rod(E(M,-x*.51,-.13),E(M,x*.51,-.13),.18,U.zinc,.18,12,1)}for(let S of[-1,1])d.span(E(0,S*x*.52,-.13),E(1,S*x*.52,-.13),.25,.34,U.jade)}function u(d,f,m,x,p,g,b,y,v){let w=Math.min(1.05,p*.18);for(let E of[-1,1])d.box(f+E*(p-w)/2,m+g/2,x,w,g,b,v),d.box(f+E*(p-w)/2,m+.47,x,w+.16,.52,b+.17,U.ink);d.box(f,m+g-.43,x,p,.86,b,v),d.box(f,m+.11,x,p,.31,b,U.iron),d.box(f,m+g+.12,x,p+.28,.23,b+.26,U.cream),d.box(f,m+g-.87,x+b/2-.36,p-2*w,.12,.36,U.cream),d.front(f,m+g-.39,x+b/2+.016,Math.min(p-1,3.7),.67,y)}for(let[d,f]of[-76,-98,-130].entries()){let m=d===2?.85:0,x=d===1?10.6:11.65,p=m+10.7;r("Presse hydraulique "+d,g=>{g.box(0,p+.12,f,x*2+4.2,1.53,4.3,U.jade),g.box(0,p+1.08,f,x*2+4.58,.38,4.58,U.white),g.box(0,p-.83,f,x*1.64,.56,3.62,U.iron);for(let b of[-1,1]){let y=b*x;l(g,y,f,m-.55,3.2,5.2),g.box(y,m+.06,f,3.45,1.18,5.12,U.ink);for(let w of[-1.52,1.52])g.rod([y,m+.55,f+w],[y,p-.39,f+w],.45,U.zinc,.45,20,1),g.rod([y,m+.58,f+w],[y,m+2.8,f+w],.7,U.jade,.65,24),g.rod([y,p+.89,f+w],[y,p+1.53,f+w],.69,U.iron,.65,8);let v=m+1.4;g.web([[y-b*1.36,v],[y+b*1.24,v],[y+b*1.74,p+.07],[y-b*.28,p+.07],[y-b*.79,p-1.14],[y+b*.25,p-2.02],[y+b*.25,v+2.02],[y-b*1.36,v+1.72]],f,2.25,d===1?U.cream:U.gold,.11),g.lathe(y+b*2.24,m+1.4,f,[[.36,0],[.65,.21],[.72,.47],[.72,3.69],[.6,4.12],[.27,4.36]],U.jade,24),g.hose([[y+b*2.24,v+4.29,f],[y+b*2.24,p-1.3,f],[y+b*1.5,p-.53,f],[y,p-.6,f]],.13,U.ink),g.box(y,p+.11,f+2.2,3.3,1.75,.14,U.ink),g.front(y,p+.11,f+2.28,3.12,1.57,0)}for(let b of[-4.7,4.7])g.lathe(b,p+.89,f,[[1.08,0],[1.12,.28],[.83,.38],[.83,2.15],[.7,2.29]],U.iron),g.rod([b,p-.62,f],[b,p-1.46,f],.52,U.zinc,.52,24,1);g.box(0,p-1.62,f,12.6,.51,2.62,U.gold)})}for(let[d,f]of[-180,-207,-232,-261].entries()){let m=d%2?1:-1;r("R\xE9partiteur \xE0 \xE9tages "+d,x=>{h(x,[-m*21,-3.2,f+4],[m*22,-2.7,f-2],3.7),Kn(x,[-m*21,-5.01,f+4],[m*22,-4.51,f-2],1.55,3.8,U.blue);for(let g of[-1,1])l(x,g*13.6,f,-3.3,1.9,4.96),u(x,g*14,-3.22,f,6.42,4.1,7.12,1,U.blue);let p=m*13.7;if(l(x,p,f-3,1.8,4.73,3.84),u(x,p,2,f,6.5,5.56,6.78,1,d%2?U.gold:U.jade),h(x,[p,2.29,f+6.5],[p,2.29,f-8.4],3.12),x.front(p,5.9,f+3.42,4.66,1.48,1),d===2){let g=[-23,10.2,f+4],b=[21,17.8,f-6];Kn(x,[g[0],g[1]-1.52,g[2]],[b[0],b[1]-1.52,b[2]],1.43,3.98,U.blue),h(x,g,b,3.8);for(let[y,v,w]of[g,b])l(x,y,w,v-1.57,4.54,4.88),u(x,y,v-.12,w,6.42,4.89,5.72,1,U.blue)}}),c(f+6.4,m*13.7,2.29,[m*13.7,2.29,f-8.4],d,d*.19)}for(let[d,f,m]of[[0,-305,-350],[1,-350,-397]]){let x=d?6.05:4.7,p=x+13.1;r("Pont roulant "+d,g=>{for(let y of[-1,1]){let v=y*9.82;l(g,v,f,x-1.32,2.44,3.4),l(g,v,m,x-1.32,2.44,3.4),g.span([v,x-.73,f],[v,x-.73,m],.66,.91,U.blue);let w=10,E=(A,S)=>[v,x+1.4+Math.sin(A*Math.PI/w)*10.6+S,jt(f,m,A/w)];for(let A=0;A<w;A++)g.span(E(A,0),E(A+1,0),.55,.55,U.white),g.span(E(A,1.1),E(A+1,1.1),.38,.49,U.jade),g.span(E(A,0),E(A+1,1.1),.16,.22,U.blue);for(let A=1;A<w;A++){let S=E(A,0);g.rod([v,x-.63,S[2]],S,.084,U.zinc,.084,9,1),y<0&&g.span([v,x-1.65,S[2]],[-v,x-1.65,S[2]],.38,.47,U.iron)}g.span([v,p,f],[v,p,m],.61,.56,U.gold);for(let A of[f+1,m-1])g.span([v,x-.74,A],[v,p+.2,A],.74,.76,U.blue),g.span([v,x+7.5,A],[v-y*1.9,p-.2,A],.34,.38,U.white),g.box(0,p+.28,A,20.9,.86,1.05,U.blue)}let b=d?-12.6:13.2;h(g,[b,x-6.4,f+1],[b,x-6.4,m-2],3.86),u(g,b,x-6.57,m+3,6.5,4.12,8,2,U.jade),h(g,[-18,x-7.3,f-7],[18,x-7.3,f-13],4.52)}),a("Treuil du pont",0,p,(f+m)/2,g=>{g.box(0,.47,0,20.5,.92,1.56,U.gold),g.box(0,.83,0,20.8,.2,1.81,U.cream),g.box(-3.4,-.66,0,2.84,1.37,1.96,U.jade),g.rod([-4.38,-1.53,0],[-2.42,-1.53,0],.38,U.iron,.38,20);for(let b of[-4.08,-2.7])g.rod([b,-1.56,0],[b,-3.33,0],.054,U.iron);g.box(-3.39,-3.48,0,2.2,.32,1,U.gold)},(g,b)=>{let y=(f+m)/2+Math.sin(b*.43+d)*12;dt(g.position,0,p,y),g.rotation.y=Bt(y).yaw})}for(let[d,f,m]of[[0,-1,-469],[1,1,-492],[2,-1,-534],[3,1,-538]]){let x=f*(d<2?13.25:16.6),p=d<2?8.34:8.8,g=d%2?1.83:1.98;r("Banc de palettisation "+d,v=>{l(v,x,m,p-.51,3.34,4.83),v.box(x,p-.23,m,4.75,.49,5.66,U.jade);let w=m-7.4;u(v,x,p-.1,w,4.8,3.42,4.65,3,d%2?U.jade:U.gold),h(v,[x,p+.1,m-3.28],[x,p+.1,m-14.12],2.96),v.box(x,p+3.98,w,4.65,.92,2.76,U.ink),v.front(x,p+3.98,w+1.392,4.48,.84,3),v.span([x+f*2.56,p+.25,m+3.1],[x+f*2.56,p+.25,m-14],.51,.73,U.iron);for(let E of[m+2.46,m-7.54])v.hose([[x+f*2.55,p+.2,E],[x+f*2.66,p-2.74,E],[x+f*3.6,p-3.7,E],[x+f*6.12,p-3.71,E]],.34,U.jade)});let b={id:"cell_"+d,xBase:x,yBase:p,zBase:m,facingYaw:Math.PI,sweepAmpYaw:.32,freq:.16+d*.014,phase:d*1.83,reachRadius:6.96,decorativeOnly:!0},y=dc(e.toolroom,b,n,d%2===1,g);o(y.arm,x,p,m),i.push({z:m,run:v=>y.pose(v)}),c(m-4.1,x,p+.1,[x,p+.1,m-13.91],d,d*.25)}for(let[d,f]of[-632,-683,-711,-752].entries()){let m=d===0?9.4:d===1?10.1:d===2?10.5:10.9,x=m+10.2,p=d%2?12.32:13.1;r("Matrice port\xE9e "+d,g=>{for(let b of[-1,1]){let y=b*p;l(g,y,f,m-.26,4.82,6.62);for(let w of[f-2.02,f+2.02])g.lathe(y,m-.25,w,[[1.19,0],[1.23,.39],[.95,.59],[.95,2.8],[.77,2.98],[.77,8.68],[1.07,8.85],[1.07,9.35]],U.zinc,24,1),g.lathe(y,m+.43,w,[[1.12,0],[1.12,1.46],[.98,1.61]],U.jade,24),g.rod([y,x+1.82,w],[y,x+2.45,w],1.01,U.iron,1.01,8);g.box(y,x+.27,f,4.7,2.92,6.88,U.jade),g.box(y,x+1.89,f,4.95,.44,7.06,U.white),g.front(y,x+.21,f+3.45,3.87,2.04,4);let v=y+b*2.02;g.hose([[v,m-.15,f+1.75],[v+b*1.4,m+1.05,f+1.75],[v+b*1.68,x-.62,f+1.75],[v,x+.63,f+1.75]],.34,U.ink)}g.web([[-p,x+1.42],[-p,x-.82],[-p+3,x-.77],[-p+5.2,x-1.99],[p-4.9,x-1.99],[p-3,x-.77],[p,x-.84],[p,x+1.43]],f,5.45,U.cream,.14);for(let b of[f-2.86,f+2.86]){g.box(0,x+.98,b,p*2,.44,.29,U.orange);for(let y=-p+2.5;y<p-2;y+=2.8)g.box(y,x-.24,b,.36,1.96,.39,U.zinc)}g.box(0,x-2.21,f,14.2,.56,3.96,U.iron),ji(g,[-p,x+1.64,f+2.48],[p,x+1.64,f+2.48])});for(let g of[-1,1]){let b=p*g;a("Coulisse lat\xE9rale",b,m+4,f,y=>{y.box(0,0,0,3.45,1.87,6.01,U.orange),y.box(0,-1.12,0,3.02,.42,4.82,U.ink);for(let v of[-2,2])y.rod([0,.92,v],[0,1.06,v],1.19,U.zinc,1.19,20,1);y.front(0,0,3.016,2.96,1.24,13)},(y,v)=>{y.position.y=m+4.46+Math.sin(v*1.72+d)*1.6})}}for(let[d,f,m,x,p]of[[0,-17,-831,5.9,32],[1,16.6,-874,5.2,48],[2,-16.8,-904,6.25,53],[3,-16.8,-921,6.25,50],[4,17,-942,5.72,55]]){let g=p-26.8;r("Silo \xE9l\xE9vateur "+d,b=>{for(let w of[.25,.75,1.25,1.75]){let E=f+Math.cos(w*Math.PI)*x*.9,A=m+Math.sin(w*Math.PI)*x*.9;l(b,E,A,g+2.22,.86,.97),b.span([E,fc+1.2,A],[f+(E-f)*.67,g-.46,A],.43,.53,U.iron)}b.lathe(f,g-5,m,[[.66,0],[.75,.21],[.75,.98],[x,7],[x+.14,7.22],[x+.14,7.64],[x,7.67],[x,30.48],[x+.22,30.54],[x+.22,30.99],[x*.74,32.46],[x*.26,33.35],[0,33.36]],d===1||d===4?U.cream:13686737,36);for(let w of[2.8,8.5,14.2,20.2,24.3])b.rod([f,g+w,m],[f,g+w+.16,m],x+.1,U.zinc,x+.1,36,1);b.rod([f,g+16,m],[f,g+19.9,m],x+.06,d%2?U.jade:U.blue,x+.06,36),b.box(f,g+19.8,m+x-.04,x*1.24,5.15,.78,U.white),b.front(f,g+19.8,m+x+.36,x*1.18,4.87,5);let y=Math.sign(f),v=f-y*(x+.56);b.rod([v,fc+.25,m],[v,p+.31,m],.42,U.jade,.42,20);for(let w=g;w<p;w+=3.6)b.rod([v,w,m],[v,w+.14,m],.5,U.zinc,.5,16,1);b.box(f,g+28.82,m,5.08,3.84,5.24,U.jade),b.box(f,g+28.98,m+2.65,4.08,1.45,.13,U.glass,3),b.box(f,g+30.84,m,5.9,.39,5.99,U.cream)})}r("Pesage a\xE9rien",d=>{Kn(d,[-17,45.85,-902],[17,48.15,-938],2.33,3.5,U.ink),h(d,[-17,48.26,-902],[17,50.54,-938],3.52)});for(let[d,f]of[-1177,-1208,-1241,-1267,-1297,-1315].entries()){let m=d%3===0?-1:1,x=15.3*m,p=d<3?1.9:3.39;r("Quai logistique "+d,g=>{l(g,x+m*3.09,f,p-.4,9.35,13.93),g.box(x+m*3.04,p-.15,f,9.76,.58,14.21,U.iron),u(g,x+m*3.15,p+.04,f,7.74,5.11,8.72,7,d%2?U.blue:U.cream),g.front(x+m*3.15,p+3.89,f+4.38,5.35,1.63,14);let b=x-m*1.44;for(let y of[f-6.1,f+6.1])g.span([b,p,y],[b,p+8,y],.51,.61,U.ink),g.span([b,p+5.7,y],[b-m*3.05,p+7.7,y],.28,.33,U.zinc);g.box(x,p+8.12,f,10.4,.47,14.53,U.white),g.box(x-m*5.19,p+8.09,f,.15,.59,14.55,U.blue),g.box(x,p+7.8,f,6.4,.12,1.12,U.gold);for(let y of[f-4.1,f+.73]){g.box(b,p+.28,y,2.14,.16,2.02,U.cream);for(let v=0;v<4;v++)g.box(b-.78+v*.51,p+.17,y,.32,.2,1.95,U.orange)}});for(let[g,b]of[f-4.1,f+.73].entries()){let y=n((g+d)%3,1.95,1.27,1.84);o(y,x-m*1.44,p+.999,b)}}return r("Tribune des exp\xE9ditions",d=>{for(let m of[-1,1])l(d,m*15,-1390,12.8,4.42,6.2),d.front(m*15,8.2,-1390+3.12,4.04,5.47,12);Kn(d,[-15,11.5,-1390],[15,11.5,-1390],3.15,5.77,U.blue),d.box(0,15.46,-1390,31.6,1.2,6.55,U.white),d.box(0,16.56,-1390,27.08,1.07,5.16,U.glass,3),d.box(0,17.28,-1390,33.2,.47,6.96,U.gold),d.box(0,13.17,-1390+3.09,13.2,2.98,.2,U.jade),d.front(0,13.17,-1390+3.21,12.93,2.7,7)}),(d,f)=>{for(let m of i)Math.abs(f-m.z)<185&&m.run(d)}}function Du(s,e,t=!1){let n=new Nt,i=s.zStart-s.zEnd,r=s.width,o=r/2,a=(p,g,b=0)=>[s.xCenter+p,jt(s.yStart,s.yEnd,g/i)+b,s.zStart-g],c=(p,g,b,y,v,w,E=0)=>n.quad(a(p,b,v),a(g,b,v),a(g,y,v),a(p,y,v),w,E);function l(p,g,b,y,v,w,E,A=0){let S=Math.max(1,Math.ceil((y-b)/3.3));for(let _=0;_<S;_++){let M=jt(b,y,_/S),T=jt(b,y,(_+1)/S);if(c(p,g,M,T,v,E,A),!(t&&w<.42)){for(let[P,R]of[[p,-1],[g,1]]){let C=R<0?M:T,B=R<0?T:M;n.quad(a(P,C,v),a(P,B,v),a(P,B,v-w),a(P,C,v-w),E,A)}_===0&&n.quad(a(p,M,v-w),a(g,M,v-w),a(g,M,v),a(p,M,v),E,A),_===S-1&&n.quad(a(g,T,v-w),a(p,T,v-w),a(p,T,v),a(g,T,v),E,A)}}}let h=s.id.includes("_belt_")||s.id.includes("short"),u=s.section===8?"chute":s.section===7?"chain":s.section===4?"grate":s.section===3?s.conveyorVelZ?s.id.includes("short")?"rubber":"roller":"table":s.section===2?s.conveyorVelX?"cross":"die":s.section===5?s.id==="s5_belt_C"?"roller":h?"rubber":"scale":s.section===6?s.conveyorVelX?"cross":s.id.includes("return")?"roller":s.id==="s6_transfer_pit"?"grate":"die":s.section===9?s.id.includes("side")?"roller":s.id.includes("short")?"rubber":"dock":"table",d=s.id.includes("_belt_"),f=d?.18:u==="die"?1.45:u==="chute"?1.03:u==="grate"?.9:.71,m=u==="die"?U.gold:u==="chute"?U.white:u==="dock"?U.blue:U.jade;for(let p of[-1,1]){let g=p*(o-.1);l(g-.097,g+.097,0,i,-.029,f,m),l(g-.14,g+.14,0,i,-f,.11,U.ink)}if(!d&&!t)for(let p=.38;p<i;p+=3.3)n.span(a(-o+.08,p,-f+.1),a(o-.08,p,-f+.1),.22,.28,U.iron);if(u==="grate"){let p=Math.max(5,Math.ceil(r/.24)),g=(r-.34)/p;for(let b=0;b<p;b++){let y=-o+.17+(b+.5)*g;l(y-.044,y+.044,0,i,-.009,.122,b%5===0?U.cream:U.zinc,1)}for(let b=.14;b<i;b+=.54)l(-o+.1,o-.1,b,Math.min(b+.063,i),-.045,.073,U.iron,1);if(s.section===6)for(let b=0;b<3;b++){let y=-o+r*(b+.5)/3,v=2.6;for(let w=0;w<i-.02;w+=v)l(y-r*.106,y+r*.106,w,Math.min(w+v-.07,i),.013,.12,b===1?9609888:7177089,0)}for(let b=1.6;b<i-.2;b+=4.3)l(-o+.12,o-.12,b,b+.18,.004,.06,m)}else if(u==="roller"||u==="cross")if(u==="roller"){let p=Math.ceil(i/.42),g=i/p,b=g*.466;for(let y=0;y<p;y++){let v=(y+.5)*g;if(n.rod(a(-o+.12,v,-b),a(o-.12,v,-b),b,y%8===0?U.iron:U.zinc,b,t?6:12,1),!t&&y%5===0)for(let w of[-1,1])n.rod(a(w*(o-.38),v,-b),a(w*(o-.16),v,-b),b+.003,U.tyre,b+.003,12,2)}}else{let p=Math.ceil(r/.48),g=(r-.3)/p,b=g*.46,y=Math.ceil(i/3.2);for(let v=0;v<p;v++)for(let w=0;w<y;w++){let E=-o+.15+(v+.5)*g;n.rod(a(E,w*i/y+.04,-b),a(E,(w+1)*i/y-.04,-b),b,w%3===1?U.iron:U.zinc,b,t?6:12,1)}}else if(u==="rubber")l(-o+.13,o-.13,0,i,-.045,.12,U.tyre,2),d||l(-o+.18,o-.18,.12,i-.12,-f+.14,.08,U.tyre,2);else if(u==="chain"){let p=Math.ceil(i/1.45),g=i/p;for(let b=0;b<p;b++){let y=b*g,v=(b+1)*g;l(-o+.3,o-.3,y+.021,v-.022,-.012,.18,b%9===0?U.cream:6846843),l(-o+.3,o-.3,v-.13,v-.035,.015,.055,U.zinc,1);for(let w of[-1,1]){let E=w*(o-.25);l(E-.15,E+.15,y,v,-.009,.26,U.ink),b%3!==0&&l(E-.12,E+.12,y+.16,v-.16,.014,.08,U.gold)}}}else if(u==="chute"){let p=Math.ceil(i/3.8);for(let g=0;g<p;g++){let b=g*i/p,y=(g+1)*i/p;l(-o+.12,o-.12,b+.014,y-.013,-.005,.26,g%4===0?11451586:12766414,0);for(let v of[-r*.24,0,r*.24])c(v-.032,v+.032,b+.12,y-.12,.005,7572364,1);if(g%3===0)for(let v of[-1,1])c(v*r*.38-.09,v*r*.38+.09,b+.26,y-.26,.01,U.jade);for(let v of[-1,1]){if(v<0?!s.hasLeftRail:!s.hasRightRail)continue;let w=v*(o+.012),E=w+v*.51,A=[a(w,b,-.06),a(E,b,.72),a(E,y,.72),a(w,y,-.06)];v<0&&A.reverse(),n.quad(...A,g%3===0?U.gold:U.cream)}}}else{let p=u==="die",g=u==="dock",b=u==="scale",y=Math.ceil(i/(p?2.9:g?4.2:5.1)),v=p?4:b?5:3,w=(r-.32)/v;for(let E=0;E<y;E++)for(let A=0;A<v;A++){let S=E*i/y,_=(E+1)*i/y,M=-o+.16+A*w,T=M+w-.055,P=p?[8361109,9413282,9939369][(A+E%2)%3]:g?[10464166,11450797,8624538][A%3]:b?A===2?7045758:E%3===0?11582390:12502973:10202283;if(l(M,T,S+.034,_-.033,-.002,p?.39:.16,P),p)for(let R of[M+.21,T-.21])c(R-.033,R+.033,S+.24,_-.24,.005,U.iron),!t&&E%2===0&&n.rod(a(R,S+.27,.007),a(R,S+.27,.019),.064,U.ink,.064,6);else if(b){let R=M+w*.5;for(let C of[-1,1]){let B=R+C*w*.39;if(!t)for(let N of[S+.22,_-.22])n.rod(a(B,N,.004),a(B,N,.012),.053,U.iron,.053,6)}A!==2&&(c(R-.17,R+.17,S+.2,S+.3,.007,U.zinc),c(R-.09,R+.09,_-.76,_-.48,.008,U.jade))}else(A===0||A===v-1)&&E%2===0&&c(M+.23,M+.36,S+.18,_-.22,.005,g?U.cream:U.gold)}}if(!["roller","grate","rubber","cross"].includes(u)&&!s.id.includes("gates"))for(let p=4;p<i-1.8;p+=8.8)for(let g of u==="scale"?[-r*.3,r*.3]:[0]){let b=Math.min(3.2,r*.52);for(let y of[-1,1]){let v=a(g,p+1.2,.024),w=a(g+y*b*.5,p,.024),E=a(g+y*b*.5,p+.47,.024),A=a(g,p+1.68,.024);y>0?n.quad(v,w,E,A,u==="chute"?U.jade:U.gold):n.quad(A,E,w,v,u==="chute"?U.jade:U.gold)}}return{mesh:n.finish(e,"Lit "+u+" \u2022 "+s.id,!0),driven:u==="rubber"}}function Op(){let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d");e.fillStyle="#303c3c",e.fillRect(0,0,256,256);for(let n=-96;n<290;n+=9)e.beginPath(),e.moveTo(0,n),e.lineTo(128,n+23),e.lineTo(256,n),e.lineWidth=2,e.strokeStyle="#485253",e.stroke();e.fillStyle="#697575",e.fillRect(0,250,256,2),e.fillStyle="#e9c245",e.fillRect(4,6,5,47),e.fillRect(247,6,5,47);let t=new Mt(s);return t.colorSpace=Ye,t}function Bp(s){let e=[0,1,2].map(t=>{let n=new Nt,i=13146465,r=10120768,o=14467991,a=.012;function c(f,m,x,p,g){(m[2]-f[2])*(p[0]-f[0])-(m[0]-f[0])*(p[2]-f[2])<0&&([m,p]=[p,m]);let b=y=>[y[0],y[1]-a,y[2]];n.quad(f,m,x,p,16777215,0,g),n.quad(b(p),b(x),b(m),b(f),r);for(let[y,v]of[[f,m],[m,x],[x,p],[p,f]])n.quad(y,b(y),b(v),v,o)}let l=.497,h=.496,u=-.49,d=t===1?.33:.461;n.box(0,u+.018,0,.98,.037,.98,r,2);for(let f of[-1,1]){let m=f*h,x=f*l;n.box(0,(u+d)/2,m-f*.009,.99,d-u,.017,i,2),n.box(x-f*.009,(u+d)/2,0,.017,d-u,.966,i,2),n.front(0,(d+u)/2,m+f*.001,.985,d-u,8+t,f<0?Math.PI:0),n.front(x+f*.001,(d+u)/2,0,.964,d-u,8+(t+1)%3,f*Math.PI/2);let p=f*.23;if(c([-.47,d-.012,p],[.47,d-.012,p],[.483,d-.013,m],[-.483,d-.013,m],11),t===1)for(let g=0;g<34;g++){let b=-.47+g*.028;n.box(b,d-.002,m,.012,.006,.018,r)}}if(t===1){for(let f of[-1,1]){let m=f*.485,x=f*.35;c([m,d,-.48],[m,d,.48],[x,.494,.448],[x,.494,-.445],11)}for(let f of[-.21,0,.21])for(let m of[-.1,.11])n.lathe(f,-.3,m,[[.08,0],[.082,.61],[.059,.61],[.059,.56]],12688236,12,2)}else{for(let f of[-1,1]){let m=f*.491,x=f*(t===0?.009:.022),p=Math.min(m,x),g=Math.max(m,x);c([p,.48,.485],[g,.477,.485],[g,.485,-.487],[p,.483,-.487],11)}if(t===0){n.box(0,.488,0,.098,.01,.979,o);for(let f of[-1,1])n.box(0,.34,f*.499,.098,.29,.007,o)}else for(let f of[-.31,.31]){n.box(f,.494,0,.031,.009,.99,4215628);for(let m of[-1,1])n.box(f,-.002,m*.499,.031,.98,.008,4215628)}}return n.finish(s,["Colis scell\xE9","Bac \xE0 mandrins","Caisse cercl\xE9e"][t])});return(t,n,i,r)=>{let o=e[t%3].clone();return o.scale.set(n,i,r),o}}function w_(s,e){let{cladding:t,glass:n,rubber:i}=e,r=new me({color:16771787,emissive:16771015,emissiveIntensity:2.1,roughness:.44}),o=new me({color:10469326,emissive:10469326,emissiveIntensity:.32,roughness:.35,side:Ft}),a=i;function c(y,v,w,E=!0){s(new Ke(...v),y,w,E)}function l(y,v,w,E,A=E){let S=new D(...v),_=new D(...w),M=_.clone().sub(S),T=new Ke(E,M.length(),A);T.applyQuaternion(new ft().setFromUnitVectors(new D(0,1,0),M.normalize()));let P=S.lerp(_,.5);s(T,y,[P.x,P.y,P.z])}function h(y,v,w,E,A=E){let S=new D(...v),_=new D(...w),M=_.clone().sub(S),T=new pt(A,E,M.length(),16);T.applyQuaternion(new ft().setFromUnitVectors(new D(0,1,0),M.normalize()));let P=S.lerp(_,.5);s(T,y,[P.x,P.y,P.z])}function u(y,v,w,E){let A=Math.atan2(v[1]-y[1],v[0]-y[0]),S=Math.hypot(v[0]-y[0],v[1]-y[1]),_=new Ke(S+.2,.21,E);_.rotateZ(A),s(_,t,[(y[0]+v[0])/2,(y[1]+v[1])/2,w])}function d(y,v,w,E,A=0){let S=document.createElement("canvas");S.width=1024,S.height=192;let _=S.getContext("2d");if(!_)return;_.fillStyle=On.industrialWhite,_.fillRect(0,0,1024,192),_.fillStyle=On.electricYellow,_.beginPath(),_.moveTo(0,0),_.lineTo(223,0),_.lineTo(171,192),_.lineTo(0,192),_.fill(),_.fillStyle=On.carbonBlack,_.font="italic 900 136px PackDisplay, sans-serif",_.fillText(w,21,140,147),_.font="italic 900 103px PackDisplay, sans-serif",_.fillText(E,224,131,768);let M=new Mt(S);M.colorSpace=Ye,M.anisotropy=8;let T=new me({map:M,emissive:14543071,emissiveMap:M,emissiveIntensity:.29,roughness:.58}),P=new Qe(...v);P.rotateY(A),s(P,T,y,!1,!0)}function f(){c(e.concrete,[5.2,17.8,5.3],[-16.4,9.4,-441]),c(e.concrete,[6,23,6.2],[17.6,11.8,-444]),c(e.structure,[5.7,.65,5.7],[-16.4,18.48,-441]),c(t,[8.8,1.25,14.5],[-18.4,17.6,-445]),c(t,[13.6,7.3,18.5],[22,20.82,-451]),c(e.enamel,[.6,8.6,18.8],[15.19,20.75,-451]);for(let y=0;y<4;y++){let v=16.75+y*2.8;c(i,[2.5,4,.55],[v,21,-441.5]),c(n,[2.26,3.67,.42],[v,21,-441.17])}l(e.structure,[-17,17.8,-440],[17.1,18.9,-440],1.1,2.05),l(t,[-17,18.49,-440],[17.1,19.59,-440],.65,2.18),c(i,[12.3,3.4,.78],[-5.8,16.35,-438.76]),d([-5.8,16.35,-438.35],[11.95,2.94],"05","USINE DE TRI");for(let y of[-12,-1.5,9,13.2])c(r,[2.7,.1,.42],[y,17.17+.032*(y+17),-439.3]);c(e.concrete,[8.7,.75,18.5],[-17.9,6.9,-445.7]),c(e.concrete,[10.45,.75,16],[19.05,6.9,-448.1])}function m(){let y=[-18.9,17.1,0],v=[-7.6,20.25,0],w=[-7.6,25.95,0],E=[18.7,17.3,0],A=[-450,-461,-473,-486,-499,-511];for(let S of A){for(let _ of[-17.5,17.4]){let M=Math.sign(_);c(e.concrete,[2.4,4.75,2.35],[_,8.6,S]),l(e.structure,[_,10.95,S],[_+M*.75,17.45,S],.8,.93),l(t,[_+M*.75,17.45,S],[_-M*3,15.45,S],.49,.7)}l(e.structure,[y[0],y[1],S],[v[0],v[1],S],.71,.8),l(e.enamel,[v[0],v[1],S],[w[0],w[1],S],.71,.71),l(e.structure,[w[0],w[1],S],[E[0],E[1],S],.83,.85),l(e.alloy,[-6.9,20.25,S],[17.4,16.91,S],.37,.44);for(let[_,M,T,P]of[[-6.9,20.25,0,23.45],[0,19.3,6,21.45],[6,18.45,12,19.49]])l(t,[_,M,S],[T,P,S],.18,.31)}for(let[S,_]of[[-18.9,17.2],[-7.6,20.32],[-7.6,25.97],[18.7,17.33]])c(e.enamel,[.58,.5,62.3],[S,_,-480.5]);for(let S=0;S<A.length-1;S++){let _=A[S],M=A[S+1],T=(_+M)*.5,P=_-M;if(!(S===0||S===3)){u(y,v,T,P),u(w,E,T,P);for(let R=0;R<4;R++){let C=_-(R+.5)*P/4,B=new Qe(P/4-.18,5.26);B.rotateY(-Math.PI/2),s(B,o,[-7.55,23.05,C],!1),c(e.alloy,[.19,5.52,.18],[-7.62,23.08,C-P/8])}for(let R of[-6,7.8]){let C=R<0?19.2:17.4;c(i,[.54,.42,P-.6],[R,C,T]),c(r,[.32,.12,P-.82],[R,C-.24,T])}}}}function x(){c(e.concrete,[7.3,1.18,45.2],[20,10.95,-477]),c(e.structure,[7.58,.3,45.5],[19.9,11.64,-477]),c(t,[7.6,.62,45.6],[19.91,15.59,-477]),c(e.enamel,[.38,.3,45.8],[16.08,15.92,-477]),c(i,[.31,3.75,45.3],[16.32,13.56,-477]),c(e.concrete,[.64,4.8,45.2],[23.3,13.42,-477]);for(let y=0;y<9;y++){let v=-457-y*5;c(n,[.26,3.16,4.72],[16.13,13.63,v]),c(e.alloy,[.38,.12,4.76],[15.97,12.83,v]),c(t,[.4,3.88,.2],[15.97,13.57,v+2.45])}for(let y of[-459,-475,-492])c(e.concrete,[2.65,6.9,2.45],[22.05,7.18,y]),l(e.structure,[21.6,8.3,y],[16.3,10.81,y],.66,.97),c(r,[.63,.12,3.05],[17.2,10.31,y]);d([15.98,12.38,-472],[9.2,1.32],"01","CONTR\xD4LE",-Math.PI/2),h(e.enamel,[16.2,8.3,-466],[16.2,8.3,-523],.42),h(e.alloy,[17.48,8.05,-467],[17.48,8.05,-523],.2);for(let y of[-467,-474,-481,-488,-495,-502,-509,-516,-523])h(i,[16.2,8.3,y-.18],[16.2,8.3,y+.18],.48),l(e.structure,[18.5,7.2,y],[15.78,8.05,y],.27,.31)}function p(){c(e.concrete,[15.35,1.27,65],[-21.1,6.4,-479]);for(let[E,A]of[-456.2,-470.8,-489].entries()){c(e.concrete,[5.15,2.4,6.15],[-21-2.8,7.85,A]),h(t,[-21,9.5,A],[-21,15.45,A],1.35,3.72),h(e.structure,[-21,15.45,A],[-21,16,A],3.93),h(e.enamel,[-21,8.75,A],[-21,10.45,A],1.45);for(let S of[-3.15,3.15])l(e.structure,[-24,7.1,A+S],[-21-1.87,15.72,A+S],.57,.72),l(e.structure,[-18,7.1,A+S],[-21+1.87,15.72,A+S],.57,.72);c(e.enamel,[5,.69,.61],[-21,14.3,A+3.3]),c(n,[2.7,.99,.2],[-21,14.24,A+3.625]),E===1&&d([-21+3.19,14.85,A],[4.4,1.15],"02","R\xC9CEPTION",Math.PI/2)}let v=[-24.9,8.9,-451.9],w=[-24.9,17.55,-522.8];l(a,v,w,3.4,.25);for(let E of[-1.74,1.74])l(t,[v[0]+E,v[1]-.36,v[2]],[w[0]+E,w[1]-.36,w[2]],.36,.67);for(let E=0;E<=30;E++){let A=E/30,S=Re.lerp(v[1],w[1],A),_=Re.lerp(v[2],w[2],A);h(e.alloy,[-26.42,S+.08,_],[-23.39,S+.08,_],.115),E%6===0&&(l(e.structure,[-27,6.6,_+1.3],[-25.5,S-.33,_],.41,.61),l(e.structure,[-22.45,6.6,_+1.3],[-24.2,S-.33,_],.41,.61))}}function g(){c(e.concrete,[5.55,18.9,8.6],[-20.1,9.2,-522.6]),c(e.concrete,[6.3,20.8,10],[19.55,10.1,-522.6-.8]),c(e.structure,[6.94,4.15,10.6],[19.4,19.9,-522.6-.8]),c(e.enamel,[7.16,.44,10.65],[19.4,22.12,-522.6-.8]),c(n,[.27,2.18,5.85],[15.78,20.02,-522.6-.8]),c(e.structure,[35.65,.65,3.91],[-1.45,15.1,-522.6]),c(a,[35.52,.24,2.3],[-1.45,15.64,-522.6]),c(t,[35.65,.24,4],[-1.45,18.65,-522.6]);for(let v of[-1,1]){let w=-522.6+v*1.84;c(e.enamel,[35.8,.46,.3],[-1.45,18.46,w]),c(t,[35.8,.25,.3],[-1.45,15.66,w]);for(let E=0;E<8;E++){let A=-18.98+E*4.36,S=E%2===0?15.7:18.45,_=E%2===0?18.45:15.7;l(e.alloy,[A,S,w],[A+4.36,_,w],.29,.33)}}c(i,[8.9,1.83,.32],[-8.5,16.81,-522.6+2]),d([-8.5,16.81,-522.6+2.19],[8.52,1.42],"03","TRANSFERT");for(let v of[-11.3,-3.5,4.3,12.1])c(r,[3.15,.09,.46],[v,14.74,-522.6]);for(let v of[-8.5,0,8.5])l(e.alloy,[v,18.9,-548],[v,14.7,-570.8],2.9,2.9),l(i,[v,18.4,-548],[v,14.2,-570.8],2.5,.42);for(let v of[-1,1])c(e.concrete,[5.09,16.7,8.8],[v*16.5,7.2,-569]),c(e.enamel,[6.15,.48,9.1],[v*16.5,15.8,-569]);c(e.structure,[32.1,.63,2.34],[0,15.21,-570])}function b(){for(let w of[-1,1])c(e.concrete,[2.5,8.5,3.25],[w*14.85,10.05,-550]),l(e.enamel,[w*15,13.5,-550],[w*12.3,18.7,-550],1.1,1.08),c(e.structure,[3.6,.72,3.7],[w*14.85,14.52,-550]);c(e.structure,[28.15,1.03,2.83],[0,15.3,-550]),c(t,[25.2,.75,2.82],[0,18.64,-550]),c(e.enamel,[25.35,.29,.42],[0,18.76,-550+1.53]),c(i,[13.2,2.82,.46],[0,17.22,-550+.93]),d([0,17.22,-550+1.19],[12.54,2.53],"3R","STATION DE TRI");for(let w of[-9.78,0,9.78])c(r,[3.21,.1,.42],[w,14.75,-550+1.14]);let v={BAC_JAUNE:new me({color:14543408,roughness:.74,emissive:4475401,emissiveIntensity:.32}),OPTIQUE:new me({color:4096199,roughness:.74,emissive:1654118,emissiveIntensity:.42}),REEMPLOI:new me({color:42878,roughness:.74,emissive:677181,emissiveIntensity:.36})};for(let w of gn.filter(E=>E.z===-550)){let E=w.x,A=v[w.kind];for(let S of[-1,1]){let _=E+S*(w.width*.5-1.1),M=new Qe(.28,11.8).rotateX(-Math.PI/2);s(M,A,[_,w.yBase+.016,w.z+6.25],!1)}for(let S of[-537.7,-541,-544.3]){let _=new an;_.moveTo(-1.15,-.52),_.lineTo(0,.12),_.lineTo(1.15,-.52),_.lineTo(1.15,-.14),_.lineTo(0,.5),_.lineTo(-1.15,-.14),_.closePath();let M=new lr(_).rotateX(-Math.PI/2);s(M,A,[E,w.yBase+.017,S],!1)}}}return{intake:f,sortingHallShell:m,controlGallery:x,feedCells:p,transferBridge:g,scanStation:b}}function zp(s,e){let t=w_(s,e);t.intake(),t.sortingHallShell(),t.controlGallery(),t.feedCells(),t.transferBridge(),t.scanStation()}function Fp(s,e,t,n){let i=new ut,r=[];for(let l of[0,n])for(let[h,u,d]of t)r.push(h,u-l,d);let o=[],a=t.length;for(let l=1;l<a-1;l++)o.push(0,l,l+1,a,a+l+1,a+l);for(let l=0;l<a;l++){let h=(l+1)%a;o.push(l,h+a,h,l,l+a,h+a)}i.setAttribute("position",new Xe(r,3)),i.setIndex(o);let c=i.toNonIndexed();i.dispose(),c.computeVertexNormals(),s(c,e,[0,0,0])}function A_(s,e,t,n){let i=new D(...t[0]),r=new ei(t.map(o=>new D(...o).sub(i)));s(new Xi(r,(t.length-1)*6,n,14,!1),e,t[0])}function Nu(s,e,t,n){let i=([l,h,u],d)=>[l,h+d,u];St(s,e.alloy,i(t,1.03),i(n,1.03),.088,.09),St(s,e.alloy,i(t,.54),i(n,.54),.059,.065);let r=Math.hypot(t[0]-n[0],t[2]-n[2]),o=Math.max(1,Math.round(r/3.5)),a=new D(...t),c=new D(...n);for(let l=0;l<=o;l++){let h=a.clone().lerp(c,l/o);pe(s,e.structure,[.115,1.06,.114],[h.x,h.y+.53,h.z])}}function Hp(s,e){let i=[[17.3,10.1,-1035],[38.6,10.1,-1040],[42.8,3.45,-1097],[19.4,3.45,-1097]],r=[[41.5,2.8,-1032],[64.1,2.8,-1035-.4],[61.9,-4.8,-1104],[45.2,-4.8,-1099]];Fp(s,e.concrete,i,1.18),Fp(s,e.concreteWarm,r,1.28),Nu(s,e,i[0],i[3]),Nu(s,e,i[1],i[2]),Nu(s,e,r[1],r[2]);for(let o of[.12,.31,.5,.69,.88]){let a=Re.lerp(-1035,-1097,o),c=Re.lerp(10.1,3.45,o),l=Re.lerp(17.3,19.4,o);pe(s,e.concrete,[24.2,1,2],[l+10.7,c-1.19,a],.085),pe(s,e.concreteWarm,[2.82,1.08,3.4],[l+1.96,-9.92,a],.13),St(s,e.cladding,[l+1.95,-9.5,a],[l+6.7,c-1.68,a],1.36,1.1),St(s,e.structure,[l+19.4,-10.1,a],[l+19.1,c-1.3,a],1.16,1.4),pe(s,e.structure,[4,2.3,4.7],[l+16.5,c+1.1,a],.14),pe(s,e.cladding,[4.13,.14,4.85],[l+16.5,c+2.28,a],.04);for(let h=0;h<4;h++)pe(s,e.alloy,[.12,.11,3.42],[l+14.44,c+.82+.25*h,a])}for(let o of[0,2.1]){let a=[[25+o,6.9,-1037],[28+o,7,-1052],[32+o,4,-1076],[34+o,2.2,-1097],[37.5+o,1.6,-1111]];A_(s,o===0?e.alloy:e.enamel,a,.58);for(let[c,l,h]of a.slice(1,-1)){let u=new pt(.73,.73,.27,20).rotateX(Math.PI*.5);s(u,e.structure,[c,l,h])}}St(s,e.structure,[-26.5,2.5,-1078.5],[24.5,4.7,-1072],3.8,2.7),St(s,e.cladding,[-26.5,3.55,-1078.5],[24.5,5.75,-1072],3.65,.82);for(let o of[-19.9,20.2])St(s,e.concrete,[o,-10.3,-1075.1],[o,3.32,-1075.1],2.6,3.3),pe(s,e.structure,[3.01,.24,4.04],[o,3.42,-1075.1],.06)}var Zn=-10.5;function wn(s,e,t,n,i=!0){s(new Ke(...t),e,n,i)}function Wt(s,e,t,n,i,r=i,o=!0){let a=new D(...t),c=new D(...n).sub(a),l=new Ke(i,c.length(),r);l.applyQuaternion(new ft().setFromUnitVectors(new D(0,1,0),c.normalize()));let h=a.lerp(new D(...n),.5);s(l,e,[h.x,h.y,h.z],o)}function Er(s,e,t,n,i,r){let o=new D(...t),a=new D(...n),c=a.clone().sub(o),l=c.length();c.normalize();let h=new D().crossVectors(new D(0,1,0),c).normalize(),u=new D().crossVectors(c,h),d=new Ke(i,r,l+.04);d.applyMatrix4(new He().makeBasis(h,u,c)),o.lerp(a,.5),s(d,e,[o.x,o.y,o.z])}function Ss(s,e,t,n,i=32,r=!0,o=Math.PI*2,a=0){let c=n.map(([l,h])=>new ee(l,h));s(new Wi(c,i,a,o),e,t,r)}function pc(s,e,t,n,i=!0){let r=new D(...t[Math.floor(t.length/2)]),o=new ei(t.map(a=>new D(...a).sub(r)));s(new Xi(o,(t.length-1)*6,n,9,!1),e,[r.x,r.y,r.z],i)}function Uu(s,e,t,n,i){Wt(s,e,t,n,.105,.1,!1);let r=([o,a,c])=>[o,a-.57,c];Wt(s,e,r(t),r(n),.075,.07,!1);for(let o=0;o<=i;o++){let a=o/i,c=Re.lerp(t[0],n[0],a),l=Re.lerp(t[1],n[1],a),h=Re.lerp(t[2],n[2],a);Wt(s,e,[c,l-1.1,h],[c,l,h],.12,.12,!1)}}function mc(s,e,t,n,i,r,o){let a=document.createElement("canvas");a.width=1024,a.height=256;let c=a.getContext("2d");c.fillStyle="#112824",c.fillRect(0,0,1024,256),c.fillStyle="#F4FF00",c.beginPath(),c.moveTo(0,0),c.lineTo(230,0),c.lineTo(176,256),c.lineTo(0,256),c.closePath(),c.fill(),c.fillStyle="#101010",c.font="italic 900 133px PackDisplay, Arial, sans-serif",c.fillText(i,18,166,148),c.fillStyle="#EBECE6",c.font="italic 900 90px PackDisplay, Arial, sans-serif",c.fillText(r,236,127,720),c.font="700 33px PackBold, Arial, sans-serif",c.fillText(o,243,196,700),c.fillStyle="#00b878",c.fillRect(237,225,725,4);let l=new Mt(a);l.colorSpace=Ye,l.anisotropy=8;let h=new me({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.22,roughness:.68}),u=new Qe(...t);u.rotateY(n),s(u,h,e,!1,!0)}function R_(s,e){let t=[[-24,12.7,-1075],[-26.6,10.2,-1063],[-26.7,7.5,-1052],[-31.1,6.65,-1046]];for(let n=0;n<t.length-1;n++){let i=t[n],r=t[n+1],o=(a,c,l)=>[a[0]+c,a[1]+l,a[2]];Er(s,e.structure,i,r,3.4,.42),Uu(s,e.alloy,o(i,1.55,1.3),o(r,1.55,1.3),4),Uu(s,e.alloy,o(i,-1.55,1.3),o(r,-1.55,1.3),4)}wn(s,e.structure,[14.45,3.4,1.15],[-36.3,16.9,-1065.1]),mc(s,[-36.3,16.9,-1064.51],[13.6,2.85],0,"08","LA PLONG\xC9E","TRANSFERT DES MATI\xC8RES")}function C_(s,e,t,n,i,r,o){let[a,c,l]=i;Ss(s,e.concrete,i,[[0,0],[r*1.22,0],[r*1.22,4],[r,6.2],[r,o*.43],[0,o*.43]],24),Ss(s,t,i,[[r*.48,7.1],[r,o*.44],[r,o*.78],[r*.85,o*.91],[r*.72,o*.91],[r*.88,o*.77]],28),Ss(s,e.enamel,i,[[r,o*.78],[r*1.04,o*.806],[r*.99,o*.842],[r*.936,o*.85]],28),Ss(s,n,i,[[r*.83,o*.9],[r*.83,o*.99],[r*.75,o]],28),Ss(s,e.concrete,i,[[0,o+.1],[r*.87,o+.1],[r*.84,o+1.2],[r*.74,o+1.5],[0,o+1.5]],28);for(let h=0;h<8;h++){let u=h*Math.PI/4,d=(f,m)=>[a+f*Math.sin(u),c+m,l+f*Math.cos(u)];Wt(s,e.alloy,d(r*.85,o*.9),d(r*.85,o+.25),.24,.2,!1),Wt(s,e.structure,d(r*1.025,o*.49),d(r*1.025,o*.78),.39,.38,!1)}}function P_(s,e,t,n){for(let[c,l,h,u]of[[35,-1117,8.6,43],[52.5,-1143,9.2,50],[70,-1173,7.1,39]])C_(s,e,t,n,[c,Zn,l],h,u);let i=[20.4,12.5,-1100],r=[66.6,17.1,-1172];Er(s,e.concrete,i,r,7.8,3.9),Er(s,n,[19.8,15,-1100],[67,19.6,-1172],7.66,2.55),Er(s,e.structure,[20.4,16.7,-1100],[66.6,21.3,-1172],8.4,.85);for(let c=0;c<10;c++){let l=c/10,h=Re.lerp(i[0],r[0],l),u=Re.lerp(i[2],r[2],l),d=Re.lerp(i[1],r[1],l);Wt(s,e.concrete,[h+5.1,Zn,u],[h-1.5,d-1,u-1.8],1.7,2.1),Wt(s,e.alloy,[h-3.1,d+1.22,u+1.1],[h-3.1,d+4.21,u+1.1],.22,.26,!1)}let o=[[29,28,-1111],[38,23.7,-1119],[49,22.5,-1139],[62,27.9,-1162],[68.7,29,-1177]],a=[[31,23,-1111],[39,20.6,-1118],[50,20.2,-1137],[62,24.7,-1158],[69,26,-1177]];pc(s,e.alloy,o,1.15),pc(s,e.enamel,a,.92),wn(s,e.structure,[5.6,2.15,.6],[32.6,16,-1099.9]),mc(s,[32.6,16,-1099.57],[5.25,1.88],0,"R","GRANULATION","MATI\xC8RE SECONDAIRE")}function I_(s,e,t,n){let i=new ei([new D(-42,20.7,-1083),new D(-27,30,-1081),new D(-11,35,-1086),new D(8,34,-1099),new D(27,28,-1110),new D(35,25.7,-1117)]),r=l=>{let h=i.getPointAt(l),u=i.getTangentAt(l),d=new D(-u.z,0,u.x).normalize();return{center:h,side:d}},o=(l,h,u)=>{let{center:d,side:f}=r(l);return[d.x+f.x*h,d.y+u,d.z+f.z*h]},a=13;for(let l=0;l<a;l++){let h=(l+1)/a,u=l/a;Er(s,e.concrete,o(u,0,-1.7),o(h,0,-1.7),6.9,.85),Er(s,t,o(u,0,1.55),o(h,0,1.55),6.7,.58),Wt(s,n,o(u,0,-2.16),o(u+.042,0,-2.16),.13,.32,!1);for(let d of[-1,1]){Wt(s,e.enamel,o(u,d*3.35,-1.3),o(h,d*3.35,-1.3),.5,.49),Wt(s,e.alloy,o(u,d*3.25,1.31),o(h,d*3.25,1.31),.33,.34),Wt(s,e.structure,o(u,d*3.34,-1.12),o(u,d*3.18,1.29),.31,.37);let f=l%2===0;Wt(s,e.alloy,o(u,d*3.25,f?-1.12:1.29),o(h,d*3.25,f?1.29:-1.12),.23,.23)}}for(let l of[.25,.77]){let h=i.getPointAt(l);for(let u of[-4.5,4.5])Wt(s,e.concrete,[h.x+Math.sign(h.x)*6.2,Zn,h.z+u],[h.x,h.y-2,h.z],2.45,2.6)}let c=o(.465,4.17,-.4);wn(s,e.structure,[12.2,2.8,.45],c),mc(s,[c[0],c[1],c[2]+.235],[11.9,2.52],0,"3R","TRANSFERT","CENTRALE DE VALORISATION")}function L_(s,e,t){for(let[r,o,a]of[[-16.8,19.6,-1036],[15.4,9.7,-1090]]){let c=Math.sign(r);wn(s,e.structure,[5.7,.89,6.5],[r+c*1.1,o-.4,a]);for(let l of[-2.05,2.05])Wt(s,e.concrete,[r+c*8,Zn,a+l*1.6],[r+c*.8,o-.84,a+l],1.8,1.8)}let n=-1122.5,i=14.35;for(let r of[-1,1])wn(s,e.concrete,[5.8,4.3,6.9],[r*16.15,3.5,n]),Wt(s,e.structure,[r*16,5.2,n],[r*13.8,i,n],1.5,2.9),Wt(s,e.concrete,[r*15.4,7.4,n],[r*12.85,i,n],1.12,1.5);wn(s,e.concrete,[30.5,1.65,4.2],[0,i,n]),wn(s,e.structure,[31.35,.38,4.45],[0,i+.96,n]),wn(s,t,[21.6,.096,.28],[0,i-.86,n-.7],!1),Uu(s,e.alloy,[-14.8,i+2.3,n+1.87],[14.8,i+2.3,n+1.87],11),mc(s,[0,i+.28,n+2.12],[10.8,1.89],0,"09","SPRINT FINAL","VERS LA LIGNE D\u2019ARRIV\xC9E")}function D_(s,e,t,n){let i=[[-67,15,-1103],[-65,11,-1136],[-58,10,-1193],[-76,18,-1240]],r=[[-69,13,-1103],[-67,8.7,-1136],[-60,8.7,-1193],[-78,16.5,-1240]];pc(s,e.alloy,i,.9,!1),pc(s,e.enamel,r,.68,!1);for(let a=0;a<i.length;a++){let[c,l,h]=i[a];Wt(s,e.concrete,[c-2,Zn,h],[c-2,l-2,h],1.85,1.8,!1),Wt(s,e.structure,[c-3.7,l-2,h],[c+1.3,l-2,h],.74,.8,!1)}for(let[a,c,l,h,u]of[[-81,-1183,31,3,10],[82,-1211,40,4,13],[-66,-1251,37,4,14]]){let f=13*h;wn(s,e.concrete,[l,u-Zn,f],[a,(Zn+u)/2,c],!1);for(let m=0;m<h;m++){let x=c+f*.5-m*13,p=u+4.7,g=Math.atan2(4,13-.6),b=new Ke(l+1.2,.78,Math.hypot(13,4));b.rotateX(-g),s(b,t,[a,u+2.3,x-13*.5],!1),wn(s,n,[l*.86,3.8,.19],[a,p-2.3,x],!1),wn(s,e.structure,[l+1.4,.26,.25],[a,p-.2,x],!1);for(let y of[-.34,-.17,0,.17,.34])wn(s,e.alloy,[.2,3.6,.21],[a+l*y,p-2.3,x+.11],!1)}}for(let[a,c,l,h]of[[-89,-1166,3.2,48],[-98,-1174,2.7,57],[-106,-1210,5.7,34],[88,-1197,2.5,54],[97,-1204,2.9,63],[114,-1220,4,46]])Ss(s,e.concrete,[a,Zn,c],[[0,0],[l*1.4,0],[l*1.4,5],[l,8],[l*.72,h],[l*.53,h],[l*.58,h-2]],18,!1),Ss(s,e.alloy,[a,Zn,c],[[l*.75,h-2],[l*.77,h-1.85],[l*.77,h+.2]],18,!1);let o=new me({color:6850443,metalness:.28,roughness:.76});for(let[a,c,l,h]of[[-115,-1241,38,37],[111,-1276,43,40]]){for(let u of[-1,1])Wt(s,o,[a+u*l*.5,Zn,c],[a+u*11,h,c],5.1,5.4,!1);wn(s,o,[l+25,3.4,4.1],[a+7,h,c],!1),Wt(s,o,[a+14,h,c],[a+14,h-11.5,c],.54,.54,!1)}}function kp(s,e,t,n,i){for(let[c,l,h]of[[t,-42.5,-1084],[n,35,-1117]]){let u=c.clone(!0);u.position.set(l,Zn,h),u.traverse(d=>{d instanceof Se&&(d.castShadow=!0,d.receiveShadow=!0)}),i.add(u)}let{glass:r,cladding:o}=e,a=new me({color:16774622,emissive:16768161,emissiveIntensity:1.1,roughness:.62});R_(s,e),P_(s,e,o,r),I_(s,e,o,a),L_(s,e,a),D_(s,e,o,r),Hp(s,e)}var Gp=Math.PI/2,Ou=3.06,Ci=3.56,N_=new lt({color:14858520,metalness:.36,roughness:.31,clearcoat:.42,clearcoatRoughness:.25}),_o=new me({color:3226426,roughness:.48,metalness:.61}),Sr=new lt({color:10596265,roughness:.35,metalness:.85,anisotropy:.46}),Bu=new me({color:1185557,roughness:.84}),U_=new lt({color:30040,metalness:.39,roughness:.33,clearcoat:.52,clearcoatRoughness:.25});function Tr(s,e=0,t=Math.PI*2){return new Wi(s.map(([n,i])=>new ee(n,i)),56,e,t).rotateX(Gp)}function gc(s,e,t=20){return new pt(s,s,e,t).rotateX(Gp)}function O_(){let s=[],e=[];for(let a=0;a<=12;a++){let c=a/12,l=.74+c*2.24,h=.59+.29*Math.sin(c*Math.PI*.84)-.18*c,u=.83-c*.54;for(let d=0;d<14;d++){let f=d*Math.PI*2/14,m=Math.cos(f),x=h*m*.5,p=Math.sin(f)*(.085-.035*c)*(.86-.29*m),g=.47*c**1.7;s.push(l,g+Math.cos(u)*x-Math.sin(u)*p,Math.sin(u)*x+Math.cos(u)*p+.13*c**2)}}for(let a=0;a<12;a++)for(let c=0;c<14;c++){let l=a*14+c,h=a*14+(c+1)%14;e.push(l,h,h+14,l,h+14,l+14)}let i=12*14;for(let a=1;a<13;a++)e.push(0,a+1,a,i,i+a,i+a+1);let r=new ut;r.setAttribute("position",new Xe(s,3)),r.setIndex(e),r.computeVertexNormals();let o=new Float32Array(s.length/3*2);for(let a=0;a<o.length/2;a++)o[a*2]=Math.floor(a/14)/12,o[a*2+1]=a%14/14;return r.setAttribute("uv",new xt(o,2)),r}var xc=class{parts=new Map;place(e,t,n,i,r){e.translate(n,i,r);let o=e.index?e.toNonIndexed():e;o!==e&&e.dispose();let a=this.parts.get(t)??[];a.push(o),this.parts.set(t,a)}finish(e){for(let[t,n]of this.parts){let i=gr(n);for(let o of n)o.dispose();let r=new Se(i,t);r.castShadow=!0,r.receiveShadow=!0,e.add(r)}}};function Vp(){let s=new st,e=new st;e.name="Pivot_Rotor",e.position.y=Ci,s.add(e);let t=new xc;t.place(Tr([[Ou,-.63],[Ou,.43],[3.13,.55],[3.29,.55],[3.38,.41],[3.38,-.62],[3.3,-.75],[3.15,-.75],[Ou,-.63]].reverse()),_o,0,Ci,0),t.place(Tr([[3.27,.49],[3.26,.565],[3.12,.56],[3.06,.43]]),Bu,0,Ci,0),t.place(Tr([[3.12,-.69],[3.27,-.76],[3.32,-.69],[3.32,-.65]]),Sr,0,Ci,0);for(let i=0;i<8;i++){let r=Math.PI/4,o=i*r;t.place(Tr([[3.37,-.7],[3.43,-.58],[3.43,.43],[3.38,.53],[3.2,.53]],o+.019,r-.038),N_,0,Ci,0);let a=Math.sin(o)*3.26,c=-Math.cos(o)*3.26;t.place(gc(.047,.095,6),Sr,a,c+Ci,.585),t.place(gc(.047,.095,6),Sr,a,c+Ci,-.752)}t.place(new mt(4.03,.25,2.26,2,.081),_o,0,.14,-.38),t.place(new mt(3.67,.14,1.9,2,.062),Bu,0,.31,-.38);for(let i of[-1,1]){t.place(new mt(.33,1.78,1.12,2,.075).rotateZ(i*-.48),_o,i*1.53,.92,-.6);for(let r of[-1.1,.43])t.place(new pt(.114,.114,.075,6),Sr,i*1.76,.32,r)}for(let i=0;i<4;i++){let r=i*Math.PI/2+.72,o=new ee(Math.cos(r),Math.sin(r)).multiplyScalar(1.86),a=new mt(2.37,.135,.36,2,.044).rotateZ(r);t.place(a,_o,o.x,Ci+o.y,-.56)}t.place(gc(.77,.54),Bu,0,Ci,-.62);let n=new xc;for(let i=0;i<7;i++){let r=i*Math.PI*2/7;n.place(O_().rotateZ(r),U_,0,0,0),n.place(gc(.045,.058,8),Sr,Math.cos(r)*.654,Math.sin(r)*.654,.594)}return n.place(Tr([[0,-.38],[.54,-.38],[.7,-.27],[.7,.43],[.62,.56],[.45,.56],[.45,.47],[0,.47]]),_o,0,0,0),n.place(Tr([[.43,.46],[.445,.53],[.397,.65],[.31,.72],[0,.77]]),Sr,0,0,0),t.finish(s),n.finish(e),s}function Wp(s,e,t=10,n=!1){let i=s.index?s.toNonIndexed():s.clone();i.applyMatrix4(e);for(let a of Object.keys(i.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&i.deleteAttribute(a);i.attributes.normal||i.computeVertexNormals();let r=i.attributes.position,o=i.attributes.normal;if(!n||!i.attributes.uv){let a=new Float32Array(r.count*2),c=1/t;for(let l=0;l<r.count;l++){let h=r.getX(l),u=r.getY(l),d=r.getZ(l),f=Math.abs(o.getX(l)),m=Math.abs(o.getY(l)),x=Math.abs(o.getZ(l));m>=f&&m>=x?(a[l*2]=h*c,a[l*2+1]=d*c):f>=x?(a[l*2]=d*c,a[l*2+1]=u*c):(a[l*2]=h*c,a[l*2+1]=u*c)}i.setAttribute("uv",new xt(a,2))}return i}var yc=class{root=new st;skyDome;driveBeds;driveReturn;drivePlant;cullCampus;cullDistrict;distanceGroups=[];millPaint;stock;animatedSweepers=[];animatedPushers=[];animatedPlatforms=[];animatedRollers=[];animatedRobots=[];animatedFans=[];conveyorTextures=[];tokenMeshes=new Map;matConcrete;matConcreteWarm;matDarkSteel;matEmeraldSteel;matYellowSteel;matBrushedAlu;processingMaterials;matWindowGlow;staticBuckets=new Map;tmpMat4=new He;tmpQuat=new ft;tmpEuler=new mn;tmpPos=new D;tmpScale=new D;constructor(e,t){t.add(this.root),this.initSharedMaterials(e),this.millPaint=Pp(e),this.stock=Bp(this.millPaint),this.skyDome=this.buildSkyDome(e),t.add(this.skyDome),this.buildIndustrialBasinAndGround(),this.buildDecksAndGuardrails(e),this.buildStartingGridComplex(e),this.buildSortingFactoryComplex(e),this.buildFinishStadiumComplex(e),this.buildStaticBarriers(e),this.buildDynamicMachinery(e),this.buildBoostPadsAndTokens(e),this.buildCheckpointBanners(),Sp(this.addProcessingMesh,this.processingMaterials,(n,i,r)=>{let o=e.baler.clone(!0);o.position.set(n,i,r),o.traverse(a=>{a instanceof Se&&(a.castShadow=a.receiveShadow=!0)}),this.addCourseObject(o)}),this.driveReturn=Np(this.root,this.millPaint,this.stock),this.drivePlant=Up(this.root,e,this.millPaint,this.stock),this.flushStaticBatches(),this.root.updateMatrixWorld(!0);for(let n of this.root.children){let i=new on().setFromObject(n).getBoundingSphere(new pn);!i.isEmpty()&&i.radius<125&&!Array.from(this.tokenMeshes.values()).includes(n)&&this.distanceGroups.push({object:n,center:i.center,reach:i.radius+(i.radius<3?66:i.radius<9?108:185)})}this.driveBeds=Dp(this.root,this.millPaint),this.cullDistrict=Ep(this.root,e),this.cullCampus=Ip(this.root,this.millPaint,e)}warpGeometry(e){let t=e.getAttribute("position"),n=e.getAttribute("normal");for(let i=0;i<t.count;i++){let r=t.getZ(i);if(r>=-42)continue;let o=Bt(r),a=Math.cos(o.yaw),c=Math.sin(o.yaw),l=t.getX(i);if(t.setXYZ(i,o.x+a*l,t.getY(i),o.z-c*l),n){let h=n.getX(i),u=n.getZ(i);n.setXYZ(i,a*h+c*u,n.getY(i),-c*h+a*u)}}e.computeBoundingSphere()}addCourseObject(e){let{x:t,y:n,z:i}=e.position;dt(e.position,t,n,i),e.rotation.reorder("YXZ"),e.rotation.y+=Yn(i),this.root.add(e)}addStaticPiece(e,t,n,i){this.warpGeometry(e);let r=Math.floor(n/56),o=this.staticBuckets.get(r);o||this.staticBuckets.set(r,o=new Map);let a=o.get(t);a||o.set(t,a={geos:[],castShadow:i}),a.castShadow||=i,a.geos.push(e)}cloneTiledTexture(e,t,n,i=!1){let r=e.clone();return r.colorSpace=i?Cn:Ye,r.wrapS=Jt,r.wrapT=Jt,r.repeat.set(t,n),r.anisotropy=8,r.needsUpdate=!0,r}initSharedMaterials(e){this.processingMaterials=Zf(e.envTextures);let t=this.processingMaterials;this.matConcrete=t.concrete,this.matConcreteWarm=t.concreteWarm,this.matDarkSteel=t.structure,this.matEmeraldSteel=t.enamel,this.matYellowSteel=t.safety,this.matBrushedAlu=t.alloy;let n=this.cloneTiledTexture(e.envTextures.get("window_industrial_glow"),2,1);this.matWindowGlow=new me({map:n,emissiveMap:n,emissive:new he(16771e3),emissiveIntensity:.62,roughness:.18,metalness:.35})}pushStaticGeo(e,t,n,i,r,o=0,a=0,c=0,l=1,h=1,u=1,d=!0,f=9,m=!1){this.tmpEuler.set(o,a,c),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(n,i,r),this.tmpScale.set(l,h,u),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale);let x=Wp(e,this.tmpMat4,f,m);e.dispose(),this.addStaticPiece(x,t,r,d)}spawnKitBatched(e,t,n,i,r,o=0,a=1,c=0){let l=e.industrialKit.get(t);if(!l)return;let h=Array.isArray(a)?a[0]:a,u=Array.isArray(a)?a[1]:a,d=Array.isArray(a)?a[2]:a,f=new ft().setFromEuler(new mn(c,o,0)),m=new He().compose(new D(n,i,r),f,new D(h,u,d));l.updateWorldMatrix(!0,!0);let x=l.matrixWorld.clone().invert();l.traverse(p=>{if(p.isMesh){let g=p,b=new He().multiplyMatrices(x,g.matrixWorld),y=new He().multiplyMatrices(m,b),v=Array.isArray(g.material)?g.material[0]:g.material,w=Wp(g.geometry,y,4,!0);this.addStaticPiece(w,v,r,!0)}})}flushStaticBatches(){for(let e of this.staticBuckets.values())for(let[t,n]of e){let i=gr(n.geos,!1);for(let o of n.geos)o.dispose();let r=new Se(i,t);r.castShadow=n.castShadow,r.receiveShadow=!0,this.root.add(r)}this.staticBuckets.clear()}buildSkyDome(e){let t=e.envTextures.get("sky_atmosphere"),n=new yi(1850,40,28);n.rotateY(-Math.PI*.35);let i=new Dt({map:t,side:Gt,fog:!1,depthWrite:!1,toneMapped:!1}),r=new Se(n,i);return r.renderOrder=-10,r}buildIndustrialBasinAndGround(){let e=new Qe(3100,3100);e.rotateX(-Math.PI*.5);let t=new me({color:9018239,roughness:.9,metalness:.04}),n=new Se(e,t);n.position.set(160,-12.5,-210),this.root.add(n),Lp(this.root,this.millPaint)}buildDecksAndGuardrails(e){let t=dp("concrete"),n=e.envTextures.get("concrete_track_norm"),i=e.envTextures.get("concrete_track_rough"),r=Pt[0],o=Ap(r.width,r.zStart,r.zEnd),a=Op(),c=new Map,l=p=>{let g=Math.max(1,Math.round(p/17)),b=`${g}_concrete`,y=c.get(b);if(!y){let v=this.cloneTiledTexture(t.map,1,g),w=this.cloneTiledTexture(n,1,g,!0),E=this.cloneTiledTexture(t.roughnessMap,1,g,!0);y=new lt({map:v,normalMap:w,normalScale:new ee(.28,.28),roughnessMap:E,roughness:1,clearcoat:.11,clearcoatRoughness:.34,metalness:.04,color:16777215,envMapIntensity:.67}),c.set(b,y)}return y},h=this.cloneTiledTexture(n,1,2,!0),u=this.cloneTiledTexture(i,1,2,!0),d=new lt({map:o,normalMap:h,normalScale:new ee(.26,.26),roughnessMap:u,roughness:.72,metalness:.09,clearcoat:.27,clearcoatRoughness:.26,envMapIntensity:.77,lightMap:e.envTextures.get("start07_bounce_grid"),lightMapIntensity:2.4}),f=d.clone();f.map=Rp(),f.lightMap=e.envTextures.get("start07_bounce_ramp")??null;let m=new Map,x=(p,g)=>{let y=`${p.toFixed(2)}:${g}`,v=m.get(y);if(!v){let w=this.cloneTiledTexture(a,1,p/2.8);this.conveyorTextures.push({tex:w,speed:g/2.8}),v=new me({map:w,roughness:.7,metalness:.08}),m.set(y,v)}return v};for(let p of Pt){let g=p.zStart-p.zEnd,b=p.yEnd-p.yStart,y=Math.hypot(g,b),v=Math.atan2(b,g),w=(p.zStart+p.zEnd)*.5,E=(p.yStart+p.yEnd)*.5,S=p.section>=2?Du(p,this.millPaint):null;S&&(qf(S.mesh.geometry,Du(p,this.millPaint,!0).mesh.geometry),this.root.add(S.mesh));let _=Math.max(1,Math.ceil(y/2.8)),M=new ft().setFromEuler(new mn(v,0,0)),T=(R,C,B)=>new D(R,C,B).applyQuaternion(M).add(new D(p.xCenter,E,w));if(!S||S.driven){let R;p.surface==="start_grid"?R=d:p.surface==="start_ramp"?R=f:R=S?x(y,p.conveyorVelZ??0):l(y);let C=new Qe(p.width-(S?.driven?.29:0),y+(S?0:.08),1,_);C.rotateX(-Math.PI/2+v),C.translate(p.xCenter,E,w),this.warpGeometry(C);let B=new Se(C,R);B.name=p.id,B.receiveShadow=!0,this.root.add(B)}if(p.surface==="finish"){let R=new Nt,C=p.width,B=4,N=32,F=C/N;for(let O=0;O<B;O++)for(let k=0;k<N;k++){let V=(k-N/2)*F,q=wt+F*(2-O),Q=p.yStart+.037;R.quad([V,Q,q],[V+F,Q,q],[V+F,Q,q-F],[V,Q,q-F],(k+O)%2?U.ink:U.white)}for(let O of[-1,1])R.box(0,p.yStart+.025,wt+O*(2*F+.14),C,.027,.2,U.gold);this.root.add(R.finish(this.millPaint,"Ligne de chronom\xE9trage",!0))}S||this.pushStaticGeo(new Ke(p.width,.92,y+.06,1,1,_),this.matConcreteWarm,p.xCenter,E-.466*Math.cos(v),w-.466*Math.sin(v),v);let P=p.id.includes("_belt_");if(!P&&p.section!==4){let R=Math.max(1,Math.round(y/16));for(let C=0;C<R;C++){let B=(C+.5)/R,N=Re.lerp(p.yStart,p.yEnd,B)-1.48,F=Re.lerp(p.zStart,p.zEnd,B),O=p.width>12?[-.33,.33]:[0];for(let k of O){let V=p.xCenter+k*p.width,q=N+10.45;this.pushStaticGeo(new Ke(1.34,q,1.76),this.matConcreteWarm,V,N-q/2,F),this.pushStaticGeo(new Ke(2,.49,2.17),this.matEmeraldSteel,V,N-.16,F)}this.pushStaticGeo(new Ke(p.width*.94,.5,1.22),this.matDarkSteel,p.xCenter,N+.25,F)}}if(p.conveyorVelZ&&!p.id.includes("short")&&!P){let R=p.xCenter<0?-1:1,C=ii(e.toolroom,"Motor_M7");C.position.copy(T(R*(p.width*.5+.36),-.48,y*.5-1.35)),C.rotation.y=R>0?Math.PI:0,this.addCourseObject(C)}if(!(p.surface==="start_grid"||p.surface==="start_ramp"))for(let R of[-1,1]){if(R<0&&!p.hasLeftRail||R>0&&!p.hasRightRail)continue;let C=R*(p.width*.5-.16),B=T(C,1.1,0),N=new pt(.072,.072,y,8,_);N.rotateX(Math.PI*.5),this.pushStaticGeo(N,this.matYellowSteel,B.x,B.y,B.z,v);let F=T(C,.58,0),O=new pt(.052,.052,y,8,_);O.rotateX(Math.PI*.5),this.pushStaticGeo(O,this.matYellowSteel,F.x,F.y,F.z,v);let V=Math.max(2,Math.floor(y/4.8)+1);for(let q=0;q<V;q++){let Q=-y*.5+q/(V-1)*y,de=T(C,.56,Q);this.pushStaticGeo(new pt(.065,.075,1.12,10),this.matYellowSteel,de.x,de.y,de.z,v);let $=T(C,.04,Q);this.pushStaticGeo(new pt(.14,.16,.08,10),this.matDarkSteel,$.x,$.y,$.z,v,0,0,1,1,1,!1)}}}}addIndustrialStaircase(e,t,n,i,r,o=!1){let a=Math.max(6,Math.round(i/.36)),c=o?-1:1;for(let u=0;u<a;u++){let d=(u+.5)/a;this.pushStaticGeo(new Ke(1.55,.14,Math.abs(r)/a+.08),this.matDarkSteel,e,t+d*i,n+c*d*Math.abs(r))}let l=Math.hypot(i,r),h=Math.atan2(i,Math.abs(r))*(o?1:-1);for(let u of[-.78,.78])this.pushStaticGeo(new Ke(.08,.08,l),this.matYellowSteel,e+u,t+i*.5+.92,n+c*Math.abs(r)*.5,h)}addElevatedCatwalk(e,t,n,i,r,o=0){this.pushStaticGeo(new Ke(i,.34,r),this.matDarkSteel,e,t,n);let a=o===0?[-1,1]:[o];for(let c of a)this.pushStaticGeo(new Ke(.09,.09,r),this.matYellowSteel,e+c*(i*.5-.08),t+1.05,n),this.pushStaticGeo(new Ke(.07,.07,r),this.matYellowSteel,e+c*(i*.5-.08),t+.55,n)}buildStartingGridComplex(e){let t=e.startingGrid.banks.clone(!0),n=e.startingGrid.arch.clone(!0);n.position.z=Jf;let i=e.startingGrid.robots.clone(!0);for(let r of[t,n,i])r.traverse(o=>{o instanceof Se&&(o.castShadow=!0,o.receiveShadow=!0)}),this.root.add(r)}buildChicanesAndConveyorComplex(e){this.pushStaticGeo(new mt(12,18,34,2,.24),this.matConcrete,-22.5,-1.5,-78),this.pushStaticGeo(new mt(9,8.5,18,2,.2),this.matDarkSteel,-21,11.5,-82),this.pushStaticGeo(new mt(13,21,28,2,.24),this.matEmeraldSteel,23.5,0,-118),this.addIndustrialStaircase(16.2,0,-108,7.2,11,!1),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",-28,-10.5,-195,Math.PI*.5,1.35),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",28,-10.5,-235,-Math.PI*.5,1.35),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",-30,-10.5,-340,Math.PI*.5,1.45),this.spawnKitBatched(e,"Kit_Curved_Viaduct_Arch",30,-10.5,-372,-Math.PI*.5,1.45);for(let t of[-172,-268]){let n=new pt(.72,.72,54,18);n.rotateZ(Math.PI*.5),this.pushStaticGeo(n,this.matEmeraldSteel,0,15.8,t);for(let i of[-1,1])this.pushStaticGeo(new mt(1.8,26.5,1.8,2,.1),this.matDarkSteel,i*24.5,2.75,t)}for(let t of[-1,1])this.spawnKitBatched(e,"Kit_Floodlight_Mast",t*12.2,2,-144,t<0?-.5:.5,1.1),this.spawnKitBatched(e,"Kit_Speaker_Mast",t*11.8,4,-284,t<0?1.1:-1.1,1);this.spawnKitBatched(e,"Kit_Crate_Yellow",-9.6,2,-140,.25,.92),this.spawnKitBatched(e,"Kit_Crate_Emerald",9.6,4,-280,-.2,.92)}addProcessingMesh=(e,t,n,i=!0,r=!1)=>{this.pushStaticGeo(e,t,...n,0,0,0,1,1,1,i,9,r)};buildSortingFactoryComplex(e){zp(this.addProcessingMesh,this.processingMaterials);let t=yp(this.addProcessingMesh,this.processingMaterials);for(let n of gn){let i=n.kind==="BAC_JAUNE"?16056064:n.kind==="REEMPLOI"?47224:1077503;if(n.z!==-550){let c=new Dt({color:i}),l=new an;l.moveTo(-1.24,-.46),l.lineTo(0,.07),l.lineTo(1.24,-.46),l.lineTo(1.24,-.16),l.lineTo(0,.39),l.lineTo(-1.24,-.16),l.closePath();for(let h of[4,8,12,16]){let u=n.z+h,d=Sn(n.x,u,0),f=Sn(n.x,u+.5,0).y-Sn(n.x,u-.5,0).y;this.pushStaticGeo(new lr(l),c,n.x,d.y+.028,u,-Math.PI/2+Math.atan(-f),0,0,1,1,1,!1)}}let r=new me({color:i,roughness:.26,metalness:.24,emissive:new he(i),emissiveIntensity:.14});t(n,r);let o=new Dt({color:i,transparent:!0,opacity:.055,side:Ft,depthWrite:!1}),a=new Se(new Qe(n.width-.65,n.height-.2),o);a.position.set(n.x,n.yBase+n.height*.5,n.z),this.addCourseObject(a)}}buildCompactorAndAscentSuperstructure(e){let t=e.envTextures.get("sign_chevrons"),n=new me({map:t,emissiveMap:t,emissive:new he(16777215),emissiveIntensity:.2,roughness:.32});this.pushStaticGeo(new mt(11,26,56,2,.24),this.matDarkSteel,25.5,3,-668),this.pushStaticGeo(new Qe(18,3.2),n,19.9,13,-668,0,-Math.PI*.5,0,1,1,1,!1,9,!0),this.pushStaticGeo(new mt(11,28,54,2,.24),this.matConcrete,-25.5,4,-746),this.pushStaticGeo(new Qe(18,3.2),n,-19.9,14,-746,0,Math.PI*.5,0,1,1,1,!1,9,!0),xp(this.addProcessingMesh,this.processingMaterials)}buildCrushingDescentComplex(e){kp(this.addProcessingMesh,this.processingMaterials,e.descentReceiver,e.descentGranulator,this.root)}buildFinishStadiumComplex(e){let t=Pt[Pt.length-1],n=Tp("ARRIV\xC9E",t.width*.5);n.position.set(0,4,wt),this.addCourseObject(n);let i=e.envTextures.get("billboard_pack_attack"),r=new me({map:i,roughness:.28,emissiveMap:i,emissive:new he(16777215),emissiveIntensity:.2});for(let o of[-1,1]){this.pushStaticGeo(new mt(10.5,16.5,42,2,.24),this.matDarkSteel,o*18.8,-2,wt-4),this.pushStaticGeo(new mt(9.6,12.5,34,2,.24),this.matConcrete,o*19.6,12.4,wt-4),this.pushStaticGeo(new Qe(26,3),this.matWindowGlow,o*14.75,12.2,wt-4,0,o<0?Math.PI*.5:-Math.PI*.5,0,1,1,1,!1,9,!0),this.pushStaticGeo(new mt(12.2,1.1,35.5,2,.14),this.matEmeraldSteel,o*18.2,19.1,wt-4),this.pushStaticGeo(new mt(12.6,.55,36,2,.08),this.matYellowSteel,o*18.2,19.9,wt-4);let a=new Se(new Qe(14,3.5),r);a.position.set(o*13.5,8.2,wt-4),a.rotation.y=o<0?Math.PI*.5:-Math.PI*.5,this.addCourseObject(a),this.spawnKitBatched(e,"Kit_Floodlight_Mast",o*13.4,4,wt+14,o<0?-.45:.45,1.22),this.spawnKitBatched(e,"Kit_Floodlight_Mast",o*13.4,4,wt-22,o<0?-.45:.45,1.22),this.spawnKitBatched(e,"Kit_Speaker_Mast",o*12.6,4,wt+11.5,o<0?1.2:-1.2,1.02),this.spawnKitBatched(e,"Kit_Crate_Yellow",o*12.8,4,wt-14,o*.2,1.05),this.spawnKitBatched(e,"Kit_Crate_Emerald",o*12.6,4,wt-17,-o*.15,1)}this.pushStaticGeo(new mt(28,26,14,2,.26),this.matDarkSteel,0,6,wt-76),this.pushStaticGeo(new Qe(22,3.8),this.matWindowGlow,0,13.5,wt-68.9,0,0,0,1,1,1,!1,9,!0),this.pushStaticGeo(new mt(29,1.4,15,2,.14),this.matEmeraldSteel,0,19.5,wt-76);for(let o of[-1,1])this.pushStaticGeo(new pt(5,5.2,36,24),this.matConcreteWarm,o*21,8,wt-72),this.pushStaticGeo(new pt(5.3,5.3,1.8,24),this.matYellowSteel,o*21,26.2,wt-72)}buildStaticBarriers(e){for(let t of gs){if(t.style==="divider"){this.pushStaticGeo(new mt(t.width,t.height,t.depth,2,.1),this.matDarkSteel,t.x,t.yBase+t.height/2,t.z);continue}let n=t.id.startsWith("b_s3_"),i=t.id.startsWith("b_s8_"),r=ii(e.toolroom,n?"Stop_CV":i?"Deflector_D8":"Buffer_H2");r.name="But\xE9e \u2022 "+t.id,r.scale.set(t.width/3,t.height/(n?.82:1.5),t.depth/(n?.79:1.41)),r.position.set(t.x,t.yBase,t.z),r.rotation.y=t.rotY??0,this.addCourseObject(r)}}buildDynamicMachinery(e){let t=e.envTextures.get("sweeper_zone_decal"),n=new Dt({map:t,transparent:!0,opacity:.59,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});for(let i of xs){let r=i.scale??1,o=new st;o.name="R\xE9partiteur \u2022 "+i.id;let a=ii(e.toolroom,"Bearing_DR");a.scale.setScalar(r),o.add(a);let c=new st;c.position.y=.78*r,o.add(c);let l=ii(e.toolroom,"Rotor_DR");l.scale.setScalar(r),c.add(l);for(let f=0;f<4;f++){let m=ii(e.toolroom,"Wing_DR");m.rotation.y=f*Math.PI/2,m.scale.set(i.armRadius/3,r,r),c.add(m)}o.position.set(i.x,i.yBase,i.z),this.addCourseObject(o),this.animatedSweepers.push({spec:i,rotor:c});let h=i.armRadius*2.08,u=new Qe(h,h);u.rotateX(-Math.PI*.5);let d=new Se(u,n);d.position.set(i.x,i.yBase+.02,i.z),this.addCourseObject(d)}for(let[i,r]of Ti.entries()){let o=new st;if(o.name=(r.cargo?"Transfert colis \u2022 ":"Navette du compacteur \u2022 ")+r.id,r.cargo)o.add(this.stock(i,r.width,r.height,r.depth));else{let a=ii(e.toolroom,"Buffer_H2");a.position.y=-r.height/2,a.scale.set(r.width/3,r.height/1.5,r.depth/1.41),o.add(a);for(let c of[-1,1])this.pushStaticGeo(new Ke(r.amplitudeX*2+r.width,.035,.095),this.matBrushedAlu,r.xBase,r.yBase+.018,r.z+c*.48)}if(o.position.set(r.xBase,r.yBase+r.height*.5,r.z),this.addCourseObject(o),this.animatedPushers.push({spec:r,mesh:o}),this.pushStaticGeo(new Ke(r.amplitudeX*2+r.width*.8,.06,r.cargo?1.3:.42),this.matDarkSteel,r.xBase,r.yBase+.03,r.z,0,0,0,1,1,1,!1),r.cargo)for(let a=-r.amplitudeX;a<=r.amplitudeX;a+=.62)this.pushStaticGeo(new pt(.085,.085,1.24,8),this.matBrushedAlu,r.xBase+a,r.yBase+.012,r.z,Math.PI/2,0,0,1,1,1,!1)}for(let i of Si){let r=new st,o=i.zStart-i.zEnd,a=new Nt,c=i.width/2,l=Math.ceil(o/1.18);for(let h=0;h<l;h++){let u=-o/2+(h+.5)*o/l;a.box(0,-.13,u,i.width-.18,.25,o/l-.045,h%3===0?U.cream:U.zinc,1);for(let d of[-1,1])a.box(d*(c-.22),.002,u,.18,.015,o/l*.64,U.gold),a.rod([d*(c-.54),-.02,u],[d*(c-.54),.012,u],.064,U.iron,.064,6)}for(let h of[-1,1])a.box(h*(c-.12),-.47,0,.23,.93,o,U.blue),a.box(h*(c-.1),-.15,0,.25,.19,o,U.gold);for(let h of[-.38,0,.38])a.box(0,-.75,o*h,i.width-.1,.37,.49,U.ink);for(let h of[-c*.74,c*.74])a.rod([h,-2.14,0],[h,-.79,0],.23,U.zinc,.23,16,1);r.name="Table mobile \u2022 "+i.id,r.add(a.finish(this.millPaint,"Plateau assembl\xE9")),r.position.set(i.xBase,i.yBase,(i.zStart+i.zEnd)*.5),this.addCourseObject(r),this.animatedPlatforms.push({spec:i,group:r})}for(let i of ys){let r=new Nt,o=i.width,a=i.radius;r.rod([-o/2,0,0],[o/2,0,0],a*.81,U.zinc,a*.81,28,1);for(let l=0;l<7;l++){let h=-o/2+o*l/7;r.rod([h+.028,0,0],[h+o/7-.028,0,0],a,l%3===1?U.gold:U.tyre,a,28,l%3===1?0:2)}for(let l=0;l<4;l++){let h=l*Math.PI/2;r.span([-o*.48,a*.99*Math.cos(h),a*.99*Math.sin(h)],[o*.48,a*.99*Math.cos(h),a*.99*Math.sin(h)],.05,.055,U.cream)}let c=r.finish(this.millPaint,"Tambour de renvoi \u2022 "+i.id);c.position.set(i.x,i.yCenter,i.z),c.castShadow=!0,c.receiveShadow=!0,this.addCourseObject(c),this.animatedRollers.push({spec:i,mesh:c});for(let l of[-1,1])this.pushStaticGeo(new mt(.62,1.55,1.35,2,.08),this.matDarkSteel,i.x+l*(i.width*.5+.28),i.yCenter-.35,i.z)}for(let i of vs){if(i.id==="rob_start_L"||i.id==="rob_start_R")continue;let r=dc(e.toolroom,i,this.stock,i.id.endsWith("_1")||i.id.endsWith("_3"));this.addCourseObject(r.arm),this.animatedRobots.push(r)}for(let i of lo){let r=i.z<-970&&i.z>-1140&&i.windRange===0,o=r?Vp():e.fanTemplate.clone(!0);o.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)});let a=r?i.x+(i.x<0?-2.3:.9):i.x;o.position.set(a,i.yBase,i.z),o.rotation.y=i.rotY,this.addCourseObject(o);let c=o.getObjectByName("Pivot_Rotor")??o;this.animatedFans.push({spec:i,rotor:c})}}buildBoostPadsAndTokens(e){let t=e.envTextures.get("boost_pad"),n=new me({map:t,roughness:.22,emissiveMap:t,emissive:new he(16777215),emissiveIntensity:.44});for(let u of _s)this.pushStaticGeo(new mt(u.width+.32,.12,u.length+.32,2,.04),this.matDarkSteel,u.x,u.y+.02,u.z,u.slopePitchRad??0,0,0,1,1,1,!1),this.pushStaticGeo(new Ke(u.width,.14,u.length),n,u.x,u.y+.045,u.z,u.slopePitchRad??0,0,0,1,1,1,!1,4,!0);let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.fillStyle="#e5a420",r.fillRect(0,0,256,256),r.fillStyle="#f5ce43",r.beginPath(),r.arc(128,128,124,0,Math.PI*2),r.fill(),r.strokeStyle="#31523a",r.lineWidth=5,r.beginPath(),r.arc(128,128,102,0,Math.PI*2),r.stroke(),r.fillStyle="#174b37",r.textAlign="center",r.textBaseline="middle",r.font="italic 900 103px PackDisplay",r.fillText("3R",126,130);for(let u=0;u<24;u++)r.save(),r.translate(128,128),r.rotate(u*Math.PI/12),r.fillRect(-2,-117,4,8),r.restore();let o=new Mt(i);o.colorSpace=Ye;let a=new pt(.45,.45,.12,24).rotateX(Math.PI/2),c=a.getAttribute("uv"),l=a.getAttribute("normal");for(let u=0;u<l.count;u++)Math.abs(l.getZ(u))<.8&&c.setXY(u,.01,.01);let h=new me({map:o,roughness:.29,metalness:.45,emissiveMap:o,emissive:16777215,emissiveIntensity:.19});for(let u of ho){let d=new Se(a,h);d.position.set(u.x,u.y,u.z),d.castShadow=!0,this.addCourseObject(d),d.userData.startY=u.y,d.userData.heading=Yn(u.z),this.tokenMeshes.set(u.id,d)}}buildCheckpointBanners(){let e=new me({color:On.emeraldGreenInt,emissive:new he(On.emeraldGreenInt),emissiveIntensity:.22,roughness:.3});for(let t of wi)if(t.index!==0)for(let n of[-1,1])this.pushStaticGeo(new pt(.14,.16,5.2,12),this.matDarkSteel,n*11.2,t.respawnY+2,t.zTrigger),this.pushStaticGeo(new mt(1.85,.92,.14,2,.04),e,n*10.2,t.respawnY+4.1,t.zTrigger)}update(e,t,n,i,r=n.z){this.skyDome.position.set(n.x,n.y*.35,n.z),this.cullDistrict(n),this.cullCampus(n),this.driveBeds(e,r),this.drivePlant(e,r),this.driveReturn(e,r);for(let{object:o,center:a,reach:c}of this.distanceGroups)o.visible=n.distanceToSquared(a)<c*c;for(let o of this.conveyorTextures)o.tex.offset.y=o.speed*e%1;for(let o of this.animatedSweepers)o.rotor.rotation.y=e*o.spec.angularVel;for(let o of this.animatedPushers){let a=fo(o.spec,e);dt(o.mesh.position,a.x,o.spec.yBase+o.spec.height*.5,o.spec.z)}for(let o of this.animatedPlatforms){let a=uo(o.spec,e);dt(o.group.position,a.x,a.y,(o.spec.zStart+o.spec.zEnd)*.5)}for(let o of this.animatedRollers)o.mesh.rotation.x=e*o.spec.spinSpeed;for(let o of this.animatedRobots)o.pose(e);for(let o of this.animatedFans)o.rotor.rotation.z=e*o.spec.spinSpeed;for(let[o,a]of this.tokenMeshes.entries()){let c=i?i.has(o):!1;a.visible=!c,c||(a.rotation.y=a.userData.heading+e*1.85,a.position.y=a.userData.startY+Math.sin(e*3.6+a.position.z)*.075)}}};var vc=class{phase="TITLE";selectedFactionIdx=0;selectedSkinIdx=0;selectedAccessoryIdx=0;engine;assets;audio;world;physics=new tc;arcadeCam=new nc;particles;controller;ui;racers=[];racerEntities=[];botBrains=[];autoPilotPlayer=!1;playerTestBrain=null;raceTime=0;countdownTimer=0;lastCountdownBeep=4;accumulator=0;raceSeed=2026;garageGroup=null;studio=up();garageOrbitYaw=.35;garageDragging=!1;garageLastX=0;showcaseGroup=null;frameTimesMs=[];cpuStepMs=[];constructor(e,t,n,i,r){this.engine=e,this.assets=t,this.audio=n,this.ui=i,this.world=new yc(t,e.scene),e.detail.plant(this.world.root),this.particles=new hc(e.scene),this.controller=new rc(r),this.ui.onPlayClicked=o=>{o!==void 0&&(this.selectedFactionIdx=o),this.enterGarage()},this.ui.onGarageChanged=(o,a,c)=>{this.selectedFactionIdx=o,this.selectedSkinIdx=a,this.selectedAccessoryIdx=c,this.rebuildGarageAvatar()},this.ui.onStartRaceClicked=()=>this.startRace(Date.now()&65535),this.ui.onBackToTitleClicked=()=>this.enterTitle(),this.ui.onReplayClicked=()=>this.startRace(this.raceSeed+137&65535),this.ui.onResumeClicked=()=>{this.phase==="PAUSED"&&(this.phase="RACING",this.controller.gameplayActive=!0)},this.controller.onRestartRequested=()=>{(this.phase==="RACING"||this.phase==="COUNTDOWN")&&this.startRace(this.raceSeed+31&65535)},this.controller.onPauseRequested=()=>{this.phase==="RACING"?(this.phase="PAUSED",this.controller.gameplayActive=!1,this.ui.showPauseModal()):this.phase==="PAUSED"&&(this.ui.hidePauseModal(),this.phase="RACING",this.controller.gameplayActive=!0)},r.addEventListener("pointerdown",o=>{this.phase==="GARAGE"&&(this.garageDragging=!0,this.garageLastX=o.clientX)}),window.addEventListener("pointerup",()=>{this.garageDragging=!1}),window.addEventListener("pointermove",o=>{if(this.phase==="GARAGE"&&this.garageDragging){let a=o.clientX-this.garageLastX;this.garageLastX=o.clientX,this.garageOrbitYaw+=a*.012}}),this.enterTitle()}clearActiveRacers(){for(let e of this.racerEntities)e.dispose(this.engine.scene);this.racerEntities.length=0,this.racers.length=0,this.botBrains.length=0,this.particles.clear(),this.engine.detail.cast([])}clearGarageAndShowcase(){this.garageGroup&&(this.engine.scene.remove(this.garageGroup),this.garageGroup=null),this.studio.removeFromParent(),this.world.root.visible=this.world.skyDome.visible=!0,this.engine.camera.view?.enabled&&this.engine.camera.clearViewOffset(),this.showcaseGroup&&(this.engine.scene.remove(this.showcaseGroup),this.showcaseGroup=null)}enterTitle(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="TITLE",this.engine.setDepthOfField("off"),this.controller.gameplayActive=!1,this.audio.updateSpeedWind(0,!1),this.audio.playMusic("music_menu"),this.ui.showTitleScreen(),this.engine.camera.fov=55,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,6.5,22),this.engine.camera.lookAt(0,4,-18),this.engine.updateSunTarget(0,2,-6)}enterGarage(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="GARAGE",this.engine.setDepthOfField("garage"),this.controller.gameplayActive=!1,this.audio.playMusic("music_menu"),this.world.root.visible=this.world.skyDome.visible=!1,this.engine.scene.add(this.studio),this.garageOrbitYaw=.28,this.rebuildGarageAvatar(),this.ui.showGarageScreen(this.selectedFactionIdx,this.selectedSkinIdx,this.selectedAccessoryIdx),this.engine.camera.fov=33,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,1.45,9.65),this.engine.camera.lookAt(0,.92,6),this.engine.updateSunTarget(0,1,5)}rebuildGarageAvatar(){this.garageGroup&&(this.engine.scene.remove(this.garageGroup),this.garageGroup=null);let e=tn[this.selectedFactionIdx],t=xo(this.assets,e,this.selectedSkinIdx,this.selectedAccessoryIdx);t.animPivot.rotation.y=Math.PI,t.root.position.set(0,.28,6),this.garageGroup=t.root,this.engine.detail.cast([t.root],!0),this.engine.scene.add(this.garageGroup)}startRace(e=2026){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.raceSeed=e,this.raceTime=0,this.countdownTimer=3.4,this.lastCountdownBeep=4,this.accumulator=0,this.controller.resetCameraOffsets(),this.controller.gameplayActive=!0;let t=[];t.push({factionIdx:this.selectedFactionIdx,skinIdx:this.selectedSkinIdx,accIdx:this.selectedAccessoryIdx,isPlayer:!0}),t.push({factionIdx:this.selectedFactionIdx,skinIdx:(this.selectedSkinIdx+1)%4,accIdx:(e+2)%7+1,isPlayer:!1});for(let o=0;o<6;o++){if(o===this.selectedFactionIdx)continue;let a=(e+o)%4,c=(a+1+o%2)%4;t.push({factionIdx:o,skinIdx:a,accIdx:o%7+1,isPlayer:!1}),t.push({factionIdx:o,skinIdx:c,accIdx:0,isPlayer:!1})}let n=Qf.map(o=>t[o]),i=0;for(let[o,a]of Qa.entries()){let c=n[o],l=kh[i%kh.length],h=c.isPlayer?"PLAYER_01":l.callsign;c.isPlayer||(i+=1);let u=this.physics.createRacerState(o,c.isPlayer,h,c.factionIdx,c.skinIdx,c.accIdx,a.x,a.z);this.racers.push(u),this.racerEntities.push(new cc(this.assets,u,this.engine.scene)),this.botBrains.push(c.isPlayer?null:new go(o,l.profile,e))}this.playerTestBrain=new go(this.getPlayerState().index,"AGGRESSIVE",e+999);let r=this.getPlayerState();this.engine.detail.cast(this.racerEntities.map(o=>o.root)),this.arcadeCam.snapStartingGrid(),this.phase="COUNTDOWN",this.audio.playMusic("music_race"),this.ui.showGameplayHUD(r.faction)}getPlayerState(){return this.racers.find(e=>e.isPlayer)??this.racers[0]}updateFrame(e){let t=Math.min(.05,Math.max(.001,e)),n=performance.now();if(this.phase==="TITLE")return;if(this.phase==="GARAGE"){this.raceTime+=t,this.garageDragging||(this.garageOrbitYaw+=t*.29),this.garageGroup&&(this.garageGroup.rotation.y=this.garageOrbitYaw);let f=tn[this.selectedFactionIdx],m=innerWidth<=630&&innerHeight>=500,x=.28+f.heightMeters*.5,p=(2+f.heightMeters*1.65)*(m?2.12:1),g=this.engine.camera;m?g.setViewOffset(innerWidth,innerHeight,0,innerHeight*.235,innerWidth,innerHeight):g.view?.enabled&&g.clearViewOffset(),g.position.set(0,x+p*.19,6+p),g.lookAt(0,x,6),this.engine.render();return}if(this.phase==="SHOWCASE"){this.world.update(this.raceTime,0,this.engine.camera.position),this.engine.render();return}if(this.phase==="PAUSED"||this.phase==="RESULTS"){this.engine.render();return}let i=this.getPlayerState(),r=null;if(this.phase==="COUNTDOWN"){this.countdownTimer-=t;let f=Math.ceil(this.countdownTimer);f>=1&&f<=3?(r=String(f),f<this.lastCountdownBeep&&(this.lastCountdownBeep=f,this.audio.playSfx("countdown_beep",.85))):this.countdownTimer<=.4&&(r="GO !",this.lastCountdownBeep>0&&(this.lastCountdownBeep=0,this.audio.playSfx("countdown_go",.95))),this.countdownTimer<=0&&(this.phase="RACING",r=null,this.ui.showToast("TRI OR DIE \u2014 C\u2019EST PARTI !","Franchissez les bons portiques CITEO pour activer le Super Boost !",!1,2.5))}let o=this.phase==="RACING";this.accumulator+=t;let a=_e.fixedDt;for(;this.accumulator>=a;){this.accumulator-=a,o&&(this.raceTime+=a);let f=this.racers.map((x,p)=>x.isPlayer?this.autoPilotPlayer&&this.playerTestBrain?this.playerTestBrain.computeInput(x,this.racers,this.raceTime,a,this.physics):this.controller.sampleInput(this.arcadeCam.currentYaw,a):this.botBrains[p].computeInput(x,this.racers,this.raceTime,a,this.physics)),m=this.physics.step(this.racers,f,this.raceTime,a,o);this.handlePhysicsEvents(m,i)}let c=this.phase==="COUNTDOWN"?Re.smoothstep(this.countdownTimer,.8,1.55):0;for(let f of this.racerEntities)f.syncVisuals(this.raceTime,t,c);let l=this.phase==="COUNTDOWN"&&this.countdownTimer>1.3;this.arcadeCam.updateGameplay(this.engine.camera,i,this.controller.cameraYawOffset,this.controller.cameraPitchOffset,this.phase==="COUNTDOWN"?3.4-this.countdownTimer:this.raceTime,l,t),this.engine.updateSunTarget(i.x,i.y,i.z),this.world.update(this.raceTime,o?t:0,this.engine.camera.position,i.collectedTokens,i.z),this.particles.update(t),this.particles.updateBoost(i,this.raceTime,t);let h=Math.hypot(i.vx,i.vz);this.engine.setDepthOfField("race",c,h),this.audio.updateSpeedWind(o?h:0,i.onDownhill),this.ui.updateHUD(this.racers,i,this.raceTime,r),i.finished&&this.raceTime-i.finishTime>=1.75&&(this.phase="RESULTS",this.controller.gameplayActive=!1,this.audio.updateSpeedWind(0,!1),this.ui.showResultsScreen(this.racers,i));let u=performance.now();this.engine.render();let d=performance.now();this.cpuStepMs.length<600&&(this.cpuStepMs.push(u-n),this.frameTimesMs.push(d-n))}handlePhysicsEvents(e,t){for(let n of e){let i=this.racers[n.racerIndex],r=Math.hypot(n.x-t.x,n.z-t.z),o=n.racerIndex===t.index||r<16;switch(n.kind){case"JUMP":n.racerIndex===t.index&&(this.audio.playSfx("jump",.68),this.particles.spawnBurst(n.x,n.y,n.z,15461606,6,3.8));break;case"LAND":n.racerIndex===t.index&&this.audio.playSfx("land",.55);break;case"DASH":o&&(this.audio.playSfx("dash",n.racerIndex===t.index?.82:.28),this.particles.spawnBurst(n.x,n.y+.4,n.z,16056064,10,6.5));break;case"BOOST_PAD":o&&(n.racerIndex===t.index&&this.audio.playSfx("boost_pad",.8),this.particles.spawnShockRing(n.x,n.y,n.z,16056064,3.4));break;case"TOKEN":n.racerIndex===t.index&&(this.audio.playSfx("ui_click",.65,1.35),this.particles.spawnBurst(n.x,n.y,n.z,47224,10,5));break;case"OPTIMAL_SORT":case"OPTIQUE_SORT":this.particles.spawnShockRing(n.x,n.y,n.z,47224,4.5),this.particles.spawnBurst(n.x,n.y+1,n.z,16056064,16,8),n.racerIndex===t.index&&(this.audio.playSfx("sort_success",.92),n.message&&this.ui.showToast(n.message,n.subMessage??"",!1,3));break;case"WRONG_SORT":n.racerIndex===t.index&&(this.audio.playSfx("sort_wrong",.85),n.message&&this.ui.showToast(n.message,n.subMessage??"",!0,3.2));break;case"CHECKPOINT":n.racerIndex===t.index&&(this.audio.playSfx("checkpoint",.72),n.message&&this.ui.showToast(n.message,"",!1,1.6));break;case"RESPAWN":n.racerIndex===t.index&&(this.audio.playSfx("respawn",.8),this.ui.showToast("RETOUR AU CHECKPOINT","",!0,1.6));break;case"OBSTACLE_HIT":case"RACER_BUMP":if(o){let a=n.racerIndex===t.index?.85:Math.max(.15,.5*(1-r/18));this.audio.playSfx(i.faction.materialSfx,a,.92+Math.random()*.16),this.particles.spawnBurst(n.x,n.y+.5,n.z,i.faction.colorInt,8,5.5),n.racerIndex===t.index&&this.arcadeCam.triggerImpactShake(n.kind==="OBSTACLE_HIT"?.24:.11,.18)}break;case"FINISH":this.particles.spawnBurst(n.x,n.y+1.2,n.z,16056064,26,9.5),this.particles.spawnBurst(n.x,n.y+1.5,n.z,47224,22,8.5),n.racerIndex===t.index&&(this.audio.playSfx("finish_fanfare",.95),this.ui.showToast("LIGNE D\u2019ARRIV\xC9E FRANCHIE !","",!1,2));break}}}stageHeroRoster6(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="SHOWCASE",this.engine.setDepthOfField("off"),document.getElementById("ui-layer").innerHTML="";let e=new st,t=[-2.95,-1.85,-.78,.35,1.48,2.75];tn.forEach((n,i)=>{let r=xo(this.assets,n,0,0);r.animPivot.rotation.y=Math.PI+(i-2.5)*-.08,r.root.position.set(t[i],0,4),e.add(r.root)}),this.showcaseGroup=e,this.engine.scene.add(e),this.engine.camera.fov=42,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,1.38,10.6),this.engine.camera.lookAt(0,1.46,3.5),this.engine.updateSunTarget(0,1,2),this.world.update(2.4,0,this.engine.camera.position),this.engine.render()}stageSkinShowcase24(){this.clearActiveRacers(),this.clearGarageAndShowcase(),this.phase="SHOWCASE",this.engine.setDepthOfField("off"),document.getElementById("ui-layer").innerHTML="";let e=new st,t=[-4.2,-2.55,-.92,.72,2.35,4.15];for(let n=0;n<4;n++){let i=5.6-n*1.95,r=n*.58,o=new Se(new Ke(10.8,.58,1.85),new me({color:n%2===0?1711652:2501427,roughness:.45}));o.position.set(0,r-.29,i),o.receiveShadow=!0,n>0&&e.add(o),tn.forEach((a,c)=>{let l=n===0?c%7+1:0,h=xo(this.assets,a,n,l);h.animPivot.rotation.y=Math.PI,h.root.position.set(t[c],r,i),e.add(h.root)})}this.showcaseGroup=e,this.engine.scene.add(e),this.engine.camera.fov=42,this.engine.camera.updateProjectionMatrix(),this.engine.camera.position.set(0,3.85,13.8),this.engine.camera.lookAt(0,1.55,2.6),this.engine.updateSunTarget(0,2,2),this.world.update(1.2,0,this.engine.camera.position),this.engine.render()}fastForwardSimulation(e){let t=_e.fixedDt;this.phase="RACING",this.countdownTimer=0,this.autoPilotPlayer=!0;let n=this.getPlayerState();for(;this.raceTime<e&&!n.finished;){this.raceTime+=t;let i=this.racers.map((r,o)=>r.isPlayer?this.playerTestBrain.computeInput(r,this.racers,this.raceTime,t,this.physics):this.botBrains[o].computeInput(r,this.racers,this.raceTime,t,this.physics));this.physics.step(this.racers,i,this.raceTime,t,!0)}this.autoPilotPlayer=!1;for(let i of this.racerEntities)i.syncVisuals(this.raceTime,t);this.arcadeCam.snapBehindRacer(n),this.arcadeCam.updateGameplay(this.engine.camera,n,0,0,this.raceTime,!1,.1),this.engine.updateSunTarget(n.x,n.y,n.z),this.world.update(this.raceTime,.016,this.engine.camera.position,n.collectedTokens,n.z),this.ui.updateHUD(this.racers,n,this.raceTime,null),this.engine.setDepthOfField("race",0,Math.hypot(n.vx,n.vz)),this.engine.render()}};var Xp="pack_attack_citeo_records_v1";function _c(s){let e=Math.max(0,s),t=Math.floor(e/60),n=Math.floor(e%60),i=Math.floor(e*10%10);return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}.${i}`}var bc=class{root;speedOverlay;audio;engine;hudTimerEl=null;hudSectionEl=null;hudPosEl=null;hudStandingsEl=null;hudCountdownEl=null;hudToastEl=null;hudTriScoreEl=null;hudBoostFills=[];hudRouteEl=null;routeCue="";toastExpireAt=0;hudSpeedEl=null;hudDistanceEl=null;onPlayClicked=null;onGarageChanged=null;onStartRaceClicked=null;onBackToTitleClicked=null;onReplayClicked=null;onResumeClicked=null;constructor(e,t,n,i){this.root=e,this.speedOverlay=t,this.audio=n,this.engine=i}standingsSignature="";clearRoot(){this.standingsSignature="",this.root.innerHTML="",this.hudTimerEl=this.hudSpeedEl=this.hudDistanceEl=null,this.hudBoostFills=[],this.hudRouteEl=null,this.routeCue="",this.speedOverlay.classList.add("hidden")}showTitleScreen(){this.clearRoot(),this.root.innerHTML=Xa(!1,this.audio.muted),this.bindButton("#btn-play",()=>this.onPlayClicked?.()),this.root.querySelectorAll("[data-team]").forEach(e=>this.bindButton(`[data-team="${e.dataset.team}"]`,()=>this.onPlayClicked?.(Number(e.dataset.team)))),this.bindButton("#btn-options",()=>this.showOptionsModal(()=>this.showTitleScreen())),this.bindButton("#btn-records",()=>this.showRecordsModal(()=>this.showTitleScreen())),this.bindButton("#btn-help",()=>this.showHelpModal(()=>this.showTitleScreen())),this.bindButton("#btn-sound",()=>{this.audio.muted=!this.audio.muted,this.audio.syncGains();let e=this.root.querySelector("#btn-sound");e.innerHTML=ln(this.audio.muted?"mute":"sound"),e.setAttribute("aria-pressed",String(this.audio.muted)),e.setAttribute("aria-label",this.audio.muted?"Activer le son":"Couper le son")})}showGarageScreen(e,t,n){this.clearRoot();let i=tn[e],r=document.createElement("div");r.className="garage-overlay",r.style.setProperty("--livery",i.colorHex),r.innerHTML=`
      <div class="garage-header"><div>${Wa}<span class="mast-divider">/</span><strong>PADDOCK</strong></div>
        <span class="garage-event">CHAMPIONNAT 3R <i></i> AR\xC8NE 01</span></div>
      <section class="garage-panel garage-roster"><div class="garage-eyebrow">01 &nbsp;/&nbsp; \xC9CURIE</div>
        <h2>LES FACTIONS</h2><div class="faction-grid">${tn.map((o,a)=>`
          <button class="faction-card ${a===e?"active":""}" style="--team:${o.colorHex}" data-fac="${a}" aria-pressed="${a===e}">
            <img src="${qn(`assets/art/roster/${o.id}.webp`)}" width="48" height="52" alt=""><div class="fac-meta"><small>FACTION ${o.id}</small><strong>${o.name}</strong></div></button>`).join("")}
        </div></section>
      <div class="inspection"><div class="inspect-title"><span>FICHE TECHNIQUE &nbsp; / &nbsp; F\u2014${i.id}</span><h1>${i.name.replace("THE ","")}</h1><small>${i.frenchSubtitle}</small></div>
        <div class="inspect-base">${ln("rotate")} <span>INSPECTION 360\xB0</span></div></div>
      <section class="garage-panel garage-tune"><div class="garage-eyebrow">02 &nbsp;/&nbsp; PR\xC9PARATION</div><h2>\xC9QUIPEMENT</h2>
        <h3>Livr\xE9e <span>04</span></h3><div class="skin-btn-grid">${i.skinNames.map((o,a)=>`<button class="option-chip skin-choice ${a===t?"active":""}" aria-pressed="${a===t}" data-skin="${a}"><i class="swatch swatch-${a}"></i>${o}</button>`).join("")}</div>
        <h3>Accessoire <span>08</span></h3><div class="skin-btn-grid">${ps.map((o,a)=>`<button class="option-chip ${a===n?"active":""}" data-acc="${a}" aria-pressed="${a===n}">${o.label}</button>`).join("")}</div>
        <div class="citeo-box"><strong>CONSIGNE CITEO</strong><div>${i.behaviorRule}</div>
        <b class="gate-recommendation">${ln("go",14)} ${i.optimalPortal==="BAC_JAUNE"?"BAC JAUNE":"R\xC9EMPLOI & CONSIGNE"}</b></div></section>
      <div class="garage-footer"><button class="manual-button" id="btn-garage-back">\u2190 &nbsp; Accueil</button><span class="garage-circuit">${ln("circuit")} TRI OR DIE <b>/ 09 SECTEURS</b></span>
        <button class="launch-button" id="btn-start-race">EN PISTE ${ln("arrow",22)}</button></div>`,this.root.appendChild(r),r.querySelectorAll("[data-fac]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.fac);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(a,t,n),this.showGarageScreen(a,t,n)})}),r.querySelectorAll("[data-skin]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.skin);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(e,a,n),this.showGarageScreen(e,a,n)})}),r.querySelectorAll("[data-acc]").forEach(o=>{o.addEventListener("click",()=>{let a=Number(o.dataset.acc);this.audio.playSfx("ui_click",.75),this.onGarageChanged?.(e,t,a),this.showGarageScreen(e,t,a)})}),this.bindButton("#btn-garage-back",()=>this.onBackToTitleClicked?.()),this.bindButton("#btn-start-race",()=>this.onStartRaceClicked?.())}showGameplayHUD(e){this.clearRoot();let t=document.createElement("div");t.className="hud-root on-grid",t.innerHTML=`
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
          <div class="boost-header"><span class="pace-readout"><b id="hud-speed">0</b> KM/H</span><span class="boost-key">${ln("bolt",14)} BOOST <kbd>MAJ</kbd></span></div>
          <div class="boost-segments">
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
          </div>
        </div>
      </div>
    `,this.root.appendChild(t),this.hudTimerEl=t.querySelector("#hud-timer"),this.hudSpeedEl=t.querySelector("#hud-speed"),this.hudDistanceEl=t.querySelector("#hud-course-fill"),this.hudSectionEl=t.querySelector("#hud-section-lbl"),this.hudPosEl=t.querySelector("#hud-pos"),this.hudStandingsEl=t.querySelector("#hud-standings"),this.hudCountdownEl=t.querySelector("#hud-countdown"),this.hudToastEl=t.querySelector("#hud-toast"),this.hudTriScoreEl=t.querySelector("#hud-tri-score"),this.hudBoostFills=Array.from(t.querySelectorAll(".boost-seg-fill")),this.hudRouteEl=t.querySelector("#hud-route")}showToast(e,t="",n=!1,i=2.4){if(!this.hudToastEl)return;let r=this.hudToastEl.querySelector("#hud-toast-main"),o=this.hudToastEl.querySelector("#hud-toast-sub");r&&(r.textContent=e),o&&(o.textContent=t),this.hudToastEl.classList.toggle("warn",n),this.hudToastEl.classList.remove("hidden"),this.toastExpireAt=performance.now()+i*1e3}updateHUD(e,t,n,i){if(this.hudTimerEl&&(this.hudTimerEl.textContent=_c(n)),this.hudPosEl&&(this.hudPosEl.textContent=`${String(t.liveRank).padStart(2,"0")} / ${e.length}`),this.hudTriScoreEl&&(this.hudTriScoreEl.textContent=`TRI : ${t.triScore} PTS`),this.hudSectionEl){let f=vu[0];for(let m of vu)if(t.z<=m.zStart&&t.z>=m.zEnd){f=m;break}this.hudSectionEl.textContent=`0${f.id} / 09 \xB7 ${f.name}`}this.hudTimerEl?.closest(".hud-root")?.classList.toggle("on-grid",n<=0),this.hudDistanceEl&&(this.hudDistanceEl.style.transform=`scaleX(${Math.max(0,Math.min(1,(_u-t.z)/(_u-wt)))})`),this.hudCountdownEl&&(i?(this.hudCountdownEl.textContent=i,this.hudCountdownEl.classList.remove("hidden")):this.hudCountdownEl.classList.add("hidden")),this.hudToastEl&&!this.hudToastEl.classList.contains("hidden")&&performance.now()>this.toastExpireAt&&this.hudToastEl.classList.add("hidden");let r=t.z<-130&&t.z>-232||t.z<-270&&t.z>-407||t.z<-947&&t.z>-1050||t.z<-1146&&t.z>-1248;this.hudToastEl?.classList.toggle("is-route-toast",r);let o=gn.find(f=>f.kind===t.faction.optimalPortal&&t.z>f.z+1.8&&t.z<=f.z+58),a=t.z<-1146&&t.z>-1190,c=o?.id??(a?"shortcut":"");this.hudRouteEl&&this.routeCue!==c&&(this.routeCue=c,this.hudRouteEl.classList.toggle("hidden",c===""),this.hudRouteEl.classList.toggle("reuse",o?.kind==="REEMPLOI"),this.hudRouteEl.textContent=o?o.x<0?`\u2190 ${o.label} \xB7 SUPER BOOST`:`SUPER BOOST \xB7 ${o.label} \u2192`:"\u2191 RACCOURCI CENTRAL \xB7 SAUTER");for(let f=0;f<this.hudBoostFills.length;f++){let m=Math.max(0,Math.min(1,t.boostEnergy-f));this.hudBoostFills[f].style.width=`${Math.round(m*100)}%`}if(this.hudStandingsEl){let f=[...e].sort((x,p)=>x.liveRank-p.liveRank).slice(0,6),m=f.map(x=>x.index).join(",");m!==this.standingsSignature&&(this.standingsSignature=m,this.hudStandingsEl.innerHTML=f.map(x=>{let p=x.faction.index===0||x.faction.index===3||x.faction.index===4;return`
              <div class="standing-pill ${x.isPlayer?"is-player":""}">
                <span class="sp-fac" style="background:${x.faction.colorHex};color:${p?"#101010":"#FFF"};">
                  #${x.liveRank} \xB7 ${x.faction.id}
                </span>
                <span class="sp-name">${x.isPlayer?"VOUS":x.callsign}</span>
              </div>
            `}).join(""))}let l=Math.hypot(t.vx,t.vz);this.hudSpeedEl&&(this.hudSpeedEl.textContent=String(Math.round(l*3.6)));let h=t.dashTimer>0||t.boostTimer>0,u=Math.max(0,Math.min(1,(l-15)/11)),d=t.finished?0:Math.max(h?.47:0,u*.64,t.draftStrength*.22);this.speedOverlay.classList.remove("hidden"),this.speedOverlay.classList.toggle("boosting",h),this.speedOverlay.classList.toggle("active",d>0),this.speedOverlay.style.opacity=String(d)}showResultsScreen(e,t){this.savePlayerRecord(t),this.clearRoot();let n=[...e].sort((o,a)=>o.liveRank-a.liveRank),i=t.faction,r=document.createElement("div");r.className="modal-backdrop finish-backdrop",r.innerHTML=`
      <section class="finish-board" aria-labelledby="finish-title" style="--livery:${i.colorHex}">
        <header class="finish-mast"><span>${Wa}</span><span>CHAMPIONNAT 3R <i></i> AR\xC8NE 01</span></header>
        <div class="finish-data"><div class="finish-ticket">
          <div class="finish-overline"><i class="racing-slashes"></i> BULLETIN DE COURSE</div>
          <h1 id="finish-title">ARRIV\xC9E</h1><div class="finish-place"><strong>${t.liveRank}<sup>${t.liveRank===1?"er":"e"}</sup></strong><span>SUR ${e.length}</span></div>
          <div class="finish-team"><img src="${qn(`assets/art/roster/${i.id}.webp`)}" width="65" height="70" alt=""><div><small>FACTION &nbsp; ${i.id}</small><b>${i.name}</b></div></div>
          <dl class="finish-splits"><div><dt>CHRONO OFFICIEL</dt><dd>${_c(t.finishTime)}</dd></div>
            <div><dt>SCORE TRI CITEO</dt><dd>${t.triScore} <small>PTS</small></dd></div></dl>
          <p class="finish-tip"><b>CONSIGNE CITEO &nbsp; / &nbsp; ${t.correctSorts} TRIS</b>${i.citeoTip}</p>
        </div><div class="finish-tower"><div class="finish-caption"><h2>CLASSEMENT</h2><small>TRI OR DIE</small></div>
          <table class="results-table"><thead><tr><th>RG</th><th>PILOTE</th><th>FACTION</th><th>TEMPS</th><th>PTS TRI</th></tr></thead><tbody>
            ${n.map(o=>`<tr class="${o.isPlayer?"is-player-row":""}"><td>${String(o.liveRank).padStart(2,"0")}</td>
              <td>${o.isPlayer?"VOUS":o.callsign}</td><td><i style="background:${o.faction.colorHex}"></i><span>${o.faction.id}</span> <b>${o.faction.name.replace("THE ","")}</b></td>
              <td>${o.finished?_c(o.finishTime):"<em>EN COURSE</em>"}</td><td>${o.triScore}</td></tr>`).join("")}
          </tbody></table></div></div>
        <footer class="finish-foot"><button class="manual-button" id="btn-res-menu">\u2190 &nbsp; Accueil</button>
          <b><i></i> DRAPEAU \xC0 DAMIER</b><button class="launch-button" id="btn-res-replay">REJOUER ${ln("arrow",21)}</button></footer>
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
                          <td style="font-family:PackMono,monospace;">${_c(i.timeSec)}</td>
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
    `,this.root.appendChild(t),this.titleDialog(t,"#btn-help-close",e)}titleDialog(e,t,n){e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label",e.querySelector("h2")?.textContent??"Menu"),this.bindButton(t,n),e.querySelector("button, input")?.focus({preventScroll:!0}),e.addEventListener("keydown",i=>{if(i.key==="Escape"&&(i.preventDefault(),n()),i.key!=="Tab")return;let r=e.querySelectorAll("button, input"),o=r[0],a=r[r.length-1];!i.shiftKey&&document.activeElement===a&&(i.preventDefault(),o.focus()),i.shiftKey&&document.activeElement===o&&(i.preventDefault(),a.focus())})}savePlayerRecord(e){try{let t=this.loadRecords();t.push({date:new Date().toISOString(),factionName:`${e.faction.id} \xB7 ${e.faction.name}`,rank:e.liveRank,timeSec:e.finishTime,triScore:e.triScore}),t.sort((n,i)=>n.timeSec-i.timeSec),localStorage.setItem(Xp,JSON.stringify(t.slice(0,8)))}catch{}}loadRecords(){try{let e=localStorage.getItem(Xp);return e?JSON.parse(e):[]}catch{return[]}}bindButton(e,t){let n=this.root.querySelector(e);n&&(n.addEventListener("mouseenter",()=>this.audio.playSfx("ui_hover",.45)),n.addEventListener("click",()=>{this.audio.playSfx("ui_click",.8),t()}))}};async function B_(){let s=document.getElementById("game-canvas"),e=document.getElementById("ui-layer"),t=document.getElementById("speed-lines-overlay");window.__PACK_DISK_ASSETS__&&zh.setURLModifier(qn),e.innerHTML=Xa(!0,!1),await new Promise(f=>setTimeout(f,0));let n=document.getElementById("boot-lbl"),i=document.getElementById("boot-bar"),r=new ec(s),o=new Ja,a=new $a,[c]=await Promise.all([a.loadAll((f,m)=>{i&&(i.style.width=`${f}%`),n&&(n.textContent=`CHARGEMENT ${f} % \xB7 ${m.toUpperCase()}`)}),o.preload(),document.fonts.load("italic 900 32px PackDisplay")]),l=new bc(e,t,o,r),h=new vc(r,c,o,l,s);window.__PACK_ATTACK__={ready:!0,build:pr,manager:h,engine:r,getRendererStats:()=>({calls:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles,geometries:r.renderer.info.memory.geometries,textures:r.renderer.info.memory.textures})};let u=performance.now(),d=f=>{let m=(f-u)*.001;u=f,h.updateFrame(m),requestAnimationFrame(d)};requestAnimationFrame(d)}B_().catch(s=>{console.error("PACK ATTACK: \xE9chec de l\u2019initialisation",s);let e=document.getElementById("boot-lbl"),t=document.getElementById("boot-bar");e&&(e.textContent="INITIALISATION IMPOSSIBLE \xB7 V\xC9RIFIEZ WEBGL 2 ET RECHARGEZ LA PAGE."),t&&t.remove()});})();
